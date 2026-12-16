/**
 * Servicio: Control de Pendientes y Habilitación Estudiantil
 * Plataforma Unificada - Colegio Cerro Grande
 *
 * - Fuente única de estudiantes: `asistencia_estudiantes` (módulo de Asistencia).
 * - Privacidad estricta por área:
 *   * Administradores y Directivos ven y gestionan todas las áreas.
 *   * Cada rol/coordinador solo ve, edita, consulta historial y exporta sus áreas asignadas.
 *   * Usuarios sin áreas asignadas (ej. Profesor) no tienen acceso al módulo (HTTP 403).
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'db', 'colegio.db');
let db = null;

function getDb() {
    if (!db) {
        db = new sqlite3.Database(dbPath);
        db.configure('busyTimeout', 5000);
    }
    return db;
}

function dbRun(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().run(sql, params, function (err) {
            if (err) reject(err);
            else resolve({ lastID: this.lastID, changes: this.changes });
        });
    });
}

function dbGet(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

function dbAll(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function normalizarTexto(str) {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
}

function crearClave(str) {
    return normalizarTexto(str)
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 60) || ('campo_' + Date.now());
}

function safeJsonParse(str, fallback) {
    if (Array.isArray(str) || (str && typeof str === 'object')) return str;
    try {
        return JSON.parse(str || '');
    } catch (e) {
        return fallback;
    }
}

// ============================================================================
// CONFIGURACIÓN ESTÁNDAR PRECONFIGURADA (SEED)
// ============================================================================
const AREAS_ESTANDAR = [
    {
        clave: 'convivencia',
        nombre: 'Convivencia Escolar',
        descripcion: 'Compromisos de convivencia, entrevistas y seguimiento formativo.',
        color: '#dc2626',
        icono: 'bi-shield-check',
        roles_permitidos: ['Administrador', 'Directivo General', 'Convivencia Escolar'],
        orden: 1
    },
    {
        clave: 'finanzas',
        nombre: 'Finanzas y Cobranza',
        descripcion: 'Mensualidades, matrícula, becas y convenios de pago.',
        color: '#059669',
        icono: 'bi-cash-coin',
        roles_permitidos: ['Administrador', 'Directivo General', 'Finanzas'],
        orden: 2
    },
    {
        clave: 'biblioteca',
        nombre: 'Biblioteca / CRA',
        descripcion: 'Devolución de libros, textos escolares y equipamiento tecnológico.',
        color: '#7c3aed',
        icono: 'bi-book-half',
        roles_permitidos: ['Administrador', 'Directivo General', 'Biblioteca'],
        orden: 3
    },
    {
        clave: 'secretaria',
        nombre: 'Secretaría y Admisión',
        descripcion: 'Documentación oficial, ficha de matrícula, nacionalidad y certificados.',
        color: '#2563eb',
        icono: 'bi-folder-check',
        roles_permitidos: ['Administrador', 'Directivo General', 'Secretaría'],
        orden: 4
    },
    {
        clave: 'utp',
        nombre: 'Coordinación Pedagógica / UTP',
        descripcion: 'Cierre de evaluaciones pendientes y compromisos académicos.',
        color: '#d97706',
        icono: 'bi-mortarboard',
        roles_permitidos: ['Administrador', 'Directivo General', 'Coordinación Pedagógica'],
        orden: 5
    },
    {
        clave: 'inspectoria',
        nombre: 'Inspectoría General',
        descripcion: 'Justificaciones de inasistencia, atrasos y devolución de casilleros.',
        color: '#475569',
        icono: 'bi-person-badge',
        roles_permitidos: ['Administrador', 'Directivo General', 'Inspectoría'],
        orden: 6
    }
];

const CAMPOS_ESTANDAR = [
    {
        area_clave: 'convivencia',
        clave: 'firma_compromiso_convivencia',
        nombre: 'Firma de Compromiso de Convivencia',
        descripcion: 'Firma de apoderado y estudiante del compromiso anual de convivencia.',
        tipo: 'estado',
        es_bloqueante: 1,
        orden: 1
    },
    {
        area_clave: 'convivencia',
        clave: 'entrevista_apoderado_convivencia',
        nombre: 'Entrevista / Seguimiento Apoderado',
        descripcion: 'Asistencia a citación o cierre de plan de acompañamiento.',
        tipo: 'estado',
        es_bloqueante: 0,
        orden: 2
    },
    {
        area_clave: 'finanzas',
        clave: 'mensualidades_al_dia',
        nombre: 'Mensualidades al Día',
        descripcion: 'Sin cuotas pendientes o con convenio de pago regularizado.',
        tipo: 'estado',
        es_bloqueante: 1,
        orden: 3
    },
    {
        area_clave: 'finanzas',
        clave: 'pago_matricula',
        nombre: 'Pago de Matrícula',
        descripcion: 'Pago o acreditación de exención de matrícula del período.',
        tipo: 'estado',
        es_bloqueante: 1,
        orden: 4
    },
    {
        area_clave: 'finanzas',
        clave: 'documentacion_beca_convenio',
        nombre: 'Documentación de Beca / Convenio',
        descripcion: 'Entrega de respaldos para beca socioeconómica o convenio.',
        tipo: 'estado',
        es_bloqueante: 0,
        orden: 5
    },
    {
        area_clave: 'biblioteca',
        clave: 'devolucion_libros_cra',
        nombre: 'Devolución de Libros y Textos CRA',
        descripcion: 'Sin préstamos pendientes en Biblioteca / CRA.',
        tipo: 'estado',
        es_bloqueante: 1,
        orden: 6
    },
    {
        area_clave: 'biblioteca',
        clave: 'devolucion_equipamiento',
        nombre: 'Devolución de Equipamiento / Tablets',
        descripcion: 'Devolución de tablets, calculadoras o material prestado.',
        tipo: 'estado',
        es_bloqueante: 0,
        orden: 7
    },
    {
        area_clave: 'secretaria',
        clave: 'ficha_matricula_actualizada',
        nombre: 'Ficha de Matrícula y Datos Actualizados',
        descripcion: 'Datos de contacto, emergencia y apoderado actualizados.',
        tipo: 'checkbox',
        es_bloqueante: 1,
        orden: 8
    },
    {
        area_clave: 'secretaria',
        clave: 'documentos_nacionalidad_actualizados',
        nombre: 'Documentos de Nacionalidad / Identidad Actualizados',
        descripcion: 'Cédula de identidad, IPE o pasaporte vigente entregado.',
        tipo: 'checkbox',
        es_bloqueante: 0,
        orden: 9
    },
    {
        area_clave: 'secretaria',
        clave: 'certificados_nacimiento_estudios',
        nombre: 'Certificado de Nacimiento / Estudios',
        descripcion: 'Documentación ministerial requerida en carpeta del estudiante.',
        tipo: 'checkbox',
        es_bloqueante: 1,
        orden: 10
    },
    {
        area_clave: 'secretaria',
        clave: 'autorizacion_imagen_salidas',
        nombre: 'Autorización de Uso de Imagen y Salidas',
        descripcion: 'Consentimiento firmado por apoderado titular.',
        tipo: 'checkbox',
        es_bloqueante: 0,
        orden: 11
    },
    {
        area_clave: 'utp',
        clave: 'evaluaciones_pendientes_cerradas',
        nombre: 'Evaluaciones Pendientes Cerradas',
        descripcion: 'Situación evaluativa regularizada antes del cierre.',
        tipo: 'estado',
        es_bloqueante: 1,
        orden: 12
    },
    {
        area_clave: 'utp',
        clave: 'firma_compromiso_academico',
        nombre: 'Firma de Compromiso Académico',
        descripcion: 'Compromiso de apoyo pedagógico o repitencia firmado.',
        tipo: 'estado',
        es_bloqueante: 0,
        orden: 13
    },
    {
        area_clave: 'inspectoria',
        clave: 'justificacion_inasistencias',
        nombre: 'Justificación de Inasistencias / Atrasos',
        descripcion: 'Certificados médicos o justificaciones pendientes regularizadas.',
        tipo: 'estado',
        es_bloqueante: 0,
        orden: 14
    }
];

const AGRUPACIONES_ESTANDAR = [
    {
        clave: 'pre_matricula',
        nombre: 'Pre-Matrícula',
        descripcion: 'Requisitos previos que deben estar al día para habilitar el proceso de matrícula.',
        color: '#2563eb',
        icono: 'bi-clipboard2-check',
        es_habilitacion: 1,
        orden: 1,
        campos_claves: [
            'mensualidades_al_dia',
            'firma_compromiso_convivencia',
            'devolucion_libros_cra',
            'evaluaciones_pendientes_cerradas',
            'documentos_nacionalidad_actualizados'
        ]
    },
    {
        clave: 'post_matricula',
        nombre: 'Post-Matrícula',
        descripcion: 'Documentación y pagos de cierre posteriores a la reserva de cupo.',
        color: '#0891b2',
        icono: 'bi-patch-check',
        es_habilitacion: 1,
        orden: 2,
        campos_claves: [
            'pago_matricula',
            'ficha_matricula_actualizada',
            'certificados_nacimiento_estudios',
            'autorizacion_imagen_salidas'
        ]
    },
    {
        clave: 'bloque_convivencia',
        nombre: 'Convivencia e Inspectoría',
        descripcion: 'Agrupación consolidada de checks de Convivencia Escolar e Inspectoría.',
        color: '#dc2626',
        icono: 'bi-shield-check',
        es_habilitacion: 0,
        orden: 3,
        campos_claves: [
            'firma_compromiso_convivencia',
            'entrevista_apoderado_convivencia',
            'justificacion_inasistencias'
        ]
    },
    {
        clave: 'bloque_finanzas',
        nombre: 'Finanzas',
        descripcion: 'Agrupación consolidada de obligaciones financieras, matrícula y convenios.',
        color: '#059669',
        icono: 'bi-wallet2',
        es_habilitacion: 1,
        orden: 4,
        campos_claves: [
            'mensualidades_al_dia',
            'pago_matricula',
            'documentacion_beca_convenio'
        ]
    },
    {
        clave: 'bloque_biblioteca',
        nombre: 'Biblioteca y Recursos',
        descripcion: 'Control de devolución de libros CRA y equipamiento escolar.',
        color: '#7c3aed',
        icono: 'bi-bookshelf',
        es_habilitacion: 0,
        orden: 5,
        campos_claves: [
            'devolucion_libros_cra',
            'devolucion_equipamiento'
        ]
    }
];

// ============================================================================
// CONTROL DE ACCESO ESTRICTO POR PRIVACIDAD
// ============================================================================
function esAdminODirectivo(user) {
    if (!user || user.esVisitanteInstitucional) return false;
    const rolNorm = normalizarTexto(user.rol);
    return rolNorm.includes('admin') || rolNorm.includes('directiv');
}

function usuarioTieneAccesoArea(user, area) {
    if (!user || user.esVisitanteInstitucional || !area) return false;
    if (esAdminODirectivo(user)) return true;

    // 1. Coincidencia exacta por correo de coordinador asignado al área
    const emailUser = String(user.email || '').toLowerCase().trim();
    const emailsArea = safeJsonParse(area.emails_coordinadores, [])
        .map(e => String(e).toLowerCase().trim())
        .filter(Boolean);
    if (emailUser && emailsArea.includes(emailUser)) {
        return true;
    }

    // 2. Coincidencia exacta (normalizada sin tildes) por rol asignado al área
    const rolUser = normalizarTexto(user.rol);
    if (!rolUser) return false;

    const rolesArea = safeJsonParse(area.roles_permitidos, [])
        .map(r => normalizarTexto(r))
        .filter(Boolean);

    return rolesArea.includes(rolUser);
}

async function obtenerAreasPermitidas(user) {
    if (!user || user.esVisitanteInstitucional) return [];
    const areasRaw = await dbAll("SELECT * FROM pendientes_areas WHERE activo = 1 ORDER BY orden ASC, id ASC");
    return areasRaw
        .map(a => ({
            ...a,
            roles_permitidos: safeJsonParse(a.roles_permitidos, []),
            emails_coordinadores: safeJsonParse(a.emails_coordinadores, [])
        }))
        .filter(a => usuarioTieneAccesoArea(user, a));
}

async function usuarioTieneAccesoModulo(user) {
    if (!user || user.esVisitanteInstitucional) return false;
    if (esAdminODirectivo(user)) return true;
    const permitidas = await obtenerAreasPermitidas(user);
    return permitidas.length > 0;
}

const CLAVE_REVISORES_CONFIG = 'pendientes_revisores_config';

async function obtenerConfigRevisores() {
    try {
        const row = await dbGet("SELECT valor FROM config_global WHERE clave = ?", [CLAVE_REVISORES_CONFIG]);
        const parsed = safeJsonParse(row && row.valor, { roles: [], emails: [] });
        return {
            roles: Array.isArray(parsed.roles) ? parsed.roles.map(r => String(r).trim()).filter(Boolean) : [],
            emails: Array.isArray(parsed.emails) ? parsed.emails.map(e => String(e).trim().toLowerCase()).filter(Boolean) : []
        };
    } catch (e) {
        return { roles: [], emails: [] };
    }
}

async function guardarConfigRevisores({ roles, emails }) {
    const rolesArr = Array.isArray(roles)
        ? roles.map(r => String(r).trim()).filter(Boolean)
        : String(roles || '').split(/[,;\n]+/).map(r => r.trim()).filter(Boolean);
    const emailsArr = Array.isArray(emails)
        ? emails.map(e => String(e).trim().toLowerCase()).filter(Boolean)
        : String(emails || '').split(/[,;\n]+/).map(e => e.trim().toLowerCase()).filter(Boolean);

    const payload = JSON.stringify({ roles: rolesArr, emails: emailsArr });
    await dbRun(
        `INSERT INTO config_global (clave, valor) VALUES (?, ?)
         ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor`,
        [CLAVE_REVISORES_CONFIG, payload]
    );
    return { ok: true, roles: rolesArr, emails: emailsArr };
}

async function usuarioTieneAccesoRevision(user) {
    if (!user || user.esVisitanteInstitucional) return false;
    if (await usuarioTieneAccesoModulo(user)) return true;

    const cfg = await obtenerConfigRevisores();
    const emailUser = String(user.email || '').toLowerCase().trim();
    if (emailUser && cfg.emails.includes(emailUser)) {
        return true;
    }

    const rolUser = normalizarTexto(user.rol);
    if (!rolUser) return false;
    return cfg.roles.some(r => normalizarTexto(r) === rolUser);
}

// ============================================================================
// INICIALIZACIÓN Y AUTO-HEALING DE TABLAS
// ============================================================================
async function inicializarTablasPendientes() {
    await dbRun(`CREATE TABLE IF NOT EXISTS asistencia_estudiantes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        nombre_normalizado TEXT NOT NULL,
        curso TEXT NOT NULL,
        curso_normalizado TEXT NOT NULL,
        orden INTEGER DEFAULT 0,
        retirado INTEGER DEFAULT 0,
        fecha_retiro TEXT,
        anno INTEGER NOT NULL DEFAULT 2026,
        creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
        actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(nombre_normalizado, curso_normalizado, anno)
    )`);

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_areas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        clave TEXT UNIQUE NOT NULL,
        nombre TEXT NOT NULL,
        descripcion TEXT DEFAULT '',
        color TEXT DEFAULT '#2563eb',
        icono TEXT DEFAULT 'bi-check2-square',
        roles_permitidos TEXT DEFAULT '["Administrador","Directivo General"]',
        emails_coordinadores TEXT DEFAULT '[]',
        orden INTEGER DEFAULT 0,
        activo INTEGER DEFAULT 1,
        creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_campos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        area_id INTEGER NOT NULL,
        clave TEXT UNIQUE NOT NULL,
        nombre TEXT NOT NULL,
        descripcion TEXT DEFAULT '',
        tipo TEXT NOT NULL DEFAULT 'estado',
        opciones TEXT DEFAULT '[]',
        es_bloqueante INTEGER DEFAULT 1,
        aplica_cursos TEXT DEFAULT '[]',
        orden INTEGER DEFAULT 0,
        activo INTEGER DEFAULT 1,
        creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (area_id) REFERENCES pendientes_areas(id) ON DELETE CASCADE
    )`);

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_agrupaciones (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        clave TEXT UNIQUE NOT NULL,
        nombre TEXT NOT NULL,
        descripcion TEXT DEFAULT '',
        color TEXT DEFAULT '#2563eb',
        icono TEXT DEFAULT 'bi-collection',
        es_habilitacion INTEGER DEFAULT 1,
        orden INTEGER DEFAULT 0,
        activo INTEGER DEFAULT 1,
        creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_agrupacion_campos (
        agrupacion_id INTEGER NOT NULL,
        campo_id INTEGER NOT NULL,
        orden INTEGER DEFAULT 0,
        PRIMARY KEY (agrupacion_id, campo_id),
        FOREIGN KEY (agrupacion_id) REFERENCES pendientes_agrupaciones(id) ON DELETE CASCADE,
        FOREIGN KEY (campo_id) REFERENCES pendientes_campos(id) ON DELETE CASCADE
    )`);

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_registros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        estudiante_id INTEGER NOT NULL,
        campo_id INTEGER NOT NULL,
        anno INTEGER NOT NULL DEFAULT 2026,
        estado TEXT NOT NULL DEFAULT 'al_dia',
        valor TEXT DEFAULT '',
        observacion TEXT DEFAULT '',
        actualizado_por_email TEXT DEFAULT '',
        actualizado_por_nombre TEXT DEFAULT '',
        actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(estudiante_id, campo_id, anno),
        FOREIGN KEY (estudiante_id) REFERENCES asistencia_estudiantes(id) ON DELETE CASCADE,
        FOREIGN KEY (campo_id) REFERENCES pendientes_campos(id) ON DELETE CASCADE
    )`);

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_historial (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        estudiante_id INTEGER NOT NULL,
        campo_id INTEGER NOT NULL,
        anno INTEGER NOT NULL DEFAULT 2026,
        estado_anterior TEXT DEFAULT '',
        estado_nuevo TEXT DEFAULT '',
        valor_nuevo TEXT DEFAULT '',
        observacion TEXT DEFAULT '',
        usuario_email TEXT DEFAULT '',
        usuario_nombre TEXT DEFAULT '',
        fecha_hora DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    await dbRun("CREATE INDEX IF NOT EXISTS idx_pend_reg_est_anno ON pendientes_registros(estudiante_id, anno)");

    const countAreas = await dbGet("SELECT COUNT(*) as total FROM pendientes_areas");
    if (!countAreas || countAreas.total === 0) {
        await aplicarConfiguracionEstandar(false);
    }
}

async function aplicarConfiguracionEstandar(resetExistente = false) {
    if (resetExistente) {
        await dbRun("DELETE FROM pendientes_agrupacion_campos");
        await dbRun("DELETE FROM pendientes_agrupaciones");
        await dbRun("DELETE FROM pendientes_campos");
        await dbRun("DELETE FROM pendientes_areas");
    }

    const areaIdPorClave = {};
    for (const a of AREAS_ESTANDAR) {
        await dbRun(
            `INSERT OR IGNORE INTO pendientes_areas (clave, nombre, descripcion, color, icono, roles_permitidos, emails_coordinadores, orden, activo)
             VALUES (?, ?, ?, ?, ?, ?, '[]', ?, 1)`,
            [a.clave, a.nombre, a.descripcion, a.color, a.icono, JSON.stringify(a.roles_permitidos), a.orden]
        );
        const row = await dbGet("SELECT id FROM pendientes_areas WHERE clave = ?", [a.clave]);
        if (row) areaIdPorClave[a.clave] = row.id;
    }

    const campoIdPorClave = {};
    for (const c of CAMPOS_ESTANDAR) {
        const areaId = areaIdPorClave[c.area_clave];
        if (!areaId) continue;
        await dbRun(
            `INSERT OR IGNORE INTO pendientes_campos (area_id, clave, nombre, descripcion, tipo, opciones, es_bloqueante, aplica_cursos, orden, activo)
             VALUES (?, ?, ?, ?, ?, '[]', ?, '[]', ?, 1)`,
            [areaId, c.clave, c.nombre, c.descripcion, c.tipo, c.es_bloqueante, c.orden]
        );
        const row = await dbGet("SELECT id FROM pendientes_campos WHERE clave = ?", [c.clave]);
        if (row) campoIdPorClave[c.clave] = row.id;
    }

    for (const g of AGRUPACIONES_ESTANDAR) {
        await dbRun(
            `INSERT OR IGNORE INTO pendientes_agrupaciones (clave, nombre, descripcion, color, icono, es_habilitacion, orden, activo)
             VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
            [g.clave, g.nombre, g.descripcion, g.color, g.icono, g.es_habilitacion, g.orden]
        );
        const row = await dbGet("SELECT id FROM pendientes_agrupaciones WHERE clave = ?", [g.clave]);
        if (row) {
            let idx = 1;
            for (const cClave of g.campos_claves) {
                const campoId = campoIdPorClave[cClave];
                if (campoId) {
                    await dbRun(
                        `INSERT OR IGNORE INTO pendientes_agrupacion_campos (agrupacion_id, campo_id, orden) VALUES (?, ?, ?)`,
                        [row.id, campoId, idx++]
                    );
                }
            }
        }
    }

    return { ok: true, areas: Object.keys(areaIdPorClave).length, campos: Object.keys(campoIdPorClave).length };
}

// ============================================================================
// CONSULTAS DE CONFIGURACIÓN (ESTRICTAMENTE FILTRADAS POR PERMISOS DEL USUARIO)
// ============================================================================
async function obtenerAnnoActivo() {
    const row = await dbGet("SELECT valor FROM config_global WHERE clave = 'anno_activo_predeterminado'");
    return row && row.valor ? parseInt(row.valor, 10) : new Date().getFullYear();
}

async function listarCursosDisponibles(anno) {
    const set = new Set();
    try {
        const asis = await dbAll("SELECT DISTINCT curso FROM asistencia_estudiantes WHERE anno = ? ORDER BY curso", [anno]);
        asis.forEach(r => { if (r.curso) set.add(r.curso.trim()); });
    } catch (e) {}
    try {
        const topes = await dbAll("SELECT curso FROM config_topes ORDER BY curso");
        topes.forEach(r => { if (r.curso) set.add(r.curso.trim()); });
    } catch (e) {}
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
}

async function listarEstudiantesAsistencia(anno, curso = '') {
    const rows = await dbAll(
        "SELECT * FROM asistencia_estudiantes WHERE anno = ? ORDER BY curso ASC, orden ASC, nombre ASC",
        [anno]
    );
    if (curso && curso !== 'TODOS') {
        const normCursoCmp = (s) => normalizarTexto(s).replace(/[º°]/g, '°');
        const target = normCursoCmp(curso);
        return rows.filter(r => normCursoCmp(r.curso_normalizado || r.curso) === target);
    }
    return rows;
}

async function obtenerConfiguracionCompleta(user) {
    const esAdmin = esAdminODirectivo(user);
    const areasPermitidas = await obtenerAreasPermitidas(user);
    const areas = areasPermitidas.map(a => ({ ...a, puede_editar: true }));

    if (areas.length === 0) {
        return { areas: [], campos: [], agrupaciones: [] };
    }

    const areaIds = areas.map(a => a.id);
    const areaPlaceholders = areaIds.map(() => '?').join(',');

    const camposRaw = await dbAll(`
        SELECT c.*, a.nombre as area_nombre, a.color as area_color, a.icono as area_icono, a.clave as area_clave
        FROM pendientes_campos c
        JOIN pendientes_areas a ON a.id = c.area_id
        WHERE c.activo = 1 AND a.activo = 1 AND c.area_id IN (${areaPlaceholders})
        ORDER BY c.orden ASC, c.id ASC
    `, areaIds);

    const campos = camposRaw.map(c => ({
        ...c,
        opciones: safeJsonParse(c.opciones, []),
        aplica_cursos: safeJsonParse(c.aplica_cursos, []),
        puede_editar: true
    }));

    const allowedCampoIds = new Set(campos.map(c => c.id));

    const agrupacionesRaw = await dbAll("SELECT * FROM pendientes_agrupaciones WHERE activo = 1 ORDER BY orden ASC, id ASC");
    const rels = await dbAll("SELECT * FROM pendientes_agrupacion_campos ORDER BY orden ASC");

    const camposPorAgrup = {};
    rels.forEach(r => {
        // Privacidad estricta: solo incluir IDs de campos de áreas autorizadas para este usuario
        if (!allowedCampoIds.has(r.campo_id)) return;
        if (!camposPorAgrup[r.agrupacion_id]) camposPorAgrup[r.agrupacion_id] = [];
        camposPorAgrup[r.agrupacion_id].push(r.campo_id);
    });

    const agrupaciones = agrupacionesRaw
        .map(g => ({
            ...g,
            campo_ids: camposPorAgrup[g.id] || []
        }))
        // Administradores ven incluso agrupaciones vacías para editarlas; coordinadores solo ven agrupaciones que tengan checks de su(s) área(s)
        .filter(g => esAdmin || g.campo_ids.length > 0);

    return { areas, campos, agrupaciones };
}

// ============================================================================
// CRUD ÁREAS, CAMPOS Y AGRUPACIONES (SOLO ADMIN / DIRECTIVO)
// ============================================================================
async function guardarArea(data) {
    const { id, nombre, descripcion, color, icono, roles_permitidos, emails_coordinadores, orden } = data;
    if (!nombre || !nombre.trim()) throw new Error('El nombre del área es obligatorio.');

    const rolesStr = JSON.stringify(Array.isArray(roles_permitidos) ? roles_permitidos : []);
    const emailsStr = JSON.stringify(
        Array.isArray(emails_coordinadores)
            ? emails_coordinadores.map(e => String(e).trim().toLowerCase()).filter(Boolean)
            : String(emails_coordinadores || '').split(/[,;\n]+/).map(e => e.trim().toLowerCase()).filter(Boolean)
    );

    if (id) {
        await dbRun(
            `UPDATE pendientes_areas SET nombre = ?, descripcion = ?, color = ?, icono = ?, roles_permitidos = ?, emails_coordinadores = ?, orden = COALESCE(?, orden)
             WHERE id = ?`,
            [nombre.trim(), descripcion || '', color || '#2563eb', icono || 'bi-check2-square', rolesStr, emailsStr, orden, id]
        );
        return { id, updated: true };
    } else {
        let clave = crearClave(nombre);
        const existe = await dbGet("SELECT id FROM pendientes_areas WHERE clave = ?", [clave]);
        if (existe) clave = clave + '_' + Math.floor(Math.random() * 1000);
        const maxOrd = await dbGet("SELECT COALESCE(MAX(orden), 0) as m FROM pendientes_areas");
        const res = await dbRun(
            `INSERT INTO pendientes_areas (clave, nombre, descripcion, color, icono, roles_permitidos, emails_coordinadores, orden, activo)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
            [clave, nombre.trim(), descripcion || '', color || '#2563eb', icono || 'bi-check2-square', rolesStr, emailsStr, orden ?? ((maxOrd?.m || 0) + 1)]
        );
        return { id: res.lastID, created: true };
    }
}

async function eliminarArea(id) {
    await dbRun("UPDATE pendientes_areas SET activo = 0 WHERE id = ?", [id]);
    await dbRun("UPDATE pendientes_campos SET activo = 0 WHERE area_id = ?", [id]);
    return { ok: true };
}

async function guardarCampo(data) {
    const { id, area_id, nombre, descripcion, tipo, opciones, es_bloqueante, aplica_cursos, orden } = data;
    if (!nombre || !nombre.trim()) throw new Error('El nombre del check o campo es obligatorio.');
    if (!area_id) throw new Error('Debe asignar un área responsable.');

    const tiposValidos = ['estado', 'checkbox', 'checkbox_pendiente_si', 'texto', 'fecha', 'seleccion'];
    const tipoFinal = tiposValidos.includes(tipo) ? tipo : 'estado';
    const opcionesArr = Array.isArray(opciones)
        ? opciones.map(o => String(o).trim()).filter(Boolean)
        : String(opciones || '').split(/[\n,]+/).map(o => o.trim()).filter(Boolean);
    const cursosArr = Array.isArray(aplica_cursos)
        ? aplica_cursos.map(c => String(c).trim()).filter(Boolean)
        : [];

    if (id) {
        await dbRun(
            `UPDATE pendientes_campos
             SET area_id = ?, nombre = ?, descripcion = ?, tipo = ?, opciones = ?, es_bloqueante = ?, aplica_cursos = ?, orden = COALESCE(?, orden)
             WHERE id = ?`,
            [area_id, nombre.trim(), descripcion || '', tipoFinal, JSON.stringify(opcionesArr), es_bloqueante ? 1 : 0, JSON.stringify(cursosArr), orden, id]
        );
        return { id, updated: true };
    } else {
        let clave = crearClave(nombre);
        const existe = await dbGet("SELECT id FROM pendientes_campos WHERE clave = ?", [clave]);
        if (existe) clave = clave + '_' + Math.floor(Math.random() * 1000);
        const maxOrd = await dbGet("SELECT COALESCE(MAX(orden), 0) as m FROM pendientes_campos");
        const res = await dbRun(
            `INSERT INTO pendientes_campos (area_id, clave, nombre, descripcion, tipo, opciones, es_bloqueante, aplica_cursos, orden, activo)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
            [area_id, clave, nombre.trim(), descripcion || '', tipoFinal, JSON.stringify(opcionesArr), es_bloqueante ? 1 : 0, JSON.stringify(cursosArr), orden ?? ((maxOrd?.m || 0) + 1)]
        );
        return { id: res.lastID, created: true };
    }
}

async function eliminarCampo(id) {
    await dbRun("UPDATE pendientes_campos SET activo = 0 WHERE id = ?", [id]);
    await dbRun("DELETE FROM pendientes_agrupacion_campos WHERE campo_id = ?", [id]);
    return { ok: true };
}

async function guardarAgrupacion(data) {
    const { id, nombre, descripcion, color, icono, es_habilitacion, campo_ids, orden } = data;
    if (!nombre || !nombre.trim()) throw new Error('El nombre de la agrupación es obligatorio.');

    let agrupId = id;
    if (agrupId) {
        await dbRun(
            `UPDATE pendientes_agrupaciones
             SET nombre = ?, descripcion = ?, color = ?, icono = ?, es_habilitacion = ?, orden = COALESCE(?, orden)
             WHERE id = ?`,
            [nombre.trim(), descripcion || '', color || '#2563eb', icono || 'bi-collection', es_habilitacion ? 1 : 0, orden, agrupId]
        );
    } else {
        let clave = crearClave(nombre);
        const existe = await dbGet("SELECT id FROM pendientes_agrupaciones WHERE clave = ?", [clave]);
        if (existe) clave = clave + '_' + Math.floor(Math.random() * 1000);
        const maxOrd = await dbGet("SELECT COALESCE(MAX(orden), 0) as m FROM pendientes_agrupaciones");
        const res = await dbRun(
            `INSERT INTO pendientes_agrupaciones (clave, nombre, descripcion, color, icono, es_habilitacion, orden, activo)
             VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
            [clave, nombre.trim(), descripcion || '', color || '#2563eb', icono || 'bi-collection', es_habilitacion ? 1 : 0, orden ?? ((maxOrd?.m || 0) + 1)]
        );
        agrupId = res.lastID;
    }

    if (Array.isArray(campo_ids)) {
        await dbRun("DELETE FROM pendientes_agrupacion_campos WHERE agrupacion_id = ?", [agrupId]);
        let idx = 1;
        for (const cid of campo_ids) {
            const numId = parseInt(cid, 10);
            if (!isNaN(numId)) {
                await dbRun(
                    "INSERT OR IGNORE INTO pendientes_agrupacion_campos (agrupacion_id, campo_id, orden) VALUES (?, ?, ?)",
                    [agrupId, numId, idx++]
                );
            }
        }
    }

    return { id: agrupId, ok: true };
}

async function eliminarAgrupacion(id) {
    await dbRun("UPDATE pendientes_agrupaciones SET activo = 0 WHERE id = ?", [id]);
    return { ok: true };
}

// ============================================================================
// MATRIZ DE CONTROL Y ACTUALIZACIÓN DE CHECKS (ESTRICTAMENTE AISLADA POR ÁREA)
// ============================================================================
function evaluarSiPendiente(campo, registro) {
    if (!registro) {
        if (campo.tipo === 'checkbox') return true;
        return false;
    }
    if (registro.estado === 'no_aplica') return false;
    if (campo.tipo === 'checkbox') {
        return registro.estado === 'pendiente' || (registro.valor !== '1' && registro.estado !== 'al_dia');
    }
    if (campo.tipo === 'checkbox_pendiente_si') {
        return registro.estado === 'pendiente' || registro.valor === '1';
    }
    return registro.estado === 'pendiente';
}

async function obtenerMatriz({ anno, curso, agrupacion_id, area_id, solo_pendientes, busqueda, incluir_retirados, user }) {
    const annoNum = parseInt(anno, 10) || await obtenerAnnoActivo();
    const config = await obtenerConfiguracionCompleta(user);

    // Si el usuario solicitó explícitamente un area_id al que no tiene acceso, bloquear
    if (area_id && area_id !== 'TODAS') {
        const permitida = config.areas.some(a => String(a.id) === String(area_id));
        if (!permitida) {
            const err = new Error('No tienes permisos para consultar el área solicitada.');
            err.statusCode = 403;
            throw err;
        }
    }

    let camposFiltrados = config.campos;
    if (agrupacion_id && agrupacion_id !== 'TODAS') {
        const agrup = config.agrupaciones.find(g => String(g.id) === String(agrupacion_id));
        if (agrup) {
            const setIds = new Set(agrup.campo_ids);
            camposFiltrados = camposFiltrados.filter(c => setIds.has(c.id));
        } else {
            camposFiltrados = [];
        }
    }
    if (area_id && area_id !== 'TODAS') {
        camposFiltrados = camposFiltrados.filter(c => String(c.area_id) === String(area_id));
    }

    let estudiantes = await listarEstudiantesAsistencia(annoNum, curso);
    if (!incluir_retirados) {
        estudiantes = estudiantes.filter(e => !e.retirado);
    }
    if (busqueda && busqueda.trim()) {
        const q = normalizarTexto(busqueda);
        estudiantes = estudiantes.filter(e =>
            normalizarTexto(e.nombre_normalizado || e.nombre).includes(q) ||
            normalizarTexto(e.curso_normalizado || e.curso).includes(q)
        );
    }

    const estIds = estudiantes.map(e => e.id);
    const allowedCampoIds = config.campos.map(c => c.id);

    // Consultar SOLO registros de campos pertenecientes a áreas permitidas
    let registros = [];
    if (estIds.length > 0 && allowedCampoIds.length > 0) {
        const estPh = estIds.map(() => '?').join(',');
        const cmpPh = allowedCampoIds.map(() => '?').join(',');
        registros = await dbAll(
            `SELECT * FROM pendientes_registros
             WHERE anno = ? AND estudiante_id IN (${estPh}) AND campo_id IN (${cmpPh})`,
            [annoNum, ...estIds, ...allowedCampoIds]
        );
    }

    const regMap = new Map();
    registros.forEach(r => {
        regMap.set(`${r.estudiante_id}_${r.campo_id}`, r);
    });

    const campoById = new Map(config.campos.map(c => [c.id, c]));

    const filas = [];
    let totalAlDia = 0;
    let totalConPendientes = 0;
    let totalBloqueados = 0;

    for (const est of estudiantes) {
        const checksMap = {};
        let cantPendientesVista = 0;
        let cantBloqueantesVista = 0;

        for (const campo of camposFiltrados) {
            const reg = regMap.get(`${est.id}_${campo.id}`) || null;
            const esPend = evaluarSiPendiente(campo, reg);
            if (esPend) {
                cantPendientesVista++;
                if (campo.es_bloqueante) cantBloqueantesVista++;
            }
            checksMap[campo.id] = {
                estado: reg ? reg.estado : (campo.tipo === 'checkbox' ? 'pendiente' : 'al_dia'),
                valor: reg ? (reg.valor || '') : '',
                observacion: reg ? (reg.observacion || '') : '',
                es_pendiente: esPend,
                actualizado_por_nombre: reg ? reg.actualizado_por_nombre : '',
                actualizado_en: reg ? reg.actualizado_en : null
            };
        }

        // Semáforo calculado únicamente sobre los checks visibles/autorizados de cada agrupación
        const resumenAgrupaciones = {};
        for (const ag of config.agrupaciones) {
            let pendAg = 0;
            let bloqAg = 0;
            for (const cid of ag.campo_ids) {
                const campo = campoById.get(cid);
                if (!campo) continue;
                const reg = regMap.get(`${est.id}_${cid}`) || null;
                if (evaluarSiPendiente(campo, reg)) {
                    pendAg++;
                    if (campo.es_bloqueante) bloqAg++;
                }
            }
            resumenAgrupaciones[ag.id] = {
                total_campos: ag.campo_ids.length,
                pendientes: pendAg,
                bloqueantes: bloqAg,
                habilitado: bloqAg === 0 && pendAg === 0
            };
        }

        if (solo_pendientes === 'pendientes' && cantPendientesVista === 0) continue;
        if (solo_pendientes === 'al_dia' && cantPendientesVista > 0) continue;

        if (cantPendientesVista === 0) totalAlDia++;
        else totalConPendientes++;
        if (cantBloqueantesVista > 0) totalBloqueados++;

        filas.push({
            ...est,
            checks: checksMap,
            pendientes_count: cantPendientesVista,
            bloqueantes_count: cantBloqueantesVista,
            resumen_agrupaciones: resumenAgrupaciones
        });
    }

    const total = filas.length;
    return {
        anno: annoNum,
        config,
        campos_visibles: camposFiltrados,
        estudiantes: filas,
        resumen: {
            total_estudiantes: total,
            al_dia: totalAlDia,
            con_pendientes: totalConPendientes,
            bloqueados: totalBloqueados,
            porcentaje_al_dia: total > 0 ? Math.round((totalAlDia / total) * 100) : 100
        }
    };
}

async function actualizarRegistroCheck({ estudiante_id, campo_id, anno, estado, valor, observacion, user }) {
    const annoNum = parseInt(anno, 10) || await obtenerAnnoActivo();
    const campo = await dbGet(
        `SELECT c.*, a.roles_permitidos, a.emails_coordinadores, a.nombre as area_nombre
         FROM pendientes_campos c JOIN pendientes_areas a ON a.id = c.area_id
         WHERE c.id = ? AND c.activo = 1 AND a.activo = 1`,
        [campo_id]
    );
    if (!campo) throw new Error('Campo o check no encontrado.');

    if (!usuarioTieneAccesoArea(user, campo)) {
        const err = new Error(`Acceso denegado: no tienes permisos para el área "${campo.area_nombre}".`);
        err.statusCode = 403;
        throw err;
    }

    const prev = await dbGet(
        "SELECT * FROM pendientes_registros WHERE estudiante_id = ? AND campo_id = ? AND anno = ?",
        [estudiante_id, campo_id, annoNum]
    );

    let estadoFinal = estado || (prev ? prev.estado : 'al_dia');
    let valorFinal = valor !== undefined ? String(valor) : (prev ? prev.valor : '');
    const obsFinal = observacion !== undefined ? String(observacion) : (prev ? prev.observacion : '');

    if (campo.tipo === 'checkbox') {
        if (estado === 'no_aplica') {
            estadoFinal = 'no_aplica';
            valorFinal = '';
        } else if (valorFinal === '1' || estadoFinal === 'al_dia') {
            estadoFinal = 'al_dia';
            valorFinal = '1';
        } else {
            estadoFinal = 'pendiente';
            valorFinal = '0';
        }
    } else if (campo.tipo === 'checkbox_pendiente_si') {
        if (estado === 'no_aplica') {
            estadoFinal = 'no_aplica';
            valorFinal = '';
        } else if (valorFinal === '1' || estadoFinal === 'pendiente') {
            estadoFinal = 'pendiente';
            valorFinal = '1';
        } else {
            estadoFinal = 'al_dia';
            valorFinal = '0';
        }
    }

    const emailUser = (user && user.email) ? user.email : 'sistema@colegiocerrogrande.cl';
    const nombreUser = (user && user.nombre) ? user.nombre : emailUser;

    await dbRun(
        `INSERT INTO pendientes_registros (estudiante_id, campo_id, anno, estado, valor, observacion, actualizado_por_email, actualizado_por_nombre, actualizado_en)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
         ON CONFLICT(estudiante_id, campo_id, anno) DO UPDATE SET
             estado = excluded.estado,
             valor = excluded.valor,
             observacion = excluded.observacion,
             actualizado_por_email = excluded.actualizado_por_email,
             actualizado_por_nombre = excluded.actualizado_por_nombre,
             actualizado_en = CURRENT_TIMESTAMP`,
        [estudiante_id, campo_id, annoNum, estadoFinal, valorFinal, obsFinal, emailUser, nombreUser]
    );

    await dbRun(
        `INSERT INTO pendientes_historial (estudiante_id, campo_id, anno, estado_anterior, estado_nuevo, valor_nuevo, observacion, usuario_email, usuario_nombre)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [estudiante_id, campo_id, annoNum, prev ? prev.estado : '', estadoFinal, valorFinal, obsFinal, emailUser, nombreUser]
    );

    return {
        ok: true,
        estudiante_id,
        campo_id,
        anno: annoNum,
        estado: estadoFinal,
        valor: valorFinal,
        observacion: obsFinal,
        es_pendiente: evaluarSiPendiente(campo, { estado: estadoFinal, valor: valorFinal })
    };
}

async function obtenerDetalleEstudiante(estudiante_id, anno, user) {
    const annoNum = parseInt(anno, 10) || await obtenerAnnoActivo();
    const est = await dbGet("SELECT * FROM asistencia_estudiantes WHERE id = ?", [estudiante_id]);
    if (!est) throw new Error('Estudiante no encontrado en el módulo de Asistencia.');

    const config = await obtenerConfiguracionCompleta(user);
    const allowedCampoIds = config.campos.map(c => c.id);

    let registros = [];
    let historial = [];
    if (allowedCampoIds.length > 0) {
        const cmpPh = allowedCampoIds.map(() => '?').join(',');
        registros = await dbAll(
            `SELECT * FROM pendientes_registros WHERE estudiante_id = ? AND anno = ? AND campo_id IN (${cmpPh})`,
            [estudiante_id, annoNum, ...allowedCampoIds]
        );
        // Privacidad estricta: el historial también se filtra únicamente a los campos permitidos del usuario
        historial = await dbAll(
            `SELECT h.*, c.nombre as campo_nombre, a.nombre as area_nombre
             FROM pendientes_historial h
             JOIN pendientes_campos c ON c.id = h.campo_id
             JOIN pendientes_areas a ON a.id = c.area_id
             WHERE h.estudiante_id = ? AND h.anno = ? AND h.campo_id IN (${cmpPh})
             ORDER BY h.fecha_hora DESC LIMIT 30`,
            [estudiante_id, annoNum, ...allowedCampoIds]
        );
    }

    const regMap = new Map(registros.map(r => [r.campo_id, r]));
    const detalleCampos = config.campos.map(c => {
        const reg = regMap.get(c.id) || null;
        return {
            ...c,
            estado: reg ? reg.estado : (c.tipo === 'checkbox' ? 'pendiente' : 'al_dia'),
            valor: reg ? (reg.valor || '') : '',
            observacion: reg ? (reg.observacion || '') : '',
            es_pendiente: evaluarSiPendiente(c, reg),
            actualizado_por_nombre: reg ? reg.actualizado_por_nombre : '',
            actualizado_en: reg ? reg.actualizado_en : null
        };
    });

    return { estudiante: est, config, campos: detalleCampos, historial };
}

// ============================================================================
// VISTA DE REVISIÓN DE BLOQUEOS (SOLO CASOS BLOQUEADOS, SIN DETALLE INTERNO)
// ============================================================================
async function obtenerRevisionBloqueos({ anno, curso, busqueda }) {
    const annoNum = parseInt(anno, 10) || await obtenerAnnoActivo();
    const cursos = await listarCursosDisponibles(annoNum);

    const areasRaw = await dbAll("SELECT id, clave, nombre, color, icono, emails_coordinadores, orden FROM pendientes_areas WHERE activo = 1 ORDER BY orden ASC, id ASC");
    const areas = areasRaw.map(a => ({
        ...a,
        emails_coordinadores: safeJsonParse(a.emails_coordinadores, [])
            .map(e => String(e).trim())
            .filter(Boolean)
    }));
    const areaById = new Map(areas.map(a => [a.id, a]));

    const camposBloqueantes = await dbAll(`
        SELECT c.id, c.area_id, c.tipo, c.es_bloqueante
        FROM pendientes_campos c
        JOIN pendientes_areas a ON a.id = c.area_id
        WHERE c.activo = 1 AND a.activo = 1 AND c.es_bloqueante = 1
    `);

    let estudiantes = await listarEstudiantesAsistencia(annoNum, curso);
    estudiantes = estudiantes.filter(e => !e.retirado);
    if (busqueda && busqueda.trim()) {
        const q = normalizarTexto(busqueda);
        estudiantes = estudiantes.filter(e =>
            normalizarTexto(e.nombre_normalizado || e.nombre).includes(q) ||
            normalizarTexto(e.curso_normalizado || e.curso).includes(q)
        );
    }

    const estIds = estudiantes.map(e => e.id);
    const campoIds = camposBloqueantes.map(c => c.id);

    const regMap = new Map();
    if (estIds.length > 0 && campoIds.length > 0) {
        const estPh = estIds.map(() => '?').join(',');
        const cmpPh = campoIds.map(() => '?').join(',');
        const registros = await dbAll(
            `SELECT estudiante_id, campo_id, estado, valor
             FROM pendientes_registros
             WHERE anno = ? AND estudiante_id IN (${estPh}) AND campo_id IN (${cmpPh})`,
            [annoNum, ...estIds, ...campoIds]
        );
        registros.forEach(r => {
            regMap.set(`${r.estudiante_id}_${r.campo_id}`, r);
        });
    }

    const resultado = [];
    for (const est of estudiantes) {
        const areasBloqSet = new Set();
        for (const campo of camposBloqueantes) {
            const reg = regMap.get(`${est.id}_${campo.id}`) || null;
            if (evaluarSiPendiente(campo, reg)) {
                areasBloqSet.add(campo.area_id);
            }
        }

        if (areasBloqSet.size === 0) continue;

        const bloqueos = [];
        for (const area of areas) {
            if (!areasBloqSet.has(area.id)) continue;
            const contacto = area.emails_coordinadores.length > 0
                ? area.emails_coordinadores.join(', ')
                : `COORDINACIÓN DE ${area.nombre.toUpperCase()}`;
            bloqueos.push({
                area_id: area.id,
                area_nombre: area.nombre,
                area_color: area.color || '#dc2626',
                area_icono: area.icono || 'bi-exclamation-triangle-fill',
                emails_contacto: area.emails_coordinadores,
                mensaje: `PENDIENTE DE CONTACTO POR ${area.nombre.toUpperCase()}, CONTACTESE CON ${contacto}`
            });
        }

        resultado.push({
            id: est.id,
            nombre: est.nombre,
            curso: est.curso,
            bloqueos
        });
    }

    return {
        anno: annoNum,
        cursos,
        total_bloqueados: resultado.length,
        estudiantes: resultado
    };
}

module.exports = {
    esAdminODirectivo,
    usuarioTieneAccesoArea,
    obtenerAreasPermitidas,
    usuarioTieneAccesoModulo,
    obtenerConfigRevisores,
    guardarConfigRevisores,
    usuarioTieneAccesoRevision,
    inicializarTablasPendientes,
    aplicarConfiguracionEstandar,
    obtenerAnnoActivo,
    listarCursosDisponibles,
    listarEstudiantesAsistencia,
    obtenerConfiguracionCompleta,
    guardarArea,
    eliminarArea,
    guardarCampo,
    eliminarCampo,
    guardarAgrupacion,
    eliminarAgrupacion,
    obtenerMatriz,
    actualizarRegistroCheck,
    obtenerDetalleEstudiante,
    obtenerRevisionBloqueos
};
