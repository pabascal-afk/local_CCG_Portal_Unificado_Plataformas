const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const xlsx = require('xlsx');
const PDFDocument = require('pdfkit');
const { CURSOS_CANONICOS, normalizarToken, stripAccents } = require('./calendario_normalizer');

const dbPath = path.join(__dirname, '..', 'db', 'colegio.db');
let dbInstance = null;

const ARABIC_TO_ROMAN_MEDIO = { '1': 'I°', '2': 'II°', '3': 'III°', '4': 'IV°' };
const DIAS_VALIDOS = {
    LUN: 'LUNES',
    LUNES: 'LUNES',
    MAR: 'MARTES',
    MARTES: 'MARTES',
    MIE: 'MIERCOLES',
    MIER: 'MIERCOLES',
    MIERCOLES: 'MIERCOLES',
    JUE: 'JUEVES',
    JUEVES: 'JUEVES',
    VIE: 'VIERNES',
    VIERNES: 'VIERNES',
    SAB: 'SABADO',
    SABADO: 'SABADO'
};

const ALIAS_ASIGNATURA = {
    MATEMATICAS: 'MATEMATICA',
    LENGUAJE: 'LENGUAJE Y COMUNICACION',
    'DESICION VOCACIONAL Y PROYECTO DE VIDA': 'DECISION VOCACIONAL Y PROYECTO DE VIDA',
    // Electivos FDHC (nombres oficiales completos)
    'BIOLOGIA CELULAR': 'BIOLOGIA CELULAR Y MOLECULAR',
    'BIOLOGIA CELULAR Y NOLECULAR': 'BIOLOGIA CELULAR Y MOLECULAR',
    'ECOSISTEMAS': 'BIOLOGIA DE LOS ECOSISTEMAS',
    'BIOLOGIA DE ECOSISTEMAS': 'BIOLOGIA DE LOS ECOSISTEMAS',
    'COMPRENSION HISTORICA': 'COMPRENSION HISTORICA DEL PRESENTE',
    'GEOGRAFIA Y TERRITORIO': 'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES',
    'GEOGRAFI, TERRITORIO Y DESAFIOS SA': 'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES',
    'GEOGRAFIA, TERRITORIO Y DESAFIOS SA': 'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES',
    'GEOGRAFIA TERRITORIO Y DESAFIOS SOCIOAMBIENTALES': 'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES',
    'PROBABILIDADES Y ESTADISTICA': 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL',
    'PROBABILIDAD Y ESTADISTICA': 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL',
    'ESTADISTICA Y PROBABILIDAD': 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL',
    'ESTADISTICA Y PROBABILIDADES': 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL',
    'LIMITES DERIVADAS E INTEGRALES': 'LIMITES, DERIVADAS E INTEGRALES',
    'LECTURA Y ESCRITURA ESPECIALIZADAS': 'LECTURA Y ESCRITURA ESPECIALIZADA',
    'TALLER LITERATURA': 'TALLER DE LITERATURA',
    'FISICA DIF': 'FISICA DIFERENCIADO',
    'FISICA DIF.': 'FISICA DIFERENCIADO',
    'FISICA DIFERENCIADA': 'FISICA DIFERENCIADO',
    'DIFERENCIADO FISICA': 'FISICA DIFERENCIADO',
    'ELECTIVO FISICA': 'FISICA DIFERENCIADO',
    'QUIMICA DIF': 'QUIMICA DIFERENCIADO',
    'QUIMICA DIF.': 'QUIMICA DIFERENCIADO',
    'QUIMICA DIFERENCIADA': 'QUIMICA DIFERENCIADO',
    'DIFERENCIADO QUIMICA': 'QUIMICA DIFERENCIADO',
    'ELECTIVO QUIMICA': 'QUIMICA DIFERENCIADO',
    // Kinder (Educación Parvularia 2026)
    'LV': 'LENGUAJE VERBAL',
    'KLV': 'LENGUAJE VERBAL',
    'KPM': 'PENSAMIENTO MATEMATICO',
    'KLA': 'LENGUAJE ARTISTICO',
    'KIA': 'IDENTIDAD Y AUTONOMIA',
    'KCC': 'CONVIVENCIA Y CIUDADANIA',
    'KCM': 'CORPORALIDAD Y MOVIMIENTO',
    'KCESC': 'COMPRENSION DEL ENTORNO SOCIOCULTURAL'
};

function getDb() {
    if (!dbInstance) {
        dbInstance = new sqlite3.Database(dbPath);
    }
    return dbInstance;
}

function queryAll(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function queryGet(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row || null);
        });
    });
}

function queryRun(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().run(sql, params, function (err) {
            if (err) reject(err);
            else resolve({ lastID: this.lastID, changes: this.changes });
        });
    });
}

function initCargaDocenteTables() {
    const db = getDb();
    db.serialize(() => {
        db.run(`CREATE TABLE IF NOT EXISTS carga_docente_resumen (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            anno INTEGER NOT NULL DEFAULT 2026,
            docente_email TEXT,
            docente_nombre TEXT NOT NULL,
            docente_norm TEXT NOT NULL,
            horas_contrato REAL NOT NULL DEFAULT 0,
            observaciones TEXT DEFAULT '',
            actualizado_por TEXT,
            actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(anno, docente_norm)
        )`, () => {});
        db.run(`CREATE TABLE IF NOT EXISTS carga_docente_detalle (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            anno INTEGER NOT NULL DEFAULT 2026,
            docente_email TEXT,
            docente_nombre TEXT NOT NULL,
            docente_norm TEXT NOT NULL,
            curso TEXT NOT NULL,
            asignatura TEXT NOT NULL,
            clases_semanales INTEGER NOT NULL DEFAULT 1,
            actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(anno, docente_norm, curso, asignatura)
        )`, () => {});
        db.run("CREATE INDEX IF NOT EXISTS idx_carga_resumen_anno ON carga_docente_resumen(anno, docente_norm)", () => {});
        db.run("CREATE INDEX IF NOT EXISTS idx_carga_detalle_anno_curso_asig ON carga_docente_detalle(anno, curso, asignatura)", () => {});
        db.run(`CREATE TABLE IF NOT EXISTS docentes_reemplazos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            anno INTEGER NOT NULL DEFAULT 2026,
            titular_email TEXT,
            titular_nombre TEXT NOT NULL,
            titular_norm TEXT NOT NULL,
            reemplazante_email TEXT,
            reemplazante_nombre TEXT NOT NULL,
            reemplazante_norm TEXT NOT NULL,
            es_temporal INTEGER NOT NULL DEFAULT 0,
            fecha_inicio TEXT DEFAULT '',
            fecha_fin TEXT DEFAULT '',
            motivo TEXT DEFAULT 'Licencia médica',
            activo INTEGER NOT NULL DEFAULT 1,
            creado_por TEXT,
            creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
            finalizado_en DATETIME
        )`, () => {});
        db.run("CREATE INDEX IF NOT EXISTS idx_reemplazos_anno_activo ON docentes_reemplazos(anno, activo)", () => {
            conciliarHorariosKinderYElectivos2026().catch(err => console.warn('[CARGA_DOCENTE] Conciliación 2026:', err.message));
        });
    });
}

const HORARIO_KINDER_A_2026 = [
    // Lunes (B1..B7)
    ['LUNES', 1, 'IDENTIDAD Y AUTONOMIA', 'GRETCHEN CARVAJAL'],
    ['LUNES', 2, 'INGLES', 'JAVIERA PALACIOS'],
    ['LUNES', 2, 'INGLES', 'CAMILA ARAYA'],
    ['LUNES', 3, 'LENGUAJE VERBAL', 'GRETCHEN CARVAJAL'],
    ['LUNES', 4, 'LENGUAJE VERBAL', 'GRETCHEN CARVAJAL'],
    ['LUNES', 5, 'CONVIVENCIA Y CIUDADANIA', 'GRETCHEN CARVAJAL'],
    ['LUNES', 6, 'IDENTIDAD Y AUTONOMIA', 'GRETCHEN CARVAJAL'],
    ['LUNES', 7, 'INGLES', 'JAVIERA PALACIOS'],
    ['LUNES', 7, 'INGLES', 'CAMILA ARAYA'],
    // Martes (B1..B5)
    ['MARTES', 1, 'IDENTIDAD Y AUTONOMIA', 'GRETCHEN CARVAJAL'],
    ['MARTES', 2, 'CONVIVENCIA Y CIUDADANIA', 'GRETCHEN CARVAJAL'],
    ['MARTES', 3, 'LENGUAJE ARTISTICO', 'GRETCHEN CARVAJAL'],
    ['MARTES', 4, 'LENGUAJE ARTISTICO', 'GRETCHEN CARVAJAL'],
    ['MARTES', 5, 'INGLES', 'CAMILA ARAYA'],
    // Miércoles (B1..B5)
    ['MIERCOLES', 1, 'IDENTIDAD Y AUTONOMIA', 'GRETCHEN CARVAJAL'],
    ['MIERCOLES', 2, 'CONVIVENCIA Y CIUDADANIA', 'GRETCHEN CARVAJAL'],
    ['MIERCOLES', 3, 'INGLES', 'JAVIERA PALACIOS'],
    ['MIERCOLES', 3, 'INGLES', 'CAMILA ARAYA'],
    ['MIERCOLES', 4, 'CORPORALIDAD Y MOVIMIENTO', 'BARBARA BARREDO'],
    ['MIERCOLES', 5, 'COMPRENSION DEL ENTORNO NATURAL', 'GRETCHEN CARVAJAL'],
    // Jueves (B1..B5)
    ['JUEVES', 1, 'IDENTIDAD Y AUTONOMIA', 'GRETCHEN CARVAJAL'],
    ['JUEVES', 2, 'INGLES', 'JAVIERA PALACIOS'],
    ['JUEVES', 2, 'INGLES', 'CAMILA ARAYA'],
    ['JUEVES', 3, 'PENSAMIENTO MATEMATICO', 'GRETCHEN CARVAJAL'],
    ['JUEVES', 4, 'PENSAMIENTO MATEMATICO', 'GRETCHEN CARVAJAL'],
    ['JUEVES', 5, 'CONVIVENCIA Y CIUDADANIA', 'GRETCHEN CARVAJAL'],
    // Viernes (B1..B5)
    ['VIERNES', 1, 'IDENTIDAD Y AUTONOMIA', 'GRETCHEN CARVAJAL'],
    ['VIERNES', 2, 'INGLES', 'JAVIERA PALACIOS'],
    ['VIERNES', 2, 'INGLES', 'CAMILA ARAYA'],
    ['VIERNES', 3, 'COMPRENSION DEL ENTORNO SOCIOCULTURAL', 'GRETCHEN CARVAJAL'],
    ['VIERNES', 4, 'COMPRENSION DEL ENTORNO SOCIOCULTURAL', 'GRETCHEN CARVAJAL'],
    ['VIERNES', 5, 'LENGUAJE VERBAL', 'GRETCHEN CARVAJAL']
];

