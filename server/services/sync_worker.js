/**
 * Servicio General de Sincronización Offline e Impulsor de Tareas en Background
 * Gestiona:
 *  - Cola idempotente de operaciones offline recibidas desde clientes (sync_operaciones)
 *  - Cola persistente de trabajos en segundo plano con reintentos exponenciales (background_jobs)
 */

const crypto = require('crypto');
const asistenciaService = require('./asistencia');
const mailer = require('./mailer');
const auditoria = require('./auditoria');

const db = asistenciaService.getDb();

const queryGet = (sql, params = []) => new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
});

const queryAll = (sql, params = []) => new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows || [])));
});

const queryRun = (sql, params = []) => new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
        if (err) reject(err);
        else resolve({ lastID: this.lastID, changes: this.changes });
    });
});

// Registro extensible de handlers para background_jobs
const jobHandlers = new Map();
let tablasInicializadas = false;
let workerInterval = null;
let procesandoJobs = false;

const BACKOFF_SEGUNDOS = [15, 60, 180, 600, 1800];

function registrarHandler(tipo, fn) {
    if (!tipo || typeof fn !== 'function') {
        throw new Error('Se requiere tipo y función handler válida.');
    }
    jobHandlers.set(String(tipo), fn);
}

function inicializarTablasSync(callback) {
    db.serialize(() => {
        db.run(`CREATE TABLE IF NOT EXISTS sync_operaciones (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            id_cliente TEXT UNIQUE NOT NULL,
            usuario_email TEXT,
            usuario_nombre TEXT,
            modulo TEXT DEFAULT 'General',
            tipo TEXT,
            metodo TEXT,
            ruta TEXT,
            payload_json TEXT,
            estado TEXT DEFAULT 'completado',
            resultado_json TEXT,
            error TEXT,
            creado_en_cliente TEXT,
            procesado_en DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        db.run(`CREATE INDEX IF NOT EXISTS idx_sync_ops_user ON sync_operaciones(usuario_email, procesado_en)`);

        db.run(`CREATE TABLE IF NOT EXISTS background_jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tipo TEXT NOT NULL,
            modulo TEXT DEFAULT 'General',
            payload_json TEXT DEFAULT '{}',
            estado TEXT DEFAULT 'pendiente',
            intentos INTEGER DEFAULT 0,
            max_intentos INTEGER DEFAULT 5,
            proximo_intento DATETIME DEFAULT CURRENT_TIMESTAMP,
            ultimo_error TEXT,
            usuario_email TEXT,
            creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
            actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
            procesado_en DATETIME
        )`);

        db.run(`CREATE INDEX IF NOT EXISTS idx_bg_jobs_estado ON background_jobs(estado, proximo_intento)`);

        // Recuperar jobs que quedaron a medio procesar tras un reinicio del servidor
        db.run(`UPDATE background_jobs SET estado = 'pendiente', actualizado_en = CURRENT_TIMESTAMP WHERE estado = 'procesando'`, () => {
            tablasInicializadas = true;
            if (typeof callback === 'function') callback();
        });
    });
}

// Handlers nativos integrados
registrarHandler('asistencia_recalcular_resumen', async (payload) => {
    const { curso, fecha, tomada = 1, origen = 'background' } = payload || {};
    if (!curso || !fecha) throw new Error('Se requiere curso y fecha para recalcular resumen.');
    const cursoNorm = asistenciaService.normalizarCurso(curso);
    return await asistenciaService.recalcularResumenCursoFecha(cursoNorm, fecha, { tomada, origen });
});

registrarHandler('correo_procesar_cola', async () => {
    if (typeof mailer.procesarCola === 'function') {
        await mailer.procesarCola();
    }
    return { procesado: true };
});

registrarHandler('auditoria_diferida', async (payload) => {
    if (typeof auditoria.registrarAuditoria === 'function') {
        auditoria.registrarAuditoria(payload || {});
    }
    return { registrado: true };
});

registrarHandler('sync_limpieza_antigua', async (payload) => {
    const dias = parseInt((payload && payload.dias) || 30, 10) || 30;
    const r1 = await queryRun(
        `DELETE FROM background_jobs WHERE estado = 'completado' AND datetime(procesado_en) < datetime('now', '-' || ? || ' days')`,
        [dias]
    );
    const r2 = await queryRun(
        `DELETE FROM sync_operaciones WHERE estado = 'completado' AND datetime(procesado_en) < datetime('now', '-' || ? || ' days')`,
        [dias]
    );
    return { jobs_eliminados: r1.changes || 0, ops_eliminadas: r2.changes || 0 };
});

async function asegurarTablas() {
    if (!tablasInicializadas) {
        await new Promise((resolve) => inicializarTablasSync(resolve));
    }
}

async function encolarJob({ tipo, modulo = 'General', payload = {}, usuario = null, maxIntentos = 5 }) {
    await asegurarTablas();
    if (!tipo) throw new Error('El tipo de job es obligatorio.');
    const uEmail = (usuario && usuario.email) ? String(usuario.email).toLowerCase().trim() : null;
    const payloadStr = JSON.stringify(payload || {});

    const ins = await queryRun(
        `INSERT INTO background_jobs (tipo, modulo, payload_json, estado, intentos, max_intentos, proximo_intento, usuario_email)
         VALUES (?, ?, ?, 'pendiente', 0, ?, CURRENT_TIMESTAMP, ?)`,
        [String(tipo), String(modulo || 'General'), payloadStr, parseInt(maxIntentos, 10) || 5, uEmail]
    );

    setImmediate(() => {
        procesarJobsPendientes().catch((err) => {
            console.error('[SYNC WORKER] Error ejecutando ciclo inmediato:', err.message);
        });
    });

    return { id: ins.lastID, tipo, modulo, estado: 'pendiente' };
}

async function procesarJobsPendientes() {
    if (procesandoJobs) return { omitido: true, procesados: 0, completados: 0, reintentos: 0, fallidos: 0 };
    procesandoJobs = true;

    let procesados = 0;
    let completados = 0;
    let reintentos = 0;
    let fallidos = 0;

    try {
        await asegurarTablas();
        const pendientes = await queryAll(
            `SELECT * FROM background_jobs
             WHERE estado = 'pendiente' AND datetime(proximo_intento) <= datetime('now')
             ORDER BY id ASC
             LIMIT 10`
        );

        for (const job of pendientes) {
            procesados++;
            await queryRun(
                `UPDATE background_jobs SET estado = 'procesando', actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`,
                [job.id]
            );

            try {
                const handler = jobHandlers.get(job.tipo);
                if (!handler) {
                    throw new Error(`Handler no registrado para tipo de job '${job.tipo}'.`);
                }
                let payload = {};
                try { payload = JSON.parse(job.payload_json || '{}'); } catch (_) {}
                await handler(payload, job);

                await queryRun(
                    `UPDATE background_jobs
                     SET estado = 'completado', ultimo_error = NULL, procesado_en = CURRENT_TIMESTAMP, actualizado_en = CURRENT_TIMESTAMP
                     WHERE id = ?`,
                    [job.id]
                );
                completados++;
            } catch (err) {
                const nuevosIntentos = (job.intentos || 0) + 1;
                const maxInt = job.max_intentos || 5;
                if (nuevosIntentos >= maxInt) {
                    await queryRun(
                        `UPDATE background_jobs
                         SET estado = 'fallido', intentos = ?, ultimo_error = ?, actualizado_en = CURRENT_TIMESTAMP
                         WHERE id = ?`,
                        [nuevosIntentos, String(err.message || 'Error desconocido').slice(0, 800), job.id]
                    );
                    fallidos++;
                } else {
                    const segDelay = BACKOFF_SEGUNDOS[Math.min(nuevosIntentos - 1, BACKOFF_SEGUNDOS.length - 1)] || 60;
                    await queryRun(
                        `UPDATE background_jobs
                         SET estado = 'pendiente', intentos = ?, ultimo_error = ?,
                             proximo_intento = datetime('now', '+' || ? || ' seconds'),
                             actualizado_en = CURRENT_TIMESTAMP
                         WHERE id = ?`,
                        [nuevosIntentos, String(err.message || 'Error desconocido').slice(0, 800), segDelay, job.id]
                    );
                    reintentos++;
                }
            }
        }
    } finally {
        procesandoJobs = false;
    }

    return { omitido: false, procesados, completados, reintentos, fallidos };
}

function iniciarWorkerBackground() {
    if (workerInterval) return;
    console.log('[SYNC WORKER] Procesador general de tareas en background iniciado (cada 5s).');
    workerInterval = setInterval(() => {
        procesarJobsPendientes().catch((err) => {
            console.error('[SYNC WORKER] Error en ciclo periódico:', err.message);
        });
    }, 5000);
    if (typeof workerInterval.unref === 'function') workerInterval.unref();
}

function detenerWorkerBackground() {
    if (workerInterval) {
        clearInterval(workerInterval);
        workerInterval = null;
    }
}

async function procesarOperacionIndividual(op, user, perms, hoyChile) {
    const tipo = String(op.tipo || '').trim();
    const payload = op.payload || {};

    if (tipo === 'asistencia_guardar') {
        if (!perms.puedeTomarAsistencia) {
            const err = new Error('Acceso denegado: Solo Inspectoría o usuarios autorizados pueden registrar asistencia.');
            err.status = 403;
            throw err;
        }
        const curso = payload.curso;
        const fecha = payload.fecha ? String(payload.fecha).trim() : hoyChile;
        if (fecha > hoyChile) {
            const err = new Error(`No se puede registrar asistencia en una fecha futura (${fecha}).`);
            err.status = 400;
            throw err;
        }
        const creadoFechaCliente = op.creado_en_cliente ? String(op.creado_en_cliente).slice(0, 10) : '';
        const tomadoMismoDiaOffline = (creadoFechaCliente && creadoFechaCliente === fecha);
        if (fecha !== hoyChile && !perms.puedeEditarPasado && !tomadoMismoDiaOffline) {
            const err = new Error('No tienes permisos para modificar asistencia de una fecha distinta a hoy.');
            err.status = 403;
            throw err;
        }

        const registro = await asistenciaService.guardarAsistenciaCurso({
            curso,
            fecha,
            ausentesIds: Array.isArray(payload.ausentesIds) ? payload.ausentesIds : [],
            observacionesMap: payload.observacionesMap || {},
            usuario: user
        });

        await encolarJob({
            tipo: 'auditoria_diferida',
            modulo: 'Asistencia',
            payload: {
                usuario: user,
                modulo: 'Asistencia',
                accion: 'Sincronización Offline Asistencia',
                entidad: 'asistencia_diaria',
                entidad_id: `${fecha}_${registro.curso_normalizado}`,
                descripcion: `Asistencia sincronizada desde cola offline para ${registro.curso} (${fecha}).`,
                detalles: { id_cliente: op.id_cliente, creado_en_cliente: op.creado_en_cliente || null, registro }
            },
            usuario: user
        });

        return { success: true, registro };
    }

    if (tipo === 'asistencia_novedad') {
        if (!perms.puedeTomarAsistencia) {
            const err = new Error('Acceso denegado: No autorizado para reportar novedades.');
            err.status = 403;
            throw err;
        }
        const novedad = await asistenciaService.crearReporteNovedad({
            curso: payload.curso,
            fecha: payload.fecha || hoyChile,
            mensaje: payload.mensaje,
            usuario: user
        });
        await encolarJob({ tipo: 'correo_procesar_cola', modulo: 'Correos', payload: {}, usuario: user });
        return { success: true, novedad };
    }

    if (tipo === 'asistencia_toggle_celda') {
        if (!perms.esGestorAsistencia) {
            const err = new Error('Acceso denegado: Requiere perfil gestor de asistencia.');
            err.status = 403;
            throw err;
        }
        const fecha = String(payload.fecha || '').trim();
        if (!payload.estudianteId || !fecha) {
            const err = new Error('Se requiere estudianteId y fecha.');
            err.status = 400;
            throw err;
        }
        if (fecha > hoyChile) {
            const err = new Error(`No se puede registrar asistencia en una fecha futura (${fecha}).`);
            err.status = 400;
            throw err;
        }
        const registro = await asistenciaService.toggleCeldaAsistencia({
            estudianteId: parseInt(payload.estudianteId, 10),
            fecha,
            ausente: Boolean(payload.ausente),
            observacion: payload.observacion || '',
            usuario: user
        });
        return { success: true, registro };
    }

    if (tipo === 'asistencia_anular_dia') {
        if (!perms.esGestorAsistencia) {
            const err = new Error('Acceso denegado: Requiere perfil gestor de asistencia.');
            err.status = 403;
            throw err;
        }
        const resultado = await asistenciaService.eliminarAsistenciaCursoFecha({
            curso: payload.curso,
            fecha: String(payload.fecha || '').trim(),
            usuario: user
        });
        return { success: true, resultado };
    }

    const err = new Error(`Tipo de operación offline no soportado en lote: '${tipo}'.`);
    err.status = 400;
    throw err;
}

async function procesarLoteOperaciones(operaciones = [], user = null) {
    await asegurarTablas();
    if (!Array.isArray(operaciones)) {
        throw new Error('Se esperaba un arreglo de operaciones.');
    }

    const perms = await asistenciaService.evaluarPermisosAsistencia(user);
    const { fecha: hoyChile } = asistenciaService.obtenerFechaHoraChile();
    const uEmail = (user && user.email) ? String(user.email).toLowerCase().trim() : null;
    const uNombre = (user && user.nombre) ? String(user.nombre) : (uEmail ? uEmail.split('@')[0] : null);

    const resultados = [];
    let exitosas = 0;
    let duplicadas = 0;
    let fallidas = 0;

    for (const rawOp of operaciones) {
        const op = rawOp || {};
        const idCliente = String(op.id_cliente || crypto.randomUUID()).trim();
        const modulo = String(op.modulo || 'General');
        const tipo = String(op.tipo || 'desconocido');

        try {
            const previa = await queryGet(
                `SELECT estado, resultado_json FROM sync_operaciones WHERE id_cliente = ?`,
                [idCliente]
            );
            if (previa && previa.estado === 'completado') {
                let resPrev = {};
                try { resPrev = JSON.parse(previa.resultado_json || '{}'); } catch (_) {}
                duplicadas++;
                resultados.push({
                    id_cliente: idCliente,
                    tipo,
                    ok: true,
                    duplicado: true,
                    resultado: resPrev
                });
                continue;
            }

            const resultado = await procesarOperacionIndividual({ ...op, id_cliente: idCliente }, user, perms, hoyChile);

            await queryRun(
                `INSERT INTO sync_operaciones (id_cliente, usuario_email, usuario_nombre, modulo, tipo, metodo, ruta, payload_json, estado, resultado_json, error, creado_en_cliente, procesado_en)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'completado', ?, NULL, ?, CURRENT_TIMESTAMP)
                 ON CONFLICT(id_cliente) DO UPDATE SET
                    estado = 'completado',
                    resultado_json = excluded.resultado_json,
                    error = NULL,
                    procesado_en = CURRENT_TIMESTAMP`,
                [
                    idCliente,
                    uEmail,
                    uNombre,
                    modulo,
                    tipo,
                    op.metodo || 'POST',
                    op.ruta || '/api/sync/lote',
                    JSON.stringify(op.payload || {}),
                    JSON.stringify(resultado),
                    op.creado_en_cliente || null
                ]
            );

            exitosas++;
            resultados.push({
                id_cliente: idCliente,
                tipo,
                ok: true,
                duplicado: false,
                resultado
            });
        } catch (err) {
            fallidas++;
            const msg = err.message || 'Error procesando operación.';
            const status = err.status || 400;
            await queryRun(
                `INSERT INTO sync_operaciones (id_cliente, usuario_email, usuario_nombre, modulo, tipo, metodo, ruta, payload_json, estado, resultado_json, error, creado_en_cliente, procesado_en)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'fallido', NULL, ?, ?, CURRENT_TIMESTAMP)
                 ON CONFLICT(id_cliente) DO UPDATE SET
                    estado = 'fallido',
                    error = excluded.error,
                    procesado_en = CURRENT_TIMESTAMP`,
                [
                    idCliente,
                    uEmail,
                    uNombre,
                    modulo,
                    tipo,
                    op.metodo || 'POST',
                    op.ruta || '/api/sync/lote',
                    JSON.stringify(op.payload || {}),
                    msg,
                    op.creado_en_cliente || null
                ]
            ).catch(() => {});

            resultados.push({
                id_cliente: idCliente,
                tipo,
                ok: false,
                status,
                permanente: status >= 400 && status < 500,
                error: msg
            });
        }
    }

    return {
        success: true,
        procesadas: operaciones.length,
        exitosas,
        duplicadas,
        fallidas,
        resultados
    };
}

async function obtenerEstadoBackground() {
    await asegurarTablas();
    const counts = await queryAll(
        `SELECT estado, COUNT(*) AS total FROM background_jobs GROUP BY estado`
    );
    const mapa = { pendiente: 0, procesando: 0, completado: 0, fallido: 0 };
    counts.forEach(c => { mapa[c.estado] = c.total; });

    const opsHoy = await queryGet(
        `SELECT COUNT(*) AS total FROM sync_operaciones WHERE date(procesado_en) = date('now') AND estado = 'completado'`
    );

    return {
        worker_activo: Boolean(workerInterval),
        procesando_ahora: procesandoJobs,
        jobs: mapa,
        sincronizaciones_hoy: opsHoy ? opsHoy.total : 0
    };
}

async function listarJobs({ estado = null, limit = 50 } = {}) {
    await asegurarTablas();
    let sql = `SELECT * FROM background_jobs`;
    const params = [];
    if (estado && estado !== 'todos') {
        sql += ` WHERE estado = ?`;
        params.push(estado);
    }
    sql += ` ORDER BY id DESC LIMIT ?`;
    params.push(parseInt(limit, 10) || 50);
    return await queryAll(sql, params);
}

async function reintentarJob(id) {
    await asegurarTablas();
    const res = await queryRun(
        `UPDATE background_jobs
         SET estado = 'pendiente', proximo_intento = CURRENT_TIMESTAMP, ultimo_error = NULL, actualizado_en = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [parseInt(id, 10)]
    );
    if (res.changes === 0) throw new Error('Job no encontrado.');
    setImmediate(() => {
        procesarJobsPendientes().catch(() => {});
    });
    return await queryGet(`SELECT * FROM background_jobs WHERE id = ?`, [parseInt(id, 10)]);
}

module.exports = {
    getDb: () => db,
    inicializarTablasSync,
    registrarHandler,
    encolarJob,
    procesarJobsPendientes,
    iniciarWorkerBackground,
    detenerWorkerBackground,
    procesarLoteOperaciones,
    obtenerEstadoBackground,
    listarJobs,
    reintentarJob
};
