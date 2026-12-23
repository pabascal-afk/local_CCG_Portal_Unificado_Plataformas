const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const auditoria = require('./auditoria');
const mailer = require('./mailer');
const {
    clasificarFamiliaSemantica,
    inferirAlcanceEvento,
    humanizarEvento,
    obtenerRangoSemanaIso,
    expandirFechasEvento,
    stripAccents
} = require('./calendario_normalizer');

const DEFAULT_DB_PATH = path.join(__dirname, '..', 'db', 'colegio.db');

function openDb(dbPath = DEFAULT_DB_PATH) {
    return new sqlite3.Database(dbPath);
}

function queryAll(db, sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows || [])));
    });
}

function queryGet(db, sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row || null)));
    });
}

function queryRun(db, sql, params = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
}

function toIsoDate(raw) {
    const s = String(raw || '').trim().split(/[ T]/)[0];
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)) {
        const p = s.split('/').map(Number);
        const esUS = String(raw).includes('12:00:00') || p[1] > 12;
        const mo = esUS ? p[0] : p[1];
        const d = esUS ? p[1] : p[0];
        return `${p[2]}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
    return s;
}

function isoToDMY(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}

function shiftIsoDate(iso, diffDays) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || '')) || !Number.isFinite(diffDays)) return iso;
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + diffDays));
    return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

function diffDaysIso(fromIso, toIso) {
    const a = new Date(fromIso + 'T12:00:00Z');
    const b = new Date(toIso + 'T12:00:00Z');
    return Math.round((b - a) / 86400000);
}

async function inicializarIntegracionesDB(dbPath = DEFAULT_DB_PATH) {
    const db = openDb(dbPath);
    try {
        const alters = [
            'ALTER TABLE planificaciones_hitos ADD COLUMN evento_calendario_id INTEGER',
            'ALTER TABLE evaluaciones ADD COLUMN evento_calendario_id INTEGER',
            'ALTER TABLE actividades ADD COLUMN evento_calendario_id INTEGER',
            'ALTER TABLE asistencia_dias_especiales ADD COLUMN evento_calendario_id INTEGER'
        ];
        for (const sql of alters) {
            try { await queryRun(db, sql); } catch (_) {}
        }
        const indexes = [
            'CREATE INDEX IF NOT EXISTS idx_hitos_cal_ev ON planificaciones_hitos(evento_calendario_id)',
            'CREATE INDEX IF NOT EXISTS idx_eval_cal_ev ON evaluaciones(evento_calendario_id)',
            'CREATE INDEX IF NOT EXISTS idx_act_cal_ev ON actividades(evento_calendario_id)'
        ];
        for (const sql of indexes) {
            try { await queryRun(db, sql); } catch (_) {}
        }
    } finally {
        db.close();
    }
}

async function obtenerEstadoIntegracionesEventos(dbPath = DEFAULT_DB_PATH) {
    const db = openDb(dbPath);
    try {
        await inicializarIntegracionesDB(dbPath);
        const [eventosRows, hitosRows, evalsRows, actRows, asistRows, libroRow] = await Promise.all([
            queryAll(db, `SELECT id, fecha, titulo, categoria FROM eventos`),
            queryAll(db, `SELECT id, titulo, fecha_inicio, fecha_fin, evento_calendario_id FROM planificaciones_hitos WHERE evento_calendario_id IS NOT NULL`).catch(() => []),
            queryAll(db, `SELECT evento_calendario_id, COUNT(*) as c FROM evaluaciones WHERE evento_calendario_id IS NOT NULL GROUP BY evento_calendario_id`).catch(() => []),
            queryAll(db, `SELECT id, estado, evento_calendario_id FROM actividades WHERE evento_calendario_id IS NOT NULL`).catch(() => []),
            queryAll(db, `SELECT fecha, tipo, evento_calendario_id FROM asistencia_dias_especiales`).catch(() => []),
            queryGet(db, `SELECT valor FROM libro_config WHERE clave = 'dias_excluidos'`).catch(() => null)
        ]);

        const hitosMap = {};
        hitosRows.forEach(h => {
            hitosMap[h.evento_calendario_id] = { id: h.id, titulo: h.titulo, fecha_inicio: h.fecha_inicio, fecha_fin: h.fecha_fin };
        });

        const evalsMap = {};
        evalsRows.forEach(e => { evalsMap[e.evento_calendario_id] = e.c; });

        const actMap = {};
        actRows.forEach(a => { actMap[a.evento_calendario_id] = { id: a.id, estado: a.estado || 'Pendiente' }; });

        const asistFechasSet = new Set(asistRows.map(a => a.fecha));
        const asistByEvent = new Set(asistRows.filter(a => a.evento_calendario_id).map(a => Number(a.evento_calendario_id)));

        let libroSet = new Set();
        try {
            const arr = JSON.parse((libroRow && libroRow.valor) || '[]');
            if (Array.isArray(arr)) libroSet = new Set(arr.map(x => String(x).trim()));
        } catch (_) {}

        const mapa = {};
        eventosRows.forEach(ev => {
            const fIso = toIsoDate(ev.fecha);
            const fDMY = isoToDMY(fIso);
            const hito = hitosMap[ev.id] || null;
            const evCount = evalsMap[ev.id] || 0;
            const act = actMap[ev.id] || null;
            const exclAsist = asistByEvent.has(ev.id) || (String(ev.categoria || '').toUpperCase() === 'FERIADO' && asistFechasSet.has(fIso));
            const exclLibro = fDMY ? libroSet.has(fDMY) : false;

            if (hito || evCount > 0 || act || exclAsist || exclLibro) {
                mapa[ev.id] = {
                    planificacionHitoId: hito ? hito.id : null,
                    planificacionTitulo: hito ? hito.titulo : null,
                    evaluacionesCount: evCount,
                    actividadId: act ? act.id : null,
                    actividadEstado: act ? act.estado : null,
                    diaExcluidoAsistencia: exclAsist,
                    diaExcluidoLibro: exclLibro
                };
            }
        });
        return mapa;
    } finally {
        db.close();
    }
}

function sugerirAsignaturasDesdeTitulo(titulo, categoria, catalogoAsig = []) {
    const t = stripAccents(`${titulo} ${categoria}`).toLowerCase();
    const matchCatalog = (keywords) => {
        return catalogoAsig.filter(a => {
            const an = stripAccents(a).toLowerCase();
            return keywords.some(k => an.includes(k));
        });
    };

    const sug = new Set();
    if (/\b(arte|artes|pintura|cultura|folclor|cueca|musica|teatro|artist)\b/i.test(t)) {
        matchCatalog(['artes', 'musica']).forEach(a => sug.add(a));
        if (/\b(teatro|dramat|lectura|poesia|libro)\b/i.test(t)) {
            matchCatalog(['lenguaje', 'lengua']).forEach(a => sug.add(a));
        }
    }
    if (/\b(libro|lectura|lector|debate|ortografia|literat)\b/i.test(t)) {
        matchCatalog(['lenguaje', 'lengua', 'filosofia']).forEach(a => sug.add(a));
    }
    if (/\b(ciencia|ciencias|stem|steam|innovacion|robot|salud|fisica|quimica|biologia|medioambiente|autismo)\b/i.test(t)) {
        matchCatalog(['ciencias', 'biologia', 'fisica', 'quimica', 'tecnologia', 'matematica']).forEach(a => sug.add(a));
    }
    if (/\b(ingles|english|spelling)\b/i.test(t)) {
        matchCatalog(['ingles']).forEach(a => sug.add(a));
    }
    if (/\b(matematica|matematicas|calculo|olimpiada)\b/i.test(t)) {
        matchCatalog(['matematica']).forEach(a => sug.add(a));
    }
    if (/\b(ciudadan|historia|derechos|ciberacoso|convivencia|vocacional|orientacion|diversidad|mujer)\b/i.test(t)) {
        matchCatalog(['historia', 'ciudadana', 'orientacion', 'vocacional']).forEach(a => sug.add(a));
    }
    if (/\b(actividad fisica|deporte|juego|juegos)\b/i.test(t)) {
        matchCatalog(['educacion fisica']).forEach(a => sug.add(a));
    }

    return Array.from(sug);
}

async function sugerirDatosHitoDesdeEvento(eventoId, dbPath = DEFAULT_DB_PATH) {
    const db = openDb(dbPath);
    try {
        const ev = await queryGet(db, `SELECT * FROM eventos WHERE id = ?`, [eventoId]);
        if (!ev) throw new Error('Evento de calendario no encontrado.');

        const [hitoExistente, asigRows] = await Promise.all([
            queryGet(db, `SELECT * FROM planificaciones_hitos WHERE evento_calendario_id = ?`, [eventoId]).catch(() => null),
            queryAll(db, `SELECT DISTINCT asignatura FROM horarios WHERE asignatura IS NOT NULL AND TRIM(asignatura) != '' ORDER BY asignatura`).catch(() => [])
        ]);

        const catalogoAsignaturas = asigRows.map(r => String(r.asignatura).trim());
        const fechaIso = toIsoDate(ev.fecha);
        const anio = parseInt(fechaIso.slice(0, 4), 10) || 2026;
        const fechasExp = expandirFechasEvento(fechaIso, ev.titulo);
        const fechaInicioExacta = fechasExp[0] || fechaIso;
        const fechaFinExacta = fechasExp[fechasExp.length - 1] || fechaIso;
        const semana = obtenerRangoSemanaIso(fechaIso) || { inicio: fechaInicioExacta, finViernes: fechaFinExacta };

        const sem = clasificarFamiliaSemantica(ev.categoria, ev.titulo);
        const alcance = inferirAlcanceEvento(ev.titulo, ev.categoria, ev.cursos || 'TODOS');
        const humano = humanizarEvento(ev.titulo, ev.categoria, alcance, {
            ubicacion: ev.ubicacion || '',
            observaciones: ev.observaciones || ''
        });

        const asignaturasSugeridas = sugerirAsignaturasDesdeTitulo(ev.titulo, ev.categoria, catalogoAsignaturas);
        const todasAsignaturas = asignaturasSugeridas.length === 0;

        let tipoHito = 'Efeméride Institucional';
        let icono = '🎭';
        if (sem.familia === 'evaluacion') {
            tipoHito = 'Evaluación Institucional';
            icono = '📝';
        } else if (sem.familia === 'pedagogico') {
            tipoHito = 'Hito Pedagógico';
            icono = '🎓';
        } else if (/semana/i.test(ev.titulo)) {
            tipoHito = 'Semana Temática';
            icono = '🌟';
        } else if (/feria|proyecto|stem/i.test(ev.titulo)) {
            tipoHito = 'Proyecto Interdisciplinario';
            icono = '🔬';
        }

        const lineamientosAuto = humano.observacionesEfectivas ||
            `Articular actividades pedagógicas vinculadas a "${humano.tituloHumano}" durante ${fechaInicioExacta === fechaFinExacta ? `el ${fechaInicioExacta}` : `el período ${fechaInicioExacta} al ${fechaFinExacta}`}.`;

        return {
            eventoId: ev.id,
            anio,
            hitoExistente: hitoExistente ? {
                ...hitoExistente,
                asignaturas: JSON.parse(hitoExistente.asignaturas || '[]'),
                cursos: JSON.parse(hitoExistente.cursos || '[]'),
                metodologias_sugeridas: JSON.parse(hitoExistente.metodologias_sugeridas || '[]'),
                recursos_enlaces: JSON.parse(hitoExistente.recursos_enlaces || '[]')
            } : null,
            sugerencia: {
                titulo: humano.tituloHumano,
                tipo: tipoHito,
                icono,
                color: sem.color,
                fecha_inicio: fechaInicioExacta,
                fecha_fin: fechaFinExacta,
                semana_inicio: semana.inicio,
                semana_fin: semana.finViernes,
                todas_asignaturas: todasAsignaturas ? 1 : 0,
                asignaturas: asignaturasSugeridas,
                todos_cursos: alcance.esGeneral ? 1 : 0,
                cursos: alcance.esGeneral ? [] : alcance.cursos,
                lineamientos: lineamientosAuto,
                recursos_enlaces: ev.link_pauta ? [ev.link_pauta] : []
            },
            catalogoAsignaturas
        };
    } finally {
        db.close();
    }
}

async function enviarAPlanificacionHito(eventoId, opciones = {}, usuario = {}, dbPath = DEFAULT_DB_PATH) {
    await inicializarIntegracionesDB(dbPath);
    const info = await sugerirDatosHitoDesdeEvento(eventoId, dbPath);
    const s = info.sugerencia;

    const titulo = String(opciones.titulo || s.titulo).trim();
    const fecha_inicio = opciones.fecha_inicio || s.fecha_inicio;
    const fecha_fin = opciones.fecha_fin || s.fecha_fin;
    const tipo = opciones.tipo || s.tipo;
    const icono = opciones.icono || s.icono;
    const color = opciones.color || s.color;
    const todas_asignaturas = opciones.todas_asignaturas !== undefined ? (opciones.todas_asignaturas ? 1 : 0) : s.todas_asignaturas;
    const asignaturas = Array.isArray(opciones.asignaturas) ? opciones.asignaturas : s.asignaturas;
    const todos_cursos = opciones.todos_cursos !== undefined ? (opciones.todos_cursos ? 1 : 0) : s.todos_cursos;
    const cursos = Array.isArray(opciones.cursos) ? opciones.cursos : s.cursos;
    const lineamientos = opciones.lineamientos !== undefined ? opciones.lineamientos : s.lineamientos;
    const metodologias = Array.isArray(opciones.metodologias_sugeridas) ? opciones.metodologias_sugeridas : [];
    const recursos = Array.isArray(opciones.recursos_enlaces) ? opciones.recursos_enlaces : s.recursos_enlaces;

    const db = openDb(dbPath);
    try {
        const existente = await queryGet(db, `SELECT id FROM planificaciones_hitos WHERE evento_calendario_id = ?`, [eventoId]);
        let hitoId;
        let accion;

        if (existente) {
            hitoId = existente.id;
            accion = 'actualizado';
            await queryRun(
                db,
                `UPDATE planificaciones_hitos SET
                    anio = ?, titulo = ?, tipo = ?, icono = ?, color = ?,
                    fecha_inicio = ?, fecha_fin = ?,
                    todas_asignaturas = ?, asignaturas = ?,
                    todos_cursos = ?, cursos = ?,
                    lineamientos = ?, metodologias_sugeridas = ?, recursos_enlaces = ?,
                    activo = 1, actualizado_en = CURRENT_TIMESTAMP
                 WHERE id = ?`,
                [
                    parseInt(fecha_inicio.slice(0, 4), 10) || info.anio,
                    titulo, tipo, icono, color,
                    fecha_inicio, fecha_fin,
                    todas_asignaturas, JSON.stringify(todas_asignaturas ? [] : asignaturas),
                    todos_cursos, JSON.stringify(todos_cursos ? [] : cursos),
                    lineamientos, JSON.stringify(metodologias), JSON.stringify(recursos),
                    hitoId
                ]
            );
        } else {
            accion = 'creado';
            const res = await queryRun(
                db,
                `INSERT INTO planificaciones_hitos (
                    anio, titulo, tipo, icono, color, fecha_inicio, fecha_fin,
                    todas_asignaturas, asignaturas, todos_cursos, cursos, cursos_excluidos,
                    lineamientos, oas_sugeridos, metodologias_sugeridas, recursos_enlaces,
                    bloquear_edicion, activo, creado_por, evento_calendario_id
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, '[]', ?, ?, 0, 1, ?, ?)`,
                [
                    parseInt(fecha_inicio.slice(0, 4), 10) || info.anio,
                    titulo, tipo, icono, color,
                    fecha_inicio, fecha_fin,
                    todas_asignaturas, JSON.stringify(todas_asignaturas ? [] : asignaturas),
                    todos_cursos, JSON.stringify(todos_cursos ? [] : cursos),
                    lineamientos, JSON.stringify(metodologias), JSON.stringify(recursos),
                    usuario.email || usuario.nombre || 'admin',
                    eventoId
                ]
            );
            hitoId = res.lastID;
        }

        auditoria.registrarAuditoria({
            usuario,
            modulo: 'Calendario',
            accion: `Integrar a Planificación (${accion})`,
            nivel: 'info',
            entidad: 'planificaciones_hitos',
            entidad_id: String(hitoId),
            descripcion: `Hito "${titulo}" ${accion} en Planificación Curricular desde Calendario (Evento #${eventoId})`,
            detalles: { eventoId, hitoId, fecha_inicio, fecha_fin, todas_asignaturas, asignaturas, todos_cursos, cursos }
        });

        return { ok: true, hitoId, accion, titulo };
    } finally {
        db.close();
    }
}