const HORARIO_KINDER_B_2026 = [
    // Lunes (B1..B7)
    ['LUNES', 1, 'IDENTIDAD Y AUTONOMIA', 'CARLA RIVERA'],
    ['LUNES', 2, 'CONVIVENCIA Y CIUDADANIA', 'CARLA RIVERA'],
    ['LUNES', 3, 'LENGUAJE VERBAL', 'CARLA RIVERA'],
    ['LUNES', 4, 'LENGUAJE VERBAL', 'CARLA RIVERA'],
    ['LUNES', 5, 'INGLES', 'JAVIERA PALACIOS'],
    ['LUNES', 5, 'INGLES', 'CAMILA ARAYA'],
    ['LUNES', 6, 'INGLES', 'JAVIERA PALACIOS'],
    ['LUNES', 6, 'INGLES', 'CAMILA ARAYA'],
    ['LUNES', 7, 'IDENTIDAD Y AUTONOMIA', 'CARLA RIVERA'],
    // Martes (B1..B5)
    ['MARTES', 1, 'IDENTIDAD Y AUTONOMIA', 'CARLA RIVERA'],
    ['MARTES', 2, 'CONVIVENCIA Y CIUDADANIA', 'CARLA RIVERA'],
    ['MARTES', 3, 'LENGUAJE ARTISTICO', 'CARLA RIVERA'],
    ['MARTES', 4, 'INGLES', 'CAMILA ARAYA'],
    ['MARTES', 5, 'LENGUAJE ARTISTICO', 'CARLA RIVERA'],
    // Miércoles (B1..B5)
    ['MIERCOLES', 1, 'IDENTIDAD Y AUTONOMIA', 'CARLA RIVERA'],
    ['MIERCOLES', 2, 'CONVIVENCIA Y CIUDADANIA', 'CARLA RIVERA'],
    ['MIERCOLES', 3, 'CORPORALIDAD Y MOVIMIENTO', 'BARBARA BARREDO'],
    ['MIERCOLES', 4, 'COMPRENSION DEL ENTORNO NATURAL', 'CARLA RIVERA'],
    ['MIERCOLES', 5, 'INGLES', 'JAVIERA PALACIOS'],
    ['MIERCOLES', 5, 'INGLES', 'CAMILA ARAYA'],
    // Jueves (B1..B5)
    ['JUEVES', 1, 'IDENTIDAD Y AUTONOMIA', 'CARLA RIVERA'],
    ['JUEVES', 2, 'CONVIVENCIA Y CIUDADANIA', 'CARLA RIVERA'],
    ['JUEVES', 3, 'PENSAMIENTO MATEMATICO', 'CARLA RIVERA'],
    ['JUEVES', 4, 'PENSAMIENTO MATEMATICO', 'CARLA RIVERA'],
    ['JUEVES', 5, 'INGLES', 'JAVIERA PALACIOS'],
    ['JUEVES', 5, 'INGLES', 'CAMILA ARAYA'],
    // Viernes (B1..B5)
    ['VIERNES', 1, 'IDENTIDAD Y AUTONOMIA', 'CARLA RIVERA'],
    ['VIERNES', 2, 'LENGUAJE VERBAL', 'CARLA RIVERA'],
    ['VIERNES', 3, 'COMPRENSION DEL ENTORNO SOCIOCULTURAL', 'CARLA RIVERA'],
    ['VIERNES', 4, 'COMPRENSION DEL ENTORNO SOCIOCULTURAL', 'CARLA RIVERA'],
    ['VIERNES', 5, 'INGLES', 'JAVIERA PALACIOS'],
    ['VIERNES', 5, 'INGLES', 'CAMILA ARAYA']
];

const BLOQUES_ELECTIVOS_2026 = {
    1: [
        ['COMPRENSION HISTORICA DEL PRESENTE', 'ALBERTO RIVERA'],
        ['TALLER DE LITERATURA', 'ESTEFANIA RIVERA'],
        ['LIMITES, DERIVADAS E INTEGRALES', 'MARIO RAMIREZ'],
        ['BIOLOGIA DE LOS ECOSISTEMAS', 'OLIVER OLIVARES']
    ],
    2: [
        ['BIOLOGIA CELULAR Y MOLECULAR', 'KATHERINE CASTILLO'],
        ['PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL', 'MARIANA CORTES'],
        ['LECTURA Y ESCRITURA ESPECIALIZADA', 'CAROLINA MARIN'],
        ['ECONOMIA Y SOCIEDAD', 'ALBERTO RIVERA']
    ],
    3: [
        ['GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES', 'CRISTINA BUGUEÑO'],
        ['FILOSOFIA POLITICA', 'RAUL DELGADO'],
        ['FISICA DIFERENCIADO', 'MARIO RAMIREZ'],
        ['QUIMICA DIFERENCIADO', 'KONSTANZA MUÑOZ']
    ]
};

async function conciliarHorariosKinderYElectivos2026({ forzar = false } = {}) {
    await queryRun('CREATE TABLE IF NOT EXISTS config_global (clave TEXT PRIMARY KEY, valor TEXT)').catch(() => {});
    const flag = await queryGet("SELECT valor FROM config_global WHERE clave = 'horarios_2026_conciliacion_v1'").catch(() => null);
    if (flag && flag.valor === '1' && !forzar) return { aplicado: false };

    const tieneHor = await queryGet("SELECT COUNT(*) as n FROM horarios WHERE (anno = 2026 OR anno IS NULL)").catch(() => ({ n: 0 }));
    if (!tieneHor || !tieneHor.n) return { aplicado: false };

    // 1. Conciliar Kinder A y Kinder B si aún tienen siglas antiguas (KDPYS, KEDEN, KLA, KPM, LV)
    const kinderLegacy = await queryAll(
        "SELECT DISTINCT curso FROM horarios WHERE (anno = 2026 OR anno IS NULL) AND UPPER(curso) IN ('KINDER A','KINDER B') AND UPPER(asignatura) IN ('KDPYS','KEDEN','KLA','KPM','LV')"
    );
    const cursosKinderLegacy = new Set(kinderLegacy.map(r => r.curso.trim().toUpperCase()));

    // 2. Conciliar bloques ELECTIVO 1/2/3 truncados en III° y IV° Medio
    const electivosLegacy = await queryAll(
        "SELECT id, curso, dia, bloque, asignatura FROM horarios WHERE (anno = 2026 OR anno IS NULL) AND UPPER(asignatura) LIKE 'ELECTIVO %'"
    );

    const db = getDb();
    await new Promise((resolve, reject) => {
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');

            if (cursosKinderLegacy.has('KINDER A') || forzar) {
                db.run("DELETE FROM horarios WHERE (anno = 2026 OR anno IS NULL) AND UPPER(TRIM(curso)) = 'KINDER A'");
                for (const [dia, bloque, asig, prof] of HORARIO_KINDER_A_2026) {
                    db.run('INSERT INTO horarios (curso, dia, bloque, asignatura, profesor, anno) VALUES (?, ?, ?, ?, ?, 2026)', ['KINDER A', dia, bloque, asig, prof]);
                }
            }

            if (cursosKinderLegacy.has('KINDER B') || forzar) {
                db.run("DELETE FROM horarios WHERE (anno = 2026 OR anno IS NULL) AND UPPER(TRIM(curso)) = 'KINDER B'");
                for (const [dia, bloque, asig, prof] of HORARIO_KINDER_B_2026) {
                    db.run('INSERT INTO horarios (curso, dia, bloque, asignatura, profesor, anno) VALUES (?, ?, ?, ?, ?, 2026)', ['KINDER B', dia, bloque, asig, prof]);
                }
            }

            if (electivosLegacy.length > 0) {
                const slotsVistos = new Set();
                for (const row of electivosLegacy) {
                    db.run('DELETE FROM horarios WHERE id = ?', [row.id]);
                    const mNum = String(row.asignatura || '').match(/^ELECTIVO\s*([123])\b/i);
                    const numEl = mNum ? parseInt(mNum[1], 10) : 0;
                    const pack = BLOQUES_ELECTIVOS_2026[numEl];
                    const diaNorm = normalizarDiaHorario(row.dia) || String(row.dia || '').toUpperCase();
                    const slotKey = `${row.curso}|${diaNorm}|${row.bloque}|${numEl}`;
                    if (pack && !slotsVistos.has(slotKey)) {
                        slotsVistos.add(slotKey);
                        for (const [asigFull, profFull] of pack) {
                            db.run('INSERT INTO horarios (curso, dia, bloque, asignatura, profesor, anno) VALUES (?, ?, ?, ?, ?, 2026)',
                                [row.curso, diaNorm, parseInt(row.bloque, 10), asigFull, profFull]);
                        }
                    }
                }
            }

            // 3. Normalizar nombres cortos o con erratas en horarios, carga_docente_detalle y planificaciones
            for (const [corto, completo] of Object.entries(ALIAS_ASIGNATURA)) {
                db.run('UPDATE horarios SET asignatura = ? WHERE UPPER(TRIM(asignatura)) = ?', [completo, corto]);
                db.run('UPDATE carga_docente_detalle SET asignatura = ? WHERE UPPER(TRIM(asignatura)) = ?', [completo, corto]);
                db.run('UPDATE planificaciones SET asignatura = ? WHERE UPPER(TRIM(asignatura)) = ?', [completo, corto]);
            }

            db.run("INSERT OR REPLACE INTO config_global (clave, valor) VALUES ('horarios_2026_conciliacion_v1', '1')");
            db.run('COMMIT', err => err ? db.run('ROLLBACK', () => reject(err)) : resolve());
        });
    });

    return {
        aplicado: true,
        kinder_actualizados: Array.from(cursosKinderLegacy),
        bloques_electivos_expandidos: electivosLegacy.length
    };
}

initCargaDocenteTables();

