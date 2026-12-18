/**
 * Motor Universal Offline-First y Cola Persistente de Sincronización (CCG)
 * - Almacenamiento persistente en IndexedDB (fallback a localStorage)
 * - Interceptor resiliente de window.fetch para mutaciones JSON cuando cae el Wi-Fi
 * - Cola estructurada con idempotencia para Asistencia (/api/sync/lote)
 * - Monitor real de conectividad (/api/ping) + barra/píldora flotante + BroadcastChannel entre pestañas/iframes
 */
(function (global) {
  'use strict';

  if (global.CCGSync) return;

  const nativeFetch = global.fetch.bind(global);
  const DB_NAME = 'ccg_offline_db';
  const DB_VERSION = 1;
  const STORE_COLA = 'cola_sync';
  const STORE_CACHE = 'kv_cache';
  const LOCK_KEY = 'ccg_sync_lock_until';
  const LS_COLA_KEY = 'ccg_offline_cola_fallback_v1';
  const LS_CACHE_KEY = 'ccg_offline_cache_fallback_v1';

  const STRUCTURED_TYPES = new Set([
    'asistencia_guardar',
    'asistencia_novedad',
    'asistencia_toggle_celda',
    'asistencia_anular_dia'
  ]);

  let dbPromise = null;
  let onlineReal = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  let sincronizando = false;
  let heartbeatTimer = null;
  let bc = null;

  try {
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel('ccg-offline-sync');
      bc.onmessage = (ev) => {
        if (!ev || !ev.data) return;
        if (ev.data.type === 'QUEUE_UPDATED') {
          actualizarUIEstado();
        } else if (ev.data.type === 'STATUS_UPDATED') {
          onlineReal = Boolean(ev.data.online);
          actualizarUIEstado();
        } else if (ev.data.type === 'SYNC_DONE') {
          actualizarUIEstado();
          global.dispatchEvent(new CustomEvent('ccg-sync:synced', { detail: ev.data.detail || {} }));
        }
      };
    }
  } catch (_) {}

  function generarUUID() {
    try {
      if (global.crypto && typeof global.crypto.randomUUID === 'function') {
        return global.crypto.randomUUID();
      }
    } catch (_) {}
    return 'ccg-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function fechaHoraChileLocalISO() {
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Santiago',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const parts = {};
      fmt.formatToParts(now).forEach((p) => { parts[p.type] = p.value; });
      const hh = parts.hour === '24' ? '00' : parts.hour;
      return `${parts.year}-${parts.month}-${parts.day}T${hh}:${parts.minute}:${parts.second}`;
    } catch (_) {
      return new Date().toISOString();
    }
  }

  function normalizarCursoClave(str) {
    return String(str || '')
      .toUpperCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[º°]/g, '°')
      .replace(/°(?=\S)/g, '° ')
      .replace(/\b1(?:\s*°)?\s*MEDIO\b/g, 'I° MEDIO')
      .replace(/\b2(?:\s*°)?\s*MEDIO\b/g, 'II° MEDIO')
      .replace(/\b3(?:\s*°)?\s*MEDIO\b/g, 'III° MEDIO')
      .replace(/\b4(?:\s*°)?\s*MEDIO\b/g, 'IV° MEDIO')
      .replace(/\b(I{1,3}|IV)(?:\s*°)?\s*MEDIO\b/g, '$1° MEDIO')
      .replace(/\b([1-8])(?:\s*°)?\s*BASICO\b/g, '$1° BASICO')
      .trim()
      .replace(/\s+/g, ' ');
  }

  // -------------------------------------------------------------
  // Capa de Persistencia (IndexedDB + Fallback localStorage)
  // -------------------------------------------------------------
  function abrirIDB() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') {
      dbPromise = Promise.resolve(null);
      return dbPromise;
    }
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const d = e.target.result;
          if (!d.objectStoreNames.contains(STORE_COLA)) {
            d.createObjectStore(STORE_COLA, { keyPath: 'id_cliente' });
          }
          if (!d.objectStoreNames.contains(STORE_CACHE)) {
            d.createObjectStore(STORE_CACHE, { keyPath: 'clave' });
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  function leerLSJson(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function escribirLSJson(key, val) {
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  async function obtenerCola() {
    const db = await abrirIDB();
    if (!db) {
      const arr = leerLSJson(LS_COLA_KEY, []);
      return Array.isArray(arr) ? arr.sort((a, b) => (a.orden || 0) - (b.orden || 0)) : [];
    }
    return await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_COLA, 'readonly');
        const store = tx.objectStore(STORE_COLA);
        const req = store.getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          rows.sort((a, b) => (a.orden || 0) - (b.orden || 0));
          resolve(rows);
        };
        req.onerror = () => resolve([]);
      } catch (_) {
        resolve([]);
      }
    });
  }

  async function putColaItem(item) {
    const db = await abrirIDB();
    if (!db) {
      const arr = leerLSJson(LS_COLA_KEY, []);
      const idx = arr.findIndex((x) => x.id_cliente === item.id_cliente);
      if (idx >= 0) arr[idx] = item;
      else arr.push(item);
      escribirLSJson(LS_COLA_KEY, arr);
      return item;
    }
    return await new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(STORE_COLA, 'readwrite');
        const store = tx.objectStore(STORE_COLA);
        const req = store.put(item);
        req.onsuccess = () => resolve(item);
        req.onerror = () => reject(req.error);
      } catch (e) {
        reject(e);
      }
    });
  }

  async function eliminarOperacion(idCliente) {
    const db = await abrirIDB();
    if (!db) {
      const arr = leerLSJson(LS_COLA_KEY, []).filter((x) => x.id_cliente !== idCliente);
      escribirLSJson(LS_COLA_KEY, arr);
    } else {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_COLA, 'readwrite');
          tx.objectStore(STORE_COLA).delete(idCliente);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch (_) {
          resolve();
        }
      });
    }
    notificarCambioCola();
  }

  async function guardarCache(clave, valor) {
    const rec = { clave, valor, actualizado_en: Date.now() };
    const db = await abrirIDB();
    if (!db) {
      const map = leerLSJson(LS_CACHE_KEY, {});
      map[clave] = rec;
      escribirLSJson(LS_CACHE_KEY, map);
      return;
    }
    await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_CACHE, 'readwrite');
        tx.objectStore(STORE_CACHE).put(rec);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async function leerCache(clave) {
    const db = await abrirIDB();
    if (!db) {
      const map = leerLSJson(LS_CACHE_KEY, {});
      return map[clave] ? map[clave].valor : null;
    }
    return await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_CACHE, 'readonly');
        const req = tx.objectStore(STORE_CACHE).get(clave);
        req.onsuccess = () => resolve(req.result ? req.result.valor : null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  function notificarCambioCola() {
    actualizarUIEstado();
    if (bc) {
      try { bc.postMessage({ type: 'QUEUE_UPDATED' }); } catch (_) {}
    }
  }

  async function contarPendientes() {
    const cola = await obtenerCola();
    return {
      total: cola.length,
      pendientes: cola.filter((x) => x.estado !== 'error_permanente').length,
      fallidas: cola.filter((x) => x.estado === 'error_permanente').length
    };
  }

  async function encolarOperacion({ tipo, modulo = 'General', metodo = 'POST', ruta = '/api/sync/lote', payload = {}, claveDedup = null, etiqueta = '' }) {
    const colaActual = await obtenerCola();
    const existente = claveDedup
      ? colaActual.find((x) => x.clave_dedup === claveDedup && x.estado !== 'error_permanente')
      : null;

    const item = {
      id_cliente: existente ? existente.id_cliente : generarUUID(),
      orden: existente ? existente.orden : Date.now(),
      tipo: String(tipo || 'http_generico'),
      modulo: String(modulo || 'General'),
      metodo: String(metodo || 'POST').toUpperCase(),
      ruta: String(ruta || '/api/sync/lote'),
      payload: payload || {},
      clave_dedup: claveDedup || null,
      etiqueta: etiqueta || `${modulo}: ${tipo}`,
      estado: 'pendiente',
      intentos: 0,
      ultimo_error: null,
      creado_en_cliente: fechaHoraChileLocalISO()
    };

    await putColaItem(item);
    notificarCambioCola();

    if (onlineReal) {
      setTimeout(() => { sincronizarAhora(false); }, 1200);
    }
    return item;
  }

  async function limpiarFallidas() {
    const cola = await obtenerCola();
    for (const op of cola) {
      if (op.estado === 'error_permanente') {
        await eliminarOperacion(op.id_cliente);
      }
    }
  }

  // -------------------------------------------------------------
  // Caché Especializado para Asistencia (Paquete de 26 Cursos)
  // -------------------------------------------------------------
  async function guardarPaqueteAsistencia(paquete) {
    if (!paquete || !paquete.fecha) return;
    await guardarCache('asistencia_paquete_hoy', paquete);
  }

  async function leerPaqueteAsistencia() {
    const pkg = await leerCache('asistencia_paquete_hoy');
    if (!pkg) return null;

    const cloned = JSON.parse(JSON.stringify(pkg));
    const cola = await obtenerCola();
    const opsAsist = cola.filter((x) =>
      x.tipo === 'asistencia_guardar' &&
      x.estado !== 'error_permanente' &&
      x.payload &&
      x.payload.fecha === cloned.fecha
    );

    opsAsist.forEach((op) => {
      const norm = normalizarCursoClave(op.payload.curso);
      const ausSet = new Set((op.payload.ausentesIds || []).map((id) => parseInt(id, 10)));

      if (cloned.listas_por_curso && cloned.listas_por_curso[norm]) {
        const form = cloned.listas_por_curso[norm];
        form.tomada = true;
        form.pendiente_sync = true;
        form.registrado_nombre = 'En cola sin Wi-Fi ⏳';
        let pres = 0;
        let aus = 0;
        (form.alumnos || []).forEach((a) => {
          a.ausente = ausSet.has(a.id);
          if (a.ausente) aus++; else pres++;
        });
        form.presentes = pres;
        form.ausentes = aus;
        form.matricula_total = (form.alumnos || []).length;
        form.porcentaje = form.matricula_total > 0 ? Math.round((pres / form.matricula_total) * 1000) / 10 : 0;
      }

      const cRow = (cloned.cursos || []).find((c) => normalizarCursoClave(c.curso_normalizado || c.curso) === norm);
      if (cRow) {
        cRow.tomada = true;
        cRow.pendiente_sync = true;
        cRow.ausentes = ausSet.size;
        cRow.presentes = Math.max(0, (cRow.matricula_total || 0) - cRow.ausentes);
        cRow.porcentaje = (cRow.matricula_total || 0) > 0
          ? Math.round((cRow.presentes / cRow.matricula_total) * 1000) / 10
          : 0;
      }
    });

    if (Array.isArray(cloned.cursos)) {
      cloned.cursos_tomados = cloned.cursos.filter((c) => c.tomada).length;
    }
    return cloned;
  }

  async function obtenerPendientesAsistenciaMap(fechaObjetivo = null) {
    const cola = await obtenerCola();
    const mapa = {};
    cola.forEach((op) => {
      if (op.tipo === 'asistencia_guardar' && op.estado !== 'error_permanente' && op.payload) {
        if (!fechaObjetivo || op.payload.fecha === fechaObjetivo) {
          mapa[normalizarCursoClave(op.payload.curso)] = true;
        }
      }
    });
    return mapa;
  }

  // -------------------------------------------------------------
  // Conectividad Real + Sincronización con Lock entre Pestañas
  // -------------------------------------------------------------
  async function verificarConectividadReal() {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setOnlineState(false);
      return false;
    }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
    try {
      const res = await nativeFetch(`/api/ping?format=text&_t=${Date.now()}`, {
        method: 'GET',
        cache: 'no-store',
        headers: { 'X-CCG-Sync-Internal': '1' },
        signal: ctrl ? ctrl.signal : undefined
      });
      if (timer) clearTimeout(timer);
      const ok = Boolean(res && res.ok);
      setOnlineState(ok);
      return ok;
    } catch (_) {
      if (timer) clearTimeout(timer);
      setOnlineState(false);
      return false;
    }
  }

  function setOnlineState(nuevoEstado) {
    const cambio = onlineReal !== Boolean(nuevoEstado);
    onlineReal = Boolean(nuevoEstado);
    if (cambio) {
      actualizarUIEstado();
      if (bc) {
        try { bc.postMessage({ type: 'STATUS_UPDATED', online: onlineReal }); } catch (_) {}
      }
      if (onlineReal) {
        sincronizarAhora(false);
      }
    }
  }

  function adquirirLockSincronizacion() {
    try {
      const now = Date.now();
      const lockUntil = parseInt(global.localStorage.getItem(LOCK_KEY) || '0', 10);
      if (lockUntil > now) return false;
      global.localStorage.setItem(LOCK_KEY, String(now + 15000));
      return true;
    } catch (_) {
      return true;
    }
  }

  function liberarLockSincronizacion() {
    try {
      global.localStorage.removeItem(LOCK_KEY);
    } catch (_) {}
  }

  async function sincronizarAhora(manual = false) {
    if (sincronizando) return { omitido: true };
    const cola = await obtenerCola();
    const pendientes = cola.filter((x) => x.estado !== 'error_permanente');
    if (pendientes.length === 0) {
      if (manual) await verificarConectividadReal();
      return { procesadas: 0, exitosas: 0, fallidas: 0 };
    }

    const hayRed = await verificarConectividadReal();
    if (!hayRed) {
      return { sinRed: true, procesadas: 0, pendientes: pendientes.length };
    }

    if (!adquirirLockSincronizacion()) {
      return { bloqueadoOtraPestana: true };
    }

    sincronizando = true;
    actualizarUIEstado();

    let exitosas = 0;
    let fallidas = 0;

    try {
      const estructuradas = pendientes.filter((op) => STRUCTURED_TYPES.has(op.tipo));
      const genericas = pendientes.filter((op) => !STRUCTURED_TYPES.has(op.tipo));

      // 1. Enviar operaciones estructuradas en lote idempotente (/api/sync/lote)
      if (estructuradas.length > 0) {
        const resLote = await nativeFetch('/api/sync/lote', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CCG-Sync-Internal': '1'
          },
          body: JSON.stringify({
            operaciones: estructuradas.map((op) => ({
              id_cliente: op.id_cliente,
              tipo: op.tipo,
              modulo: op.modulo,
              metodo: op.metodo,
              ruta: op.ruta,
              payload: op.payload,
              creado_en_cliente: op.creado_en_cliente
            }))
          })
        });

        if (resLote.status === 401) {
          throw new Error('Sesión expirada. Recarga e inicia sesión para sincronizar.');
        }
        if (!resLote.ok) {
          throw new Error(`HTTP ${resLote.status} al sincronizar lote.`);
        }

        const dataLote = await resLote.json();
        const resultados = Array.isArray(dataLote.resultados) ? dataLote.resultados : [];
        for (const r of resultados) {
          const orig = estructuradas.find((x) => x.id_cliente === r.id_cliente);
          if (!orig) continue;
          if (r.ok) {
            await eliminarOperacion(orig.id_cliente);
            exitosas++;
          } else if (r.permanente) {
            orig.estado = 'error_permanente';
            orig.ultimo_error = r.error || 'Error de validación en servidor';
            await putColaItem(orig);
            fallidas++;
          } else {
            orig.intentos = (orig.intentos || 0) + 1;
            orig.ultimo_error = r.error || 'Error temporal';
            await putColaItem(orig);
            fallidas++;
          }
        }
      }

      // 2. Reproducir operaciones HTTP genéricas en orden FIFO
      for (const op of genericas) {
        try {
          const isRaw = op.payload && op.payload._rawBody === true;
          const bodyStr = isRaw ? op.payload.raw : JSON.stringify(op.payload || {});
          const r = await nativeFetch(op.ruta, {
            method: op.metodo || 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-CCG-Sync-Internal': '1',
              'X-CCG-Idempotency-Key': op.id_cliente
            },
            body: (op.metodo === 'GET' || op.metodo === 'HEAD') ? undefined : bodyStr
          });

          if (r.status === 401) {
            throw new Error('Sesión expirada (401)');
          }
          if (r.status >= 500) {
            op.intentos = (op.intentos || 0) + 1;
            op.ultimo_error = `Error servidor HTTP ${r.status}`;
            await putColaItem(op);
            fallidas++;
            break;
          }
          if (!r.ok) {
            let errMsg = `HTTP ${r.status}`;
            try {
              const j = await r.json();
              if (j && j.error) errMsg = j.error;
            } catch (_) {}
            op.estado = 'error_permanente';
            op.ultimo_error = errMsg;
            await putColaItem(op);
            fallidas++;
          } else {
            await eliminarOperacion(op.id_cliente);
            exitosas++;
          }
        } catch (errNet) {
          op.intentos = (op.intentos || 0) + 1;
          op.ultimo_error = errNet.message || 'Sin conexión';
          await putColaItem(op);
          setOnlineState(false);
          break;
        }
      }

      if (exitosas > 0) {
        const detail = { exitosas, fallidas, manual };
        global.dispatchEvent(new CustomEvent('ccg-sync:synced', { detail }));
        if (bc) {
          try { bc.postMessage({ type: 'SYNC_DONE', detail }); } catch (_) {}
        }
      }
    } catch (err) {
      console.warn('[CCGSync] Error durante sincronización:', err.message);
    } finally {
      sincronizando = false;
      liberarLockSincronizacion();
      actualizarUIEstado();
    }

    return { exitosas, fallidas };
  }

  // -------------------------------------------------------------
  // Interceptor Resiliente de window.fetch para toda la Plataforma
  // -------------------------------------------------------------
  function extraerHeadersObj(init) {
    const out = {};
    if (!init || !init.headers) return out;
    if (typeof Headers !== 'undefined' && init.headers instanceof Headers) {
      init.headers.forEach((v, k) => { out[k.toLowerCase()] = v; });
    } else if (Array.isArray(init.headers)) {
      init.headers.forEach(([k, v]) => { out[String(k).toLowerCase()] = v; });
    } else if (typeof init.headers === 'object') {
      Object.keys(init.headers).forEach((k) => { out[k.toLowerCase()] = init.headers[k]; });
    }
    return out;
  }

  function inferirModuloDesdeRuta(pathname) {
    if (pathname.startsWith('/api/asistencia')) return 'Asistencia';
    if (pathname.startsWith('/api/planificacion')) return 'Planificación';
    if (pathname.startsWith('/api/evaluaciones')) return 'Evaluaciones';
    if (pathname.startsWith('/api/actividades')) return 'Actividades';
    if (pathname.startsWith('/api/calendario') || pathname.startsWith('/api/envios')) return 'Calendario';
    if (pathname.startsWith('/api/reservas') || pathname.startsWith('/api/recursos')) return 'Recursos';
    if (pathname.startsWith('/api/libro')) return 'Libro Digital';
    return 'Plataforma';
  }

  global.fetch = async function (input, init) {
    const urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
    const method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    const hdrs = extraerHeadersObj(init);

    let urlObj = null;
    try { urlObj = new URL(urlStr, global.location.origin); } catch (_) {}

    const esSameOriginApi = Boolean(urlObj && urlObj.origin === global.location.origin && urlObj.pathname.startsWith('/api/'));
    const esMutacion = method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE';
    const excluida = !esSameOriginApi ||
      !esMutacion ||
      hdrs['x-ccg-sync-internal'] === '1' ||
      hdrs['x-ccg-no-queue'] === '1' ||
      urlObj.pathname.startsWith('/api/ping') ||
      urlObj.pathname.startsWith('/api/auth/') ||
      urlObj.pathname.startsWith('/api/sync/') ||
      urlObj.pathname.startsWith('/api/sistema/') ||
      (init && typeof FormData !== 'undefined' && init.body instanceof FormData);

    if (excluida) {
      try {
        return await nativeFetch(input, init);
      } catch (err) {
        if (esSameOriginApi && (err && (err.name === 'TypeError' || err.name === 'AbortError'))) {
          setOnlineState(false);
        }
        throw err;
      }
    }

    const encolarGenericaOffline = async () => {
      let payloadObj = {};
      if (init && typeof init.body === 'string' && init.body.length > 0) {
        try { payloadObj = JSON.parse(init.body); } catch (_) { payloadObj = { _rawBody: true, raw: init.body }; }
      }
      const mod = inferirModuloDesdeRuta(urlObj.pathname);
      const item = await encolarOperacion({
        tipo: 'http_generico',
        modulo: mod,
        metodo: method,
        ruta: urlObj.pathname + urlObj.search,
        payload: payloadObj,
        etiqueta: `${mod}: ${method} ${urlObj.pathname.replace('/api/', '')}`
      });
      return new Response(JSON.stringify({
        ok: true,
        success: true,
        queued_offline: true,
        id_cliente: item.id_cliente,
        mensaje: 'Sin señal Wi-Fi: cambio guardado en cola local y se enviará al recuperar conexión.'
      }), {
        status: 202,
        headers: {
          'Content-Type': 'application/json',
          'X-CCG-Queued-Offline': '1'
        }
      });
    };

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setOnlineState(false);
      return await encolarGenericaOffline();
    }

    try {
      const res = await nativeFetch(input, init);
      if (res.status === 502 || res.status === 503 || res.status === 504) {
        setOnlineState(false);
        return await encolarGenericaOffline();
      }
      if (!onlineReal) setOnlineState(true);
      return res;
    } catch (err) {
      setOnlineState(false);
      return await encolarGenericaOffline();
    }
  };

  // -------------------------------------------------------------
  // Interfaz Ligera (Píldora de Estado y Modal de Cola) sin CDNs
  // -------------------------------------------------------------
  function debeMostrarWidgetFlotante() {
    try {
      return global.self === global.top || global.location.pathname === '/tomar-asistencia.html';
    } catch (_) {
      return true;
    }
  }

  function inyectarWidgetUI() {
    if (!debeMostrarWidgetFlotante()) return;
    if (document.getElementById('ccgSyncWidgetHost')) return;

    const host = document.createElement('div');
    host.id = 'ccgSyncWidgetHost';
    host.innerHTML = `
      <style>
        #ccgSyncPill {
          position: fixed;
          bottom: 10px;
          right: 12px;
          z-index: 1030;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 10px;
          border-radius: 999px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
          font-size: 11px;
          font-weight: 600;
          border: 1px solid rgba(15, 23, 42, 0.14);
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.14);
          cursor: pointer;
          user-select: none;
          opacity: 0.94;
          transition: all 0.2s ease;
        }
        #ccgSyncPill:hover { transform: translateY(-1px); opacity: 1; }
        #ccgSyncLabel {
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
          max-width: 220px;
          transition: max-width 0.2s ease, opacity 0.2s ease;
        }
        #ccgSyncPill.ccg-online-ok {
          background: rgba(236, 253, 245, 0.92);
          color: #065f46;
          border-color: rgba(110, 231, 183, 0.85);
          padding: 5px;
          gap: 0;
          opacity: 0.52;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.12);
        }
        #ccgSyncPill.ccg-online-ok #ccgSyncLabel {
          max-width: 0;
          opacity: 0;
        }
        #ccgSyncPill.ccg-online-ok:hover {
          padding: 5px 10px;
          gap: 6px;
          opacity: 0.96;
        }
        #ccgSyncPill.ccg-online-ok:hover #ccgSyncLabel {
          max-width: 160px;
          opacity: 1;
        }
        #ccgSyncPill.ccg-offline { background: #fef2f2; color: #991b1b; border-color: #fca5a5; }
        #ccgSyncPill.ccg-pending { background: #fffbeb; color: #92400e; border-color: #fcd34d; }
        #ccgSyncPill.ccg-syncing { background: #eff6ff; color: #1e40af; border-color: #93c5fd; }
        #ccgSyncDot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex-shrink: 0; }
        #ccgSyncModalOverlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.55);
          z-index: 2200;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 16px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        }
        #ccgSyncModalCard {
          background: #ffffff;
          color: #1e293b;
          border-radius: 14px;
          width: 100%;
          max-width: 520px;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
          overflow: hidden;
        }
        .ccg-sync-modal-head {
          padding: 14px 18px;
          background: #0f172a;
          color: #ffffff;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .ccg-sync-modal-body { padding: 14px 18px; overflow-y: auto; flex: 1; text-align: left; }
        .ccg-sync-modal-foot { padding: 12px 18px; border-top: 1px solid #e2e8f0; display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; background: #f8fafc; }
        .ccg-sync-btn { padding: 7px 14px; border-radius: 8px; border: 1px solid #cbd5e1; background: #ffffff; color: #1e293b; font-size: 13px; font-weight: 600; cursor: pointer; }
        .ccg-sync-btn-primary { background: #2563eb; color: #ffffff; border-color: #2563eb; }
        .ccg-sync-btn-danger { background: #fee2e2; color: #991b1b; border-color: #fca5a5; }
        .ccg-sync-item { border: 1px solid #e2e8f0; border-radius: 8px; padding: 9px 11px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; font-size: 13px; }
        @media print { #ccgSyncWidgetHost { display: none !important; } }
      </style>
      <div id="ccgSyncPill" class="ccg-online-ok" title="Estado de conexión y cola offline">
        <span id="ccgSyncDot" style="background:#10b981;"></span>
        <span id="ccgSyncLabel">En línea</span>
      </div>
      <div id="ccgSyncModalOverlay">
        <div id="ccgSyncModalCard">
          <div class="ccg-sync-modal-head">
            <strong style="font-size:15px;">📶 Sincronización y Cola Offline</strong>
            <button type="button" id="ccgSyncCloseBtn" style="background:transparent;border:none;color:#fff;font-size:20px;cursor:pointer;">&times;</button>
          </div>
          <div class="ccg-sync-modal-body">
            <div id="ccgSyncStatusBanner" style="padding:10px 12px;border-radius:8px;margin-bottom:12px;font-size:13px;font-weight:600;"></div>
            <div id="ccgSyncListContainer"></div>
          </div>
          <div class="ccg-sync-modal-foot">
            <button type="button" id="ccgSyncClearFailedBtn" class="ccg-sync-btn ccg-sync-btn-danger" style="display:none;">Descartar con error</button>
            <button type="button" id="ccgSyncNowBtn" class="ccg-sync-btn ccg-sync-btn-primary">Sincronizar ahora</button>
            <button type="button" id="ccgSyncDismissBtn" class="ccg-sync-btn">Cerrar</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(host);

    document.getElementById('ccgSyncPill').addEventListener('click', abrirInspectorCola);
    document.getElementById('ccgSyncCloseBtn').addEventListener('click', cerrarInspectorCola);
    document.getElementById('ccgSyncDismissBtn').addEventListener('click', cerrarInspectorCola);
    document.getElementById('ccgSyncModalOverlay').addEventListener('click', (e) => {
      if (e.target && e.target.id === 'ccgSyncModalOverlay') cerrarInspectorCola();
    });
    document.getElementById('ccgSyncNowBtn').addEventListener('click', async () => {
      const btn = document.getElementById('ccgSyncNowBtn');
      btn.disabled = true;
      btn.textContent = 'Sincronizando...';
      await sincronizarAhora(true);
      await renderInspectorCola();
      btn.disabled = false;
      btn.textContent = 'Sincronizar ahora';
    });
    document.getElementById('ccgSyncClearFailedBtn').addEventListener('click', async () => {
      await limpiarFallidas();
      await renderInspectorCola();
    });

    actualizarUIEstado();
  }

  async function actualizarUIEstado() {
    const pill = document.getElementById('ccgSyncPill');
    const dot = document.getElementById('ccgSyncDot');
    const lbl = document.getElementById('ccgSyncLabel');
    if (!pill || !dot || !lbl) return;

    const counts = await contarPendientes();
    pill.classList.remove('ccg-online-ok', 'ccg-offline', 'ccg-pending', 'ccg-syncing');

    if (sincronizando) {
      pill.classList.add('ccg-syncing');
      dot.style.background = '#2563eb';
      lbl.textContent = `Sincronizando (${counts.pendientes})...`;
    } else if (!onlineReal) {
      pill.classList.add('ccg-offline');
      dot.style.background = '#dc2626';
      lbl.textContent = counts.pendientes > 0
        ? `Sin Wi-Fi · ${counts.pendientes} en cola`
        : 'Sin señal Wi-Fi (modo offline)';
    } else if (counts.pendientes > 0 || counts.fallidas > 0) {
      pill.classList.add('ccg-pending');
      dot.style.background = '#d97706';
      lbl.textContent = counts.pendientes > 0
        ? `${counts.pendientes} pendiente(s) por enviar`
        : `${counts.fallidas} cambio(s) requieren revisión`;
    } else {
      pill.classList.add('ccg-online-ok');
      dot.style.background = '#10b981';
      lbl.textContent = 'En línea';
    }
  }

  function escapeLocal(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  async function renderInspectorCola() {
    const banner = document.getElementById('ccgSyncStatusBanner');
    const cont = document.getElementById('ccgSyncListContainer');
    const clearBtn = document.getElementById('ccgSyncClearFailedBtn');
    if (!banner || !cont) return;

    const cola = await obtenerCola();
    if (onlineReal) {
      banner.style.background = '#ecfdf5';
      banner.style.color = '#065f46';
      banner.textContent = `✓ Conexión activa con el servidor del colegio · ${cola.length} elemento(s) en cola local.`;
    } else {
      banner.style.background = '#fef2f2';
      banner.style.color = '#991b1b';
      banner.textContent = `⚠️ Sin señal Wi-Fi con el servidor · Los cambios se guardan aquí y se enviarán automáticamente al reconectar.`;
    }

    const hayFallidas = cola.some((x) => x.estado === 'error_permanente');
    if (clearBtn) clearBtn.style.display = hayFallidas ? 'inline-block' : 'none';

    if (cola.length === 0) {
      cont.innerHTML = '<div style="text-align:center;color:#64748b;padding:24px 8px;font-size:13px;">No hay cambios pendientes en la cola local.</div>';
      return;
    }

    cont.innerHTML = cola.map((op) => {
      const esErr = op.estado === 'error_permanente';
      const badge = esErr
        ? '<span style="background:#fee2e2;color:#991b1b;padding:2px 6px;border-radius:4px;font-size:11px;font-weight:700;">Error</span>'
        : '<span style="background:#fef3c7;color:#92400e;padding:2px 6px;border-radius:4px;font-size:11px;font-weight:700;">En cola</span>';
      return `
        <div class="ccg-sync-item">
          <div>
            <div style="font-weight:700;">${escapeLocal(op.etiqueta || op.tipo)} ${badge}</div>
            <div style="color:#64748b;font-size:11px;margin-top:2px;">Módulo: ${escapeLocal(op.modulo)} · Guardado: ${escapeLocal((op.creado_en_cliente || '').replace('T', ' '))}</div>
            ${op.ultimo_error ? `<div style="color:#b91c1c;font-size:11px;margin-top:3px;">${escapeLocal(op.ultimo_error)}</div>` : ''}
          </div>
          <button type="button" class="ccg-sync-btn" style="padding:3px 8px;font-size:11px;" data-del-id="${escapeLocal(op.id_cliente)}">Quitar</button>
        </div>
      `;
    }).join('');

    cont.querySelectorAll('button[data-del-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await eliminarOperacion(btn.getAttribute('data-del-id'));
        await renderInspectorCola();
      });
    });
  }

  async function abrirInspectorCola() {
    const ov = document.getElementById('ccgSyncModalOverlay');
    if (!ov) return;
    ov.style.display = 'flex';
    await renderInspectorCola();
  }

  function cerrarInspectorCola() {
    const ov = document.getElementById('ccgSyncModalOverlay');
    if (ov) ov.style.display = 'none';
  }

  // -------------------------------------------------------------
  // Arranque del Monitor y Service Worker
  // -------------------------------------------------------------
  function iniciarMonitor() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', inyectarWidgetUI);
    } else {
      inyectarWidgetUI();
    }

    global.addEventListener('online', () => {
      verificarConectividadReal();
    });
    global.addEventListener('offline', () => {
      setOnlineState(false);
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        verificarConectividadReal();
      }
    });

    if (!heartbeatTimer) {
      heartbeatTimer = setInterval(async () => {
        const c = await contarPendientes();
        if (!onlineReal || c.pendientes > 0) {
          await verificarConectividadReal();
        }
      }, 8000);
    }

    // Registrar Service Worker cuando el origen lo permita (HTTPS o localhost)
    try {
      if (
        typeof navigator !== 'undefined' &&
        'serviceWorker' in navigator &&
        (global.location.protocol === 'https:' ||
          global.location.hostname === 'localhost' ||
          global.location.hostname === '127.0.0.1')
      ) {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      }
    } catch (_) {}

    // Sincronizar al cargar si ya había cambios pendientes de una sesión previa
    setTimeout(async () => {
      const c = await contarPendientes();
      if (c.pendientes > 0) sincronizarAhora(false);
    }, 2000);
  }

  global.CCGSync = {
    isOnline: () => onlineReal,
    verificarConectividadReal,
    encolarOperacion,
    obtenerCola,
    contarPendientes,
    eliminarOperacion,
    limpiarFallidas,
    sincronizarAhora,
    guardarCache,
    leerCache,
    guardarPaqueteAsistencia,
    leerPaqueteAsistencia,
    obtenerPendientesAsistenciaMap,
    normalizarCursoClave,
    abrirInspectorCola
  };

  iniciarMonitor();
})(typeof window !== 'undefined' ? window : globalThis);