async function enviarACalendarioPruebas(eventoId, opciones = {}, usuario = {}, dbPath = DEFAULT_DB_PATH) {
    await inicializarIntegracionesDB(dbPath);
    const db = openDb(dbPath);
    try {
        const ev = await queryGet(db, `SELECT * FROM eventos WHERE id = ?`, [eventoId]);
        if (!ev) throw new Error('Evento no encontrado.');

        const fechaIso = toIsoDate(ev.fecha);
        const alcance = inferirAlcanceEvento(ev.titulo, ev.categoria, ev.cursos || 'TODOS');
        const humano = humanizarEvento(ev.titulo, ev.categoria, alcance, { ubicacion: ev.ubicacion || '' });

        let cursosDestino = Array.isArray(opciones.cursos) && opciones.cursos.length > 0
            ? opciones.cursos
            : alcance.cursos;

        if (!cursosDestino || cursosDestino.length === 0) {
            const hRows = await queryAll(db, `SELECT DISTINCT curso FROM horarios WHERE curso IS NOT NULL AND TRIM(curso) != ''`);
            cursosDestino = hRows.map(r => String(r.curso).trim());
        }

        const asignatura = String(opciones.asignatura || humano.tituloHumano || ev.categoria).trim().toUpperCase();
        const tipo = String(opciones.tipo || ev.categoria || 'Evaluación Institucional').trim();
        const detalles = String(opciones.detalles || humano.observacionesEfectivas || `Sincronizado desde Calendario Académico (${ev.titulo})`).trim();
        const temario = String(opciones.temario || detalles).trim();
        const recurso = String(opciones.recurso || ev.ubicacion || '').trim();
        const profEmail = usuario.email || ev.creador_email || 'utp@colegio.edu';
        const profNombre = usuario.nombre || ev.responsable || 'UTP / Coordinación';

        await queryRun(db, `DELETE FROM evaluaciones WHERE evento_calendario_id = ?`, [eventoId]);

        for (const curso of cursosDestino) {
            const newId = 'cal_' + Math.random().toString(36).slice(2, 9);
            await queryRun(
                db,
                `INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario, link_doc, evento_calendario_id)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [newId, fechaIso, curso, asignatura, tipo, recurso, profEmail, profNombre, detalles, temario, ev.link_pauta || '', eventoId]
            );
        }

        auditoria.registrarAuditoria({
            usuario,
            modulo: 'Calendario',
            accion: 'Publicar en Calendario de Pruebas',
            nivel: 'info',
            entidad: 'evaluaciones',
            entidad_id: String(eventoId),
            descripcion: `Sincronizó "${humano.tituloHumano}" (${fechaIso}) hacia Calendario de Pruebas en ${cursosDestino.length} curso(s)`,
            detalles: { eventoId, fechaIso, asignatura, tipo, cursosCount: cursosDestino.length }
        });

        return { ok: true, count: cursosDestino.length, fecha: fechaIso, asignatura };
    } finally {
        db.close();
    }
}

async function sincronizarDiaSinClases(eventoId, { excluirAsistencia = true, excluirLibro = true } = {}, usuario = {}, dbPath = DEFAULT_DB_PATH) {
    await inicializarIntegracionesDB(dbPath);
    const db = openDb(dbPath);
    try {
        const ev = await queryGet(db, `SELECT * FROM eventos WHERE id = ?`, [eventoId]);
        if (!ev) throw new Error('Evento no encontrado.');

        const fechaIso = toIsoDate(ev.fecha);
        const fechas = expandirFechasEvento(fechaIso, ev.titulo);
        const humano = humanizarEvento(ev.titulo, ev.categoria);
        const desc = humano.tituloHumano || ev.titulo;

        let agregadosAsist = 0;
        let agregadosLibro = 0;

        if (excluirAsistencia) {
            for (const f of fechas) {
                const res = await queryRun(
                    db,
                    `INSERT INTO asistencia_dias_especiales (fecha, tipo, descripcion, origen, evento_calendario_id)
                     VALUES (?, 'FERIADO', ?, 'calendario_eventos', ?)
                     ON CONFLICT(fecha) DO UPDATE SET descripcion = excluded.descripcion, evento_calendario_id = excluded.evento_calendario_id`,
                    [f, desc, eventoId]
                );
                if (res.changes > 0) agregadosAsist++;
            }
        }

        if (excluirLibro) {
            const row = await queryGet(db, `SELECT valor FROM libro_config WHERE clave = 'dias_excluidos'`);
            let lista = [];
            try { lista = JSON.parse((row && row.valor) || '[]'); } catch (_) { lista = []; }
            if (!Array.isArray(lista)) lista = [];
            const set = new Set(lista.map(x => String(x).trim()));
            for (const f of fechas) {
                const dmy = isoToDMY(f);
                if (dmy && !set.has(dmy)) {
                    set.add(dmy);
                    agregadosLibro++;
                }
            }
            await queryRun(
                db,
                `INSERT INTO libro_config (clave, valor) VALUES ('dias_excluidos', ?)
                 ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor`,
                [JSON.stringify(Array.from(set))]
            );
        }

        auditoria.registrarAuditoria({
            usuario,
            modulo: 'Calendario',
            accion: 'Excluir Día Sin Clases',
            nivel: 'info',
            entidad: 'eventos',
            entidad_id: String(eventoId),
            descripcion: `Excluyó ${fechas.length} día(s) de "${desc}" en Asistencia (${agregadosAsist}) y Libro (${agregadosLibro})`,
            detalles: { eventoId, fechas, excluirAsistencia, excluirLibro }
        });

        return { ok: true, fechas, agregadosAsist, agregadosLibro };
    } finally {
        db.close();
    }
}

async function solicitarLogisticaActividad(eventoId, { bloques = '1', espacios = [], materiales = [], descripcion = '' } = {}, usuario = {}, dbPath = DEFAULT_DB_PATH) {
    await inicializarIntegracionesDB(dbPath);
    const db = openDb(dbPath);
    try {
        const ev = await queryGet(db, `SELECT * FROM eventos WHERE id = ?`, [eventoId]);
        if (!ev) throw new Error('Evento no encontrado.');
        if ((!espacios || espacios.length === 0) && (!materiales || materiales.length === 0)) {
            throw new Error('Selecciona al menos un espacio o material.');
        }

        const fechaIso = toIsoDate(ev.fecha);
        const solicitante = usuario.email || ev.creador_email || 'utp@colegio.edu';
        const actividadId = 'act_' + Math.random().toString(36).slice(2, 9);
        const bloquesVal = String(bloques || ev.bloques || '1').trim() || '1';
        const descVal = String(descripcion || ev.observaciones || `Logística vinculada al evento: ${ev.titulo}`).trim();

        await queryRun(
            db,
            `INSERT INTO actividades (id, titulo, descripcion, fecha, bloques, solicitante_email, estado, evento_calendario_id)
             VALUES (?, ?, ?, ?, ?, ?, 'Pendiente', ?)`,
            [actividadId, ev.titulo, descVal, fechaIso, bloquesVal, solicitante, eventoId]
        );

        let reqsCreadas = 0;
        for (const espId of (espacios || [])) {
            const espacio = await queryGet(db, `SELECT nombre, responsable FROM recursos_config WHERE id = ?`, [espId]);
            if (espacio) {
                const reqId = Math.random().toString(36).slice(2, 11);
                const token = Math.random().toString(36).slice(2, 15);
                await queryRun(
                    db,
                    `INSERT INTO actividades_req (id, actividad_id, tipo, recurso_id, responsable_email, token) VALUES (?, ?, 'ESPACIO', ?, ?, ?)`,
                    [reqId, actividadId, espId, espacio.responsable, token]
                );
                reqsCreadas++;
                try {
                    mailer.enviarConPlantilla({
                        clave: 'actividad_solicitud_recurso',
                        variables: {
                            responsable_email: espacio.responsable,
                            solicitante_email: solicitante,
                            titulo: ev.titulo,
                            fecha: fechaIso,
                            bloques: bloquesVal,
                            item_detalle: `Espacio: ${espacio.nombre}`
                        },
                        destinatario: espacio.responsable,
                        modulo: 'Actividades'
                    }).catch(() => {});
                } catch (_) {}
            }
        }

        for (const mat of (materiales || [])) {
            const material = await queryGet(db, `SELECT nombre, responsable FROM config_materiales WHERE id = ?`, [mat.id]);
            if (material) {
                const reqId = Math.random().toString(36).slice(2, 11);
                const token = Math.random().toString(36).slice(2, 15);
                const cant = parseInt(mat.cantidad, 10) || 1;
                await queryRun(
                    db,
                    `INSERT INTO actividades_req (id, actividad_id, tipo, recurso_id, cantidad, responsable_email, token) VALUES (?, ?, 'MATERIAL', ?, ?, ?, ?)`,
                    [reqId, actividadId, mat.id, cant, material.responsable, token]
                );
                reqsCreadas++;
            }
        }

        auditoria.registrarAuditoria({
            usuario,
            modulo: 'Calendario',
            accion: 'Solicitar Logística desde Calendario',
            nivel: 'info',
            entidad: 'actividades',
            entidad_id: actividadId,
            descripcion: `Solicitó logística (${reqsCreadas} ítems) para "${ev.titulo}" (${fechaIso})`,
            detalles: { eventoId, actividadId, espacios, materiales }
        });

        return { ok: true, actividadId, reqsCreadas };
    } finally {
        db.close();
    }
}

async function publicarEnMuroAvisos(eventoId, { titulo, mensaje, importancia = 'Normal' } = {}, usuario = {}, dbPath = DEFAULT_DB_PATH) {
    const db = openDb(dbPath);
    try {
        const ev = await queryGet(db, `SELECT * FROM eventos WHERE id = ?`, [eventoId]);
        if (!ev) throw new Error('Evento no encontrado.');

        const humano = humanizarEvento(ev.titulo, ev.categoria);
        const titFinal = String(titulo || humano.tituloHumano || ev.titulo).trim();
        const msgFinal = String(mensaje || `Programado para el ${toIsoDate(ev.fecha)}. ${humano.observacionesEfectivas || ''}`).trim();
        const autor = (usuario && (usuario.nombre || usuario.email)) || 'Coordinación';

        const res = await queryRun(
            db,
            `INSERT INTO avisos_muro (titulo, mensaje, autor, importancia) VALUES (?, ?, ?, ?)`,
            [titFinal, msgFinal, autor, importancia === 'Alta' ? 'Alta' : 'Normal']
        );

        auditoria.registrarAuditoria({
            usuario,
            modulo: 'Calendario',
            accion: 'Publicar en Muro de Avisos',
            nivel: 'info',
            entidad: 'avisos_muro',
            entidad_id: String(res.lastID),
            descripcion: `Publicó aviso en Inicio desde Calendario: "${titFinal}"`,
            detalles: { eventoId, avisoId: res.lastID, importancia }
        });

        return { ok: true, avisoId: res.lastID };
    } finally {
        db.close();
    }
}

async function propagarCambioFechaIntegraciones(eventoId, fechaAnterior, nuevaFecha, usuario = {}, dbPath = DEFAULT_DB_PATH) {
    await inicializarIntegracionesDB(dbPath);
    const diff = diffDaysIso(fechaAnterior, nuevaFecha);
    const db = openDb(dbPath);
    const actualizados = [];
    try {
        // 1. Planificaciones Hitos
        const hitos = await queryAll(db, `SELECT id, fecha_inicio, fecha_fin FROM planificaciones_hitos WHERE evento_calendario_id = ?`, [eventoId]).catch(() => []);
        for (const h of hitos) {
            const ni = shiftIsoDate(h.fecha_inicio, diff);
            const nf = shiftIsoDate(h.fecha_fin, diff);
            await queryRun(db, `UPDATE planificaciones_hitos SET fecha_inicio = ?, fecha_fin = ?, anio = ?, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`,
                [ni, nf, parseInt(ni.slice(0, 4), 10) || 2026, h.id]);
            actualizados.push('Planificación Curricular');
        }

        // 2. Evaluaciones
        const evalRes = await queryRun(db, `UPDATE evaluaciones SET fecha = ? WHERE evento_calendario_id = ?`, [nuevaFecha, eventoId]).catch(() => ({ changes: 0 }));
        if (evalRes.changes > 0) actualizados.push(`Calendario de Pruebas (${evalRes.changes})`);

        // 3. Actividades
        const actRes = await queryRun(db, `UPDATE actividades SET fecha = ? WHERE evento_calendario_id = ?`, [nuevaFecha, eventoId]).catch(() => ({ changes: 0 }));
        if (actRes.changes > 0) actualizados.push('Actividades');

        // 4. Asistencia días especiales + Libro
        const asistRows = await queryAll(db, `SELECT id, fecha FROM asistencia_dias_especiales WHERE evento_calendario_id = ?`, [eventoId]).catch(() => []);
        if (asistRows.length > 0) {
            const oldDMYs = new Set();
            const newDMYs = [];
            for (const ar of asistRows) {
                const shifted = shiftIsoDate(ar.fecha, diff);
                oldDMYs.add(isoToDMY(ar.fecha));
                newDMYs.push(isoToDMY(shifted));
                await queryRun(db, `UPDATE asistencia_dias_especiales SET fecha = ? WHERE id = ?`, [shifted, ar.id]);
            }
            const libroRow = await queryGet(db, `SELECT valor FROM libro_config WHERE clave = 'dias_excluidos'`);
            if (libroRow && libroRow.valor) {
                try {
                    const arr = JSON.parse(libroRow.valor).filter(x => !oldDMYs.has(String(x).trim()));
                    newDMYs.forEach(d => { if (d && !arr.includes(d)) arr.push(d); });
                    await queryRun(db, `UPDATE libro_config SET valor = ? WHERE clave = 'dias_excluidos'`, [JSON.stringify(arr)]);
                } catch (_) {}
            }
            actualizados.push('Asistencia/Libro');
        }

        return { ok: true, actualizados: Array.from(new Set(actualizados)) };
    } finally {
        db.close();
    }
}

module.exports = {
    inicializarIntegracionesDB,
    obtenerEstadoIntegracionesEventos,
    sugerirDatosHitoDesdeEvento,
    enviarAPlanificacionHito,
    enviarACalendarioPruebas,
    sincronizarDiaSinClases,
    solicitarLogisticaActividad,
    publicarEnMuroAvisos,
    propagarCambioFechaIntegraciones
};