function stripAccentsUpper(str) {
    return stripAccents(str || '')
        .toUpperCase()
        .replace(/[^A-Z0-9°\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function normalizarClaveHeader(h) {
    return stripAccents(String(h || ''))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
}

function expandirNivelCanonico(nivelKey, pool = CURSOS_CANONICOS) {
    const normKey = normalizarToken(nivelKey);
    const matches = pool.filter(c => {
        const cn = normalizarToken(c);
        return cn === normKey || cn.startsWith(normKey + ' ');
    });
    return matches.length > 0 ? matches : [`${normKey} A`, `${normKey} B`];
}

function normalizarCursosEntrada(cursoRaw) {
    if (!cursoRaw) return [];
    const tokens = String(cursoRaw).split(/[,;|]+/).map(s => normalizarToken(s)).filter(Boolean);
    const out = new Set();
    const poolNorm = new Map(CURSOS_CANONICOS.map(c => [normalizarToken(c), c]));

    for (const tok of tokens) {
        if (tok === 'TODOS' || tok === 'NINGUNO') continue;
        if (poolNorm.has(tok)) {
            out.add(poolNorm.get(tok));
            continue;
        }
        const mMedio = tok.match(/^([1-4])[°]?\s*(?:TO|RO|DO|MO|ER|ERO)?\s*MEDIOS?\s*([AB])?$/);
        if (mMedio) {
            const rom = ARABIC_TO_ROMAN_MEDIO[mMedio[1]];
            if (mMedio[2]) out.add(`${rom} MEDIO ${mMedio[2]}`);
            else expandirNivelCanonico(`${rom} MEDIO`).forEach(c => out.add(c));
            continue;
        }
        const mMedioRom = tok.match(/^(IV|III|II|I)[°]?\s*MEDIOS?\s*([AB])?$/);
        if (mMedioRom) {
            const rom = `${mMedioRom[1]}°`;
            if (mMedioRom[2]) out.add(`${rom} MEDIO ${mMedioRom[2]}`);
            else expandirNivelCanonico(`${rom} MEDIO`).forEach(c => out.add(c));
            continue;
        }
        const mBas = tok.match(/^([1-8])[°]?\s*(?:TO|RO|DO|MO|VO|ER|ERO)?\s*BASIC[OA]S?\s*([AB])?$/);
        if (mBas) {
            if (mBas[2]) out.add(`${mBas[1]}° BASICO ${mBas[2]}`);
            else expandirNivelCanonico(`${mBas[1]}° BASICO`).forEach(c => out.add(c));
            continue;
        }
        const mKin = tok.match(/^KINDER\s*([AB])?$/);
        if (mKin) {
            if (mKin[1]) out.add(`KINDER ${mKin[1]}`);
            else expandirNivelCanonico('KINDER').forEach(c => out.add(c));
            continue;
        }
        out.add(tok);
    }

    return Array.from(out);
}

function normalizarAsignaturaEntrada(asigRaw, cursoRaw = '') {
    const clean = stripAccents(String(asigRaw || ''))
        .toUpperCase()
        .replace(/\(\s*\d{3,6}\s*\)/g, ' ')
        .replace(/\(\s*PB\s*\)/g, ' ')
        .replace(/^ELECTIVO\s*\d*\s*[-–:]\s*/, '')
        .replace(/\s+/g, ' ')
        .trim();
    if (!clean) return '';
    if (ALIAS_ASIGNATURA[clean]) return ALIAS_ASIGNATURA[clean];
    const cClean = stripAccents(String(cursoRaw || '')).toUpperCase();
    if (/^GRUPO\s*\d+/.test(cClean) || /\b(III|IV|3|4)\s*(?:°|º)?\s*MED/.test(cClean)) {
        if (clean === 'FISICA') return 'FISICA DIFERENCIADO';
        if (clean === 'QUIMICA') return 'QUIMICA DIFERENCIADO';
    }
    return clean;
}

function resolverDocenteContraUsuarios(emailRaw, nombreRaw, usuariosList = []) {
    const emailClean = String(emailRaw || '').trim().toLowerCase();
    const nombreClean = String(nombreRaw || '').trim();
    const nombreNorm = stripAccentsUpper(nombreClean);

    let match = null;
    if (emailClean) {
        match = usuariosList.find(u => (u.email || '').trim().toLowerCase() === emailClean) || null;
    }
    if (!match && nombreNorm) {
        match = usuariosList.find(u => stripAccentsUpper(u.nombre) === nombreNorm) || null;
    }

    if (match) {
        const em = String(match.email || '').trim().toLowerCase();
        return {
            docente_email: em,
            docente_nombre: String(match.nombre || em).trim(),
            docente_norm: em,
            usuario_id: match.id || null
        };
    }

    const fallbackNombre = nombreClean || emailClean;
    return {
        docente_email: emailClean || null,
        docente_nombre: fallbackNombre,
        docente_norm: emailClean || `nom:${stripAccentsUpper(fallbackNombre)}`,
        usuario_id: null
    };
}

function generarEmailDesdeNombre(nombre, emailsOcupados = new Set()) {
    const slugBase = stripAccents(String(nombre || 'docente'))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '.')
        .replace(/^\.+|\.+$/g, '')
        .slice(0, 32) || 'docente';
    let candidato = `${slugBase}@colegiocerrogrande.cl`;
    let n = 2;
    while (emailsOcupados.has(candidato)) {
        candidato = `${slugBase}.${n}@colegiocerrogrande.cl`;
        n++;
    }
    return candidato;
}

async function asegurarUsuarioDocente(resolved, usuariosList = []) {
    if (resolved.usuario_id) {
        return { ...resolved, usuario_creado: false };
    }
    const emailsOcupados = new Set(
        usuariosList.map(u => String(u.email || '').trim().toLowerCase()).filter(Boolean)
    );
    const emailFinal = (resolved.docente_email && !emailsOcupados.has(resolved.docente_email.toLowerCase()))
        ? resolved.docente_email.toLowerCase()
        : generarEmailDesdeNombre(resolved.docente_nombre, emailsOcupados);

    const ins = await queryRun(
        `INSERT INTO usuarios (email, nombre, rol, activo) VALUES (?, ?, 'Profesor', 1) ON CONFLICT(email) DO NOTHING`,
        [emailFinal, resolved.docente_nombre]
    );
    const nuevoUsuario = {
        id: ins.lastID || null,
        email: emailFinal,
        nombre: resolved.docente_nombre
    };
    usuariosList.push(nuevoUsuario);
    return {
        docente_email: emailFinal,
        docente_nombre: resolved.docente_nombre,
        docente_norm: emailFinal,
        usuario_id: nuevoUsuario.id,
        usuario_creado: (ins.changes || 0) > 0
    };
}

function coincideFilaCargaConDocente(fila, usuarioEmail, usuarioNombre) {
    if (!fila) return false;
    const uEmail = String(usuarioEmail || '').trim().toLowerCase();
    const uNombreNorm = stripAccentsUpper(usuarioNombre || '');
    const fEmail = String(fila.docente_email || '').trim().toLowerCase();
    const fNorm = String(fila.docente_norm || '').trim().toLowerCase();
    const fNombreNorm = stripAccentsUpper(fila.docente_nombre || '');

    if (uEmail && (fEmail === uEmail || fNorm === uEmail)) return true;
    if (uNombreNorm && uNombreNorm.length >= 4 && fNombreNorm) {
        if (fNombreNorm === uNombreNorm) return true;
        if (fNombreNorm.length >= 4 && (fNombreNorm.includes(uNombreNorm) || uNombreNorm.includes(fNombreNorm))) return true;
    }
    return false;
}

function normalizarDiaHorario(diaRaw) {
    const clean = stripAccents(String(diaRaw || '')).toUpperCase().replace(/[^A-Z]/g, '').trim();
    if (DIAS_VALIDOS[clean]) return DIAS_VALIDOS[clean];
    const pref = clean.slice(0, 3);
    if (DIAS_VALIDOS[pref]) return DIAS_VALIDOS[pref];
    return '';
}

function parseNumeroPositivo(val, fallback = 0) {
    if (val === null || val === undefined || val === '') return fallback;
    const str = String(val).replace(',', '.').trim();
    const num = Number(str);
    return Number.isFinite(num) && num >= 0 ? num : fallback;
}

async function listarCargaDocente(anno = 2026) {
    const annoNum = parseInt(anno, 10) || 2026;
    const [resumenes, detalles, usuarios, planes, unidadesRows, asigsHor, asigsCurr] = await Promise.all([
        queryAll('SELECT * FROM carga_docente_resumen WHERE anno = ? ORDER BY docente_nombre ASC', [annoNum]),
        queryAll('SELECT * FROM carga_docente_detalle WHERE anno = ? ORDER BY docente_nombre ASC, curso ASC, asignatura ASC', [annoNum]),
        queryAll('SELECT id, email, nombre, rol, activo FROM usuarios ORDER BY nombre ASC'),
        queryAll('SELECT id, curso, asignatura, cursos_vinculados, estado FROM planificaciones WHERE anio = ?', [annoNum]),
        queryAll('SELECT u.planificacion_id, u.fecha_inicio, u.fecha_fin, u.desglose_semanal FROM planificaciones_unidades u INNER JOIN planificaciones p ON p.id = u.planificacion_id WHERE p.anio = ?', [annoNum]).catch(() => []),
        queryAll('SELECT DISTINCT asignatura FROM horarios WHERE asignatura IS NOT NULL AND TRIM(asignatura) != ""'),
        queryAll('SELECT DISTINCT asignatura FROM curriculo_planes WHERE asignatura IS NOT NULL AND TRIM(asignatura) != ""')
    ]);

    const unidadesPorPlan = new Map();
    (unidadesRows || []).forEach(u => {
        if (!unidadesPorPlan.has(u.planificacion_id)) unidadesPorPlan.set(u.planificacion_id, []);
        unidadesPorPlan.get(u.planificacion_id).push(u);
    });
    const calcPctPlan = (planId) => {
        const arr = unidadesPorPlan.get(planId) || [];
        let tot = 0, tics = 0;
        arr.forEach(u => {
            let sems = [];
            try { sems = JSON.parse(u.desglose_semanal || '[]'); } catch (e) { sems = []; }
            if (!Array.isArray(sems)) sems = [];
            tot += sems.length;
            sems.forEach(s => {
                if (!s) return;
                const cls = [...(Array.isArray(s.clases) ? s.clases : []), ...Object.values(s.clases_por_curso || {}).flat()].filter(Boolean);
                if ((s.tema && String(s.tema).trim()) || cls.some(c => c.actividades && String(c.actividades).trim())) tics++;
                if ((Array.isArray(s.oas_semana) && s.oas_semana.length > 0) || (s.actividades_formativas && /\bOA\s*(?:\d+|[a-z])\b/i.test(String(s.actividades_formativas))) || cls.some(c => Array.isArray(c.oas_tags) && c.oas_tags.length > 0)) tics++;
                if ((Array.isArray(s.tags) && s.tags.length > 0) || (s.dua_adecuaciones && String(s.dua_adecuaciones).trim()) || cls.some(c => (Array.isArray(c.dua_tags) && c.dua_tags.length > 0) || (c.dua && String(c.dua).trim()))) tics++;
            });
        });
        return tot > 0 ? Math.round((tics / (tot * 3)) * 100) : 0;
    };

    const normKeyCurso = (c) => normalizarToken(c).replace(/[°º]/g, '').replace(/\s+/g, ' ').trim();
    const planMap = {};
    planes.forEach(p => {
        const asigKey = normalizarAsignaturaEntrada(p.asignatura);
        const pct = calcPctPlan(p.id);
        const pEnriq = { ...p, avance_pct: pct };
        const setSiMejor = (key, esVinc) => {
            const prev = planMap[key];
            if (!prev || pct > (prev.avance_pct || 0) || (pct === (prev.avance_pct || 0) && !esVinc)) {
                planMap[key] = { ...pEnriq, es_vinculado: esVinc, curso_principal: p.curso };
            }
        };
        setSiMejor(`${normKeyCurso(p.curso)}___${asigKey}`, false);
        let vincs = [];
        try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
        vincs.forEach(vc => {
            setSiMejor(`${normKeyCurso(vc)}___${asigKey}`, true);
        });
    });

    const userByEmail = new Map();
    usuarios.forEach(u => {
        if (u.email) userByEmail.set(u.email.trim().toLowerCase(), u);
    });

    const mapDoc = new Map();
    resumenes.forEach(r => {
        const uMatch = r.docente_email ? userByEmail.get(r.docente_email.toLowerCase()) : null;
        mapDoc.set(r.docente_norm, {
            docente_norm: r.docente_norm,
            docente_email: r.docente_email || null,
            docente_nombre: r.docente_nombre,
            usuario_id: uMatch ? uMatch.id : null,
            horas_contrato: Number(r.horas_contrato) || 0,
            observaciones: r.observaciones || '',
            actualizado_en: r.actualizado_en,
            total_clases_semanales: 0,
            total_cursos: 0,
            asignaciones: []
        });
    });

    detalles.forEach(d => {
        if (!mapDoc.has(d.docente_norm)) {
            const uMatch = d.docente_email ? userByEmail.get(d.docente_email.toLowerCase()) : null;
            mapDoc.set(d.docente_norm, {
                docente_norm: d.docente_norm,
                docente_email: d.docente_email || null,
                docente_nombre: d.docente_nombre,
                usuario_id: uMatch ? uMatch.id : null,
                horas_contrato: 0,
                observaciones: '',
                actualizado_en: d.actualizado_en,
                total_clases_semanales: 0,
                total_cursos: 0,
                asignaciones: []
            });
        }
        const entry = mapDoc.get(d.docente_norm);
        const plan = planMap[`${normKeyCurso(d.curso)}___${normalizarAsignaturaEntrada(d.asignatura)}`] || null;
        entry.asignaciones.push({
            id: d.id,
            curso: d.curso,
            asignatura: d.asignatura,
            clases_semanales: parseInt(d.clases_semanales, 10) || 1,
            planificacion_id: plan ? plan.id : null,
            estado_plan: plan ? plan.estado : 'Sin iniciar',
            avance_plan_pct: plan ? (plan.avance_pct || 0) : 0,
            es_vinculado: plan ? Boolean(plan.es_vinculado) : false,
            curso_principal: plan ? (plan.curso_principal || null) : null
        });
    });

    let totalHoras = 0;
    let totalClases = 0;
    let totalAsignaciones = 0;

    const reemplazosActivos = await obtenerReemplazosActivosAnno(annoNum).catch(() => []);
    const docentes = Array.from(mapDoc.values()).map(doc => {
        doc.total_clases_semanales = doc.asignaciones.reduce((acc, a) => acc + a.clases_semanales, 0);
        doc.total_cursos = doc.asignaciones.length;
        const reemp = reemplazosActivos.find(r =>
            r.titular_norm === doc.docente_norm ||
            coincideFilaCargaConDocente({ docente_email: r.titular_email, docente_nombre: r.titular_nombre, docente_norm: r.titular_norm }, doc.docente_email, doc.docente_nombre)
        ) || null;
        doc.reemplazo_activo = reemp ? {
            id: reemp.id,
            reemplazante_nombre: reemp.reemplazante_nombre,
            reemplazante_email: reemp.reemplazante_email,
            es_temporal: reemp.es_temporal === 1,
            fecha_inicio: reemp.fecha_inicio || '',
            fecha_fin: reemp.fecha_fin || '',
            motivo: reemp.motivo || ''
        } : null;
        totalHoras += doc.horas_contrato;
        totalClases += doc.total_clases_semanales;
        totalAsignaciones += doc.total_cursos;
        return doc;
    }).sort((a, b) => a.docente_nombre.localeCompare(b.docente_nombre, 'es'));

    const asigSet = new Set();
    [...asigsCurr, ...asigsHor, ...detalles].forEach(r => {
        const a = normalizarAsignaturaEntrada(r.asignatura);
        if (a) asigSet.add(a);
    });

    return {
        anno: annoNum,
        kpis: {
            total_docentes: docentes.length,
            total_horas_contrato: Math.round(totalHoras * 10) / 10,
            total_clases_semanales: totalClases,
            total_asignaciones: totalAsignaciones
        },
        docentes,
        catalogos: {
            usuarios: usuarios.map(u => ({
                id: u.id,
                email: u.email,
                nombre: u.nombre,
                rol: u.rol,
                activo: u.activo !== 0 ? 1 : 0
            })),
            cursos: CURSOS_CANONICOS,
            asignaturas: Array.from(asigSet).sort((a, b) => a.localeCompare(b, 'es'))
        }
    };
}

async function guardarCargaDocente({
    anno = 2026,
    docente_email = '',
    docente_nombre = '',
    docente_norm_anterior = '',
    horas_contrato = 0,
    observaciones = '',
    asignaciones = [],
    actualizado_por = ''
} = {}) {
    const annoNum = parseInt(anno, 10) || 2026;
    if (!String(docente_nombre || '').trim() && !String(docente_email || '').trim()) {
        throw new Error('Debes indicar el nombre o correo del docente.');
    }

    const usuarios = await queryAll('SELECT id, email, nombre FROM usuarios');
    const resolvedBase = resolverDocenteContraUsuarios(docente_email, docente_nombre, usuarios);
    const resolved = await asegurarUsuarioDocente(resolvedBase, usuarios);
    const horasNum = parseNumeroPositivo(horas_contrato, 0);

    const dedup = new Map();
    const arrAsig = Array.isArray(asignaciones) ? asignaciones : [];
    for (const item of arrAsig) {
        const cursosExpand = normalizarCursosEntrada(item.curso);
        const asigNorm = normalizarAsignaturaEntrada(item.asignatura);
        const clasesNum = Math.max(1, parseInt(item.clases_semanales, 10) || 0);
        if (cursosExpand.length === 0 || !asigNorm || clasesNum < 1) continue;
        for (const cur of cursosExpand) {
            dedup.set(`${cur}___${asigNorm}`, {
                curso: cur,
                asignatura: asigNorm,
                clases_semanales: clasesNum
            });
        }
    }

    const detallesFinal = Array.from(dedup.values());
    const db = getDb();

    await new Promise((resolve, reject) => {
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');
            const normLimpiar = (docente_norm_anterior && docente_norm_anterior !== resolved.docente_norm)
                ? [docente_norm_anterior, resolved.docente_norm]
                : [resolved.docente_norm];

            for (const normKey of normLimpiar) {
                db.run('DELETE FROM carga_docente_detalle WHERE anno = ? AND docente_norm = ?', [annoNum, normKey]);
            }
            if (docente_norm_anterior && docente_norm_anterior !== resolved.docente_norm) {
                db.run('DELETE FROM carga_docente_resumen WHERE anno = ? AND docente_norm = ?', [annoNum, docente_norm_anterior]);
            }

            db.run(`
                INSERT INTO carga_docente_resumen (anno, docente_email, docente_nombre, docente_norm, horas_contrato, observaciones, actualizado_por, actualizado_en)
                VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(anno, docente_norm) DO UPDATE SET
                    docente_email = excluded.docente_email,
                    docente_nombre = excluded.docente_nombre,
                    horas_contrato = excluded.horas_contrato,
                    observaciones = excluded.observaciones,
                    actualizado_por = excluded.actualizado_por,
                    actualizado_en = CURRENT_TIMESTAMP
            `, [annoNum, resolved.docente_email, resolved.docente_nombre, resolved.docente_norm, horasNum, String(observaciones || '').trim(), actualizado_por || '']);

            for (const det of detallesFinal) {
                db.run(`
                    INSERT INTO carga_docente_detalle (anno, docente_email, docente_nombre, docente_norm, curso, asignatura, clases_semanales, actualizado_en)
                    VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                `, [annoNum, resolved.docente_email, resolved.docente_nombre, resolved.docente_norm, det.curso, det.asignatura, det.clases_semanales]);
            }

            db.run('COMMIT', (err) => {
                if (err) {
                    db.run('ROLLBACK', () => reject(err));
                } else {
                    resolve();
                }
            });
        });
    });

    return {
        anno: annoNum,
        docente_norm: resolved.docente_norm,
        docente_nombre: resolved.docente_nombre,
        docente_email: resolved.docente_email,
        horas_contrato: horasNum,
        asignaciones_guardadas: detallesFinal.length,
        total_clases_semanales: detallesFinal.reduce((acc, d) => acc + d.clases_semanales, 0),
        usuario_creado: Boolean(resolved.usuario_creado)
    };
}

async function eliminarCargaDocente(anno, docenteNorm) {
    const annoNum = parseInt(anno, 10) || 2026;
    const norm = String(docenteNorm || '').trim();
    if (!norm) throw new Error('Identificador de docente requerido.');

    const rDet = await queryRun('DELETE FROM carga_docente_detalle WHERE anno = ? AND docente_norm = ?', [annoNum, norm]);
    const rRes = await queryRun('DELETE FROM carga_docente_resumen WHERE anno = ? AND docente_norm = ?', [annoNum, norm]);
    return {
        anno: annoNum,
        docente_norm: norm,
        detalles_eliminados: rDet.changes || 0,
        resumen_eliminado: rRes.changes || 0
    };
}

function generarPlantillaCargaExcel() {
    const wb = xlsx.utils.book_new();
    const datosEjemplo = [
        {
            Docente_Nombre: 'Juan López',
            Docente_Email: 'juan.lopez@colegiocerrogrande.cl',
            Horas_Contrato: 38,
            Curso: '5° BASICO A',
            Asignatura: 'MATEMATICA',
            Clases_Semanales: 3
        },
        {
            Docente_Nombre: 'Juan López',
            Docente_Email: 'juan.lopez@colegiocerrogrande.cl',
            Horas_Contrato: 38,
            Curso: '3° BASICO A',
            Asignatura: 'BIOLOGIA',
            Clases_Semanales: 2
        },
        {
            Docente_Nombre: 'María Pérez',
            Docente_Email: '',
            Horas_Contrato: 30,
            Curso: '6to básico',
            Asignatura: 'CIENCIAS NATURALES',
            Clases_Semanales: 2
        }
    ];
    const ws = xlsx.utils.json_to_sheet(datosEjemplo);
    ws['!cols'] = [
        { wch: 24 },
        { wch: 32 },
        { wch: 15 },
        { wch: 16 },
        { wch: 26 },
        { wch: 16 }
    ];
    xlsx.utils.book_append_sheet(wb, ws, 'Carga_Docente');

    const instrucciones = [
        { Campo: 'Docente_Nombre', Descripcion: 'Nombre completo del profesor/a (obligatorio si no hay email).' },
        { Campo: 'Docente_Email', Descripcion: 'Correo institucional opcional. Facilita el vínculo exacto con la tabla de usuarios.' },
        { Campo: 'Horas_Contrato', Descripcion: 'Horas semanales contratadas. Basta con informarlo en una fila del docente.' },
        { Campo: 'Curso', Descripcion: 'Ej: "5° BASICO A", "I° MEDIO B". Si escribes solo el nivel (ej: "5to básico"), se expande a A y B.' },
        { Campo: 'Asignatura', Descripcion: 'Nombre de la asignatura (ej: MATEMATICA, BIOLOGIA, LENGUAJE Y COMUNICACION).' },
        { Campo: 'Clases_Semanales', Descripcion: 'Cantidad de sesiones/clases a la semana para ese curso y asignatura (entero >= 1).' },
        { Campo: 'Cursos_Validos', Descripcion: CURSOS_CANONICOS.join(', ') }
    ];
    const wsInst = xlsx.utils.json_to_sheet(instrucciones);
    wsInst['!cols'] = [{ wch: 20 }, { wch: 90 }];
    xlsx.utils.book_append_sheet(wb, wsInst, 'Instrucciones');

    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

async function importarCargaExcel(buffer, { anno = 2026, modo = 'actualizar_docentes', actualizado_por = '' } = {}) {
    const annoNum = parseInt(anno, 10) || 2026;
    const wb = xlsx.read(buffer, { type: 'buffer' });
    if (!wb.SheetNames || wb.SheetNames.length === 0) {
        throw new Error('El archivo Excel no contiene hojas válidas.');
    }

    const sheetName = wb.SheetNames.find(n => normalizarClaveHeader(n) === 'carga_docente')
        || wb.SheetNames.find(n => !normalizarClaveHeader(n).includes('instruccion'))
        || wb.SheetNames[0];

    const rawRows = xlsx.utils.sheet_to_json(wb.Sheets[sheetName], { defval: '' });
    if (!rawRows || rawRows.length === 0) {
        throw new Error('La hoja seleccionada no contiene filas de datos.');
    }

    const pick = (rowMap, aliases) => {
        for (const a of aliases) {
            if (rowMap.has(a) && String(rowMap.get(a)).trim() !== '') {
                return rowMap.get(a);
            }
        }
        return '';
    };

    const usuarios = await queryAll('SELECT id, email, nombre FROM usuarios');
    const porDocente = new Map();
    const advertencias = [];

    rawRows.forEach((row, idx) => {
        const filaExcel = idx + 2;
        const rowMap = new Map();
        Object.keys(row).forEach(k => rowMap.set(normalizarClaveHeader(k), row[k]));

        const nombreRaw = String(pick(rowMap, ['docente_nombre', 'docente', 'profesor', 'nombre', 'nombre_docente', 'nombre_profesor'])).trim();
        const emailRaw = String(pick(rowMap, ['docente_email', 'email', 'correo', 'mail'])).trim();
        const horasRaw = pick(rowMap, ['horas_contrato', 'horas', 'carga_horaria', 'horas_totales', 'hrs']);
        const cursoRaw = String(pick(rowMap, ['curso', 'cursos', 'nivel'])).trim();
        const asigRaw = String(pick(rowMap, ['asignatura', 'materia', 'ramo', 'subsector'])).trim();
        const clasesRaw = pick(rowMap, ['clases_semanales', 'clases', 'n_clases', 'cantidad_clases', 'sesiones']);

        if (!nombreRaw && !emailRaw && !cursoRaw && !asigRaw) return;
        if (!nombreRaw && !emailRaw) {
            advertencias.push(`Fila ${filaExcel}: omitida por falta de docente.`);
            return;
        }

        const resolved = resolverDocenteContraUsuarios(emailRaw, nombreRaw, usuarios);
        if (!porDocente.has(resolved.docente_norm)) {
            porDocente.set(resolved.docente_norm, {
                ...resolved,
                horas_contrato: 0,
                asignaciones: new Map()
            });
        }
        const entry = porDocente.get(resolved.docente_norm);

        if (horasRaw !== '' && horasRaw !== null && horasRaw !== undefined) {
            const hVal = parseNumeroPositivo(horasRaw, -1);
            if (hVal >= 0 && (hVal > 0 || entry.horas_contrato === 0)) {
                entry.horas_contrato = hVal;
            }
        }

        if (!cursoRaw && !asigRaw) return;
        const cursosExpand = normalizarCursosEntrada(cursoRaw);
        const asigNorm = normalizarAsignaturaEntrada(asigRaw);
        const clasesNum = Math.max(1, parseInt(clasesRaw, 10) || 1);

        if (cursosExpand.length === 0 || !asigNorm) {
            advertencias.push(`Fila ${filaExcel}: curso o asignatura inválido ("${cursoRaw}" / "${asigRaw}").`);
            return;
        }

        if (cursosExpand.length > 1) {
            advertencias.push(`Fila ${filaExcel}: "${cursoRaw}" expandido a ${cursosExpand.join(', ')}.`);
        }

        for (const cur of cursosExpand) {
            entry.asignaciones.set(`${cur}___${asigNorm}`, {
                curso: cur,
                asignatura: asigNorm,
                clases_semanales: clasesNum
            });
        }
    });

    if (porDocente.size === 0) {
        throw new Error('No se encontraron registros válidos de docentes en el archivo Excel.');
    }

    const db = getDb();
    let asignacionesImportadas = 0;
    let usuariosCreados = 0;

    for (const doc of porDocente.values()) {
        if (!doc.usuario_id) {
            const asegurado = await asegurarUsuarioDocente(doc, usuarios);
            doc.docente_email = asegurado.docente_email;
            doc.docente_norm = asegurado.docente_norm;
            doc.usuario_id = asegurado.usuario_id;
            if (asegurado.usuario_creado) usuariosCreados++;
        }
    }

    await new Promise((resolve, reject) => {
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');
            if (modo === 'reemplazar_anno') {
                db.run('DELETE FROM carga_docente_detalle WHERE anno = ?', [annoNum]);
                db.run('DELETE FROM carga_docente_resumen WHERE anno = ?', [annoNum]);
            }

            for (const doc of porDocente.values()) {
                if (modo !== 'reemplazar_anno') {
                    db.run('DELETE FROM carga_docente_detalle WHERE anno = ? AND docente_norm = ?', [annoNum, doc.docente_norm]);
                }
                db.run(`
                    INSERT INTO carga_docente_resumen (anno, docente_email, docente_nombre, docente_norm, horas_contrato, observaciones, actualizado_por, actualizado_en)
                    VALUES (?, ?, ?, ?, ?, '', ?, CURRENT_TIMESTAMP)
                    ON CONFLICT(anno, docente_norm) DO UPDATE SET
                        docente_email = excluded.docente_email,
                        docente_nombre = excluded.docente_nombre,
                        horas_contrato = CASE WHEN excluded.horas_contrato > 0 THEN excluded.horas_contrato ELSE carga_docente_resumen.horas_contrato END,
                        actualizado_por = excluded.actualizado_por,
                        actualizado_en = CURRENT_TIMESTAMP
                `, [annoNum, doc.docente_email, doc.docente_nombre, doc.docente_norm, doc.horas_contrato, actualizado_por || '']);

                for (const det of doc.asignaciones.values()) {
                    asignacionesImportadas++;
                    db.run(`
                        INSERT INTO carga_docente_detalle (anno, docente_email, docente_nombre, docente_norm, curso, asignatura, clases_semanales, actualizado_en)
                        VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                    `, [annoNum, doc.docente_email, doc.docente_nombre, doc.docente_norm, det.curso, det.asignatura, det.clases_semanales]);
                }
            }

            db.run('COMMIT', (err) => {
                if (err) {
                    db.run('ROLLBACK', () => reject(err));
                } else {
                    resolve();
                }
            });
        });
    });

    return {
        anno: annoNum,
        modo,
        docentes_importados: porDocente.size,
        asignaciones_importadas: asignacionesImportadas,
        usuarios_creados: usuariosCreados,
        advertencias: advertencias.slice(0, 30)
    };
}

function generarPlantillaHorariosExcel() {
    const wb = xlsx.utils.book_new();
    const datos = [
        { CURSO: '5° BASICO A', DIA: 'LUNES', BLOQUE: 1, ASIGNATURA: 'MATEMATICA', PROFESOR: 'Juan López' },
        { CURSO: '5° BASICO A', DIA: 'LUNES', BLOQUE: 2, ASIGNATURA: 'MATEMATICA', PROFESOR: 'Juan López' },
        { CURSO: '5° BASICO A', DIA: 'MIERCOLES', BLOQUE: 3, ASIGNATURA: 'MATEMATICA', PROFESOR: 'Juan López' },
        { CURSO: '3° BASICO A', DIA: 'MARTES', BLOQUE: 1, ASIGNATURA: 'BIOLOGIA', PROFESOR: 'Juan López' }
    ];
    const ws = xlsx.utils.json_to_sheet(datos);
    ws['!cols'] = [{ wch: 16 }, { wch: 14 }, { wch: 10 }, { wch: 24 }, { wch: 24 }];
    xlsx.utils.book_append_sheet(wb, ws, 'Horarios');
    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

async function importarHorariosExcel(buffer, { anno = 2026, modo = 'reemplazar_anno' } = {}) {
    const annoNum = parseInt(anno, 10) || 2026;
    const wb = xlsx.read(buffer, { type: 'buffer' });
    if (!wb.SheetNames || wb.SheetNames.length === 0) {
        throw new Error('El archivo Excel no contiene hojas válidas.');
    }

    const sheetName = wb.SheetNames.find(n => normalizarClaveHeader(n).includes('base_de_datos_final_horarios'))
        || wb.SheetNames.find(n => normalizarClaveHeader(n) === 'horarios')
        || wb.SheetNames[0];

    const rawRows = xlsx.utils.sheet_to_json(wb.Sheets[sheetName], { defval: '' });
    if (!rawRows || rawRows.length === 0) {
        throw new Error('La hoja seleccionada no contiene bloques de horario.');
    }

    const registros = [];
    const advertencias = [];
    const cursosSet = new Set();
    const profesSet = new Set();

    rawRows.forEach((row, idx) => {
        const filaExcel = idx + 2;
        const rowMap = new Map();
        Object.keys(row).forEach(k => rowMap.set(normalizarClaveHeader(k), row[k]));

        const cursoRaw = String(rowMap.get('curso') || '').trim();
        const diaRaw = String(rowMap.get('dia') || '').trim();
        const bloqueRaw = rowMap.get('bloque');
        const asigRaw = String(rowMap.get('asignatura') || rowMap.get('materia') || '').trim();
        const profRaw = String(rowMap.get('profesor') || rowMap.get('docente') || '').trim();

        if (!cursoRaw && !diaRaw && !asigRaw && !profRaw) return;

        const cursoList = normalizarCursosEntrada(cursoRaw);
        const cursoNorm = cursoList[0] || normalizarToken(cursoRaw);
        const diaNorm = normalizarDiaHorario(diaRaw);
        const bloqueNum = parseInt(bloqueRaw, 10);
        const colsProf = [
            profRaw,
            String(rowMap.get('profesor_2') || '').trim(),
            String(rowMap.get('profesor_3') || '').trim(),
            String(rowMap.get('profesor_4') || '').trim(),
            String(rowMap.get('profesor_5') || '').trim()
        ].filter(Boolean);

        const asigBase = normalizarAsignaturaEntrada(asigRaw, cursoNorm);
        if (!cursoNorm || !diaNorm || !Number.isInteger(bloqueNum) || bloqueNum < 1 || bloqueNum > 14 || !asigBase) {
            advertencias.push(`Fila ${filaExcel}: datos incompletos o inválidos (${cursoRaw} / ${diaRaw} / B${bloqueRaw} / ${asigRaw}).`);
            return;
        }

        cursosSet.add(cursoNorm);
        if (colsProf.length === 0) {
            registros.push({ curso: cursoNorm, dia: diaNorm, bloque: bloqueNum, asignatura: asigBase, profesor: 'Sin asignar' });
            return;
        }

        colsProf.forEach(pCell => {
            const mSub = pCell.match(/^([^(]+)\(([^)]+)\)\s*$/);
            let profFinal = pCell;
            let asigFinal = asigBase;
            if (mSub && (/^ELECTIVO\b/i.test(asigRaw) || /^DIFERENCIADO\b/i.test(asigRaw))) {
                profFinal = mSub[1].trim();
                asigFinal = normalizarAsignaturaEntrada(mSub[2].trim(), cursoNorm) || asigBase;
            }
            if (profFinal) profesSet.add(profFinal);
            registros.push({
                curso: cursoNorm,
                dia: diaNorm,
                bloque: bloqueNum,
                asignatura: asigFinal,
                profesor: profFinal || 'Sin asignar'
            });
        });
    });

    if (registros.length === 0) {
        throw new Error('No se encontraron bloques de horario válidos en el archivo.');
    }

    const db = getDb();
    await new Promise((resolve, reject) => {
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');
            if (modo === 'reemplazar_anno') {
                db.run('DELETE FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026))', [annoNum, annoNum]);
            }
            for (const r of registros) {
                if (modo === 'combinar') {
                    db.run('DELETE FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026)) AND UPPER(TRIM(curso)) = UPPER(TRIM(?)) AND UPPER(TRIM(dia)) = UPPER(TRIM(?)) AND bloque = ?', [annoNum, annoNum, r.curso, r.dia, r.bloque]);
                }
                db.run('INSERT INTO horarios (curso, dia, bloque, asignatura, profesor, anno) VALUES (?, ?, ?, ?, ?, ?)', [r.curso, r.dia, r.bloque, r.asignatura, r.profesor, annoNum]);
            }
            db.run('COMMIT', (err) => {
                if (err) {
                    db.run('ROLLBACK', () => reject(err));
                } else {
                    resolve();
                }
            });
        });
    });

    return {
        anno: annoNum,
        modo,
        bloques_importados: registros.length,
        cursos_detectados: cursosSet.size,
        profesores_detectados: profesSet.size,
        advertencias: advertencias.slice(0, 30)
    };
}

async function vaciarHorariosAnno(anno = 2026) {
    const annoNum = parseInt(anno, 10) || 2026;
    const res = await queryRun('DELETE FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026))', [annoNum, annoNum]);
    return {
        anno: annoNum,
        eliminados: res.changes || 0
    };
}

async function obtenerCargaDocenteResumenPorEmail(anno = 2026) {
    const annoNum = parseInt(anno, 10) || 2026;
    const [resumenes, detalles] = await Promise.all([
        queryAll('SELECT docente_norm, docente_email, docente_nombre, horas_contrato FROM carga_docente_resumen WHERE anno = ?', [annoNum]),
        queryAll('SELECT docente_norm, docente_email, docente_nombre, curso, asignatura, clases_semanales FROM carga_docente_detalle WHERE anno = ?', [annoNum])
    ]);
    return { resumenes, detalles };
}

async function obtenerReemplazosActivosAnno(anno = 2026) {
    const annoNum = parseInt(anno, 10) || 2026;
    return await queryAll(
        'SELECT * FROM docentes_reemplazos WHERE anno = ? AND activo = 1 ORDER BY creado_en DESC, id DESC',
        [annoNum]
    );
}

async function listarReemplazos(anno = 2026) {
    const annoNum = parseInt(anno, 10) || 2026;
    const [reemplazos, usuarios, cargaRes, horProfes] = await Promise.all([
        queryAll('SELECT * FROM docentes_reemplazos WHERE anno = ? ORDER BY activo DESC, creado_en DESC, id DESC', [annoNum]),
        queryAll('SELECT id, email, nombre, rol, activo FROM usuarios ORDER BY nombre ASC'),
        queryAll('SELECT docente_email, docente_nombre, docente_norm FROM carga_docente_resumen WHERE anno = ?', [annoNum]).catch(() => []),
        queryAll('SELECT DISTINCT profesor FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026)) AND profesor IS NOT NULL AND TRIM(profesor) != ""', [annoNum, annoNum]).catch(() => [])
    ]);

    const titMap = new Map();
    const addTitular = (nombre, email = '') => {
        const nom = String(nombre || '').trim();
        const em = String(email || '').trim().toLowerCase();
        if (!nom && !em) return;
        const resolved = resolverDocenteContraUsuarios(em, nom, usuarios);
        if (!titMap.has(resolved.docente_norm)) {
            titMap.set(resolved.docente_norm, {
                docente_norm: resolved.docente_norm,
                docente_nombre: resolved.docente_nombre,
                docente_email: resolved.docente_email || ''
            });
        }
    };
    usuarios.filter(u => u.activo !== 0).forEach(u => addTitular(u.nombre, u.email));
    cargaRes.forEach(c => addTitular(c.docente_nombre, c.docente_email));
    horProfes.forEach(h => addTitular(h.profesor, ''));

    const docentes_titulares = Array.from(titMap.values()).sort((a, b) => a.docente_nombre.localeCompare(b.docente_nombre, 'es'));

    return {
        anno: annoNum,
        reemplazos,
        activos: reemplazos.filter(r => r.activo === 1),
        historico: reemplazos.filter(r => r.activo !== 1),
        docentes_titulares,
        usuarios: usuarios.map(u => ({
            id: u.id,
            email: u.email,
            nombre: u.nombre,
            rol: u.rol,
            activo: u.activo !== 0 ? 1 : 0
        }))
    };
}

function slugEmailTemporal(nombre) {
    const slug = stripAccents(String(nombre || 'reemplazo'))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '.')
        .replace(/^\.+|\.+$/g, '')
        .slice(0, 32) || 'docente';
    return `${slug}.reemplazo@colegiocerrogrande.cl`;
}

async function crearReemplazoDocente(payload = {}, usuarioActor = {}) {
    const annoNum = parseInt(payload.anno, 10) || 2026;
    const modo = payload.modo_reemplazante === 'temporal' ? 'temporal' : 'existente';
    const fecha_inicio = String(payload.fecha_inicio || '').trim();
    const fecha_fin = String(payload.fecha_fin || '').trim();
    const motivo = String(payload.motivo || 'Licencia médica').trim() || 'Licencia médica';
    const agregarCodoc = payload.agregar_como_codocente === undefined ? true : Boolean(payload.agregar_como_codocente);

    if (!String(payload.titular_nombre || '').trim() && !String(payload.titular_email || '').trim()) {
        throw new Error('Debes seleccionar al docente titular que será reemplazado.');
    }

    const usuarios = await queryAll('SELECT id, email, nombre, rol, activo FROM usuarios');
    const titular = resolverDocenteContraUsuarios(payload.titular_email, payload.titular_nombre, usuarios);

    let reemplazante;
    let esTemporal = 0;
    let usuarioTemporalCreado = false;

    if (modo === 'temporal') {
        const nomTemp = String(payload.reemplazante_nombre || '').trim();
        if (!nomTemp) {
            throw new Error('Debes ingresar el nombre completo del docente temporal.');
        }
        const emailTemp = String(payload.reemplazante_email || '').trim().toLowerCase() || slugEmailTemporal(nomTemp);
        const pinTemp = String(payload.pin_temporal || '').trim();
        if (pinTemp && (pinTemp.length < 4 || pinTemp.length > 8)) {
            throw new Error('El PIN temporal debe tener entre 4 y 8 caracteres.');
        }

        if (pinTemp) {
            await queryRun('ALTER TABLE usuarios ADD COLUMN acceso_sin_google INTEGER DEFAULT 0').catch(() => {});
            await queryRun('ALTER TABLE usuarios ADD COLUMN pase_inicio DATETIME').catch(() => {});
            await queryRun('ALTER TABLE usuarios ADD COLUMN pase_expira_en DATETIME').catch(() => {});
            const fFin = String(payload.fecha_fin || '').trim();
            const expIso = /^\d{4}-\d{2}-\d{2}$/.test(fFin) ? new Date(`${fFin}T23:59:59`).toISOString() : null;
            await queryRun(`
                INSERT INTO usuarios (email, nombre, rol, activo, pin, acceso_sin_google, pase_inicio, pase_expira_en)
                VALUES (?, ?, 'Profesor', 1, ?, 1, ?, ?)
                ON CONFLICT(email) DO UPDATE SET
                    nombre = excluded.nombre,
                    activo = 1,
                    pin = excluded.pin,
                    acceso_sin_google = 1,
                    pase_inicio = excluded.pase_inicio,
                    pase_expira_en = COALESCE(excluded.pase_expira_en, usuarios.pase_expira_en)
            `, [emailTemp, nomTemp, pinTemp, new Date().toISOString(), expIso]);
        } else {
            await queryRun(`
                INSERT INTO usuarios (email, nombre, rol, activo)
                VALUES (?, ?, 'Profesor', 1)
                ON CONFLICT(email) DO UPDATE SET
                    nombre = excluded.nombre,
                    activo = 1
            `, [emailTemp, nomTemp]);
        }

        usuarioTemporalCreado = true;
        esTemporal = 1;
        reemplazante = {
            docente_email: emailTemp,
            docente_nombre: nomTemp,
            docente_norm: emailTemp
        };
    } else {
        if (!String(payload.reemplazante_nombre || '').trim() && !String(payload.reemplazante_email || '').trim()) {
            throw new Error('Debes seleccionar al docente reemplazante.');
        }
        reemplazante = resolverDocenteContraUsuarios(payload.reemplazante_email, payload.reemplazante_nombre, usuarios);
        esTemporal = 0;
    }

    if (titular.docente_norm === reemplazante.docente_norm) {
        throw new Error('El docente reemplazante no puede ser el mismo docente titular.');
    }

    await queryRun(
        'UPDATE docentes_reemplazos SET activo = 0, finalizado_en = CURRENT_TIMESTAMP WHERE anno = ? AND titular_norm = ? AND activo = 1',
        [annoNum, titular.docente_norm]
    );

    const ins = await queryRun(`
        INSERT INTO docentes_reemplazos (
            anno, titular_email, titular_nombre, titular_norm,
            reemplazante_email, reemplazante_nombre, reemplazante_norm,
            es_temporal, fecha_inicio, fecha_fin, motivo, activo, creado_por
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
    `, [
        annoNum,
        titular.docente_email,
        titular.docente_nombre,
        titular.docente_norm,
        reemplazante.docente_email,
        reemplazante.docente_nombre,
        reemplazante.docente_norm,
        esTemporal,
        fecha_inicio,
        fecha_fin,
        motivo,
        usuarioActor.email || usuarioActor.nombre || ''
    ]);

    let planesCodocActualizados = 0;
    if (agregarCodoc) {
        const planesTitular = await queryAll('SELECT id, docente_responsable, docentes_colaboradores FROM planificaciones WHERE anio = ?', [annoNum]);
        for (const p of planesTitular) {
            const resp = String(p.docente_responsable || '');
            const esDelTitular = coincideFilaCargaConDocente(
                { docente_email: titular.docente_email, docente_nombre: titular.docente_nombre, docente_norm: titular.docente_norm },
                resp.includes('@') ? resp : '',
                resp
            );
            if (!esDelTitular) continue;
            let colabs = [];
            try { colabs = JSON.parse(p.docentes_colaboradores || '[]'); } catch (e) { colabs = []; }
            if (!Array.isArray(colabs)) colabs = [];
            const yaEsta = colabs.some(c => {
                const txt = typeof c === 'string' ? c : (c && (c.email || c.nombre) || '');
                return stripAccentsUpper(txt) === stripAccentsUpper(reemplazante.docente_nombre)
                    || (reemplazante.docente_email && String(txt).toLowerCase().trim() === reemplazante.docente_email);
            });
            if (!yaEsta) {
                colabs.push(reemplazante.docente_nombre);
                await queryRun('UPDATE planificaciones SET docentes_colaboradores = ?, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?', [JSON.stringify(colabs), p.id]);
                planesCodocActualizados++;
            }
        }
    }

    const reemplazo = await queryGet('SELECT * FROM docentes_reemplazos WHERE id = ?', [ins.lastID]);
    return {
        success: true,
        id: ins.lastID,
        reemplazo,
        usuario_temporal_creado: usuarioTemporalCreado,
        planes_codocente_actualizados: planesCodocActualizados
    };
}

async function finalizarReemplazoDocente(id, { desactivar_temporal = false } = {}) {
    const idNum = parseInt(id, 10);
    if (!idNum) throw new Error('ID de reemplazo inválido.');
    const row = await queryGet('SELECT * FROM docentes_reemplazos WHERE id = ?', [idNum]);
    if (!row) throw new Error('Reemplazo no encontrado.');

    await queryRun('UPDATE docentes_reemplazos SET activo = 0, finalizado_en = CURRENT_TIMESTAMP WHERE id = ?', [idNum]);

    let cuentaTemporalDesactivada = false;
    if (desactivar_temporal && row.es_temporal === 1 && row.reemplazante_email) {
        const resU = await queryRun('UPDATE usuarios SET activo = 0 WHERE LOWER(email) = LOWER(?)', [row.reemplazante_email]);
        cuentaTemporalDesactivada = (resU.changes || 0) > 0;
    }

    return {
        success: true,
        id: idNum,
        reemplazo: { ...row, activo: 0 },
        cuenta_temporal_desactivada: cuentaTemporalDesactivada
    };
}

async function eliminarReemplazoDocente(id) {
    const idNum = parseInt(id, 10);
    if (!idNum) throw new Error('ID de reemplazo inválido.');
    const res = await queryRun('DELETE FROM docentes_reemplazos WHERE id = ?', [idNum]);
    return { success: true, eliminados: res.changes || 0 };
}

async function obtenerHorariosFiltrados({ anno = 2026, curso = '', profesor = '', asignatura = '' } = {}) {
    const annoNum = parseInt(anno, 10) || 2026;
    const rows = await queryAll(
        'SELECT * FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026)) ORDER BY curso ASC, dia ASC, CAST(bloque AS INTEGER) ASC',
        [annoNum, annoNum]
    );
    const fCurso = String(curso || '').trim();
    const fProf = String(profesor || '').trim();
    const fAsig = String(asignatura || '').trim();
    return rows.filter(h =>
        (!fCurso || h.curso === fCurso) &&
        (!fProf || h.profesor === fProf) &&
        (!fAsig || h.asignatura === fAsig)
    );
}

function agruparPorDiaBloque(rows) {
    const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    const diasPref = dias.map(d => stripAccents(d).toLowerCase().slice(0, 2));
    const maxBloque = Math.max(10, ...rows.map(r => parseInt(r.bloque, 10) || 0));
    const bloques = Array.from({ length: maxBloque }, (_, i) => i + 1);
    const grid = {};
    bloques.forEach(b => {
        grid[b] = {};
        dias.forEach(d => { grid[b][d] = []; });
    });
    rows.forEach(h => {
        const b = parseInt(h.bloque, 10);
        if (!b || !grid[b]) return;
        const dNorm = stripAccents(h.dia || '').toLowerCase().trim();
        const idx = diasPref.findIndex(p => dNorm.startsWith(p));
        if (idx >= 0) {
            grid[b][dias[idx]].push(h);
        }
    });
    return { dias, bloques, grid };
}

async function generarHorariosExcel({ anno = 2026, curso = '', profesor = '', asignatura = '' } = {}) {
    const annoNum = parseInt(anno, 10) || 2026;
    const rows = await obtenerHorariosFiltrados({ anno: annoNum, curso, profesor, asignatura });
    const { dias, bloques, grid } = agruparPorDiaBloque(rows);

    const wb = xlsx.utils.book_new();

    const matriz = [['Bloque', ...dias]];
    bloques.forEach(b => {
        const fila = [b];
        dias.forEach(d => {
            const clases = grid[b][d] || [];
            fila.push(clases.map(c => `${c.asignatura || ''} (${c.curso || ''}) - ${c.profesor || ''}`.trim()).join('\n'));
        });
        matriz.push(fila);
    });
    const wsMatriz = xlsx.utils.aoa_to_sheet(matriz);
    wsMatriz['!cols'] = [{ wch: 10 }, ...dias.map(() => ({ wch: 30 }))];
    xlsx.utils.book_append_sheet(wb, wsMatriz, 'Malla Horaria');

    const detalle = rows.map(h => ({
        Año: h.anno || annoNum,
        Curso: h.curso || '',
        Día: h.dia || '',
        Bloque: parseInt(h.bloque, 10) || h.bloque || '',
        Asignatura: h.asignatura || '',
        Profesor: h.profesor || ''
    }));
    const wsDet = xlsx.utils.json_to_sheet(detalle.length ? detalle : [{ Año: annoNum, Curso: '', Día: '', Bloque: '', Asignatura: '', Profesor: '' }]);
    wsDet['!cols'] = [{ wch: 8 }, { wch: 18 }, { wch: 13 }, { wch: 9 }, { wch: 28 }, { wch: 26 }];
    xlsx.utils.book_append_sheet(wb, wsDet, 'Detalle Bloques');

    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

async function generarHorariosPDF({ anno = 2026, curso = '', profesor = '', asignatura = '' } = {}) {
    const annoNum = parseInt(anno, 10) || 2026;
    const rows = await obtenerHorariosFiltrados({ anno: annoNum, curso, profesor, asignatura });
    const { dias, bloques, grid } = agruparPorDiaBloque(rows);

    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({ layout: 'landscape', size: 'LETTER', margin: 28, bufferPages: true });
        const chunks = [];
        doc.on('data', c => chunks.push(c));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        const pageW = doc.page.width - doc.page.margins.left - doc.page.margins.right;
        const pageH = doc.page.height;
        const left = doc.page.margins.left;
        const bottomLimit = pageH - doc.page.margins.bottom - 14;
        const colBloqueW = 44;
        const colDiaW = (pageW - colBloqueW) / dias.length;

        const filtros = [];
        if (curso) filtros.push(`Curso: ${curso}`);
        if (profesor) filtros.push(`Profesor: ${profesor}`);
        if (asignatura) filtros.push(`Asignatura: ${asignatura}`);
        const subtitulo = filtros.length ? filtros.join('  |  ') : 'Todos los cursos, profesores y asignaturas';

        const drawHeader = () => {
            doc.rect(left, doc.y, pageW, 44).fill('#1e293b');
            const topY = doc.y;
            doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(14)
                .text(`Malla de Horarios — Año Escolar ${annoNum}`, left + 12, topY + 8, { width: pageW - 140 });
            doc.fillColor('#cbd5e1').font('Helvetica').fontSize(8.5)
                .text(`${subtitulo}   (${rows.length} bloques)`, left + 12, topY + 26, { width: pageW - 140 });
            doc.fillColor('#94a3b8').font('Helvetica').fontSize(7.5)
                .text(`Generado: ${new Date().toLocaleDateString('es-CL')}`, left + pageW - 125, topY + 16, { width: 115, align: 'right' });
            doc.y = topY + 52;
        };

        const drawTableHead = () => {
            const y = doc.y;
            const hHead = 20;
            doc.rect(left, y, colBloqueW, hHead).fill('#0f172a');
            doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(8.5)
                .text('Bloque', left, y + 6, { width: colBloqueW, align: 'center' });
            dias.forEach((d, i) => {
                const x = left + colBloqueW + i * colDiaW;
                doc.rect(x, y, colDiaW, hHead).fill('#0f172a');
                doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(8.5)
                    .text(d, x, y + 6, { width: colDiaW, align: 'center' });
            });
            doc.y = y + hHead;
        };

        drawHeader();
        drawTableHead();

        if (rows.length === 0) {
            doc.moveDown(1);
            doc.fillColor('#64748b').font('Helvetica').fontSize(10)
                .text('No hay bloques horarios registrados para los filtros seleccionados.', { align: 'center' });
        } else {
            const compacto = rows.length > 80;
            const fontSize = compacto ? 5.8 : 6.8;
            bloques.forEach(b => {
                const textos = dias.map(d => {
                    const clases = grid[b][d] || [];
                    return clases.map(c => {
                        const extra = curso ? '' : ` (${c.curso || ''})`;
                        const profTxt = profesor ? '' : `\n${c.profesor || ''}`;
                        return `${c.asignatura || ''}${extra}${profTxt}`.trim();
                    }).join('\n---\n');
                });

                doc.font('Helvetica').fontSize(fontSize);
                let maxH = 26;
                textos.forEach(t => {
                    if (!t) return;
                    const th = doc.heightOfString(t, { width: colDiaW - 6, lineGap: 0.8 }) + 8;
                    if (th > maxH) maxH = th;
                });

                if (doc.y + maxH > bottomLimit) {
                    doc.addPage();
                    drawTableHead();
                }

                const y = doc.y;
                doc.rect(left, y, colBloqueW, maxH).fillAndStroke('#f1f5f9', '#cbd5e1');
                doc.fillColor('#0f172a').font('Helvetica-Bold').fontSize(8.5)
                    .text(String(b), left, y + (maxH - 10) / 2, { width: colBloqueW, align: 'center' });

                dias.forEach((d, i) => {
                    const x = left + colBloqueW + i * colDiaW;
                    const txt = textos[i];
                    doc.rect(x, y, colDiaW, maxH).fillAndStroke(txt ? '#ffffff' : '#f8fafc', '#cbd5e1');
                    if (txt) {
                        doc.fillColor('#1e293b').font('Helvetica').fontSize(fontSize)
                            .text(txt, x + 3, y + 4, { width: colDiaW - 6, lineGap: 0.8 });
                    }
                });
                doc.y = y + maxH;
            });
        }

        doc.end();
    });
}

async function obtenerCargaFiltrada({ anno = 2026, q = '', curso = '', asignatura = '' } = {}) {
    const data = await listarCargaDocente(anno);
    const qNorm = stripAccents(String(q || '')).toLowerCase().trim();
    const fCurso = String(curso || '').trim();
    const fAsig = String(asignatura || '').trim();
    const docentes = (data.docentes || []).filter(d => {
        const asigs = d.asignaciones || [];
        if (fCurso && !asigs.some(a => a.curso === fCurso)) return false;
        if (fAsig && !asigs.some(a => a.asignatura === fAsig)) return false;
        if (qNorm) {
            const hayDoc = stripAccents(d.docente_nombre || '').toLowerCase().includes(qNorm)
                || stripAccents(d.docente_email || '').toLowerCase().includes(qNorm);
            const hayAsig = asigs.some(a =>
                stripAccents(a.curso || '').toLowerCase().includes(qNorm)
                || stripAccents(a.asignatura || '').toLowerCase().includes(qNorm)
            );
            if (!hayDoc && !hayAsig) return false;
        }
        return true;
    });
    return { anno: parseInt(anno, 10) || 2026, docentes, kpis: data.kpis || {} };
}

async function generarCargaExcel({ anno = 2026, q = '', curso = '', asignatura = '' } = {}) {
    const { anno: annoNum, docentes } = await obtenerCargaFiltrada({ anno, q, curso, asignatura });
    const wb = xlsx.utils.book_new();

    const resumenRows = docentes.map(d => ({
        Docente: d.docente_nombre || '',
        Email: d.docente_email || '',
        'Horas Contrato': Number(d.horas_contrato) || 0,
        'Clases / Sem': Number(d.total_clases_semanales) || 0,
        'Cant. Cursos/Asig': (d.asignaciones || []).length,
        'Cursos y Asignaturas': (d.asignaciones || []).map(a => `${a.curso} - ${a.asignatura} (${a.clases_semanales} cl.)`).join('; '),
        'Reemplazo Activo': d.reemplazo_activo ? `${d.reemplazo_activo.reemplazante_nombre} (${d.reemplazo_activo.motivo || 'Licencia'})` : '',
        Observaciones: d.observaciones || ''
    }));
    if (resumenRows.length > 0) {
        resumenRows.push({
            Docente: 'TOTAL',
            Email: `${docentes.length} docentes`,
            'Horas Contrato': docentes.reduce((s, d) => s + (Number(d.horas_contrato) || 0), 0),
            'Clases / Sem': docentes.reduce((s, d) => s + (Number(d.total_clases_semanales) || 0), 0),
            'Cant. Cursos/Asig': docentes.reduce((s, d) => s + (d.asignaciones || []).length, 0),
            'Cursos y Asignaturas': '',
            'Reemplazo Activo': '',
            Observaciones: ''
        });
    }
    const wsRes = xlsx.utils.json_to_sheet(resumenRows.length ? resumenRows : [{ Docente: '', Email: '', 'Horas Contrato': 0, 'Clases / Sem': 0 }]);
    wsRes['!cols'] = [{ wch: 28 }, { wch: 30 }, { wch: 15 }, { wch: 13 }, { wch: 16 }, { wch: 52 }, { wch: 26 }, { wch: 24 }];
    xlsx.utils.book_append_sheet(wb, wsRes, 'Resumen Docentes');

    const detRows = [];
    docentes.forEach(d => {
        (d.asignaciones || []).forEach(a => {
            detRows.push({
                Año: annoNum,
                Docente: d.docente_nombre || '',
                Email: d.docente_email || '',
                'Horas Contrato': Number(d.horas_contrato) || 0,
                Curso: a.curso || '',
                Asignatura: a.asignatura || '',
                'Clases / Sem': Number(a.clases_semanales) || 0,
                'Estado Planificación': a.estado_plan || (a.planificacion_id ? 'En edición' : 'Sin planificación')
            });
        });
    });
    const wsDet = xlsx.utils.json_to_sheet(detRows.length ? detRows : [{ Año: annoNum, Docente: '', Curso: '', Asignatura: '', 'Clases / Sem': 0 }]);
    wsDet['!cols'] = [{ wch: 8 }, { wch: 28 }, { wch: 30 }, { wch: 15 }, { wch: 18 }, { wch: 28 }, { wch: 13 }, { wch: 20 }];
    xlsx.utils.book_append_sheet(wb, wsDet, 'Detalle Asignaciones');

    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

async function generarCargaPDF({ anno = 2026, q = '', curso = '', asignatura = '' } = {}) {
    const { anno: annoNum, docentes } = await obtenerCargaFiltrada({ anno, q, curso, asignatura });

    const totalHoras = docentes.reduce((s, d) => s + (Number(d.horas_contrato) || 0), 0);
    const totalClases = docentes.reduce((s, d) => s + (Number(d.total_clases_semanales) || 0), 0);
    const totalAsigs = docentes.reduce((s, d) => s + (d.asignaciones || []).length, 0);

    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({ layout: 'landscape', size: 'LETTER', margin: 28, bufferPages: true });
        const chunks = [];
        doc.on('data', c => chunks.push(c));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        const pageW = doc.page.width - doc.page.margins.left - doc.page.margins.right;
        const pageH = doc.page.height;
        const left = doc.page.margins.left;
        const bottomLimit = pageH - doc.page.margins.bottom - 14;

        const wDoc = 195;
        const wHoras = 72;
        const wClases = 68;
        const wAsig = pageW - wDoc - wHoras - wClases;

        const filtros = [];
        if (curso) filtros.push(`Curso: ${curso}`);
        if (asignatura) filtros.push(`Asignatura: ${asignatura}`);
        if (q) filtros.push(`Búsqueda: "${q}"`);
        const subtitulo = filtros.length ? filtros.join('  |  ') : 'Dotación completa con carga asignada';

        const drawHeader = () => {
            const topY = doc.y;
            doc.rect(left, topY, pageW, 46).fill('#1e293b');
            doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(14)
                .text(`Carga Docente — Año Escolar ${annoNum}`, left + 12, topY + 8, { width: pageW - 140 });
            doc.fillColor('#cbd5e1').font('Helvetica').fontSize(8.5)
                .text(subtitulo, left + 12, topY + 27, { width: pageW - 140 });
            doc.fillColor('#94a3b8').font('Helvetica').fontSize(7.5)
                .text(`Generado: ${new Date().toLocaleDateString('es-CL')}`, left + pageW - 125, topY + 17, { width: 115, align: 'right' });

            const ky = topY + 52;
            const kW = pageW / 4;
            const kpis = [
                { lbl: 'Docentes', val: String(docentes.length), color: '#2563eb' },
                { lbl: 'Horas Contrato', val: `${totalHoras}h`, color: '#16a34a' },
                { lbl: 'Clases Semanales', val: String(totalClases), color: '#0891b2' },
                { lbl: 'Cursos / Asignaturas', val: String(totalAsigs), color: '#334155' }
            ];
            kpis.forEach((k, idx) => {
                const x = left + idx * kW;
                doc.rect(x + (idx > 0 ? 3 : 0), ky, kW - (idx > 0 ? 3 : 0), 30).fillAndStroke('#f8fafc', '#e2e8f0');
                doc.fillColor(k.color).font('Helvetica-Bold').fontSize(11)
                    .text(k.val, x + 10, ky + 4, { width: kW - 16 });
                doc.fillColor('#64748b').font('Helvetica').fontSize(7)
                    .text(k.lbl.toUpperCase(), x + 10, ky + 18, { width: kW - 16 });
            });
            doc.y = ky + 38;
        };

        const drawTableHead = () => {
            const y = doc.y;
            const hHead = 20;
            const cols = [
                { x: left, w: wDoc, t: 'Docente', a: 'left' },
                { x: left + wDoc, w: wHoras, t: 'Horas Contr.', a: 'center' },
                { x: left + wDoc + wHoras, w: wClases, t: 'Clases / Sem', a: 'center' },
                { x: left + wDoc + wHoras + wClases, w: wAsig, t: 'Cursos y Asignaturas Asignadas', a: 'left' }
            ];
            cols.forEach(c => {
                doc.rect(c.x, y, c.w, hHead).fill('#0f172a');
                doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(8)
                    .text(c.t, c.x + 6, y + 6, { width: c.w - 12, align: c.a });
            });
            doc.y = y + hHead;
        };

        drawHeader();
        drawTableHead();

        if (docentes.length === 0) {
            doc.moveDown(1);
            doc.fillColor('#64748b').font('Helvetica').fontSize(10)
                .text('No se encontraron docentes con carga asignada para los filtros seleccionados.', { align: 'center' });
        } else {
            docentes.forEach((d, idx) => {
                const infoDoc = [
                    d.docente_nombre || '',
                    d.docente_email || 'Sin correo vinculado',
                    d.reemplazo_activo ? `Reemplazo: ${d.reemplazo_activo.reemplazante_nombre}` : '',
                    d.observaciones || ''
                ].filter(Boolean).join('\n');

                const asigTxt = (d.asignaciones || []).length
                    ? (d.asignaciones || []).map(a => `${a.curso} · ${a.asignatura} (${a.clases_semanales} cl.)`).join('   |   ')
                    : 'Sin cursos asignados';

                doc.font('Helvetica').fontSize(7.3);
                const h1 = doc.heightOfString(infoDoc, { width: wDoc - 12, lineGap: 1 });
                const h2 = doc.heightOfString(asigTxt, { width: wAsig - 12, lineGap: 1.2 });
                const rowH = Math.max(26, Math.max(h1, h2) + 10);

                if (doc.y + rowH > bottomLimit) {
                    doc.addPage();
                    drawTableHead();
                }

                const y = doc.y;
                const bg = idx % 2 === 0 ? '#ffffff' : '#f8fafc';
                doc.rect(left, y, wDoc, rowH).fillAndStroke(bg, '#cbd5e1');
                doc.rect(left + wDoc, y, wHoras, rowH).fillAndStroke(bg, '#cbd5e1');
                doc.rect(left + wDoc + wHoras, y, wClases, rowH).fillAndStroke(bg, '#cbd5e1');
                doc.rect(left + wDoc + wHoras + wClases, y, wAsig, rowH).fillAndStroke(bg, '#cbd5e1');

                doc.fillColor('#0f172a').font('Helvetica-Bold').fontSize(7.6)
                    .text(d.docente_nombre || '', left + 6, y + 5, { width: wDoc - 12 });
                const subDoc = [
                    d.docente_email || 'Sin correo vinculado',
                    d.reemplazo_activo ? `Reemplazo: ${d.reemplazo_activo.reemplazante_nombre}` : '',
                    d.observaciones || ''
                ].filter(Boolean).join('\n');
                doc.fillColor('#64748b').font('Helvetica').fontSize(6.6)
                    .text(subDoc, left + 6, y + 15, { width: wDoc - 12, lineGap: 0.8 });

                doc.fillColor('#15803d').font('Helvetica-Bold').fontSize(8.2)
                    .text(`${d.horas_contrato || 0}h`, left + wDoc, y + (rowH - 9) / 2, { width: wHoras, align: 'center' });
                doc.fillColor('#2563eb').font('Helvetica-Bold').fontSize(8.2)
                    .text(String(d.total_clases_semanales || 0), left + wDoc + wHoras, y + (rowH - 9) / 2, { width: wClases, align: 'center' });
                doc.fillColor('#1e293b').font('Helvetica').fontSize(7.1)
                    .text(asigTxt, left + wDoc + wHoras + wClases + 6, y + 5, { width: wAsig - 12, lineGap: 1.2 });

                doc.y = y + rowH;
            });
        }

        doc.end();
    });
}

module.exports = {
    initCargaDocenteTables,
    stripAccentsUpper,
    normalizarCursosEntrada,
    normalizarAsignaturaEntrada,
    resolverDocenteContraUsuarios,
    coincideFilaCargaConDocente,
    listarCargaDocente,
    guardarCargaDocente,
    eliminarCargaDocente,
    generarPlantillaCargaExcel,
    importarCargaExcel,
    generarPlantillaHorariosExcel,
    importarHorariosExcel,
    vaciarHorariosAnno,
    obtenerCargaDocenteResumenPorEmail,
    obtenerReemplazosActivosAnno,
    listarReemplazos,
    crearReemplazoDocente,
    finalizarReemplazoDocente,
    eliminarReemplazoDocente,
    generarHorariosExcel,
    generarHorariosPDF,
    generarCargaExcel,
    generarCargaPDF,
    conciliarHorariosKinderYElectivos2026
};
