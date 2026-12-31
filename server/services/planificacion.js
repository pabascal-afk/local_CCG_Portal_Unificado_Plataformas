/**
 * Servicio Central de Planificación Curricular y Medición de Cobertura Académica
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const xlsx = require('xlsx');
const mailer = require('./mailer');
const auditoria = require('./auditoria');
const curriculoSeed = require('./curriculo_seed');
const cargaDocenteService = require('./carga_docente');
const { CURSOS_CANONICOS } = require('./calendario_normalizer');

function calcularSemanasEscolaresRangoSrv(fIniStr, fFinStr) {
    if (!fIniStr || !fFinStr || fFinStr < fIniStr) return 0;
    try {
        const fIni = new Date(fIniStr + 'T00:00:00');
        const fFin = new Date(fFinStr + 'T00:00:00');
        let cur = new Date(fIni);
        const day = cur.getDay();
        if (day === 0) cur.setDate(cur.getDate() + 1);
        else if (day > 1) cur.setDate(cur.getDate() - (day - 1));
        let count = 0;
        while (cur <= fFin && count < 60) {
            count++;
            cur.setDate(cur.getDate() + 7);
        }
        return count;
    } catch (e) {
        return 0;
    }
}

function extraerTodasClasesSemana(s) {
    if (!s || typeof s !== 'object') return [];
    const lista = [];
    if (Array.isArray(s.clases)) {
        s.clases.forEach(cl => { if (cl) lista.push(cl); });
    }
    if (s.clases_por_curso && typeof s.clases_por_curso === 'object') {
        Object.values(s.clases_por_curso).forEach(arr => {
            if (Array.isArray(arr)) {
                arr.forEach(cl => { if (cl) lista.push(cl); });
            }
        });
    }
    return lista;
}

function calcularAvanceSemanalUnidades(unidades = []) {
    const arr = Array.isArray(unidades) ? unidades : [];
    let totalSemanas = 0;
    let temaOk = 0;
    let oasOk = 0;
    let duaOk = 0;
    let semanasCompletas = 0;

    for (const u of arr) {
        if (!u) continue;
        let semanas = [];
        if (Array.isArray(u.desglose_semanal)) {
            semanas = u.desglose_semanal;
        } else if (typeof u.desglose_semanal === 'string') {
            try { semanas = JSON.parse(u.desglose_semanal || '[]'); } catch (e) { semanas = []; }
        }
        if (!Array.isArray(semanas)) semanas = [];
        const nSem = semanas.length > 0 ? semanas.length : calcularSemanasEscolaresRangoSrv(u.fecha_inicio, u.fecha_fin);
        totalSemanas += nSem;

        for (const s of semanas) {
            if (!s) continue;
            const clases = extraerTodasClasesSemana(s);
            const okTema = Boolean(
                (s.tema && String(s.tema).trim()) ||
                clases.some(cl => cl && cl.actividades && String(cl.actividades).trim())
            );
            const okOas = Boolean(
                (Array.isArray(s.oas_semana) && s.oas_semana.length > 0) ||
                (s.actividades_formativas && /\bOA\s*(?:\d+|[a-z])\b/i.test(String(s.actividades_formativas))) ||
                clases.some(cl => cl && Array.isArray(cl.oas_tags) && cl.oas_tags.length > 0)
            );
            const okDua = Boolean(
                (Array.isArray(s.tags) && s.tags.length > 0) ||
                (s.dua_adecuaciones && String(s.dua_adecuaciones).trim()) ||
                clases.some(cl => cl && ((Array.isArray(cl.dua_tags) && cl.dua_tags.length > 0) || (cl.dua && String(cl.dua).trim())))
            );
            if (okTema) temaOk++;
            if (okOas) oasOk++;
            if (okDua) duaOk++;
            if (okTema && okOas && okDua) semanasCompletas++;
        }
    }

    const ticsCompletados = temaOk + oasOk + duaOk;
    const ticsTotales = totalSemanas * 3;
    const avancePct = ticsTotales > 0 ? Math.round((ticsCompletados / ticsTotales) * 100) : 0;

    return {
        total_semanas: totalSemanas,
        semanas_completas: semanasCompletas,
        tema_ok: temaOk,
        oas_ok: oasOk,
        dua_ok: duaOk,
        tics_completados: ticsCompletados,
        tics_totales: ticsTotales,
        avance_semanal_pct: avancePct,
        completa: totalSemanas > 0 && ticsCompletados === ticsTotales
    };
}

function obtenerMapaAvancePorPlan(unidadesRows = []) {
    const porPlan = new Map();
    unidadesRows.forEach(u => {
        if (!porPlan.has(u.planificacion_id)) porPlan.set(u.planificacion_id, []);
        porPlan.get(u.planificacion_id).push(u);
    });
    const mapAvance = new Map();
    for (const [planId, units] of porPlan.entries()) {
        mapAvance.set(planId, calcularAvanceSemanalUnidades(units));
    }
    return mapAvance;
}

const dbPath = path.join(__dirname, '..', 'db', 'colegio.db');
let dbInstance = null;

function getDb() {
    if (!dbInstance) {
        dbInstance = new sqlite3.Database(dbPath);
        dbInstance.serialize(() => {
            dbInstance.run("ALTER TABLE planificaciones ADD COLUMN solicitud_eliminacion INTEGER DEFAULT 0", () => {});
            dbInstance.run("ALTER TABLE planificaciones ADD COLUMN solicitud_eliminacion_motivo TEXT", () => {});
            dbInstance.run("ALTER TABLE planificaciones ADD COLUMN solicitud_eliminacion_por TEXT", () => {});
            dbInstance.run("ALTER TABLE planificaciones ADD COLUMN solicitud_eliminacion_fecha DATETIME", () => {});
            dbInstance.run("ALTER TABLE planificaciones ADD COLUMN hitos_completados TEXT DEFAULT '[]'", () => {});
            dbInstance.run("ALTER TABLE planificaciones ADD COLUMN modo_numeracion_clases TEXT DEFAULT 'semanal'", () => {});
            dbInstance.run("ALTER TABLE planificaciones ADD COLUMN plan_curricular_manual INTEGER DEFAULT 0", () => {});
            dbInstance.run("ALTER TABLE planificaciones_unidades ADD COLUMN tipo_unidad TEXT DEFAULT 'estandar'", () => {});
            dbInstance.run(`CREATE TABLE IF NOT EXISTS planificaciones_hitos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                anio INTEGER NOT NULL DEFAULT 2026,
                titulo TEXT NOT NULL,
                tipo TEXT NOT NULL DEFAULT 'Hito Pedagógico',
                icono TEXT DEFAULT '🎭',
                color TEXT DEFAULT '#2563eb',
                fecha_inicio TEXT NOT NULL,
                fecha_fin TEXT NOT NULL,
                todas_asignaturas INTEGER DEFAULT 0,
                asignaturas TEXT DEFAULT '[]',
                todos_cursos INTEGER DEFAULT 0,
                cursos TEXT DEFAULT '[]',
                cursos_excluidos TEXT DEFAULT '[]',
                lineamientos TEXT,
                oas_sugeridos TEXT DEFAULT '[]',
                metodologias_sugeridas TEXT DEFAULT '[]',
                recursos_enlaces TEXT DEFAULT '[]',
                bloquear_edicion INTEGER DEFAULT 0,
                activo INTEGER DEFAULT 1,
                creado_por TEXT,
                creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
                actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP
            )`);
            dbInstance.run("CREATE INDEX IF NOT EXISTS idx_hitos_anio ON planificaciones_hitos(anio, fecha_inicio, fecha_fin)");
        });
        setTimeout(() => {
            repararVinculosCurricularesAutomaticos().catch(err => {
                console.error('Aviso en auto-reparación curricular:', err && err.message ? err.message : err);
            });
        }, 600);
    }
    return dbInstance;
}

// Helpers de promesas para SQLite
function queryGet(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

function queryAll(sql, params = []) {
    return new Promise((resolve, reject) => {
        getDb().all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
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

const ORDER_UNIDADES_SQL = `ORDER BY (CASE WHEN orden > 0 THEN orden ELSE 999999 END) ASC, numero_unidad ASC, id ASC`;

function parseNumeroUnidad(valor, fallback = 1) {
    if (valor === null || valor === undefined || valor === '') return fallback;
    const n = parseInt(valor, 10);
    return Number.isNaN(n) ? fallback : n;
}

function calcularEtiquetaClaseUnidad(unidad, semanaIndex, claseIndex, claseObj, modo = 'semanal') {
    let offset = 0;
    if (modo === 'correlativo' && unidad && Array.isArray(unidad.desglose_semanal)) {
        for (let j = 0; j < semanaIndex && j < unidad.desglose_semanal.length; j++) {
            const sPrev = unidad.desglose_semanal[j];
            if (sPrev && sPrev.dividir_clases && Array.isArray(sPrev.clases)) {
                offset += sPrev.clases.length;
            }
        }
    }
    const numMostrar = offset + claseIndex + 1;
    const rawLabel = (claseObj && claseObj.label) ? String(claseObj.label).trim() : '';
    let label = '';
    if (rawLabel) {
        if (/^Clase\s+\d+/i.test(rawLabel)) {
            label = rawLabel.replace(/^Clase\s+\d+/i, `Clase ${numMostrar}`);
        } else {
            label = rawLabel;
        }
    } else {
        const dia = (claseObj && claseObj.dia) ? ` (${claseObj.dia})` : '';
        label = `Clase ${numMostrar}${dia}`;
    }
    return { numero: numMostrar, label };
}

/**
 * Normaliza nombres de asignaturas (sin tildes, mayúsculas, espacios compactos)
 */
function normalizar(txt) {
    if (!txt) return '';
    return txt.toString().trim().toUpperCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, ' ');
}

function normalizarClave(txt) {
    if (!txt) return '';
    return txt.toString().trim().toUpperCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[°º]/g, "")
        .replace(/\s+/g, ' ');
}

function normalizarClaveTag(txt) {
    if (!txt) return '';
    return String(txt).trim().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, ' ');
}

function extraerRecursosComoTags(texto) {
    if (!texto || typeof texto !== 'string') return [];
    return texto
        .split(/[\r\n;,]+/)
        .map(s => s.replace(/^[•\-\*]\s*/, '').trim())
        .filter(Boolean);
}

function extraerDuaComoTags(texto) {
    if (!texto || typeof texto !== 'string') return [];
    return texto
        .split(/[\r\n;]+|(?<=\S)\.\s+/)
        .map(s => s.replace(/^[•\-\*]\s*/, '').replace(/\.$/, '').trim())
        .filter(Boolean);
}

function construirPoolsRecursosYDua(unidadActiva, semanaActiva, sIdx = -1) {
    const poolRecursos = [];
    const vistosRec = new Set();
    const agregarRec = (txt, origen) => {
        const clean = String(txt || '').trim();
        if (!clean) return;
        const k = normalizarClaveTag(clean);
        if (!vistosRec.has(k)) {
            vistosRec.add(k);
            poolRecursos.push({ texto: clean, origen });
        }
    };

    if (semanaActiva && semanaActiva.recursos) {
        extraerRecursosComoTags(semanaActiva.recursos).forEach(t => agregarRec(t, 'semana'));
    }
    if (unidadActiva) {
        if (unidadActiva.recursos) {
            extraerRecursosComoTags(unidadActiva.recursos).forEach(t => agregarRec(t, 'unidad'));
        }
        if (Array.isArray(unidadActiva.desglose_semanal)) {
            unidadActiva.desglose_semanal.forEach((w, wIdx) => {
                if (wIdx !== sIdx && w && w.recursos) {
                    extraerRecursosComoTags(w.recursos).forEach(t => agregarRec(t, 'unidad'));
                }
            });
        }
    }

    const poolDua = [];
    const vistosDua = new Set();
    const agregarDua = (txt, origen) => {
        const clean = String(txt || '').trim();
        if (!clean) return;
        const k = normalizarClaveTag(clean);
        if (!vistosDua.has(k)) {
            vistosDua.add(k);
            poolDua.push({ texto: clean, origen });
        }
    };

    if (semanaActiva) {
        if (Array.isArray(semanaActiva.tags)) {
            semanaActiva.tags.forEach(t => agregarDua(t, 'semana'));
        }
        if (semanaActiva.dua_adecuaciones) {
            extraerDuaComoTags(semanaActiva.dua_adecuaciones).forEach(t => agregarDua(t, 'semana'));
        }
    }
    if (unidadActiva && Array.isArray(unidadActiva.tags)) {
        unidadActiva.tags.forEach(t => agregarDua(t, 'unidad'));
    }

    return { poolRecursos, poolDua };
}

/**
 * Mapea el nombre del curso a un nivel educativo estándar MINEDUC
 * Ej: "3° BASICO A" -> "3° Básico", "4to A" -> "4° Básico", "II° MEDIO B" -> "II° Medio"
 */
function inferirNivelDesdeCurso(curso) {
    if (!curso) return '';
    const c = curso.toString().toUpperCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, ' ').trim();

    // 0. Grupos de Electivos Diferenciados (III° y IV° Medio)
    if (/^GRUPO\s*\d+/.test(c) || c.includes('DIFERENCIADO') || c.includes('ELECTIVO') || /\b(3|III)\s*(°|º)?\s*(?:-|\/|Y)\s*(4|IV)\b/.test(c)) {
        return 'III° Medio';
    }

    // 1. Detección de Educación Media
    if (c.includes('IV MEDIO') || c.includes('CUARTO MEDIO') || /4(°|º|TO|RO)?\s*(MEDIO|MED)\b/.test(c)) return 'IV° Medio';
    if (c.includes('III MEDIO') || c.includes('TERCERO MEDIO') || /3(°|º|RO|ERO)?\s*(MEDIO|MED)\b/.test(c)) return 'III° Medio';
    if (c.includes('II MEDIO') || c.includes('SEGUNDO MEDIO') || /2(°|º|DO|NDO)?\s*(MEDIO|MED)\b/.test(c)) return 'II° Medio';
    if (c.includes('I MEDIO') || c.includes('PRIMERO MEDIO') || /1(°|º|RO|ERO)?\s*(MEDIO|MED)\b/.test(c)) return 'I° Medio';

    // 2. Detección de Educación Parvularia
    if (c.includes('PRE-KINDER') || c.includes('PREKINDER') || c.includes('PK')) return 'Pre-Kinder';
    if (c.includes('KINDER') || c.includes('KND')) return 'Kinder';

    // 3. Detección de Educación Básica (1° a 8°)
    if (c.includes('OCTAVO') || /8(°|º|VO|BA)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^8[A-F]?$/.test(c)) return '8° Básico';
    if (c.includes('SEPTIMO') || /7(°|º|MO|MA)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^7[A-F]?$/.test(c)) return '7° Básico';
    if (c.includes('SEXTO') || /6(°|º|TO|TA)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^6[A-F]?$/.test(c)) return '6° Básico';
    if (c.includes('QUINTO') || /5(°|º|TO|TA)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^5[A-F]?$/.test(c)) return '5° Básico';
    if (c.includes('CUARTO') || /4(°|º|TO|TA)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^4[A-F]?$/.test(c)) return '4° Básico';
    if (c.includes('TERCERO') || /3(°|º|RO|RA|ERO)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^3[A-F]?$/.test(c)) return '3° Básico';
    if (c.includes('SEGUNDO') || /2(°|º|DO|DA|NDO)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^2[A-F]?$/.test(c)) return '2° Básico';
    if (c.includes('PRIMERO') || /1(°|º|RO|RA|ERO)?\s*(BASICO|BAS\b|[A-F]\b)/.test(c) || /^1[A-F]?$/.test(c)) return '1° Básico';

    // Fallback general para números 1 a 8 seguidos o precedidos de marcas básicas
    for (let i = 1; i <= 8; i++) {
        if (c.includes(`${i}`) && (c.includes('BAS') || c.includes('°') || c.includes('º') || c.includes('TO') || c.includes('RO') || c.includes('DO') || c.includes('VO') || c.includes('MO'))) {
            return `${i}° Básico`;
        }
    }

    return curso;
}

/**
 * Normaliza nombres de asignaturas según taxonomía y nivel MINEDUC (incluye Formación General y Diferenciada HC)
 */
function normalizarAsignaturaMineduc(asig, nivel = '') {
    if (!asig) return '';
    const clean = normalizar(asig);
    const nivClean = normalizar(nivel);
    const es3y4M = nivClean.includes('III') || nivClean.includes('IV') || /^GRUPO\s*\d+/.test(nivClean) || /\b3.*4\b/.test(nivClean);

    if (clean === 'HISTORIA Y GEOGRAFIA' || clean === 'HISTORIA' || clean === 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES') {
        if (es3y4M) return 'EDUCACION CIUDADANA';
        return 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES';
    }
    if (clean === 'CIENCIAS' || clean === 'CIENCIAS NATURALES') {
        if (es3y4M) return 'CIENCIAS PARA LA CIUDADANIA';
        return 'CIENCIAS NATURALES';
    }
    return curriculoSeed.normalizarNombreAsignatura(clean, nivel);
}

const ASIGNATURAS_ELECTIVAS_ESTRICTAS = new Set([
    'LIMITES, DERIVADAS E INTEGRALES',
    'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL',
    'FISICA DIFERENCIADO',
    'QUIMICA DIFERENCIADO',
    'BIOLOGIA CELULAR Y MOLECULAR',
    'BIOLOGIA DE LOS ECOSISTEMAS',
    'LECTURA Y ESCRITURA ESPECIALIZADA',
    'TALLER DE LITERATURA',
    'FILOSOFIA POLITICA',
    'COMPRENSION HISTORICA DEL PRESENTE',
    'ECONOMIA Y SOCIEDAD',
    'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES',
    'DESARROLLO PERSONAL Y SOCIAL',
    'IDENTIDAD Y AUTONOMIA',
    'CONVIVENCIA Y CIUDADANIA',
    'CORPORALIDAD Y MOVIMIENTO',
    'LENGUAJE VERBAL',
    'LENGUAJES ARTISTICOS',
    'EXPLORACION DEL ENTORNO NATURAL',
    'COMPRENSION DEL ENTORNO SOCIOCULTURAL',
    'EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL',
    'PENSAMIENTO MATEMATICO'
]);

const NOMBRES_LEGIBLES_NUCLEOS_PARVULARIA = {
    'KDPYS': 'Desarrollo Personal y Social',
    'DPYS': 'Desarrollo Personal y Social',
    'DESARROLLO PERSONAL Y SOCIAL': 'Desarrollo Personal y Social',
    'IDENTIDAD Y AUTONOMIA': 'Identidad y Autonomía',
    'CONVIVENCIA Y CIUDADANIA': 'Convivencia y Ciudadanía',
    'CORPORALIDAD Y MOVIMIENTO': 'Corporalidad y Movimiento',
    'LV': 'Lenguaje Verbal',
    'KLV': 'Lenguaje Verbal',
    'KLENG': 'Lenguaje Verbal',
    'LENGUAJE VERBAL': 'Lenguaje Verbal',
    'LENGUAJE VERBAL (PB)': 'Lenguaje Verbal',
    'KLA': 'Lenguaje Artístico',
    'LENGUAJE ARTISTICO': 'Lenguaje Artístico',
    'LENGUAJES ARTISTICOS': 'Lenguaje Artístico',
    'KPM': 'Pensamiento Matemático',
    'PENSAMIENTO MATEMATICO': 'Pensamiento Matemático',
    'KEDEN': 'Exploración del Entorno Natural y Sociocultural',
    'EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL': 'Exploración del Entorno Natural y Sociocultural',
    'EXPLORACION DEL ENTORNO NATURAL': 'Comprensión del Entorno Natural',
    'COMPRENSION DEL ENTORNO NATURAL': 'Comprensión del Entorno Natural',
    'COMPRENSION DEL ENTORNO SOCIOCULTURAL': 'Comprensión del Entorno Sociocultural',
    'INGLES': 'Inglés'
};

function obtenerNombreLegibleParvularia(asignatura, nivel = 'Kinder') {
    const clean = normalizar(asignatura);
    if (NOMBRES_LEGIBLES_NUCLEOS_PARVULARIA[clean]) return NOMBRES_LEGIBLES_NUCLEOS_PARVULARIA[clean];
    const canon = normalizarAsignaturaMineduc(asignatura, nivel);
    return NOMBRES_LEGIBLES_NUCLEOS_PARVULARIA[canon] || asignatura || '';
}

/**
 * Extrae los códigos canónicos de nivel educativo ('PK', 'K', '1B'..'8B', '1M'..'4M', 'ALL')
 * sin usar coincidencias parciales ambiguas (evita que 'I MEDIO' calce con 'II MEDIO' o 'III MEDIO').
 */
function parseNivelesCanonicos(nivelRaw) {
    if (!nivelRaw) return [];
    const s = normalizarClave(nivelRaw);
    if (!s) return [];
    if (s === 'TODOS LOS NIVELES' || s === 'TODOS') return ['ALL'];

    // Electivos y grupos multinivel (III° y IV° Medio)
    if (/^GRUPO\s*\d+\b/.test(s) || s.includes('DIFERENCIADO') || s.includes('ELECTIVO') ||
        /\b(3|III)\s*(?:-|\/|Y|A|AL|,)\s*(4|IV)\b/.test(s)) {
        return ['3M', '4M'];
    }
    if (/\b(1|I)\s*(?:-|\/|Y|A|AL|,)\s*(2|II)\b/.test(s) && (s.includes('MEDIO') || s.includes('MEDIA') || /\bMED\b/.test(s))) {
        return ['1M', '2M'];
    }

    // Educación Parvularia
    if (s.includes('PRE-KINDER') || s.includes('PREKINDER') || s.includes('PRE KINDER') || /\bPK\b/.test(s) || /\bNT\s*1\b/.test(s)) return ['PK'];
    if (s.includes('KINDER') || /\bKND\b/.test(s) || /\bNT\s*2\b/.test(s) || s.includes('TRANSICION')) return ['K'];

    // Educación Media (evaluar siempre IV -> III -> II -> I con límites de palabra)
    const esMedia = s.includes('MEDIO') || s.includes('MEDIA') || /\bMED\b/.test(s) || /^(I|II|III|IV)\s*[A-F]?$/.test(s);
    if (esMedia) {
        if (/\b(IV|4|4TO|4RO|CUARTO)\b/.test(s) || /^IV[A-F]$/.test(s)) return ['4M'];
        if (/\b(III|3|3RO|3ERO|TERCERO)\b/.test(s) || /^III[A-F]$/.test(s)) return ['3M'];
        if (/\b(II|2|2DO|2NDO|SEGUNDO)\b/.test(s) || /^II[A-F]$/.test(s)) return ['2M'];
        if (/\b(I|1|1RO|1ERO|PRIMERO)\b/.test(s) || /^I[A-F]$/.test(s)) return ['1M'];
        return [];
    }

    // Educación Básica (1° a 8°)
    const esBasicaExplicita = s.includes('BASICO') || s.includes('BASICA') || /\bBAS\b/.test(s);
    if (/\b(8|8VO|8BA|OCTAVO)\b/.test(s) || /^8[A-F]$/.test(s)) return ['8B'];
    if (/\b(7|7MO|7MA|SEPTIMO)\b/.test(s) || /^7[A-F]$/.test(s)) return ['7B'];
    if (/\b(6|6TO|6TA|SEXTO)\b/.test(s) || /^6[A-F]$/.test(s)) return ['6B'];
    if (/\b(5|5TO|5TA|QUINTO)\b/.test(s) || /^5[A-F]$/.test(s)) return ['5B'];
    if (/\b(4|4TO|4TA|CUARTO)\b/.test(s) || /^4[A-F]$/.test(s)) return ['4B'];
    if (/\b(3|3RO|3RA|3ERO|TERCERO)\b/.test(s) || /^3[A-F]$/.test(s)) return ['3B'];
    if (/\b(2|2DO|2DA|2NDO|SEGUNDO)\b/.test(s) || /^2[A-F]$/.test(s)) return ['2B'];
    if (/\b(1|1RO|1RA|1ERO|PRIMERO)\b/.test(s) || /^1[A-F]$/.test(s)) return ['1B'];

    if (esBasicaExplicita) {
        const m = s.match(/\b([1-8])\b/);
        if (m) return [`${m[1]}B`];
    }

    return [];
}

/**
 * Compara dos cadenas de nivel curricular mediante códigos canónicos estrictos
 */
function matchNivelCurricular(nivelPlan, nivelBuscado) {
    if (!nivelPlan || !nivelBuscado) return false;
    const nP = normalizarClave(nivelPlan);
    const nB = normalizarClave(nivelBuscado);
    if (nP === nB) return true;

    const codsP = parseNivelesCanonicos(nP);
    const codsB = parseNivelesCanonicos(nB);
    if (codsP.includes('ALL') || codsB.includes('ALL')) return true;
    if (codsP.length > 0 && codsB.length > 0) {
        return codsP.some(c => codsB.includes(c));
    }
    return false;
}

/**
 * Clave canónica de curso que unifica mayúsculas, tildes, signos °/º y equivalencias 1° Medio <-> I° Medio
 */
function claveCursoCanonica(curso) {
    const s = normalizarClave(curso);
    if (!s) return '';
    const nivs = parseNivelesCanonicos(s);
    const mLetra = s.match(/\b([A-F])$/);
    if (nivs.length === 1 && nivs[0] !== 'ALL') {
        return mLetra ? `${nivs[0]}_${mLetra[1]}` : nivs[0];
    }
    return s;
}

function claveParPlanificacion(curso, asignatura) {
    const cKey = claveCursoCanonica(curso);
    const nivel = inferirNivelDesdeCurso(curso);
    const aKey = normalizarClave(normalizarAsignaturaMineduc(asignatura, nivel) || asignatura);
    return `${cKey}:::${aKey}`;
}

/**
 * Construye índice unificado de planificaciones y grupos de cursos vinculados para que todos los
 * cursos vinculados compartan exactamente el mismo % de avance semanal y plan maestro efectivo.
 */
function construirIndicePlanesVinculados(planes = [], avancePorPlan = new Map()) {
    const parent = new Map();
    const find = (x) => {
        if (!parent.has(x)) parent.set(x, x);
        let r = parent.get(x);
        if (r !== x) {
            r = find(r);
            parent.set(x, r);
        }
        return r;
    };
    const union = (a, b) => {
        const ra = find(a);
        const rb = find(b);
        if (ra !== rb) parent.set(rb, ra);
    };

    const planesParseados = planes.map(p => {
        let vincs = [];
        if (Array.isArray(p.cursos_vinculados)) {
            vincs = p.cursos_vinculados;
        } else {
            try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
        }
        vincs = Array.isArray(vincs) ? vincs.filter(Boolean) : [];
        return { ...p, cursos_vinculados_arr: vincs };
    });

    planesParseados.forEach(p => {
        const kPri = claveParPlanificacion(p.curso, p.asignatura);
        find(kPri);
        p.cursos_vinculados_arr.forEach(cv => {
            const kVinc = claveParPlanificacion(cv, p.asignatura);
            union(kPri, kVinc);
        });
    });

    const gruposPlanes = new Map();
    const cursosPorGrupo = new Map();
    planesParseados.forEach(p => {
        const root = find(claveParPlanificacion(p.curso, p.asignatura));
        if (!gruposPlanes.has(root)) gruposPlanes.set(root, []);
        gruposPlanes.get(root).push(p);
        if (!cursosPorGrupo.has(root)) cursosPorGrupo.set(root, new Map());
        const cMap = cursosPorGrupo.get(root);
        const kCPri = claveCursoCanonica(p.curso);
        if (kCPri && !cMap.has(kCPri)) cMap.set(kCPri, p.curso);
        p.cursos_vinculados_arr.forEach(cv => {
            const kCV = claveCursoCanonica(cv);
            if (kCV && !cMap.has(kCV)) cMap.set(kCV, cv);
        });
    });

    const scorePlan = (p) => {
        const av = avancePorPlan.get(p.id) || calcularAvanceSemanalUnidades([]);
        return (
            (av.avance_semanal_pct || 0) * 100000 +
            (av.tics_completados || 0) * 1000 +
            (p.cursos_vinculados_arr.length > 0 ? 500 : 0) +
            (p.estado === 'Visada' ? 200 : 0) +
            (av.total_semanas || 0)
        );
    };

    const avanceCompartidoPorPlanId = new Map();
    const planMaestroPorPlanId = new Map();
    const mapaPorClavePar = new Map();

    for (const [root, lista] of gruposPlanes.entries()) {
        const ordenados = [...lista].sort((a, b) => scorePlan(b) - scorePlan(a));
        const maestro = ordenados[0];
        const avanceCompartido = avancePorPlan.get(maestro.id) || calcularAvanceSemanalUnidades([]);
        const todosCursosMap = cursosPorGrupo.get(root) || new Map();
        const kMaestroCurso = claveCursoCanonica(maestro.curso);
        const vinculadosUnificados = Array.from(todosCursosMap.entries())
            .filter(([kC]) => kC !== kMaestroCurso)
            .map(([, label]) => label);

        const maestroEnriquecido = {
            ...maestro,
            cursos_vinculados_arr: vinculadosUnificados,
            avance_compartido: avanceCompartido
        };

        lista.forEach(p => {
            avanceCompartidoPorPlanId.set(p.id, avanceCompartido);
            planMaestroPorPlanId.set(p.id, maestroEnriquecido);
        });

        for (const [kCurso] of todosCursosMap.entries()) {
            const esVinc = kCurso !== kMaestroCurso;
            const entry = {
                ...maestroEnriquecido,
                es_vinculado: esVinc,
                curso_principal: maestro.curso
            };
            // Indexar con la asignatura canónica del maestro y de todos los planes del grupo
            lista.forEach(p => {
                const aCanon = normalizarClave(normalizarAsignaturaMineduc(p.asignatura, inferirNivelDesdeCurso(p.curso)) || p.asignatura);
                const aRaw = normalizarClave(p.asignatura);
                mapaPorClavePar.set(`${kCurso}:::${aCanon}`, entry);
                mapaPorClavePar.set(`${kCurso}:::${aRaw}`, entry);
            });
        }
    }

    const buscarPlanPorCursoAsignatura = (curso, asignatura) => {
        const kCanon = claveParPlanificacion(curso, asignatura);
        if (mapaPorClavePar.has(kCanon)) return mapaPorClavePar.get(kCanon);
        const kRaw = `${claveCursoCanonica(curso)}:::${normalizarClave(asignatura)}`;
        return mapaPorClavePar.get(kRaw) || null;
    };

    return {
        avanceCompartidoPorPlanId,
        planMaestroPorPlanId,
        buscarPlanPorCursoAsignatura
    };
}

/**
 * Compara dos cadenas de asignaturas con equivalencias oficiales MINEDUC sin falsos cruces entre FG, Ciencias y Electivos FDHC
 */
function matchAsignaturaCurricular(asigPlan, asigBuscada, nivel = '') {
    if (!asigPlan || !asigBuscada) return false;
    const normP = normalizarAsignaturaMineduc(asigPlan, nivel);
    const normB = normalizarAsignaturaMineduc(asigBuscada, nivel);
    const aP = normalizarClave(normP);
    const aB = normalizarClave(normB);
    if (aP === aB) return true;

    // Exigir coincidencia canónica exacta en electivos FDHC
    if (ASIGNATURAS_ELECTIVAS_ESTRICTAS.has(normP) || ASIGNATURAS_ELECTIVAS_ESTRICTAS.has(normB)) {
        return false;
    }
    // Evitar cruce entre Educación Física y Física (Ciencias)
    const esEdFisP = aP.includes('EDUCACION FISICA');
    const esEdFisB = aB.includes('EDUCACION FISICA');
    if (esEdFisP !== esEdFisB) return false;

    // Evitar cruce entre Música y Artes Visuales
    if ((normP === 'MUSICA' && normB === 'ARTES VISUALES') || (normP === 'ARTES VISUALES' && normB === 'MUSICA')) {
        return false;
    }

    // Evitar cruce entre disciplinas científicas separadas en Enseñanza Media
    const cienciasSeparadas = new Set(['BIOLOGIA', 'FISICA', 'QUIMICA', 'CIENCIAS PARA LA CIUDADANIA']);
    if (cienciasSeparadas.has(normP) && cienciasSeparadas.has(normB) && normP !== normB) {
        return false;
    }

    const codsNivel = parseNivelesCanonicos(nivel);
    const esBasica = codsNivel.some(c => c.endsWith('B'));

    const equivalencias = [
        ['LENGUAJE', 'LENGUAJE Y COMUNICACION', 'LENGUA Y LITERATURA', 'LENGUA CASTELLANA Y COMUNICACION'],
        ['MATEMATICA', 'MATEMATICAS'],
        ['HISTORIA', 'HISTORIA Y GEOGRAFIA', 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES'],
        ['CIENCIAS', 'CIENCIAS NATURALES'],
        ['INGLES', 'IDIOMA EXTRANJERO: INGLES', 'IDIOMA EXTRANJERO INGLES'],
        ['EDUCACION FISICA', 'EDUCACION FISICA Y SALUD'],
        ['ARTES', 'ARTES VISUALES', 'ARTES PLASTICAS'],
        ['MUSICA', 'ARTES MUSICALES', 'EDUCACION MUSICAL'],
        ['TECNOLOGIA', 'EDUCACION TECNOLOGICA']
    ];

    if (esBasica) {
        equivalencias[3].push('BIOLOGIA', 'FISICA', 'QUIMICA');
    }

    for (const eq of equivalencias) {
        const pEnEq = eq.some(e => aP === normalizarClave(e));
        const bEnEq = eq.some(e => aB === normalizarClave(e));
        if (pEnEq && bEnEq) return true;
    }

    return false;
}

/**
 * Busca de forma flexible y tolerante a tildes/formatos un plan curricular coincidente en la base de datos
 */
async function buscarPlanCurricularCoincidente(curso, asignatura, anio = 2026) {
    const anioNum = parseInt(anio, 10) || 2026;
    const todosPlanes = await queryAll(`
        SELECT * FROM curriculo_planes 
        WHERE (anio = ? OR anio = 2026) AND activo = 1
        ORDER BY 
          (CASE WHEN anio = ? THEN 0 ELSE 1 END) ASC, 
          (CASE WHEN tipo = 'PROPIO' AND excluir_oas_mineduc = 1 THEN 0 WHEN tipo = 'PROPIO' THEN 1 ELSE 2 END) ASC, 
          id ASC
    `, [anioNum, anioNum]);

    if (!todosPlanes || todosPlanes.length === 0) return null;

    const nivelInferido = inferirNivelDesdeCurso(curso);
    const asigEstandar = normalizarAsignaturaMineduc(asignatura, nivelInferido);

    // 1. Prioridad: Planes Propios institucionales que suplantan MINEDUC
    const propioSuplantador = todosPlanes.find(p => 
        p.tipo === 'PROPIO' && p.excluir_oas_mineduc === 1 &&
        matchNivelCurricular(p.nivel, nivelInferido) &&
        (normalizarClave(p.asignatura) === normalizarClave(asigEstandar) || matchAsignaturaCurricular(p.asignatura, asignatura, nivelInferido))
    );
    if (propioSuplantador) return propioSuplantador;

    // 2. Coincidencia exacta de nivel y asignatura estándar
    for (const p of todosPlanes) {
        if (matchNivelCurricular(p.nivel, nivelInferido) && normalizarClave(p.asignatura) === normalizarClave(asigEstandar)) {
            return p;
        }
    }

    // 3. Coincidencia directa de nivel y asignatura original
    for (const p of todosPlanes) {
        if (matchNivelCurricular(p.nivel, nivelInferido) && normalizarClave(p.asignatura) === normalizarClave(asignatura)) {
            return p;
        }
    }

    // 4. Coincidencia flexible de nivel y asignatura
    for (const p of todosPlanes) {
        if (matchNivelCurricular(p.nivel, nivelInferido) && matchAsignaturaCurricular(p.asignatura, asignatura, nivelInferido)) {
            return p;
        }
    }

    // 5. Coincidencia si el plan abarca "Todos los niveles"
    for (const p of todosPlanes) {
        if (normalizarClave(p.nivel) === 'TODOS LOS NIVELES' && matchAsignaturaCurricular(p.asignatura, asignatura, nivelInferido)) {
            return p;
        }
    }

    return null;
}

/**
 * Determina si un registro de curriculo_planes es compatible con el curso/asignatura de una planificación
 */
function esPlanCurricularCompatibleConPlan(planRow, planCurrRow) {
    if (!planRow || !planCurrRow) return false;
    const rawCurso = normalizarClave(planRow.curso || '');
    const esGrupoEspecial = /^GRUPO\s*\d+\b/.test(rawCurso) || rawCurso.includes('DIFERENCIADO') || rawCurso.includes('ELECTIVO');
    const nivelCompare = esGrupoEspecial ? planRow.curso : inferirNivelDesdeCurso(planRow.curso);
    const okNivel = matchNivelCurricular(planCurrRow.nivel, nivelCompare);
    const okAsig = normalizarClave(planCurrRow.asignatura) === normalizarClave(normalizarAsignaturaMineduc(planRow.asignatura, nivelCompare)) ||
        normalizarClave(planCurrRow.asignatura) === normalizarClave(planRow.asignatura) ||
        matchAsignaturaCurricular(planCurrRow.asignatura, planRow.asignatura, nivelCompare);
    return okNivel && okAsig;
}

/**
 * Repara automáticamente planificaciones cuyo plan_curricular_id quedó mal vinculado por colisión de números romanos
 * (solo actúa si plan_curricular_manual = 0). Si la planificación aún no tiene semanas/clases redactadas, actualiza
 * también sus unidades oficiales para no dejar títulos u OAs de otro nivel.
 */
async function repararPlanificacionSiDesalineada(planRow) {
    if (!planRow || Number(planRow.plan_curricular_manual) === 1) return { reparado: false, unidadesActualizadas: false };
    let actualCurr = null;
    if (planRow.plan_curricular_id) {
        actualCurr = await queryGet(`SELECT * FROM curriculo_planes WHERE id = ? AND activo = 1`, [planRow.plan_curricular_id]);
    }
    if (actualCurr && esPlanCurricularCompatibleConPlan(planRow, actualCurr)) {
        return { reparado: false, unidadesActualizadas: false, planCurr: actualCurr };
    }

    const mejor = await buscarPlanCurricularCoincidente(planRow.curso, planRow.asignatura, planRow.anio);
    const nuevoId = mejor ? mejor.id : null;
    const viejoId = planRow.plan_curricular_id || null;
    if (nuevoId === viejoId) {
        return { reparado: false, unidadesActualizadas: false, planCurr: mejor };
    }

    await queryRun(`UPDATE planificaciones SET plan_curricular_id = ? WHERE id = ?`, [nuevoId, planRow.id]);
    planRow.plan_curricular_id = nuevoId;

    let unidadesActualizadas = false;
    if (mejor && viejoId !== null) {
        const unidadesActuales = await queryAll(
            `SELECT id, numero_unidad, desglose_semanal FROM planificaciones_unidades WHERE planificacion_id = ? ${ORDER_UNIDADES_SQL}`,
            [planRow.id]
        );
        const tieneSemanasPlanificadas = unidadesActuales.some(u => {
            try {
                const d = JSON.parse(u.desglose_semanal || '[]');
                return Array.isArray(d) && d.length > 0;
            } catch (e) {
                return false;
            }
        });

        if (!tieneSemanasPlanificadas) {
            const oasMejor = await queryAll(`
                SELECT id, codigo, descripcion, categoria, unidad_sugerida, nombre_unidad_oficial, indicadores_sugeridos, habilidades_sugeridas, orden
                FROM curriculo_objetivos
                WHERE plan_id = ? AND activo = 1
                ORDER BY orden ASC, codigo ASC
            `, [mejor.id]);
            const nuevasUnidades = construirUnidadesInicialesDesdeCurriculo(mejor, oasMejor, planRow.anio, planRow.horas_anuales || 152);
            for (const uOficial of nuevasUnidades) {
                const ex = unidadesActuales.find(x => Number(x.numero_unidad) === Number(uOficial.numero_unidad));
                if (ex) {
                    await queryRun(`
                        UPDATE planificaciones_unidades
                        SET nombre_unidad = ?, semestre = ?, oas_seleccionados = ?, habilidades = ?, indicadores_evaluacion = ?
                        WHERE id = ?
                    `, [
                        uOficial.nombre_unidad,
                        uOficial.semestre,
                        JSON.stringify(uOficial.oas_seleccionados || []),
                        uOficial.habilidades || '',
                        uOficial.indicadores_evaluacion || '',
                        ex.id
                    ]);
                } else {
                    await queryRun(`
                        INSERT INTO planificaciones_unidades
                        (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, habilidades, indicadores_evaluacion, orden)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    `, [
                        planRow.id,
                        uOficial.numero_unidad,
                        uOficial.nombre_unidad,
                        uOficial.semestre,
                        uOficial.fecha_inicio,
                        uOficial.fecha_fin,
                        uOficial.horas_estimadas,
                        JSON.stringify(uOficial.oas_seleccionados || []),
                        uOficial.habilidades || '',
                        uOficial.indicadores_evaluacion || '',
                        uOficial.orden
                    ]);
                }
            }
            unidadesActualizadas = true;
        }
    }

    return { reparado: true, unidadesActualizadas, planCurr: mejor };
}

async function repararVinculosCurricularesAutomaticos(anioFiltro = null) {
    const params = [];
    let sql = `SELECT id, anio, curso, asignatura, plan_curricular_id, COALESCE(plan_curricular_manual, 0) as plan_curricular_manual, horas_anuales FROM planificaciones WHERE COALESCE(plan_curricular_manual, 0) = 0`;
    if (anioFiltro) {
        sql += ` AND anio = ?`;
        params.push(parseInt(anioFiltro, 10));
    }
    const planes = await queryAll(sql, params);
    let reparados = 0;
    let unidadesRecargadas = 0;
    for (const p of planes) {
        const res = await repararPlanificacionSiDesalineada(p);
        if (res.reparado) reparados++;
        if (res.unidadesActualizadas) unidadesRecargadas++;
    }
    return { total_revisados: planes.length, reparados, unidadesRecargadas };
}

// -------------------------------------------------------------
// 1. Obtener Cursos y Carga Horaria del Docente
// -------------------------------------------------------------
async function obtenerCursosDocente(usuarioEmail, usuarioNombre, anio = 2026) {
    if (typeof usuarioNombre === 'number' || (typeof usuarioNombre === 'string' && !isNaN(parseInt(usuarioNombre)) && arguments.length === 2)) {
        anio = usuarioNombre;
        usuarioNombre = usuarioEmail;
    }
    const anioNum = parseInt(anio) || 2026;
    
    // 1. Cursos donde el profesor figura en la malla de horarios del año consultado
    const qDocente = `
        SELECT DISTINCT curso, asignatura, profesor 
        FROM horarios 
        WHERE (anno = ? OR (anno IS NULL AND ? = 2026))
          AND (
            LOWER(profesor) LIKE '%' || LOWER(?) || '%' 
            OR LOWER(?) LIKE '%' || LOWER(profesor) || '%'
          ) AND curso IS NOT NULL AND TRIM(curso) != ''
        ORDER BY curso ASC, asignatura ASC
    `;
    const misCursosHorario = await queryAll(qDocente, [anioNum, anioNum, usuarioNombre || usuarioEmail, usuarioNombre || usuarioEmail]);

    // 1b. Carga docente registrada para este año (funciona incluso sin horarios)
    let miCargaResumen = { horas_contrato: 0, total_clases_semanales: 0 };
    let misDetallesCarga = [];
    try {
        const cargaAll = await cargaDocenteService.obtenerCargaDocenteResumenPorEmail(anioNum);
        const resMatch = cargaAll.resumenes.find(r => cargaDocenteService.coincideFilaCargaConDocente(r, usuarioEmail, usuarioNombre));
        misDetallesCarga = cargaAll.detalles.filter(d => cargaDocenteService.coincideFilaCargaConDocente(d, usuarioEmail, usuarioNombre));
        miCargaResumen = {
            horas_contrato: resMatch ? (Number(resMatch.horas_contrato) || 0) : 0,
            total_clases_semanales: misDetallesCarga.reduce((acc, d) => acc + (parseInt(d.clases_semanales, 10) || 0), 0)
        };
    } catch (e) {}

    // 2. Todos los cursos y asignaturas disponibles en el colegio para el año (no depende solo de horarios)
    const todosCursosRows = await queryAll(`
        SELECT DISTINCT curso FROM (
            SELECT curso FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026)) AND curso IS NOT NULL AND TRIM(curso) != ''
            UNION
            SELECT curso FROM carga_docente_detalle WHERE anno = ? AND curso IS NOT NULL AND TRIM(curso) != ''
            UNION
            SELECT curso FROM evaluaciones WHERE curso IS NOT NULL AND TRIM(curso) != '' AND (strftime('%Y', fecha) = ? OR strftime('%Y', fecha) IS NULL)
        ) ORDER BY 
          CASE 
            WHEN curso LIKE '%KINDER%' THEN 1
            WHEN curso LIKE '%1°%' THEN 2
            WHEN curso LIKE '%2°%' THEN 3
            WHEN curso LIKE '%3°%' THEN 4
            WHEN curso LIKE '%4°%' THEN 5
            WHEN curso LIKE '%5°%' THEN 6
            WHEN curso LIKE '%6°%' THEN 7
            WHEN curso LIKE '%7°%' THEN 8
            WHEN curso LIKE '%8°%' THEN 9
            WHEN curso LIKE '%I°%' THEN 10
            WHEN curso LIKE '%II°%' THEN 11
            WHEN curso LIKE '%III°%' THEN 12
            WHEN curso LIKE '%IV°%' THEN 13
            ELSE 20
          END, curso ASC
    `, [anioNum, anioNum, anioNum, String(anioNum)]);
    const cursosCanonMap = new Map();
    CURSOS_CANONICOS.forEach(c => cursosCanonMap.set(claveCursoCanonica(c), c));
    todosCursosRows.forEach(r => {
        if (r.curso) {
            const kC = claveCursoCanonica(r.curso);
            if (kC && !cursosCanonMap.has(kC)) cursosCanonMap.set(kC, r.curso);
        }
    });
    const todosLosCursos = Array.from(cursosCanonMap.values());

    const todasAsignaturasRows = await queryAll(`
        SELECT DISTINCT asignatura FROM (
            SELECT asignatura FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026)) AND asignatura IS NOT NULL AND TRIM(asignatura) != ''
            UNION
            SELECT asignatura FROM carga_docente_detalle WHERE anno = ? AND asignatura IS NOT NULL AND TRIM(asignatura) != ''
            UNION
            SELECT asignatura FROM curriculo_planes WHERE asignatura IS NOT NULL AND TRIM(asignatura) != ''
        ) ORDER BY asignatura ASC
    `, [anioNum, anioNum, anioNum]);
    const todasLasAsignaturas = todasAsignaturasRows.map(r => r.asignatura);

    // 3. Planificaciones existentes para el año activo
    const planificacionesExistentes = await queryAll(`
        SELECT p.id, p.anio, p.curso, p.asignatura, p.titulo, p.docente_responsable, 
               p.docentes_colaboradores, p.creado_por, p.cursos_vinculados, p.estado, p.visado_por, p.visado_fecha, p.actualizado_en,
               p.solicitud_eliminacion, p.solicitud_eliminacion_motivo, p.solicitud_eliminacion_por, p.solicitud_eliminacion_fecha,
               (SELECT COUNT(*) FROM planificaciones_unidades u WHERE u.planificacion_id = p.id) as total_unidades
        FROM planificaciones p
        WHERE p.anio = ?
    `, [anioNum]);

    const unidadesAnio = await queryAll(`
        SELECT u.planificacion_id, u.fecha_inicio, u.fecha_fin, u.desglose_semanal
        FROM planificaciones_unidades u
        INNER JOIN planificaciones p ON p.id = u.planificacion_id
        WHERE p.anio = ?
    `, [anioNum]);
    const avancePorPlan = obtenerMapaAvancePorPlan(unidadesAnio);

    const cargaClasesMap = new Map();
    misDetallesCarga.forEach(d => {
        const k = claveParPlanificacion(d.curso, d.asignatura);
        cargaClasesMap.set(k, parseInt(d.clases_semanales, 10) || 1);
    });

    const indicePlanes = construirIndicePlanesVinculados(planificacionesExistentes, avancePorPlan);

    // 4. Planificaciones del año anterior (para sugerir promoción/importación con 1 clic)
    const annoAnterior = anioNum - 1;
    const planesPrevios = await queryAll(`
        SELECT p.id, p.anio, p.curso, p.asignatura, p.titulo, p.estado,
               (SELECT COUNT(*) FROM planificaciones_unidades u WHERE u.planificacion_id = p.id) as total_unidades
        FROM planificaciones p
        WHERE p.anio = ?
    `, [annoAnterior]);
    const prevMap = new Map();
    planesPrevios.forEach(p => {
        prevMap.set(claveParPlanificacion(p.curso, p.asignatura), p);
    });

    const uEmailNorm = (usuarioEmail || '').trim().toLowerCase();
    const uNombreNorm = (usuarioNombre || '').trim().toLowerCase();

    function coincideUsuario(texto) {
        if (!texto) return false;
        const t = String(texto).trim().toLowerCase();
        return (uEmailNorm && (t === uEmailNorm || t.includes(uEmailNorm) || uEmailNorm.includes(t))) ||
               (uNombreNorm && (t === uNombreNorm || t.includes(uNombreNorm) || uNombreNorm.includes(t)));
    }

    function esColaborador(colabsArr) {
        if (!Array.isArray(colabsArr) || colabsArr.length === 0) return false;
        return colabsArr.some(c => {
            if (!c) return false;
            if (typeof c === 'string') return coincideUsuario(c);
            if (typeof c === 'object') return coincideUsuario(c.nombre) || coincideUsuario(c.email);
            return false;
        });
    }

    const keysEnAsignaciones = new Set();
    const fuentesAsignacion = [];
    const fuentesKeys = new Set();
    [...misCursosHorario, ...misDetallesCarga.map(d => ({ curso: d.curso, asignatura: d.asignatura, profesor: d.docente_nombre }))].forEach(item => {
        const kPar = claveParPlanificacion(item.curso, item.asignatura);
        if (!fuentesKeys.has(kPar)) {
            fuentesKeys.add(kPar);
            fuentesAsignacion.push(item);
        }
    });

    // Enriquecer la carga horaria del docente con el estado y % de avance compartido de su planificación
    const misAsignaciones = fuentesAsignacion.map(c => {
        const kPar = claveParPlanificacion(c.curso, c.asignatura);
        keysEnAsignaciones.add(kPar);
        const plan = indicePlanes.buscarPlanPorCursoAsignatura(c.curso, c.asignatura);
        const prevPlan = prevMap.get(kPar) || null;

        let colabs = [];
        if (plan && plan.docentes_colaboradores) {
            try { 
                colabs = typeof plan.docentes_colaboradores === 'string' ? JSON.parse(plan.docentes_colaboradores) : plan.docentes_colaboradores; 
            } catch(e) { colabs = []; }
        }

        const userEsCodoc = plan ? esColaborador(colabs) : false;
        const userEsCreador = plan ? (coincideUsuario(plan.creado_por) || coincideUsuario(plan.docente_responsable)) : false;

        return {
            curso: c.curso,
            asignatura: c.asignatura,
            nivel: inferirNivelDesdeCurso(c.curso),
            clases_semanales: cargaClasesMap.has(kPar) ? cargaClasesMap.get(kPar) : null,
            planificacion_id: plan ? plan.id : null,
            titulo: plan ? plan.titulo : null,
            estado: plan ? plan.estado : 'Sin iniciar',
            total_unidades: plan ? plan.total_unidades : 0,
            avance_semanal: plan ? (plan.avance_compartido || indicePlanes.avanceCompartidoPorPlanId.get(plan.id) || calcularAvanceSemanalUnidades([])) : null,
            actualizado_en: plan ? plan.actualizado_en : null,
            es_vinculado: plan ? !!plan.es_vinculado : false,
            curso_principal: plan ? plan.curso_principal : null,
            cursos_vinculados: plan ? plan.cursos_vinculados_arr : [],
            es_codocente: userEsCodoc,
            es_creador: userEsCreador,
            docente_responsable: plan ? plan.docente_responsable : null,
            docentes_colaboradores: colabs,
            // Datos del año anterior para botón de importación
            tiene_plan_anterior: !plan && !!prevPlan,
            plan_anterior_id: prevPlan ? prevPlan.id : null,
            plan_anterior_anno: prevPlan ? prevPlan.anio : null,
            plan_anterior_titulo: prevPlan ? prevPlan.titulo : null,
            plan_anterior_unidades: prevPlan ? prevPlan.total_unidades : 0
        };
    });

    // Agregar planificaciones (y sus cursos vinculados) donde el profesor es Co-Docente, Creador o Responsable aunque no tenga el curso en su horario
    planificacionesExistentes.forEach(p => {
        let colabs = [];
        try { 
            colabs = typeof p.docentes_colaboradores === 'string' ? JSON.parse(p.docentes_colaboradores || '[]') : p.docentes_colaboradores; 
        } catch(e) { colabs = []; }

        const userEsCodoc = esColaborador(colabs);
        const userEsCreador = coincideUsuario(p.creado_por);
        const userEsResp = coincideUsuario(p.docente_responsable);
        if (!userEsCodoc && !userEsCreador && !userEsResp) return;

        let vincsP = [];
        try { vincsP = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincsP = []; }
        const maestro = indicePlanes.planMaestroPorPlanId.get(p.id) || p;
        const avanceComp = indicePlanes.avanceCompartidoPorPlanId.get(p.id) || avancePorPlan.get(p.id) || calcularAvanceSemanalUnidades([]);
        const listaCursosPlan = [p.curso, ...(Array.isArray(vincsP) ? vincsP : [])];

        listaCursosPlan.forEach(cursoItem => {
            const kPar = claveParPlanificacion(cursoItem, p.asignatura);
            if (keysEnAsignaciones.has(kPar)) return;
            keysEnAsignaciones.add(kPar);
            const esVinc = claveCursoCanonica(cursoItem) !== claveCursoCanonica(maestro.curso);
            misAsignaciones.push({
                curso: cursoItem,
                asignatura: p.asignatura,
                nivel: inferirNivelDesdeCurso(cursoItem),
                clases_semanales: cargaClasesMap.has(kPar) ? cargaClasesMap.get(kPar) : null,
                planificacion_id: maestro.id,
                titulo: maestro.titulo,
                estado: maestro.estado,
                total_unidades: maestro.total_unidades,
                avance_semanal: avanceComp,
                actualizado_en: maestro.actualizado_en,
                es_vinculado: esVinc,
                curso_principal: maestro.curso,
                cursos_vinculados: maestro.cursos_vinculados_arr || vincsP || [],
                es_codocente: userEsCodoc,
                es_creador: userEsCreador || userEsResp,
                docente_responsable: maestro.docente_responsable,
                docentes_colaboradores: colabs,
                tiene_plan_anterior: false,
                plan_anterior_id: null,
                plan_anterior_anno: null,
                plan_anterior_titulo: null,
                plan_anterior_unidades: 0
            });
        });
    });

    // 4b. Herencia de cursos por Reemplazos Docentes activos (licencias)
    const reemplazosQueCubro = [];
    try {
        const reemplazosActivos = await cargaDocenteService.obtenerReemplazosActivosAnno(anioNum);
        const misReemplazos = reemplazosActivos.filter(r =>
            cargaDocenteService.coincideFilaCargaConDocente(
                { docente_email: r.reemplazante_email, docente_nombre: r.reemplazante_nombre, docente_norm: r.reemplazante_norm },
                usuarioEmail,
                usuarioNombre
            )
        );
        if (misReemplazos.length > 0) {
            const cargaAllReemp = await cargaDocenteService.obtenerCargaDocenteResumenPorEmail(anioNum);
            const horariosAnioReemp = await queryAll(
                `SELECT DISTINCT curso, asignatura, profesor FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026)) AND curso IS NOT NULL AND TRIM(curso) != ''`,
                [anioNum, anioNum]
            );
            for (const r of misReemplazos) {
                const fechasLbl = (r.fecha_inicio || r.fecha_fin) ? `${r.fecha_inicio || '...'} al ${r.fecha_fin || '...'}` : '';
                reemplazosQueCubro.push({
                    id: r.id,
                    titular_nombre: r.titular_nombre,
                    titular_email: r.titular_email || '',
                    motivo: r.motivo || 'Licencia médica',
                    fecha_inicio: r.fecha_inicio || '',
                    fecha_fin: r.fecha_fin || '',
                    es_temporal: r.es_temporal === 1
                });

                const agregarCursoReemp = (curso, asignatura, clasesSem = null) => {
                    const kPar = claveParPlanificacion(curso, asignatura);
                    const existing = misAsignaciones.find(a => claveParPlanificacion(a.curso, a.asignatura) === kPar);
                    if (existing) {
                        existing.es_reemplazo = true;
                        existing.reemplazando_a = r.titular_nombre;
                        existing.reemplazo_motivo = r.motivo || 'Licencia médica';
                        existing.reemplazo_fechas = fechasLbl;
                        if (!existing.clases_semanales && clasesSem) existing.clases_semanales = clasesSem;
                        return;
                    }
                    const plan = indicePlanes.buscarPlanPorCursoAsignatura(curso, asignatura);
                    let colabs = [];
                    if (plan && plan.docentes_colaboradores) {
                        try { colabs = typeof plan.docentes_colaboradores === 'string' ? JSON.parse(plan.docentes_colaboradores) : plan.docentes_colaboradores; } catch (e) { colabs = []; }
                    }
                    keysEnAsignaciones.add(kPar);
                    misAsignaciones.push({
                        curso,
                        asignatura,
                        nivel: inferirNivelDesdeCurso(curso),
                        clases_semanales: clasesSem,
                        planificacion_id: plan ? plan.id : null,
                        titulo: plan ? plan.titulo : null,
                        estado: plan ? plan.estado : 'Sin iniciar',
                        total_unidades: plan ? plan.total_unidades : 0,
                        avance_semanal: plan ? (plan.avance_compartido || indicePlanes.avanceCompartidoPorPlanId.get(plan.id) || calcularAvanceSemanalUnidades([])) : null,
                        actualizado_en: plan ? plan.actualizado_en : null,
                        es_vinculado: plan ? !!plan.es_vinculado : false,
                        curso_principal: plan ? plan.curso_principal : null,
                        cursos_vinculados: plan ? plan.cursos_vinculados_arr : [],
                        es_codocente: false,
                        es_creador: false,
                        es_reemplazo: true,
                        reemplazando_a: r.titular_nombre,
                        reemplazo_motivo: r.motivo || 'Licencia médica',
                        reemplazo_fechas: fechasLbl,
                        docente_responsable: plan ? plan.docente_responsable : r.titular_nombre,
                        docentes_colaboradores: colabs,
                        tiene_plan_anterior: false,
                        plan_anterior_id: null,
                        plan_anterior_anno: null,
                        plan_anterior_titulo: null,
                        plan_anterior_unidades: 0
                    });
                };

                cargaAllReemp.detalles
                    .filter(d => cargaDocenteService.coincideFilaCargaConDocente(d, r.titular_email, r.titular_nombre))
                    .forEach(d => agregarCursoReemp(d.curso, d.asignatura, parseInt(d.clases_semanales, 10) || 1));

                horariosAnioReemp
                    .filter(h => cargaDocenteService.coincideFilaCargaConDocente({ docente_nombre: h.profesor, docente_email: '', docente_norm: '' }, r.titular_email, r.titular_nombre))
                    .forEach(h => agregarCursoReemp(h.curso, h.asignatura, null));

                planificacionesExistentes
                    .filter(p => {
                        const resp = String(p.docente_responsable || '');
                        return cargaDocenteService.coincideFilaCargaConDocente(
                            { docente_email: r.titular_email, docente_nombre: r.titular_nombre, docente_norm: r.titular_norm },
                            resp.includes('@') ? resp : '',
                            resp
                        );
                    })
                    .forEach(p => agregarCursoReemp(p.curso, p.asignatura, null));
            }
        }
    } catch (e) {}

    return {
        anio: anioNum,
        anno: anioNum,
        miCargaResumen,
        reemplazosQueCubro,
        misAsignaciones,
        todosLosCursos,
        todasLasAsignaturas
    };
}

// -------------------------------------------------------------
// 1b. Obtener Pool de Docentes del Colegio (Para Co-Docencia / Equipo)
// -------------------------------------------------------------
async function obtenerPoolDocentes() {
    const usuarios = await queryAll(`
        SELECT id, nombre, email, rol 
        FROM usuarios 
        WHERE (activo = 1 OR activo IS NULL)
          AND (
            LOWER(rol) LIKE '%profesor%' OR 
            LOWER(rol) LIKE '%docente%' OR 
            LOWER(rol) LIKE '%coordinac%' OR 
            LOWER(rol) LIKE '%utp%' OR 
            LOWER(rol) LIKE '%admin%' OR 
            LOWER(rol) LIKE '%pie%' OR
            rol IS NULL
          )
        ORDER BY nombre ASC
    `);

    const profesoresHorario = await queryAll(`
        SELECT DISTINCT TRIM(profesor) as nombre 
        FROM horarios 
        WHERE profesor IS NOT NULL AND TRIM(profesor) != ''
        ORDER BY nombre ASC
    `);

    const map = new Map();
    usuarios.forEach(u => {
        if (u.nombre && u.nombre.trim()) {
            map.set(u.nombre.trim().toUpperCase(), {
                id: u.id,
                nombre: u.nombre.trim(),
                email: u.email ? u.email.trim() : '',
                rol: u.rol || 'PROFESOR'
            });
        }
    });

    profesoresHorario.forEach(p => {
        const nom = p.nombre.trim();
        const nomUpper = nom.toUpperCase();
        if (!map.has(nomUpper)) {
            map.set(nomUpper, {
                id: null,
                nombre: nom,
                email: '',
                rol: 'PROFESOR'
            });
        }
    });

    return Array.from(map.values()).sort((a, b) => a.nombre.localeCompare(b.nombre));
}

// -------------------------------------------------------------
// 1c. Obtener Horas Sugeridas y Sesiones de Clases Semanales desde Horarios
// -------------------------------------------------------------
async function obtenerSesionesClasesSemana(curso, asignatura, anio = 2026) {
    const anioNum = parseInt(anio) || 2026;
    if (!curso || !asignatura) {
        return {
            curso: curso || '',
            asignatura: asignatura || '',
            anno: anioNum,
            bloques_semanales: 0,
            horas_anuales_sugeridas: 0,
            sesiones: []
        };
    }

    // Buscar bloques en horarios para el curso y filtrar estrictamente por asignatura canónica
    // (evita que 'FILOSOFIA' absorba 'FILOSOFIA POLITICA' y deduplica bloques con co-docencia como Inglés Kinder)
    const nivelCurso = inferirNivelDesdeCurso(curso);
    const asigTargetNorm = normalizarAsignaturaMineduc(asignatura, nivelCurso);
    const asigRawNorm = normalizar(asignatura);
    const rowsCurso = await queryAll(`
        SELECT dia, bloque, asignatura, profesor
        FROM horarios
        WHERE (anno = ? OR (anno IS NULL AND ? = 2026))
          AND LOWER(TRIM(curso)) = LOWER(TRIM(?))
        ORDER BY 
          CASE UPPER(dia)
            WHEN 'LUNES' THEN 1
            WHEN 'MARTES' THEN 2
            WHEN 'MIERCOLES' THEN 3
            WHEN 'MIÉRCOLES' THEN 3
            WHEN 'JUEVES' THEN 4
            WHEN 'VIERNES' THEN 5
            WHEN 'SABADO' THEN 6
            WHEN 'SÁBADO' THEN 6
            ELSE 7
          END, CAST(bloque AS INTEGER) ASC
    `, [anioNum, anioNum, curso]);

    const rows = rowsCurso.filter(r => {
        const rRaw = normalizar(r.asignatura);
        if (rRaw === asigRawNorm) return true;
        return normalizarAsignaturaMineduc(r.asignatura, nivelCurso) === asigTargetNorm;
    });

    // Agrupar bloques únicos por día para detectar clases de 90 min (2 bloques contiguos) o 45 min (1 bloque)
    const porDia = {};
    rows.forEach(r => {
        const d = (r.dia || 'Lunes').trim();
        const diaCap = d.charAt(0).toUpperCase() + d.slice(1).toLowerCase();
        const numBloque = parseInt(r.bloque, 10);
        if (!numBloque) return;
        if (!porDia[diaCap]) porDia[diaCap] = [];
        const yaExiste = porDia[diaCap].find(x => x.bloque === numBloque);
        if (yaExiste) {
            if (r.profesor && !yaExiste.profesor.includes(r.profesor)) {
                yaExiste.profesor = `${yaExiste.profesor}, ${r.profesor}`;
            }
        } else {
            porDia[diaCap].push({ bloque: numBloque, profesor: r.profesor || '' });
        }
    });

    const sesiones = [];
    let sesionNum = 1;
    const prefijoSesion = curriculoSeed.esNivelParvularia(curso) ? 'Experiencia' : 'Clase';

    Object.keys(porDia).forEach(dia => {
        const items = porDia[dia].sort((a, b) => a.bloque - b.bloque);
        let i = 0;
        while (i < items.length) {
            // Verificar si el siguiente bloque es contiguo (ej: bloque 1 y 2 -> 90 min)
            if (i + 1 < items.length && items[i + 1].bloque === items[i].bloque + 1) {
                const b1 = items[i].bloque;
                const b2 = items[i + 1].bloque;
                sesiones.push({
                    numero: sesionNum++,
                    dia: dia,
                    bloques: [b1, b2],
                    duracion_minutos: 90,
                    label: `${prefijoSesion} ${sesionNum - 1} (${dia} - 90 min)`
                });
                i += 2;
            } else {
                const b = items[i].bloque;
                sesiones.push({
                    numero: sesionNum++,
                    dia: dia,
                    bloques: [b],
                    duracion_minutos: 45,
                    label: `${prefijoSesion} ${sesionNum - 1} (${dia} - 45 min)`
                });
                i += 1;
            }
        }
    });

    let cargaRow = null;
    try {
        const cursoNormQ = cargaDocenteService.normalizarCursosEntrada(curso)[0] || normalizar(curso);
        const asigNormQ = cargaDocenteService.normalizarAsignaturaEntrada(asignatura);
        cargaRow = await queryGet(`
            SELECT MAX(clases_semanales) AS clases_semanales
            FROM carga_docente_detalle
            WHERE anno = ?
              AND UPPER(TRIM(curso)) = UPPER(TRIM(?))
              AND (
                UPPER(TRIM(asignatura)) = UPPER(TRIM(?))
                OR UPPER(TRIM(asignatura)) = UPPER(TRIM(?))
              )
        `, [anioNum, cursoNormQ, asigNormQ, asignatura]);
    } catch (e) {
        cargaRow = null;
    }

    const totalBloques = Object.values(porDia).reduce((acc, arr) => acc + arr.length, 0);
    const clasesCarga = (cargaRow && parseInt(cargaRow.clases_semanales, 10) > 0)
        ? parseInt(cargaRow.clases_semanales, 10)
        : 0;
    let origen = 'default';

    if (sesiones.length > 0) {
        origen = 'horarios';
        if (clasesCarga > sesiones.length) {
            for (let k = sesiones.length + 1; k <= clasesCarga; k++) {
                sesiones.push({
                    numero: k,
                    dia: '',
                    bloques: [],
                    duracion_minutos: 90,
                    label: `${prefijoSesion} ${k}`
                });
            }
        }
    } else if (clasesCarga > 0) {
        origen = 'carga_docente';
        for (let k = 1; k <= clasesCarga; k++) {
            sesiones.push({
                numero: k,
                dia: '',
                bloques: [],
                duracion_minutos: 90,
                label: `${prefijoSesion} ${k}`
            });
        }
    } else {
        sesiones.push(
            { numero: 1, dia: '', bloques: [], duracion_minutos: 90, label: `${prefijoSesion} 1` },
            { numero: 2, dia: '', bloques: [], duracion_minutos: 90, label: `${prefijoSesion} 2` }
        );
    }

    // 38 semanas lectivas oficiales MINEDUC
    const horasAnualesSugeridas = totalBloques > 0
        ? (totalBloques * 38)
        : (sesiones.reduce((acc, s) => acc + (s.duracion_minutos / 45), 0) * 38);

    return {
        curso,
        asignatura,
        anno: anioNum,
        origen,
        bloques_semanales: totalBloques > 0 ? totalBloques : (clasesCarga > 0 ? clasesCarga * 2 : 0),
        horas_anuales_sugeridas: horasAnualesSugeridas,
        sesiones
    };
}

// -------------------------------------------------------------
// 2. Listar Planificaciones con Filtros
// -------------------------------------------------------------
async function listarPlanificaciones({ anio = 2026, curso = '', asignatura = '', docente = '', estado = '' } = {}) {
    const anioNum = parseInt(anio) || 2026;
    const where = ['p.anio = ?'];
    const params = [anioNum];

    const filtroCursoCanon = (curso && curso !== 'todos') ? claveCursoCanonica(curso) : '';
    if (asignatura && asignatura !== 'todas') {
        where.push('p.asignatura LIKE ?');
        params.push(`%${asignatura}%`);
    }
    if (estado && estado !== 'todos') {
        where.push('p.estado = ?');
        params.push(estado);
    }
    if (docente && docente.trim()) {
        const d = `%${docente.trim().toLowerCase()}%`;
        where.push('(LOWER(p.docente_responsable) LIKE ? OR LOWER(p.docentes_colaboradores) LIKE ?)');
        params.push(d, d);
    }

    const sql = `
        SELECT p.id, p.anio, p.curso, p.asignatura, p.titulo, p.docente_responsable,
               p.docentes_colaboradores, p.cursos_vinculados, p.estado, p.visado_por, p.visado_fecha, p.visado_comentario,
               p.horas_anuales, p.actualizado_en, p.creado_en, p.creado_por,
               p.solicitud_eliminacion, p.solicitud_eliminacion_motivo, p.solicitud_eliminacion_por, p.solicitud_eliminacion_fecha,
               (SELECT COUNT(*) FROM planificaciones_unidades u WHERE u.planificacion_id = p.id) as total_unidades,
               (SELECT COUNT(*) FROM planificaciones_versiones v WHERE v.planificacion_id = p.id) as total_versiones,
               (SELECT COUNT(*) FROM planificaciones_observaciones o WHERE o.planificacion_id = p.id AND o.resuelto = 0) as observaciones_pendientes
        FROM planificaciones p
        WHERE ${where.join(' AND ')}
        ORDER BY p.curso ASC, p.asignatura ASC
    `;

    const planesRaw = await queryAll(sql, params);
    const todosPlanesAnio = await queryAll(`
        SELECT p.id, p.anio, p.curso, p.asignatura, p.cursos_vinculados, p.estado
        FROM planificaciones p
        WHERE p.anio = ?
    `, [anioNum]);
    const unidadesAnio = await queryAll(`
        SELECT u.planificacion_id, u.fecha_inicio, u.fecha_fin, u.desglose_semanal
        FROM planificaciones_unidades u
        INNER JOIN planificaciones p ON p.id = u.planificacion_id
        WHERE p.anio = ?
    `, [anioNum]);
    const avancePorPlan = obtenerMapaAvancePorPlan(unidadesAnio);
    const indicePlanes = construirIndicePlanesVinculados(todosPlanesAnio, avancePorPlan);

    const planes = filtroCursoCanon
        ? planesRaw.filter(p => {
            if (claveCursoCanonica(p.curso) === filtroCursoCanon) return true;
            let vincs = [];
            try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
            return Array.isArray(vincs) && vincs.some(cv => claveCursoCanonica(cv) === filtroCursoCanon);
        })
        : planesRaw;

    const reemplazosActivos = await cargaDocenteService.obtenerReemplazosActivosAnno(anioNum).catch(() => []);
    const buscarReemplazoDeDocente = (docNombre) => {
        const dn = String(docNombre || '').trim();
        if (!dn) return null;
        const r = reemplazosActivos.find(x => cargaDocenteService.coincideFilaCargaConDocente(
            { docente_email: x.titular_email, docente_nombre: x.titular_nombre, docente_norm: x.titular_norm },
            dn.includes('@') ? dn : '',
            dn
        ));
        return r ? {
            id: r.id,
            reemplazante_nombre: r.reemplazante_nombre,
            reemplazante_email: r.reemplazante_email || '',
            es_temporal: r.es_temporal === 1,
            fecha_inicio: r.fecha_inicio || '',
            fecha_fin: r.fecha_fin || '',
            motivo: r.motivo || ''
        } : null;
    };

    const coberturaCachePorMaestro = new Map();

    // Enriquecer cada plan compartiendo % de avance semanal y cobertura con sus cursos vinculados
    for (const p of planes) {
        try { p.cursos_vinculados = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { p.cursos_vinculados = []; }
        const maestro = indicePlanes.planMaestroPorPlanId.get(p.id) || p;
        p.avance_semanal = indicePlanes.avanceCompartidoPorPlanId.get(p.id) || avancePorPlan.get(p.id) || calcularAvanceSemanalUnidades([]);
        p.reemplazo_activo = buscarReemplazoDeDocente(p.docente_responsable);
        try {
            if (!coberturaCachePorMaestro.has(maestro.id)) {
                const cobM = await calcularCoberturaCurricular({ anio: p.anio, curso: maestro.curso, asignatura: maestro.asignatura, planId: maestro.id });
                coberturaCachePorMaestro.set(maestro.id, cobM);
            }
            const cob = coberturaCachePorMaestro.get(maestro.id);
            p.cobertura_oas_pct = cob.cobertura_oas_pct;
            p.cobertura_planificada_pct = cob.cobertura_planificada_pct;
            p.oas_cubiertos = cob.oas_cubiertos;
            p.oas_planificados_unidad = cob.oas_planificados_unidad;
            p.oas_totales_programa = cob.oas_totales_programa;
            p.semaforo = cob.semaforo;
        } catch (e) {
            p.cobertura_oas_pct = 0;
            p.semaforo = 'Rojo';
        }
    }

    return planes;
}

// -------------------------------------------------------------
// 3. Detalle Completo de una Planificación
// -------------------------------------------------------------
async function obtenerPlanificacionDetalle(id) {
    const plan = await queryGet(`
        SELECT p.*, cp.descripcion as descripcion_curriculo
        FROM planificaciones p
        LEFT JOIN curriculo_planes cp ON cp.id = p.plan_curricular_id
        WHERE p.id = ?
    `, [id]);

    if (!plan) {
        throw new Error("Planificación no encontrada.");
    }

    try {
        plan.docentes_colaboradores = JSON.parse(plan.docentes_colaboradores || '[]');
    } catch (e) {
        plan.docentes_colaboradores = [];
    }
    try {
        plan.cursos_vinculados = JSON.parse(plan.cursos_vinculados || '[]');
    } catch (e) {
        plan.cursos_vinculados = [];
    }
    try {
        plan.hitos_completados = JSON.parse(plan.hitos_completados || '[]');
    } catch (e) {
        plan.hitos_completados = [];
    }
    plan.modo_numeracion_clases = (plan.modo_numeracion_clases === 'correlativo') ? 'correlativo' : 'semanal';

    // Unidades ordenadas
    const unidades = await queryAll(`
        SELECT * FROM planificaciones_unidades 
        WHERE planificacion_id = ? 
        ${ORDER_UNIDADES_SQL}
    `, [id]);

    unidades.forEach(u => {
        u.tipo_unidad = u.tipo_unidad || 'estandar';
        try { u.oas_seleccionados = JSON.parse(u.oas_seleccionados || '[]'); } catch (e) { u.oas_seleccionados = []; }
        try { u.oats_seleccionados = JSON.parse(u.oats_seleccionados || '[]'); } catch (e) { u.oats_seleccionados = []; }
        try { u.tags = JSON.parse(u.tags || '[]'); } catch (e) { u.tags = []; }
        try { u.hitos_asociados = JSON.parse(u.hitos_asociados || '[]'); } catch (e) { u.hitos_asociados = []; }
        try { u.desglose_semanal = JSON.parse(u.desglose_semanal || '[]'); } catch (e) { u.desglose_semanal = []; }
    });
    plan.unidades = unidades;

    // Catálogo de OAs disponibles para este curso y asignatura
    const nivel = inferirNivelDesdeCurso(plan.curso);
    const asigEstandar = normalizarAsignaturaMineduc(plan.asignatura, nivel);
    plan.nivel_inferido = nivel;
    plan.plan_curricular_manual = Number(plan.plan_curricular_manual) || 0;

    // Auto-reparar si el vínculo automático previo estaba desalineado (ej. III° Medio apuntando a I° Medio)
    const rep = await repararPlanificacionSiDesalineada(plan);
    if (rep.unidadesActualizadas) {
        const unidadesRefrescadas = await queryAll(`
            SELECT * FROM planificaciones_unidades 
            WHERE planificacion_id = ? 
            ${ORDER_UNIDADES_SQL}
        `, [id]);
        unidadesRefrescadas.forEach(u => {
            u.tipo_unidad = u.tipo_unidad || 'estandar';
            try { u.oas_seleccionados = JSON.parse(u.oas_seleccionados || '[]'); } catch (e) { u.oas_seleccionados = []; }
            try { u.oats_seleccionados = JSON.parse(u.oats_seleccionados || '[]'); } catch (e) { u.oats_seleccionados = []; }
            try { u.tags = JSON.parse(u.tags || '[]'); } catch (e) { u.tags = []; }
            try { u.hitos_asociados = JSON.parse(u.hitos_asociados || '[]'); } catch (e) { u.hitos_asociados = []; }
            try { u.desglose_semanal = JSON.parse(u.desglose_semanal || '[]'); } catch (e) { u.desglose_semanal = []; }
        });
        plan.unidades = unidadesRefrescadas;
        unidades.length = 0;
        unidadesRefrescadas.forEach(u => unidades.push(u));
    }

    let planCurr = null;
    if (plan.plan_curricular_id) {
        planCurr = await queryGet(`SELECT * FROM curriculo_planes WHERE id = ? AND activo = 1`, [plan.plan_curricular_id]);
    }

    if (!planCurr && plan.plan_curricular_manual !== 1) {
        planCurr = await buscarPlanCurricularCoincidente(plan.curso, plan.asignatura, plan.anio);
        if (planCurr && !plan.plan_curricular_id) {
            await queryRun(`UPDATE planificaciones SET plan_curricular_id = ? WHERE id = ?`, [planCurr.id, plan.id]);
            plan.plan_curricular_id = planCurr.id;
        }
    }

    plan.vinculo_curricular_desalineado = Boolean(planCurr && !esPlanCurricularCompatibleConPlan(plan, planCurr));

    let oasDisponibles = [];
    if (planCurr) {
        try {
            planCurr.habilidades_sugeridas = JSON.parse(planCurr.habilidades_sugeridas || '[]');
        } catch (e) {
            planCurr.habilidades_sugeridas = [];
        }
        try {
            planCurr.unidades_oficiales = JSON.parse(planCurr.unidades_oficiales || '[]');
        } catch (e) {
            planCurr.unidades_oficiales = [];
        }
        if (planCurr.habilidades_sugeridas.length === 0) {
            planCurr.habilidades_sugeridas = curriculoSeed.obtenerHabilidadesOficiales
                ? curriculoSeed.obtenerHabilidadesOficiales(planCurr.asignatura, planCurr.nivel)
                : (curriculoSeed.HABILIDADES_POR_ASIGNATURA[planCurr.asignatura] || []);
        }
        plan.plan_curricular = planCurr;

        oasDisponibles = await queryAll(`
            SELECT id, plan_id, tipo_objetivo, eje_unidad, unidad_sugerida, nombre_unidad_oficial, codigo, descripcion, categoria, indicadores_sugeridos, habilidades_sugeridas, orden, editado_manual
            FROM curriculo_objetivos 
            WHERE plan_id = ? AND activo = 1
            ORDER BY orden ASC, codigo ASC
        `, [planCurr.id]);

        // Si es un Plan Propio pero NO excluye al MINEDUC, se añaden también los OAs de MINEDUC para complementariedad
        if (planCurr.tipo === 'PROPIO' && !planCurr.excluir_oas_mineduc) {
            const todosPlanesM = await queryAll(`SELECT * FROM curriculo_planes WHERE (anio = ? OR anio = 2026) AND tipo = 'MINEDUC' AND activo = 1`, [plan.anio]);
            const pm = todosPlanesM.find(p => matchNivelCurricular(p.nivel, nivel) && matchAsignaturaCurricular(p.asignatura, plan.asignatura, nivel));
            if (pm) {
                const oasMineduc = await queryAll(`
                    SELECT id, plan_id, tipo_objetivo, eje_unidad, unidad_sugerida, nombre_unidad_oficial, codigo, descripcion, categoria, indicadores_sugeridos, habilidades_sugeridas, orden, editado_manual
                    FROM curriculo_objetivos 
                    WHERE plan_id = ? AND activo = 1
                    ORDER BY orden ASC, codigo ASC
                `, [pm.id]);
                oasDisponibles = [...oasDisponibles, ...oasMineduc];
            }
        }
    } else {
        plan.plan_curricular = null;
    }

    // Si aún no hay OAs por coincidencia directa de ID y no fue desvinculado manualmente, búsqueda tolerante en memoria
    if (oasDisponibles.length === 0 && !(plan.plan_curricular_manual === 1 && !plan.plan_curricular_id)) {
        const todosObjetivos = await queryAll(`
            SELECT o.id, o.plan_id, o.tipo_objetivo, o.eje_unidad, o.unidad_sugerida, o.nombre_unidad_oficial, o.codigo, o.descripcion, o.categoria, o.indicadores_sugeridos, o.habilidades_sugeridas, o.orden, o.editado_manual, cp.asignatura as asignatura_programa, cp.nivel as nivel_programa
            FROM curriculo_objetivos o
            JOIN curriculo_planes cp ON cp.id = o.plan_id
            WHERE (cp.anio = ? OR cp.anio = 2026) AND cp.activo = 1 AND o.activo = 1
            ORDER BY o.orden ASC, o.codigo ASC
        `, [plan.anio]);
        oasDisponibles = todosObjetivos.filter(o => 
            matchNivelCurricular(o.nivel_programa, nivel) && 
            matchAsignaturaCurricular(o.asignatura_programa, plan.asignatura, nivel)
        );
    }

    // Parsear indicadores_sugeridos y habilidades_sugeridas para cada OA y armar catálogo de unidades oficiales
    const mapaUnidadesOficiales = new Map();
    const mapaSemestresOficiales = new Map();
    if (planCurr && Array.isArray(planCurr.unidades_oficiales)) {
        planCurr.unidades_oficiales.forEach(u => {
            if (u && u.numero) {
                mapaUnidadesOficiales.set(Number(u.numero), u.nombre || `Unidad ${u.numero}`);
                if (u.semestre === 1 || u.semestre === 2) {
                    mapaSemestresOficiales.set(Number(u.numero), u.semestre);
                }
            }
        });
    }
    oasDisponibles.forEach(o => {
        try {
            o.indicadores_sugeridos = JSON.parse(o.indicadores_sugeridos || '[]');
        } catch (e) {
            o.indicadores_sugeridos = [];
        }
        try {
            o.habilidades_sugeridas = JSON.parse(o.habilidades_sugeridas || '[]');
        } catch (e) {
            o.habilidades_sugeridas = [];
        }
        const mNum = String(o.unidad_sugerida || '').match(/(\d+)/);
        if (mNum) {
            const num = parseInt(mNum[1], 10);
            if (o.nombre_unidad_oficial && !mapaUnidadesOficiales.has(num)) {
                mapaUnidadesOficiales.set(num, o.nombre_unidad_oficial);
            } else if (!o.nombre_unidad_oficial && mapaUnidadesOficiales.has(num)) {
                o.nombre_unidad_oficial = mapaUnidadesOficiales.get(num);
            }
        }
    });

    const entradasUnidadesOf = Array.from(mapaUnidadesOficiales.entries()).sort((a, b) => a[0] - b[0]);
    const esProgramaDosSemestres = entradasUnidadesOf.length === 2 && entradasUnidadesOf[0][0] === 1 && entradasUnidadesOf[1][0] === 2;
    plan.unidades_oficiales = entradasUnidadesOf.map(([numero, nombre]) => ({
        numero,
        nombre,
        semestre: mapaSemestresOficiales.get(numero) || (esProgramaDosSemestres ? (numero === 1 ? 1 : 2) : (numero <= 2 ? 1 : 2))
    }));
    plan.oas_disponibles = oasDisponibles;

    const esParvulariaPlan = Boolean(
        curriculoSeed.esNivelParvularia(plan.curso) ||
        (planCurr && curriculoSeed.esNivelParvularia(planCurr.nivel))
    );
    plan.es_parvularia = esParvulariaPlan;
    if (esParvulariaPlan) {
        plan.nombre_nucleo_legible = obtenerNombreLegibleParvularia(plan.asignatura, nivel);
        // Cargar los 33 OAT oficiales BCEP del Ámbito Desarrollo Personal y Social para cruce OA + OAT
        const planOatDb = await queryGet(
            `SELECT id FROM curriculo_planes WHERE (anio = ? OR anio = 2026) AND tipo = 'MINEDUC' AND activo = 1 AND nivel = 'Kinder' AND asignatura = 'DESARROLLO PERSONAL Y SOCIAL' ORDER BY anio DESC, id ASC LIMIT 1`,
            [plan.anio]
        );
        if (planOatDb && planOatDb.id) {
            const rowsOat = await queryAll(
                `SELECT id, codigo, eje_unidad as nucleo, unidad_sugerida, descripcion, indicadores_sugeridos FROM curriculo_objetivos WHERE plan_id = ? AND activo = 1 ORDER BY orden ASC, codigo ASC`,
                [planOatDb.id]
            );
            plan.oats_bcep_disponibles = rowsOat.map(r => {
                let inds = [];
                try { inds = JSON.parse(r.indicadores_sugeridos || '[]'); } catch (e) {}
                return {
                    id: r.id,
                    codigo: r.codigo,
                    nucleo: r.nucleo || 'Desarrollo Personal y Social',
                    ambito: 'Desarrollo Personal y Social',
                    unidad_sugerida: r.unidad_sugerida || 'Unidad 1',
                    descripcion: r.descripcion,
                    indicadores: inds
                };
            });
        } else {
            plan.oats_bcep_disponibles = curriculoSeed.OATS_TRANSVERSALES_BCEP_KINDER || [];
        }
        plan.actitudes_sugeridas = (plan.oats_bcep_disponibles || []).slice(0, 6).map(o => `[${o.codigo} • ${o.nucleo}] ${o.descripcion}`);
    } else {
        plan.nombre_nucleo_legible = '';
        plan.oats_bcep_disponibles = [];
        plan.actitudes_sugeridas = curriculoSeed.ACTITUDES_GENERALES_MINEDUC;
    }

    // Detectar si alguna unidad estándar (1..4) conserva OAs con ID perteneciente a otro programa curricular
    const idsOasDisponibles = new Set(oasDisponibles.map(o => Number(o.id)).filter(Boolean));
    const idsExternosSet = new Set();
    unidades.forEach(u => {
        (Array.isArray(u.oas_seleccionados) ? u.oas_seleccionados : []).forEach(o => {
            if (o && typeof o === 'object' && o.origen !== 'personalizado' && o.id) {
                const nId = Number(o.id);
                if (Number.isFinite(nId) && nId > 0 && !idsOasDisponibles.has(nId)) {
                    idsExternosSet.add(nId);
                }
            }
        });
    });
    const mapaOasExternos = new Map();
    if (idsExternosSet.size > 0) {
        const idsExtArr = Array.from(idsExternosSet);
        const phExt = idsExtArr.map(() => '?').join(', ');
        const rowsExt = await queryAll(`
            SELECT o.id, o.plan_id, o.tipo_objetivo, o.eje_unidad, o.unidad_sugerida, o.nombre_unidad_oficial,
                   o.codigo, o.descripcion, o.categoria, o.indicadores_sugeridos, o.habilidades_sugeridas,
                   cp.nivel as nivel_origen, cp.asignatura as asignatura_origen
            FROM curriculo_objetivos o
            JOIN curriculo_planes cp ON cp.id = o.plan_id
            WHERE o.id IN (${phExt}) AND o.activo = 1
        `, idsExtArr);
        rowsExt.forEach(r => {
            try { r.indicadores_sugeridos = JSON.parse(r.indicadores_sugeridos || '[]'); } catch (e) { r.indicadores_sugeridos = []; }
            try { r.habilidades_sugeridas = JSON.parse(r.habilidades_sugeridas || '[]'); } catch (e) { r.habilidades_sugeridas = []; }
            mapaOasExternos.set(Number(r.id), r);
        });
    }

    plan.unidades_desalineadas_con_curriculo = Boolean(
        planCurr && idsOasDisponibles.size > 0 &&
        unidades.some(u => {
            const numU = parseNumeroUnidad(u.numero_unidad, 1);
            if (numU < 1 || numU > 4) return false;
            const oasU = Array.isArray(u.oas_seleccionados) ? u.oas_seleccionados : [];
            return oasU.some(o => o && typeof o === 'object' && o.origen !== 'otro_nivel' && o.origen !== 'personalizado' && o.id && !idsOasDisponibles.has(Number(o.id)));
        })
    );

    // Enriquecer oas_seleccionados en cada unidad con su descripción, habilidades e indicadores
    unidades.forEach(u => {
        u.oas_seleccionados = (u.oas_seleccionados || []).map(o => {
            if (typeof o === 'string') {
                const oUpper = o.trim().toUpperCase().replace(/^OAH\s+/, 'OA ');
                const match = oasDisponibles.find(x => x.codigo.toUpperCase() === oUpper && (x.unidad_sugerida && x.unidad_sugerida.includes(`Unidad ${u.numero_unidad}`)));
                const fallbackMatch = match || oasDisponibles.find(x => x.codigo.toUpperCase() === oUpper);
                return {
                    id: fallbackMatch ? fallbackMatch.id : null,
                    codigo: fallbackMatch ? fallbackMatch.codigo : o,
                    descripcion: fallbackMatch ? fallbackMatch.descripcion : '',
                    categoria: fallbackMatch ? fallbackMatch.categoria : 'Basal',
                    unidad_sugerida: fallbackMatch ? fallbackMatch.unidad_sugerida : `Unidad ${parseNumeroUnidad(u.numero_unidad, 1)}`,
                    indicadores_sugeridos: fallbackMatch && Array.isArray(fallbackMatch.indicadores_sugeridos) ? fallbackMatch.indicadores_sugeridos : [],
                    habilidades_sugeridas: fallbackMatch && Array.isArray(fallbackMatch.habilidades_sugeridas) ? fallbackMatch.habilidades_sugeridas : []
                };
            } else if (typeof o === 'object' && o) {
                if (o.origen === 'personalizado') {
                    o.indicadores_sugeridos = Array.isArray(o.indicadores_sugeridos) ? o.indicadores_sugeridos : [];
                    o.habilidades_sugeridas = Array.isArray(o.habilidades_sugeridas) ? o.habilidades_sugeridas : [];
                    return o;
                }
                const extMatch = (o.id && mapaOasExternos.has(Number(o.id))) ? mapaOasExternos.get(Number(o.id)) : null;
                if (extMatch) {
                    o.descripcion = o.descripcion || extMatch.descripcion;
                    o.categoria = o.categoria || extMatch.categoria;
                    o.unidad_sugerida = o.unidad_sugerida || extMatch.unidad_sugerida;
                    o.eje = o.eje || extMatch.eje_unidad;
                    o.origen = o.origen || 'otro_nivel';
                    o.nivel_origen = o.nivel_origen || extMatch.nivel_origen;
                    o.asignatura_origen = o.asignatura_origen || extMatch.asignatura_origen;
                    if (!Array.isArray(o.indicadores_sugeridos) || o.indicadores_sugeridos.length === 0) {
                        o.indicadores_sugeridos = extMatch.indicadores_sugeridos || [];
                    }
                    if (!Array.isArray(o.habilidades_sugeridas) || o.habilidades_sugeridas.length === 0) {
                        o.habilidades_sugeridas = extMatch.habilidades_sugeridas || [];
                    }
                    return o;
                }
                const match = oasDisponibles.find(x => (o.id && Number(x.id) === Number(o.id)) || (!o.id && x.codigo === o.codigo && (!o.unidad_sugerida || x.unidad_sugerida === o.unidad_sugerida)));
                const fallbackMatch = match || (!o.id ? oasDisponibles.find(x => x.codigo === o.codigo) : null) || oasDisponibles.find(x => x.codigo === o.codigo && !o.origen);
                if (fallbackMatch) {
                    o.id = o.id || fallbackMatch.id;
                    o.descripcion = o.descripcion || fallbackMatch.descripcion;
                    o.categoria = o.categoria || fallbackMatch.categoria;
                    o.unidad_sugerida = o.unidad_sugerida || fallbackMatch.unidad_sugerida;
                    o.eje = o.eje || fallbackMatch.eje_unidad;
                    if (!Array.isArray(o.indicadores_sugeridos) || o.indicadores_sugeridos.length === 0) {
                        o.indicadores_sugeridos = Array.isArray(fallbackMatch.indicadores_sugeridos) ? fallbackMatch.indicadores_sugeridos : [];
                    }
                    if (!Array.isArray(o.habilidades_sugeridas) || o.habilidades_sugeridas.length === 0) {
                        o.habilidades_sugeridas = Array.isArray(fallbackMatch.habilidades_sugeridas) ? fallbackMatch.habilidades_sugeridas : [];
                    }
                }
                return o;
            }
            return o;
        });
    });

    // Observaciones activas
    const observaciones = await queryAll(`
        SELECT * FROM planificaciones_observaciones 
        WHERE planificacion_id = ? 
        ORDER BY creado_en DESC
    `, [id]);
    plan.observaciones = observaciones;

    // Historial de versiones (Checkpoints tipo git)
    const versiones = await queryAll(`
        SELECT id, version_numero, mensaje, autor_email, autor_nombre, tipo_snapshot, creado_en
        FROM planificaciones_versiones 
        WHERE planificacion_id = ? 
        ORDER BY id DESC
    `, [id]);
    plan.versiones = versiones;

    // Cobertura calculada
    plan.cobertura = await calcularCoberturaCurricular({
        anio: plan.anio,
        curso: plan.curso,
        asignatura: plan.asignatura,
        planId: plan.id
    });

    return plan;
}

// -------------------------------------------------------------
// 4. Crear Planificación
// -------------------------------------------------------------
async function crearPlanificacion(payload, usuario) {
    const anio = parseInt(payload.anio) || 2026;
    const curso = (payload.curso || '').trim().toUpperCase();
    const asignatura = (payload.asignatura || '').trim().toUpperCase();

    if (!curso || !asignatura) {
        throw new Error("El curso y la asignatura son obligatorios.");
    }

    // Verificar si ya existe para este curso y asignatura
    const existe = await queryGet(`
        SELECT id, titulo FROM planificaciones 
        WHERE anio = ? AND curso = ? AND asignatura = ?
    `, [anio, curso, asignatura]);

    if (existe) {
        throw new Error(`Ya existe una planificación para ${curso} - ${asignatura} en el año ${anio}.`);
    }

    // Vincular con el plan curricular (soportando auto-detección, selección manual o 'none' sin programa)
    let planCurricularId = null;
    let planCurricularManual = 0;
    const rawPcId = payload.plan_curricular_id;
    if (rawPcId === 'none' || rawPcId === 'sin_programa' || payload.sin_programa_curricular === true) {
        planCurricularId = null;
        planCurricularManual = 1;
    } else if (rawPcId && rawPcId !== 'auto' && !Number.isNaN(parseInt(rawPcId, 10))) {
        const pcRow = await queryGet(`SELECT id FROM curriculo_planes WHERE id = ? AND activo = 1`, [parseInt(rawPcId, 10)]);
        if (pcRow) {
            planCurricularId = pcRow.id;
            planCurricularManual = 1;
        }
    } else {
        const pc = await buscarPlanCurricularCoincidente(curso, asignatura, anio);
        if (pc) planCurricularId = pc.id;
    }

    const titulo = payload.titulo || `Planificación Anual ${asignatura} - ${curso} (${anio})`;
    const docenteResponsable = payload.docente_responsable || usuario.nombre || usuario.email;
    const colaboradores = JSON.stringify(payload.docentes_colaboradores || []);
    const metas = payload.metas_anuales || '';
    const horasAnuales = parseInt(payload.horas_anuales) || 152;

    const resIns = await queryRun(`
        INSERT INTO planificaciones 
        (anio, curso, asignatura, plan_curricular_id, plan_curricular_manual, titulo, docente_responsable, docentes_colaboradores, estado, metas_anuales, horas_anuales, creado_por)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'En edición', ?, ?, ?)
    `, [anio, curso, asignatura, planCurricularId, planCurricularManual, titulo, docenteResponsable, colaboradores, metas, horasAnuales, usuario.email]);

    const planId = resIns.lastID;

    // Construir automáticamente las unidades oficiales y sus OAs asignados si existen en el programa curricular
    let unidadesIniciales = [];
    if (planCurricularId) {
        const planCurrRow = await queryGet(`SELECT * FROM curriculo_planes WHERE id = ?`, [planCurricularId]);
        const oasPlanCurr = await queryAll(`
            SELECT id, codigo, descripcion, categoria, unidad_sugerida, nombre_unidad_oficial, indicadores_sugeridos, habilidades_sugeridas, orden
            FROM curriculo_objetivos
            WHERE plan_id = ? AND activo = 1
            ORDER BY orden ASC, codigo ASC
        `, [planCurricularId]);
        unidadesIniciales = construirUnidadesInicialesDesdeCurriculo(planCurrRow, oasPlanCurr, anio, horasAnuales);
    }

    if (unidadesIniciales.length > 0) {
        for (const u of unidadesIniciales) {
            await queryRun(`
                INSERT INTO planificaciones_unidades 
                (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, habilidades, indicadores_evaluacion, orden)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `, [
                planId,
                u.numero_unidad,
                u.nombre_unidad,
                u.semestre,
                u.fecha_inicio,
                u.fecha_fin,
                u.horas_estimadas,
                JSON.stringify(u.oas_seleccionados || []),
                u.habilidades || '',
                u.indicadores_evaluacion || '',
                u.orden
            ]);
        }
    } else {
        // Fallback: Crear Unidad 1 por defecto
        await queryRun(`
            INSERT INTO planificaciones_unidades 
            (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, orden)
            VALUES (?, 1, 'Unidad 1: Introducción y Fundamentos', 1, '${anio}-03-02', '${anio}-04-30', 38, 1)
        `, [planId]);
    }

    // Snapshot inicial ("Tipo Git")
    await crearCheckpointVersion(planId, 'V1.0: Creación inicial de la planificación', usuario, 'checkpoint');

    // Auditoría
    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: 'Crear',
        descripcion: `Creó la planificación ${titulo} para ${curso} - ${asignatura}`,
        detalles: { plan_id: planId, anio, curso, asignatura, docente: docenteResponsable },
        usuario_email: usuario.email,
        usuario_nombre: usuario.nombre,
        rol: usuario.rol,
        nivel: 'success'
    });

    return { id: planId, mensaje: "Planificación creada con éxito con sus unidades y OAs oficiales." };
}

function construirUnidadesInicialesDesdeCurriculo(planCurrRow, oasPlanCurr = [], anio = 2026, horasAnuales = 152) {
    let unidadesOficialesCat = [];
    if (planCurrRow && planCurrRow.unidades_oficiales) {
        try {
            unidadesOficialesCat = typeof planCurrRow.unidades_oficiales === 'string'
                ? JSON.parse(planCurrRow.unidades_oficiales || '[]')
                : (planCurrRow.unidades_oficiales || []);
        } catch (e) {
            unidadesOficialesCat = [];
        }
    }

    const mapaNombres = new Map();
    const mapaSemestres = new Map();
    const gruposPorUnidad = new Map();
    unidadesOficialesCat.forEach(u => {
        if (u && u.numero) {
            const n = Number(u.numero);
            mapaNombres.set(n, u.nombre);
            if (u.semestre === 1 || u.semestre === 2) mapaSemestres.set(n, u.semestre);
            if (!gruposPorUnidad.has(n)) gruposPorUnidad.set(n, []);
        }
    });

    const oas = Array.isArray(oasPlanCurr) ? oasPlanCurr : [];

    // Si hay OAs disponibles, distribuirlos en sus unidades sugeridas o equitativamente
    if (oas.length > 0) {
        const oasSinUnidad = [];
        for (const oa of oas) {
            const m = String(oa.unidad_sugerida || '').match(/(\d+)/);
            if (m) {
                const num = parseInt(m[1], 10);
                if (!gruposPorUnidad.has(num)) gruposPorUnidad.set(num, []);
                gruposPorUnidad.get(num).push(oa);
                if (oa.nombre_unidad_oficial && !mapaNombres.has(num)) {
                    mapaNombres.set(num, oa.nombre_unidad_oficial);
                }
            } else {
                oasSinUnidad.push(oa);
            }
        }

        if (gruposPorUnidad.size === 0) {
            [1, 2, 3, 4].forEach(n => gruposPorUnidad.set(n, []));
        }

        // Si ningún OA tenía unidad explícita asignada, distribuirlos equitativamente entre las unidades del programa
        const hayUnidadesExplicitas = Array.from(gruposPorUnidad.values()).some(arr => arr.length > 0);
        if (oasSinUnidad.length > 0 && !hayUnidadesExplicitas) {
            const clavesBase = Array.from(gruposPorUnidad.keys()).sort((a, b) => a - b);
            oasSinUnidad.forEach((oa, idx) => {
                const targetUnidad = clavesBase[idx % clavesBase.length];
                gruposPorUnidad.get(targetUnidad).push(oa);
            });
        }
    } else if (gruposPorUnidad.size === 0) {
        [1, 2, 3, 4].forEach(n => gruposPorUnidad.set(n, []));
    }

    const numeros = Array.from(gruposPorUnidad.keys()).sort((a, b) => a - b);
    const esSemestralDosUnidades = numeros.length === 2 && numeros[0] === 1 && numeros[1] === 2;
    const rangosFechas = esSemestralDosUnidades
        ? {
            1: { semestre: 1, inicio: `${anio}-03-02`, fin: `${anio}-07-03`, defNombre: 'Unidad 1: Primer semestre' },
            2: { semestre: 2, inicio: `${anio}-07-20`, fin: `${anio}-12-04`, defNombre: 'Unidad 2: Segundo semestre' }
        }
        : {
            1: { semestre: 1, inicio: `${anio}-03-02`, fin: `${anio}-05-08`, defNombre: 'Unidad 1: Nivelación y Fundamentos' },
            2: { semestre: 1, inicio: `${anio}-05-11`, fin: `${anio}-07-03`, defNombre: 'Unidad 2: Desarrollo Curricular Integrado' },
            3: { semestre: 2, inicio: `${anio}-07-20`, fin: `${anio}-09-25`, defNombre: 'Unidad 3: Profundización y Aplicación' },
            4: { semestre: 2, inicio: `${anio}-09-28`, fin: `${anio}-12-04`, defNombre: 'Unidad 4: Consolidación y Síntesis Final' }
        };

    const horasPorUnidad = Math.max(10, Math.round((parseInt(horasAnuales, 10) || 152) / Math.max(1, numeros.length)));

    return numeros.map((num, idx) => {
        const oasUnidad = gruposPorUnidad.get(num) || [];
        const semCatalogo = mapaSemestres.get(num);
        const rangoBase = rangosFechas[num] || {
            semestre: semCatalogo || (num <= 2 ? 1 : 2),
            inicio: (semCatalogo || (num <= 2 ? 1 : 2)) === 1 ? `${anio}-03-02` : `${anio}-07-20`,
            fin: (semCatalogo || (num <= 2 ? 1 : 2)) === 1 ? `${anio}-07-03` : `${anio}-12-04`,
            defNombre: `Unidad ${num}`
        };
        const rango = semCatalogo && semCatalogo !== rangoBase.semestre
            ? {
                ...rangoBase,
                semestre: semCatalogo,
                inicio: semCatalogo === 1 ? `${anio}-03-02` : `${anio}-07-20`,
                fin: semCatalogo === 1 ? `${anio}-07-03` : `${anio}-12-04`
            }
            : rangoBase;
        const nombreOficial = mapaNombres.get(num) || rango.defNombre || `Unidad ${num}`;

        const oasSeleccionados = oasUnidad.map(o => ({
            id: o.id,
            codigo: o.codigo,
            descripcion: o.descripcion,
            categoria: o.categoria || 'Basal',
            unidad_sugerida: `Unidad ${num}`
        }));

        const indicadoresSet = new Set();
        const habilidadesMap = new Map();
        oasUnidad.forEach(o => {
            try {
                const inds = typeof o.indicadores_sugeridos === 'string'
                    ? JSON.parse(o.indicadores_sugeridos || '[]')
                    : (o.indicadores_sugeridos || []);
                inds.forEach(i => { if (i) indicadoresSet.add(`• [${o.codigo}] ${i}`); });
            } catch (e) {}
            try {
                const habs = typeof o.habilidades_sugeridas === 'string'
                    ? JSON.parse(o.habilidades_sugeridas || '[]')
                    : (o.habilidades_sugeridas || []);
                habs.forEach(h => {
                    if (h && h.nombre && !habilidadesMap.has(h.nombre)) {
                        habilidadesMap.set(h.nombre, `• ${h.nombre}: ${h.descripcion || ''}`);
                    }
                });
            } catch (e) {}
        });

        return {
            numero_unidad: num,
            nombre_unidad: nombreOficial,
            semestre: rango.semestre,
            fecha_inicio: rango.inicio,
            fecha_fin: rango.fin,
            horas_estimadas: horasPorUnidad,
            oas_seleccionados: oasSeleccionados,
            habilidades: Array.from(habilidadesMap.values()).join('\n\n'),
            indicadores_evaluacion: Array.from(indicadoresSet).join('\n'),
            orden: idx + 1
        };
    });
}

async function cargarUnidadesOficialesEnPlan(planId, opciones = {}, usuario) {
    if (opciones && opciones.plan_curricular_id && !Number.isNaN(parseInt(opciones.plan_curricular_id, 10))) {
        const pcExplicito = await queryGet(`SELECT id FROM curriculo_planes WHERE id = ? AND activo = 1`, [parseInt(opciones.plan_curricular_id, 10)]);
        if (pcExplicito) {
            await queryRun(`UPDATE planificaciones SET plan_curricular_id = ?, plan_curricular_manual = 1 WHERE id = ?`, [pcExplicito.id, planId]);
        }
    }

    const detalle = await obtenerPlanificacionDetalle(planId);
    if (!detalle) throw new Error("Planificación no encontrada.");

    // Si plan_curricular no está vinculado o no tiene OAs (y no fue desvinculado explícitamente), intentar resolverlo dinámicamente
    if ((!detalle.plan_curricular || !detalle.oas_disponibles || detalle.oas_disponibles.length === 0) && !(detalle.plan_curricular_manual === 1 && !detalle.plan_curricular_id)) {
        const pc = await buscarPlanCurricularCoincidente(detalle.curso, detalle.asignatura, detalle.anio);
        if (pc) {
            detalle.plan_curricular = pc;
            detalle.oas_disponibles = await queryAll(`
                SELECT id, plan_id, tipo_objetivo, eje_unidad, unidad_sugerida, nombre_unidad_oficial, codigo, descripcion, categoria, indicadores_sugeridos, habilidades_sugeridas, orden, editado_manual
                FROM curriculo_objetivos 
                WHERE plan_id = ? AND activo = 1
                ORDER BY orden ASC, codigo ASC
            `, [pc.id]);
            if (detalle.plan_curricular_id !== pc.id) {
                await queryRun(`UPDATE planificaciones SET plan_curricular_id = ? WHERE id = ?`, [pc.id, planId]);
            }
        }
    }

    const unidadesPropuestas = construirUnidadesInicialesDesdeCurriculo(
        detalle.plan_curricular,
        detalle.oas_disponibles,
        detalle.anio,
        detalle.horas_anuales
    );

    const numUnidadFiltro = opciones.numero_unidad ? parseInt(opciones.numero_unidad, 10) : null;
    const actualizarHabsInds = opciones.actualizar_habilidades_indicadores !== false;

    if (numUnidadFiltro) {
        let uOficial = unidadesPropuestas.find(u => u.numero_unidad === numUnidadFiltro);
        if (!uOficial) {
            uOficial = {
                numero_unidad: numUnidadFiltro,
                nombre_unidad: `Unidad ${numUnidadFiltro}`,
                semestre: numUnidadFiltro <= 2 ? 1 : 2,
                fecha_inicio: numUnidadFiltro <= 2 ? `${detalle.anio}-03-02` : `${detalle.anio}-07-20`,
                fecha_fin: numUnidadFiltro <= 2 ? `${detalle.anio}-07-03` : `${detalle.anio}-12-04`,
                horas_estimadas: 38,
                oas_seleccionados: [],
                habilidades: '',
                indicadores_evaluacion: '',
                orden: numUnidadFiltro
            };
        }
        const existente = await queryGet(
            `SELECT * FROM planificaciones_unidades WHERE planificacion_id = ? AND numero_unidad = ?`,
            [planId, numUnidadFiltro]
        );
        if (existente) {
            if (actualizarHabsInds) {
                await queryRun(`
                    UPDATE planificaciones_unidades
                    SET nombre_unidad = ?, oas_seleccionados = ?, habilidades = ?, indicadores_evaluacion = ?
                    WHERE id = ?
                `, [
                    uOficial.nombre_unidad,
                    JSON.stringify(uOficial.oas_seleccionados),
                    uOficial.habilidades || '',
                    uOficial.indicadores_evaluacion || '',
                    existente.id
                ]);
            } else {
                await queryRun(`
                    UPDATE planificaciones_unidades
                    SET nombre_unidad = ?, oas_seleccionados = ?
                    WHERE id = ?
                `, [
                    uOficial.nombre_unidad,
                    JSON.stringify(uOficial.oas_seleccionados),
                    existente.id
                ]);
            }
        } else {
            await queryRun(`
                INSERT INTO planificaciones_unidades
                (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, habilidades, indicadores_evaluacion, orden)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `, [
                planId,
                uOficial.numero_unidad,
                uOficial.nombre_unidad,
                uOficial.semestre,
                uOficial.fecha_inicio,
                uOficial.fecha_fin,
                uOficial.horas_estimadas,
                JSON.stringify(uOficial.oas_seleccionados),
                uOficial.habilidades || '',
                uOficial.indicadores_evaluacion || '',
                uOficial.orden
            ]);
        }
    } else {
        for (const uOficial of unidadesPropuestas) {
            const existente = await queryGet(
                `SELECT * FROM planificaciones_unidades WHERE planificacion_id = ? AND numero_unidad = ?`,
                [planId, uOficial.numero_unidad]
            );
            if (existente) {
                if (actualizarHabsInds) {
                    await queryRun(`
                        UPDATE planificaciones_unidades
                        SET nombre_unidad = ?, semestre = ?, fecha_inicio = COALESCE(NULLIF(fecha_inicio, ''), ?), fecha_fin = COALESCE(NULLIF(fecha_fin, ''), ?), oas_seleccionados = ?, habilidades = ?, indicadores_evaluacion = ?
                        WHERE id = ?
                    `, [
                        uOficial.nombre_unidad,
                        uOficial.semestre,
                        uOficial.fecha_inicio,
                        uOficial.fecha_fin,
                        JSON.stringify(uOficial.oas_seleccionados),
                        uOficial.habilidades || '',
                        uOficial.indicadores_evaluacion || '',
                        existente.id
                    ]);
                } else {
                    await queryRun(`
                        UPDATE planificaciones_unidades
                        SET nombre_unidad = ?, semestre = ?, oas_seleccionados = ?
                        WHERE id = ?
                    `, [
                        uOficial.nombre_unidad,
                        uOficial.semestre,
                        JSON.stringify(uOficial.oas_seleccionados),
                        existente.id
                    ]);
                }
            } else {
                await queryRun(`
                    INSERT INTO planificaciones_unidades
                    (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, habilidades, indicadores_evaluacion, orden)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `, [
                    planId,
                    uOficial.numero_unidad,
                    uOficial.nombre_unidad,
                    uOficial.semestre,
                    uOficial.fecha_inicio,
                    uOficial.fecha_fin,
                    uOficial.horas_estimadas,
                    JSON.stringify(uOficial.oas_seleccionados),
                    uOficial.habilidades || '',
                    uOficial.indicadores_evaluacion || '',
                    uOficial.orden
                ]);
            }
        }

        // Si el nuevo programa tiene menos de 4 unidades (ej. 2 unidades semestrales), limpiar unidades estándar sobrantes que no tengan semanas planificadas
        if (unidadesPropuestas.length > 0 && unidadesPropuestas.length < 4) {
            const numerosValidos = new Set(unidadesPropuestas.map(u => Number(u.numero_unidad)));
            const todasActuales = await queryAll(
                `SELECT id, numero_unidad, tipo_unidad, desglose_semanal FROM planificaciones_unidades WHERE planificacion_id = ?`,
                [planId]
            );
            for (const uExist of todasActuales) {
                const nU = Number(uExist.numero_unidad);
                if (nU > 0 && (uExist.tipo_unidad || 'estandar') === 'estandar' && !numerosValidos.has(nU)) {
                    let semanas = [];
                    try { semanas = JSON.parse(uExist.desglose_semanal || '[]'); } catch (e) {}
                    const tieneTrabajoSemanal = Array.isArray(semanas) && semanas.some(s =>
                        s && ((s.tema && String(s.tema).trim()) ||
                              (s.actividades_formativas && String(s.actividades_formativas).trim()) ||
                              (Array.isArray(s.oas_semana) && s.oas_semana.length > 0) ||
                              (Array.isArray(s.clases) && s.clases.length > 0))
                    );
                    if (!tieneTrabajoSemanal) {
                        await queryRun(`DELETE FROM planificaciones_unidades WHERE id = ?`, [uExist.id]);
                    }
                }
            }
        }
    }

    await queryRun(`UPDATE planificaciones SET actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`, [planId]);
    const planActualizado = await obtenerPlanificacionDetalle(planId);
    const tieneOas = Boolean(planActualizado.oas_disponibles && planActualizado.oas_disponibles.length > 0);
    return {
        plan: planActualizado,
        tieneOasOficiales: tieneOas,
        totalUnidades: unidadesPropuestas.length
    };
}

/**
 * Vincula, cambia o desvincula manualmente el Programa Curricular de una planificación existente
 * y opcionalmente recarga sus 4 unidades, OAs, habilidades e indicadores oficiales.
 */
async function vincularPlanCurricular(planId, opciones = {}, usuario = {}) {
    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    const rawId = opciones.plan_curricular_id;
    let nuevoId = null;
    let esManual = 1;
    let etiquetaDestino = 'Sin programa curricular oficial (Taller / Plan libre)';

    if (rawId === 'auto' || opciones.modo === 'auto') {
        esManual = 0;
        const autoPc = await buscarPlanCurricularCoincidente(plan.curso, plan.asignatura, plan.anio);
        nuevoId = autoPc ? autoPc.id : null;
        etiquetaDestino = autoPc
            ? `${autoPc.asignatura} • ${autoPc.nivel} (${autoPc.tipo})`
            : 'Sin coincidencia automática en catálogo';
    } else if (rawId === null || rawId === '' || rawId === 'none' || rawId === 'sin_programa' || Number(rawId) === 0) {
        nuevoId = null;
        esManual = 1;
    } else {
        const parsed = parseInt(rawId, 10);
        if (Number.isNaN(parsed)) throw new Error("Identificador de programa curricular inválido.");
        const pcRow = await queryGet(`SELECT * FROM curriculo_planes WHERE id = ? AND activo = 1`, [parsed]);
        if (!pcRow) throw new Error("El programa curricular seleccionado no existe o no está activo.");
        nuevoId = pcRow.id;
        esManual = 1;
        etiquetaDestino = `${pcRow.asignatura} • ${pcRow.nivel} (${pcRow.tipo})`;
    }

    await queryRun(`
        UPDATE planificaciones
        SET plan_curricular_id = ?, plan_curricular_manual = ?, actualizado_en = CURRENT_TIMESTAMP
        WHERE id = ?
    `, [nuevoId, esManual, planId]);

    let planDetalle = null;
    if (opciones.recargar_unidades && nuevoId) {
        const resCarga = await cargarUnidadesOficialesEnPlan(planId, {
            actualizar_habilidades_indicadores: opciones.actualizar_habilidades_indicadores !== false
        }, usuario);
        planDetalle = resCarga.plan;
    } else {
        planDetalle = await obtenerPlanificacionDetalle(planId);
    }

    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: 'Vincular Currículo',
        descripcion: `Actualizó el programa curricular de ${plan.curso} - ${plan.asignatura} a: ${etiquetaDestino}${opciones.recargar_unidades ? ' (con recarga de unidades oficiales)' : ''}`,
        detalles: { plan_id: planId, plan_curricular_id: nuevoId, manual: esManual, recargar_unidades: Boolean(opciones.recargar_unidades) },
        usuario_email: usuario.email || 'sistema',
        usuario_nombre: usuario.nombre || 'Usuario',
        rol: usuario.rol || 'Docente',
        nivel: 'info'
    });

    return {
        success: true,
        plan: planDetalle,
        mensaje: opciones.recargar_unidades && nuevoId
            ? `Programa vinculado a ${etiquetaDestino} y unidades/OAs oficiales actualizados.`
            : `Programa curricular actualizado a: ${etiquetaDestino}.`
    };
}

// -------------------------------------------------------------
// 5. Guardar Cambios en Planificación (Borrador / Auto-guardado)
// -------------------------------------------------------------
async function guardarPlanificacion(id, payload, usuario) {
    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [id]);
    if (!plan) throw new Error("Planificación no encontrada.");

    // Actualizar cabecera del plan anual
    const modoNumVal = (payload.modo_numeracion_clases === 'correlativo' || payload.modo_numeracion_clases === 'semanal')
        ? payload.modo_numeracion_clases
        : null;
    await queryRun(`
        UPDATE planificaciones SET 
            titulo = COALESCE(?, titulo),
            docente_responsable = COALESCE(?, docente_responsable),
            docentes_colaboradores = COALESCE(?, docentes_colaboradores),
            cursos_vinculados = COALESCE(?, cursos_vinculados),
            metas_anuales = COALESCE(?, metas_anuales),
            horas_anuales = COALESCE(?, horas_anuales),
            hitos_completados = COALESCE(?, hitos_completados),
            modo_numeracion_clases = COALESCE(?, modo_numeracion_clases),
            actualizado_en = CURRENT_TIMESTAMP
        WHERE id = ?
    `, [
        payload.titulo,
        payload.docente_responsable,
        payload.docentes_colaboradores ? JSON.stringify(payload.docentes_colaboradores) : null,
        payload.cursos_vinculados ? JSON.stringify(payload.cursos_vinculados) : null,
        payload.metas_anuales,
        payload.horas_anuales,
        payload.hitos_completados ? JSON.stringify(payload.hitos_completados) : null,
        modoNumVal,
        id
    ]);

    // Sincronizar unidades si vienen en el payload
    const unidadesIds = [];
    if (Array.isArray(payload.unidades)) {
        // IDs recibidos
        const idsRecibidos = payload.unidades.filter(u => u.id).map(u => u.id);

        // Eliminar unidades que ya no estén
        if (idsRecibidos.length > 0) {
            await queryRun(`DELETE FROM planificaciones_unidades WHERE planificacion_id = ? AND id NOT IN (${idsRecibidos.join(',')})`, [id]);
        } else {
            await queryRun(`DELETE FROM planificaciones_unidades WHERE planificacion_id = ?`, [id]);
        }

        // Insertar o actualizar cada unidad
        for (let i = 0; i < payload.unidades.length; i++) {
            const u = payload.unidades[i];
            const numUnidad = parseNumeroUnidad(u.numero_unidad, i + 1);
            const nombre = (u.nombre_unidad || `Unidad ${numUnidad}`).trim();
            const semestre = parseInt(u.semestre) || 1;
            const fInicio = u.fecha_inicio || null;
            const fFin = u.fecha_fin || null;
            const horas = parseInt(u.horas_estimadas) || 0;
            const oas = JSON.stringify(u.oas_seleccionados || []);
            const oats = JSON.stringify(u.oats_seleccionados || []);
            const habs = u.habilidades || '';
            const acts = u.actitudes || '';
            const indics = u.indicadores_evaluacion || '';
            const insts = u.instrumentos_evaluacion || '';
            const desglose = JSON.stringify(u.desglose_semanal || []);
            const tags = JSON.stringify(u.tags || []);
            const hitosAsociados = JSON.stringify(u.hitos_asociados || []);
            const ordenParsed = parseInt(u.orden, 10);
            const orden = (!Number.isNaN(ordenParsed) && ordenParsed > 0) ? ordenParsed : (i + 1);
            const tipoUnidad = (u.tipo_unidad || 'estandar').toString().trim() || 'estandar';

            if (u.id) {
                await queryRun(`
                    UPDATE planificaciones_unidades SET
                        numero_unidad = ?,
                        nombre_unidad = ?,
                        semestre = ?,
                        fecha_inicio = ?,
                        fecha_fin = ?,
                        horas_estimadas = ?,
                        oas_seleccionados = ?,
                        oats_seleccionados = ?,
                        habilidades = ?,
                        actitudes = ?,
                        indicadores_evaluacion = ?,
                        instrumentos_evaluacion = ?,
                        desglose_semanal = ?,
                        tags = ?,
                        hitos_asociados = ?,
                        orden = ?,
                        tipo_unidad = ?
                    WHERE id = ? AND planificacion_id = ?
                `, [numUnidad, nombre, semestre, fInicio, fFin, horas, oas, oats, habs, acts, indics, insts, desglose, tags, hitosAsociados, orden, tipoUnidad, u.id, id]);
                unidadesIds.push({ index: i, id: u.id });
            } else {
                const resInsU = await queryRun(`
                    INSERT INTO planificaciones_unidades
                    (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, oats_seleccionados, habilidades, actitudes, indicadores_evaluacion, instrumentos_evaluacion, desglose_semanal, tags, hitos_asociados, orden, tipo_unidad)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `, [id, numUnidad, nombre, semestre, fInicio, fFin, horas, oas, oats, habs, acts, indics, insts, desglose, tags, hitosAsociados, orden, tipoUnidad]);
                unidadesIds.push({ index: i, id: resInsU.lastID });
            }
        }
    }

    return { mensaje: "Planificación guardada correctamente.", unidades_ids: unidadesIds };
}

// -------------------------------------------------------------
// 5b. Clonar Planificación (Copia Independiente a Paralelo)
// -------------------------------------------------------------
async function clonarPlanificacion(planId, cursoDestino, usuario) {
    const u = usuario || {};
    const userEmail = u.email || 'sistema@colegiocerrogrande.cl';
    const userName = u.nombre || userEmail.split('@')[0] || 'Sistema';
    const userRol = u.rol || 'Docente';

    if (!cursoDestino || !cursoDestino.trim()) {
        throw new Error("Debe especificar el curso de destino.");
    }
    const destinoNorm = cursoDestino.trim().toUpperCase();

    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación de origen no encontrada.");

    if (plan.curso === destinoNorm) {
        throw new Error("El curso de destino no puede ser el mismo curso de origen.");
    }

    // Verificar si ya existe planificación para el curso de destino
    const existe = await queryGet(`SELECT id FROM planificaciones WHERE anio = ? AND curso = ? AND asignatura = ?`, [plan.anio, destinoNorm, plan.asignatura]);
    if (existe) {
        throw new Error(`Ya existe una planificación para ${destinoNorm} - ${plan.asignatura} en el año ${plan.anio}.`);
    }

    const nuevoTitulo = `Planificación Anual ${plan.asignatura} - ${destinoNorm} (${plan.anio})`;

    const resIns = await queryRun(`
        INSERT INTO planificaciones 
        (anio, curso, asignatura, plan_curricular_id, titulo, docente_responsable, docentes_colaboradores, estado, metas_anuales, horas_anuales, creado_por, cursos_vinculados, modo_numeracion_clases)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'En edición', ?, ?, ?, '[]', ?)
    `, [
        plan.anio,
        destinoNorm,
        plan.asignatura,
        plan.plan_curricular_id,
        nuevoTitulo,
        plan.docente_responsable,
        plan.docentes_colaboradores,
        plan.metas_anuales,
        plan.horas_anuales,
        userEmail,
        plan.modo_numeracion_clases || 'semanal'
    ]);

    const nuevoPlanId = resIns.lastID;

    // Copiar todas las unidades
    const unidades = await queryAll(`SELECT * FROM planificaciones_unidades WHERE planificacion_id = ? ${ORDER_UNIDADES_SQL}`, [planId]);
    for (const u of unidades) {
        await queryRun(`
            INSERT INTO planificaciones_unidades
            (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, oats_seleccionados, habilidades, actitudes, indicadores_evaluacion, instrumentos_evaluacion, desglose_semanal, tags, hitos_asociados, orden, tipo_unidad)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            nuevoPlanId,
            u.numero_unidad,
            u.nombre_unidad,
            u.semestre,
            u.fecha_inicio,
            u.fecha_fin,
            u.horas_estimadas,
            u.oas_seleccionados,
            u.oats_seleccionados,
            u.habilidades,
            u.actitudes,
            u.indicadores_evaluacion,
            u.instrumentos_evaluacion,
            u.desglose_semanal,
            u.tags || '[]',
            u.hitos_asociados || '[]',
            u.orden,
            u.tipo_unidad || 'estandar'
        ]);
    }

    // Checkpoint de creación
    await crearCheckpointVersion(
        nuevoPlanId,
        `V1.0: Clonada desde ${plan.curso} por ${userName}`,
        { email: userEmail, nombre: userName, rol: userRol },
        'checkpoint'
    );

    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: 'Clonar',
        descripcion: `Clonó la planificación de ${plan.curso} a ${destinoNorm} en ${plan.asignatura}`,
        detalles: { plan_origen_id: planId, nuevo_plan_id: nuevoPlanId, curso_origen: plan.curso, curso_destino: destinoNorm, asignatura: plan.asignatura },
        usuario_email: userEmail,
        usuario_nombre: userName,
        rol: userRol,
        nivel: 'success'
    });

    return { id: nuevoPlanId, mensaje: `Planificación clonada con éxito a ${destinoNorm}.` };
}

// -------------------------------------------------------------
// 5c. Vincular Curso (Planificación Compartida en Vivo)
// -------------------------------------------------------------
async function vincularCurso(planId, cursoVinculado, usuario) {
    const u = usuario || {};
    const userEmail = u.email || 'sistema@colegiocerrogrande.cl';
    const userName = u.nombre || userEmail.split('@')[0] || 'Sistema';
    const userRol = u.rol || 'Docente';

    if (!cursoVinculado || !cursoVinculado.trim()) {
        throw new Error("Debe especificar el curso a vincular.");
    }
    const vinculadNorm = cursoVinculado.trim().toUpperCase();

    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    const kVincCanon = claveCursoCanonica(vinculadNorm);
    if (claveCursoCanonica(plan.curso) === kVincCanon) {
        throw new Error("No puede vincular el curso consigo mismo.");
    }

    let arr = [];
    try { arr = JSON.parse(plan.cursos_vinculados || '[]'); } catch (e) { arr = []; }

    if (arr.some(c => claveCursoCanonica(c) === kVincCanon)) {
        throw new Error(`El curso ${vinculadNorm} ya está vinculado a esta planificación.`);
    }

    // Verificar si ya tiene planificación propia (comparación canónica tolerante a tildes/mayúsculas/alias)
    const kParDestino = claveParPlanificacion(vinculadNorm, plan.asignatura);
    const planesMismoAnio = await queryAll(`SELECT id, curso, asignatura, cursos_vinculados FROM planificaciones WHERE anio = ? AND id != ?`, [plan.anio, planId]);
    const existentesPropios = planesMismoAnio.filter(p => claveParPlanificacion(p.curso, p.asignatura) === kParDestino);

    for (const ex of existentesPropios) {
        const udsEx = await queryAll(`SELECT fecha_inicio, fecha_fin, desglose_semanal FROM planificaciones_unidades WHERE planificacion_id = ?`, [ex.id]);
        const avEx = calcularAvanceSemanalUnidades(udsEx);
        let vincsEx = [];
        try { vincsEx = JSON.parse(ex.cursos_vinculados || '[]'); } catch (e) { vincsEx = []; }
        if ((avEx.tics_completados || 0) > 0 || (Array.isArray(vincsEx) && vincsEx.length > 0)) {
            throw new Error(`El curso ${ex.curso} ya tiene una planificación independiente con avance (${avEx.avance_semanal_pct}%). Debe eliminarla o desvincularla primero.`);
        }
        // Si es una plantilla vacía (0% avance, p.ej. generada por asignación masiva), absorberla limpiamente al vincular
        await queryRun(`DELETE FROM planificaciones_unidades WHERE planificacion_id = ?`, [ex.id]);
        await queryRun(`DELETE FROM planificaciones_versiones WHERE planificacion_id = ?`, [ex.id]);
        await queryRun(`DELETE FROM planificaciones_observaciones WHERE planificacion_id = ?`, [ex.id]);
        await queryRun(`DELETE FROM planificaciones WHERE id = ?`, [ex.id]);
    }

    arr.push(vinculadNorm);
    await queryRun(`UPDATE planificaciones SET cursos_vinculados = ?, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`, [JSON.stringify(arr), planId]);

    await crearCheckpointVersion(
        planId,
        `Vinculación de paralelo ${vinculadNorm}`,
        { email: userEmail, nombre: userName, rol: userRol },
        'checkpoint'
    );

    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: 'Vincular',
        descripcion: `Vinculó el curso paralelo ${vinculadNorm} a la planificación de ${plan.curso} (${plan.asignatura})`,
        detalles: { plan_id: planId, curso_principal: plan.curso, curso_vinculado: vinculadNorm },
        usuario_email: userEmail,
        usuario_nombre: userName,
        rol: userRol,
        nivel: 'info'
    });

    return { cursos_vinculados: arr, mensaje: `Curso ${vinculadNorm} vinculado exitosamente a ${plan.curso}.` };
}

// -------------------------------------------------------------
// 5d. Desvincular Curso (Con opción de fork/copia independiente)
// -------------------------------------------------------------
async function desvincularCurso(planId, cursoDesvincular, { crearCopia = false } = {}, usuario) {
    const u = usuario || {};
    const userEmail = u.email || 'sistema@colegiocerrogrande.cl';
    const userName = u.nombre || userEmail.split('@')[0] || 'Sistema';
    const userRol = u.rol || 'Docente';

    if (!cursoDesvincular || !cursoDesvincular.trim()) {
        throw new Error("Debe especificar el curso a desvincular.");
    }
    const desvNorm = cursoDesvincular.trim().toUpperCase();

    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    let arr = [];
    try { arr = JSON.parse(plan.cursos_vinculados || '[]'); } catch (e) { arr = []; }

    if (!arr.includes(desvNorm)) {
        throw new Error(`El curso ${desvNorm} no está vinculado a esta planificación.`);
    }

    arr = arr.filter(c => c !== desvNorm);
    await queryRun(`UPDATE planificaciones SET cursos_vinculados = ?, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`, [JSON.stringify(arr), planId]);

    let nuevoPlanId = null;
    if (crearCopia) {
        // Clonar la planificación actual como plan independiente para el curso desvinculado
        const resClon = await clonarPlanificacion(planId, desvNorm, { email: userEmail, nombre: userName, rol: userRol });
        nuevoPlanId = resClon.id;
    }

    await crearCheckpointVersion(
        planId,
        `Desvinculación del curso paralelo ${desvNorm}${crearCopia ? ' (se generó copia independiente)' : ''}`,
        { email: userEmail, nombre: userName, rol: userRol },
        'checkpoint'
    );

    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: 'Desvincular',
        descripcion: `Desvinculó el curso paralelo ${desvNorm} de la planificación de ${plan.curso} (${plan.asignatura})`,
        detalles: { plan_id: planId, curso_desvinculado: desvNorm, copia_creada: crearCopia, nuevo_plan_id: nuevoPlanId },
        usuario_email: userEmail,
        usuario_nombre: userName,
        rol: userRol,
        nivel: 'info'
    });

    return {
        cursos_vinculados: arr,
        nuevo_plan_id: nuevoPlanId,
        mensaje: `Curso ${desvNorm} desvinculado exitosamente.${crearCopia ? ' Se creó una copia independiente.' : ''}`
    };
}

// -------------------------------------------------------------
// 5e. Promover Planificación Individual desde Año Anterior
// -------------------------------------------------------------
async function promoverPlanificacionIndividual(planIdOrigen, annoDestino, usuario) {
    const annosService = require('./annos');
    const orig = await queryGet(`SELECT id, anio, curso, asignatura FROM planificaciones WHERE id = ?`, [planIdOrigen]);
    if (!orig) throw new Error("Planificación de origen no encontrada.");

    const dest = parseInt(annoDestino);
    if (!dest) throw new Error("Debe especificar el año de destino.");

    const res = await annosService.promoverPlanificacionesInteranual(
        orig.anio,
        dest,
        { planIds: [planIdOrigen], soloVisadas: false },
        usuario
    );

    const nuevo = await queryGet(`SELECT id FROM planificaciones WHERE anio = ? AND curso = ? AND asignatura = ?`, [dest, orig.curso, orig.asignatura]);
    return {
        id: nuevo ? nuevo.id : null,
        nuevoPlanId: nuevo ? nuevo.id : null,
        mensaje: nuevo 
            ? `Planificación promovida exitosamente al Año ${dest}.` 
            : res.mensaje
    };
}

// -------------------------------------------------------------
// 6. Control de Versiones Tipo Git (Checkpoints y Restauración)
// -------------------------------------------------------------
async function crearCheckpointVersion(planificacionId, mensaje, usuario, tipo = 'checkpoint') {
    const u = usuario || {};
    const userEmail = u.email || 'sistema@colegiocerrogrande.cl';
    const userName = u.nombre || userEmail.split('@')[0] || 'Sistema';
    const userRol = u.rol || 'Docente';

    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planificacionId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    const unidades = await queryAll(`SELECT * FROM planificaciones_unidades WHERE planificacion_id = ? ${ORDER_UNIDADES_SQL}`, [planificacionId]);

    // Snapshot completo en formato JSON
    const snapshot = {
        plan,
        unidades,
        timestamp: new Date().toISOString()
    };

    // Contar checkpoints previos para generar versión semántica (V1.0, V1.1, etc.)
    const countRow = await queryGet(`SELECT COUNT(*) as total FROM planificaciones_versiones WHERE planificacion_id = ?`, [planificacionId]);
    const numVersion = `V1.${countRow ? countRow.total : 0}`;

    const res = await queryRun(`
        INSERT INTO planificaciones_versiones 
        (planificacion_id, version_numero, mensaje, autor_email, autor_nombre, contenido_completo, tipo_snapshot)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
        planificacionId,
        numVersion,
        mensaje || `Guardado de versión ${numVersion}`,
        userEmail,
        userName,
        JSON.stringify(snapshot),
        tipo
    ]);

    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: 'Guardar Versión',
        descripcion: `Creó el checkpoint de versión ${numVersion}: "${mensaje}" en ${plan.curso} - ${plan.asignatura}`,
        detalles: { plan_id: planificacionId, version: numVersion, mensaje },
        usuario_email: userEmail,
        usuario_nombre: userName,
        rol: userRol,
        nivel: 'info'
    });

    return { id: res.lastID, version_numero: numVersion, mensaje: "Versión guardada con éxito." };
}

async function restaurarVersion(planificacionId, versionId, usuario) {
    const u = usuario || {};
    const userEmail = u.email || 'sistema@colegiocerrogrande.cl';
    const userName = u.nombre || userEmail.split('@')[0] || 'Sistema';
    const userRol = u.rol || 'Docente';

    const version = await queryGet(`SELECT * FROM planificaciones_versiones WHERE id = ? AND planificacion_id = ?`, [versionId, planificacionId]);
    if (!version) throw new Error("Versión no encontrada para esta planificación.");

    let snapshot;
    try {
        snapshot = JSON.parse(version.contenido_completo);
    } catch (e) {
        throw new Error("El archivo de respaldo de esta versión está corrupto.");
    }

    const { plan, unidades } = snapshot;

    // 1. Restaurar cabecera de la planificación
    if (plan) {
        await queryRun(`
            UPDATE planificaciones SET
                titulo = ?,
                docente_responsable = ?,
                docentes_colaboradores = ?,
                metas_anuales = ?,
                horas_anuales = ?,
                modo_numeracion_clases = COALESCE(?, modo_numeracion_clases),
                actualizado_en = CURRENT_TIMESTAMP
            WHERE id = ?
        `, [plan.titulo, plan.docente_responsable, plan.docentes_colaboradores, plan.metas_anuales, plan.horas_anuales, plan.modo_numeracion_clases || null, planificacionId]);
    }

    // 2. Restaurar unidades
    if (Array.isArray(unidades)) {
        await queryRun(`DELETE FROM planificaciones_unidades WHERE planificacion_id = ?`, [planificacionId]);
        for (const un of unidades) {
            await queryRun(`
                INSERT INTO planificaciones_unidades
                (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, oats_seleccionados, habilidades, actitudes, indicadores_evaluacion, instrumentos_evaluacion, desglose_semanal, tags, hitos_asociados, orden, tipo_unidad)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `, [
                planificacionId,
                un.numero_unidad,
                un.nombre_unidad,
                un.semestre,
                un.fecha_inicio,
                un.fecha_fin,
                un.horas_estimadas,
                un.oas_seleccionados,
                un.oats_seleccionados,
                un.habilidades,
                un.actitudes,
                un.indicadores_evaluacion,
                un.instrumentos_evaluacion,
                un.desglose_semanal,
                un.tags || '[]',
                un.hitos_asociados || '[]',
                un.orden,
                un.tipo_unidad || 'estandar'
            ]);
        }
    }

    // Registrar un nuevo checkpoint de restauración
    await crearCheckpointVersion(
        planificacionId,
        `Restauración a partir de versión ${version.version_numero} (${version.mensaje})`,
        { email: userEmail, nombre: userName, rol: userRol },
        'checkpoint'
    );

    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: 'Restaurar Versión',
        descripcion: `Restauró la planificación al estado de la versión ${version.version_numero}`,
        detalles: { plan_id: planificacionId, version_restaurada: version.version_numero },
        usuario_email: userEmail,
        usuario_nombre: userName,
        rol: userRol,
        nivel: 'warning'
    });

    return { mensaje: `Planificación restaurada exitosamente a la versión ${version.version_numero}.` };
}

// -------------------------------------------------------------
// 7. Flujo Ágil de Revisión y Visado (En edición <-> Visada)
// -------------------------------------------------------------
async function cambiarEstadoVisado(planificacionId, { estado, comentario }, usuario) {
    const u = usuario || {};
    const userEmail = u.email || 'coordinacion@colegiocerrogrande.cl';
    const userName = u.nombre || userEmail.split('@')[0] || 'Coordinación';
    const userRol = u.rol || 'Coordinador';

    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planificacionId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    const nuevoEstado = (estado === 'Visada') ? 'Visada' : 'En edición';
    const visadoPor = (nuevoEstado === 'Visada') ? userEmail : null;
    const visadoFecha = (nuevoEstado === 'Visada') ? new Date().toISOString() : null;

    await queryRun(`
        UPDATE planificaciones SET
            estado = ?,
            visado_por = ?,
            visado_fecha = ?,
            visado_comentario = COALESCE(?, visado_comentario),
            actualizado_en = CURRENT_TIMESTAMP
        WHERE id = ?
    `, [nuevoEstado, visadoPor, visadoFecha, comentario, planificacionId]);

    // Crear checkpoint de visado
    const msj = nuevoEstado === 'Visada'
        ? `Visada por Coordinación (${userName}): ${comentario || 'Aprobada sin observaciones.'}`
        : `Reabierta a edición por ${userName}: ${comentario || 'Modificaciones solicitadas.'}`;

    await crearCheckpointVersion(planificacionId, msj, { email: userEmail, nombre: userName, rol: userRol }, 'visado');

    // Registrar en auditoría
    auditoria.registrarAuditoria({
        modulo: 'PLANIFICACIONES',
        accion: nuevoEstado === 'Visada' ? 'Visar' : 'Reabrir',
        descripcion: `${nuevoEstado === 'Visada' ? 'Visó' : 'Reabrió'} la planificación de ${plan.curso} - ${plan.asignatura}`,
        detalles: { plan_id: planificacionId, estado: nuevoEstado, comentario },
        usuario_email: userEmail,
        usuario_nombre: userName,
        rol: userRol,
        nivel: nuevoEstado === 'Visada' ? 'success' : 'warning'
    });

    // Enviar notificación por correo al docente responsable si está configurado
    if (plan.docente_responsable && plan.docente_responsable.includes('@')) {
        mailer.enviarConPlantilla({
            clave: 'aviso_general',
            variables: {
                profesor_nombre: plan.docente_responsable.split('@')[0],
                titulo_aviso: `Estado de Planificación: ${plan.curso} - ${plan.asignatura}`,
                mensaje_aviso: `La planificación ha cambiado de estado a <strong>${nuevoEstado}</strong> por ${userName}.<br>Observaciones: ${comentario || 'Sin observaciones adicionales.'}`
            },
            destinatario: plan.docente_responsable,
            modulo: 'Planificaciones'
        }).catch(e => console.error("Error enviando correo de visado:", e.message));
    }

    return { estado: nuevoEstado, mensaje: `Planificación actualizada a '${nuevoEstado}'.` };
}

// -------------------------------------------------------------
// 8. Observaciones y Retroalimentación Pedagógica
// -------------------------------------------------------------
async function agregarObservacion(planificacionId, { seccion = 'general', comentario }, usuario) {
    const u = usuario || {};
    const userEmail = u.email || 'docente@colegiocerrogrande.cl';
    const userName = u.nombre || userEmail.split('@')[0] || 'Docente';
    const userRol = u.rol || 'Profesor';

    if (!comentario || !comentario.trim()) {
        throw new Error("El comentario no puede estar vacío.");
    }

    const res = await queryRun(`
        INSERT INTO planificaciones_observaciones
        (planificacion_id, seccion, autor_email, autor_nombre, autor_rol, comentario)
        VALUES (?, ?, ?, ?, ?, ?)
    `, [
        planificacionId,
        seccion,
        userEmail,
        userName,
        userRol,
        comentario.trim()
    ]);

    return { id: res.lastID, mensaje: "Observación agregada exitosamente." };
}

// -------------------------------------------------------------
// 9. Medición de Cobertura Curricular en 3 Dimensiones
// -------------------------------------------------------------
async function calcularCoberturaCurricular({ anio = 2026, curso, asignatura, planId = null }) {
    const anioNum = parseInt(anio) || 2026;
    // 1. Obtener los OAs de la planificación activa (incluyendo cursos vinculados)
    let plan = null;
    if (planId) {
        plan = await queryGet(`SELECT id, curso, asignatura, cursos_vinculados, plan_curricular_id FROM planificaciones WHERE id = ?`, [planId]);
    } else {
        const candidatos = await queryAll(`SELECT id, curso, asignatura, cursos_vinculados, plan_curricular_id FROM planificaciones WHERE anio = ?`, [anioNum]);
        const kBuscado = claveParPlanificacion(curso, asignatura);
        plan = candidatos.find(p => {
            if (claveParPlanificacion(p.curso, p.asignatura) === kBuscado) return true;
            let vincs = [];
            try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
            return Array.isArray(vincs) && vincs.some(cv => claveParPlanificacion(cv, p.asignatura) === kBuscado);
        }) || null;
    }
    const cursoRef = (plan && plan.curso) ? plan.curso : curso;
    const asigRef = (plan && plan.asignatura) ? plan.asignatura : asignatura;
    const nivel = inferirNivelDesdeCurso(cursoRef);

    const oasCubiertosRawSet = new Set();
    const oasPlanificadosUnidadSet = new Set();
    const oasBasalesCubiertosSet = new Set();

    const extraerCodOA = (item) => {
        const raw = (typeof item === 'object' && item !== null) ? (item.codigo || item.code || '') : item;
        return String(raw || '').trim().toUpperCase();
    };
    const claveCompactaOA = (cod) => String(cod || '').toUpperCase().replace(/\s+/g, '').replace(/^OA0+(\d)/, 'OA$1');

    if (plan) {
        const unidades = await queryAll(`SELECT oas_seleccionados, desglose_semanal FROM planificaciones_unidades WHERE planificacion_id = ?`, [plan.id]);
        unidades.forEach(u => {
            // OAs asignados a la unidad (planificación general)
            let oasArr = [];
            try { oasArr = JSON.parse(u.oas_seleccionados || '[]'); } catch (e) { }
            if (Array.isArray(oasArr)) {
                oasArr.forEach(item => {
                    const cod = extraerCodOA(item);
                    if (cod) oasPlanificadosUnidadSet.add(cod);
                });
            }

            // OAs efectivamente trabajados en el desglose semanal / clases (avance real)
            let semanas = [];
            if (Array.isArray(u.desglose_semanal)) {
                semanas = u.desglose_semanal;
            } else if (typeof u.desglose_semanal === 'string') {
                try { semanas = JSON.parse(u.desglose_semanal || '[]'); } catch (e) { semanas = []; }
            }
            if (!Array.isArray(semanas)) semanas = [];
            semanas.forEach(s => {
                if (!s) return;
                if (Array.isArray(s.oas_semana)) {
                    s.oas_semana.forEach(item => {
                        const cod = extraerCodOA(item);
                        if (cod) oasCubiertosRawSet.add(cod);
                    });
                }
                if (s.actividades_formativas) {
                    const matches = String(s.actividades_formativas).match(/\bOA\s*\d+\b/gi);
                    if (matches) {
                        matches.forEach(m => {
                            const cod = m.toUpperCase().replace(/\s+/g, ' ').trim();
                            if (cod) oasCubiertosRawSet.add(cod);
                        });
                    }
                }
                const clases = extraerTodasClasesSemana(s);
                clases.forEach(cl => {
                    if (!cl) return;
                    const listaClase = Array.isArray(cl.oas_tags) ? cl.oas_tags
                        : (Array.isArray(cl.oas_seleccionados) ? cl.oas_seleccionados
                            : (Array.isArray(cl.oas) ? cl.oas : []));
                    listaClase.forEach(item => {
                        const cod = extraerCodOA(item);
                        if (cod) oasCubiertosRawSet.add(cod);
                    });
                });
            });
        });
    }

    // 2. Obtener el universo total de OAs del programa oficial MINEDUC o propio
    let totalPrograma = 0;
    let basalesPrograma = 0;
    let complementariosPrograma = 0;
    const oasPrograma = [];
    const oasCubiertosSet = new Set();

    // Buscar plan curricular
    let planCurr = null;
    const asigEstandar = normalizarAsignaturaMineduc(asignatura, nivel);
    if (plan && plan.plan_curricular_id) {
        planCurr = await queryGet(`SELECT id FROM curriculo_planes WHERE id = ?`, [plan.plan_curricular_id]);
    }
    if (!planCurr) {
        planCurr = await queryGet(`
            SELECT id FROM curriculo_planes 
            WHERE (anio = ? OR anio = 2026) AND nivel = ? AND (
                asignatura = ? 
                OR asignatura = ?
                OR LOWER(asignatura) LIKE '%' || LOWER(?) || '%' 
                OR LOWER(?) LIKE '%' || LOWER(asignatura) || '%'
            )
            ORDER BY (CASE WHEN anio = ? THEN 0 ELSE 1 END) ASC, (CASE WHEN tipo = 'PROPIO' THEN 0 ELSE 1 END) ASC
            LIMIT 1
        `, [anioNum, nivel, asigEstandar, asignatura, asignatura, asignatura, anioNum]);
    }

    const cubiertosCompactos = new Set();
    oasCubiertosRawSet.forEach(c => cubiertosCompactos.add(claveCompactaOA(c)));
    const planificadosCompactos = new Set();
    oasPlanificadosUnidadSet.forEach(c => planificadosCompactos.add(claveCompactaOA(c)));
    let totalPlanificadosUnidadPrograma = 0;

    if (planCurr) {
        const objs = await queryAll(`SELECT codigo, categoria, descripcion, unidad_sugerida, nombre_unidad_oficial FROM curriculo_objetivos WHERE plan_id = ? AND COALESCE(activo, 1) = 1 ORDER BY orden ASC, codigo ASC`, [planCurr.id]);
        const codigosUnicosMap = new Map();
        objs.forEach(o => {
            const cod = (o.codigo || '').trim().toUpperCase();
            if (!cod) return;
            if (!codigosUnicosMap.has(cod)) {
                codigosUnicosMap.set(cod, o);
            } else if (o.categoria === 'Basal' && codigosUnicosMap.get(cod).categoria !== 'Basal') {
                codigosUnicosMap.set(cod, o);
            }
        });
        totalPrograma = codigosUnicosMap.size;
        codigosUnicosMap.forEach((o, cod) => {
            oasPrograma.push(o);
            const cKey = claveCompactaOA(cod);
            const estaCubierto = oasCubiertosRawSet.has(cod) || cubiertosCompactos.has(cKey);
            if (estaCubierto) oasCubiertosSet.add(cod);
            if (oasPlanificadosUnidadSet.has(cod) || planificadosCompactos.has(cKey)) {
                totalPlanificadosUnidadPrograma++;
            }
            if (o.categoria === 'Basal') {
                basalesPrograma++;
                if (estaCubierto) {
                    oasBasalesCubiertosSet.add(cod);
                }
            } else {
                complementariosPrograma++;
            }
        });
    } else {
        oasCubiertosRawSet.forEach(c => oasCubiertosSet.add(c));
    }

    // Porcentajes de cobertura real (semanas/clases sobre total del programa)
    const totalCubiertos = oasCubiertosSet.size;
    const pctTotal = totalPrograma > 0 ? Math.min(100, Math.round((totalCubiertos / totalPrograma) * 100)) : 0;
    const pctPlanificadoUnidad = totalPrograma > 0 ? Math.min(100, Math.round((totalPlanificadosUnidadPrograma / totalPrograma) * 100)) : 0;
    const pctBasales = basalesPrograma > 0 ? Math.min(100, Math.round((oasBasalesCubiertosSet.size / basalesPrograma) * 100)) : 0;

    // 3. Cruce con Evaluaciones Calendarizadas (compartido entre curso principal y vinculados)
    const cursosGrupoSet = new Set([claveCursoCanonica(curso), claveCursoCanonica(cursoRef)].filter(Boolean));
    if (plan && plan.cursos_vinculados) {
        try {
            const vArr = JSON.parse(plan.cursos_vinculados || '[]');
            if (Array.isArray(vArr)) vArr.forEach(cv => { const k = claveCursoCanonica(cv); if (k) cursosGrupoSet.add(k); });
        } catch (e) {}
    }
    const evalsAnio = await queryAll(`
        SELECT id, fecha, curso, asignatura, tipo, temario, detalles FROM evaluaciones 
        WHERE fecha LIKE ?
        ORDER BY fecha ASC
    `, [`${anioNum}%`]);
    const evals = evalsAnio.filter(ev =>
        cursosGrupoSet.has(claveCursoCanonica(ev.curso)) &&
        matchAsignaturaCurricular(ev.asignatura, asigRef, nivel)
    );

    // 4. Semáforo y Avance Temporal
    // Determinar mes actual del año escolar (Marzo a Diciembre = mes 3 a 12)
    const mesActual = new Date().getMonth() + 1;
    let pctEsperadoFecha = 0;
    if (mesActual <= 3) pctEsperadoFecha = 15;
    else if (mesActual === 4) pctEsperadoFecha = 25;
    else if (mesActual === 5) pctEsperadoFecha = 40;
    else if (mesActual === 6 || mesActual === 7) pctEsperadoFecha = 50;
    else if (mesActual === 8) pctEsperadoFecha = 65;
    else if (mesActual === 9) pctEsperadoFecha = 75;
    else if (mesActual === 10) pctEsperadoFecha = 85;
    else pctEsperadoFecha = 100;

    let semaforo = 'Verde';
    if (pctTotal < 50) semaforo = 'Rojo';
    else if (pctTotal < 75) semaforo = 'Amarillo';

    return {
        curso,
        asignatura,
        nivel,
        cobertura_oas_pct: pctTotal,
        cobertura_planificada_pct: pctPlanificadoUnidad,
        cobertura_basales_pct: pctBasales,
        oas_cubiertos: totalCubiertos,
        oas_planificados_unidad: totalPlanificadosUnidadPrograma,
        oas_basales_cubiertos: oasBasalesCubiertosSet.size,
        oas_totales_programa: totalPrograma,
        oas_basales_programa: basalesPrograma,
        evaluaciones_calendarizadas: evals.length,
        pct_esperado_fecha: pctEsperadoFecha,
        semaforo,
        codigos_cubiertos: Array.from(oasCubiertosSet)
    };
}

// -------------------------------------------------------------
// 10. Dashboard de Cobertura Curricular del Colegio
// -------------------------------------------------------------
async function obtenerDashboardCoberturaColegio(anio = 2026) {
    const anioNum = parseInt(anio) || 2026;

    // Obtener todos los cursos y asignaturas desde horarios (del año), carga docente y planificaciones
    const [paresHor, paresCarga, planes, unidadesAnio] = await Promise.all([
        queryAll(`
            SELECT DISTINCT curso, asignatura, profesor
            FROM horarios
            WHERE (anno = ? OR (anno IS NULL AND ? = 2026))
              AND curso IS NOT NULL AND TRIM(curso) != ''
              AND asignatura IS NOT NULL AND TRIM(asignatura) != ''
        `, [anioNum, anioNum]),
        queryAll(`
            SELECT curso, asignatura, docente_nombre, clases_semanales
            FROM carga_docente_detalle
            WHERE anno = ? AND curso IS NOT NULL AND TRIM(curso) != '' AND asignatura IS NOT NULL AND TRIM(asignatura) != ''
        `, [anioNum]).catch(() => []),
        queryAll(`
            SELECT id, curso, asignatura, cursos_vinculados, estado, docente_responsable, visado_por, visado_fecha, actualizado_en
            FROM planificaciones
            WHERE anio = ?
        `, [anioNum]),
        queryAll(`
            SELECT u.planificacion_id, u.fecha_inicio, u.fecha_fin, u.desglose_semanal
            FROM planificaciones_unidades u
            INNER JOIN planificaciones p ON p.id = u.planificacion_id
            WHERE p.anio = ?
        `, [anioNum])
    ]);

    const avancePorPlan = obtenerMapaAvancePorPlan(unidadesAnio);
    const reemplazosActivos = await cargaDocenteService.obtenerReemplazosActivosAnno(anioNum).catch(() => []);
    const buscarReemplazoDeDocente = (docNombre) => {
        const dn = String(docNombre || '').trim();
        if (!dn || dn === 'Sin asignar') return null;
        const limpio = dn.replace(/\s*\(Carga\)\s*$/i, '').trim();
        const r = reemplazosActivos.find(x => cargaDocenteService.coincideFilaCargaConDocente(
            { docente_email: x.titular_email, docente_nombre: x.titular_nombre, docente_norm: x.titular_norm },
            limpio.includes('@') ? limpio : '',
            limpio
        ));
        return r ? {
            id: r.id,
            reemplazante_nombre: r.reemplazante_nombre,
            reemplazante_email: r.reemplazante_email || '',
            es_temporal: r.es_temporal === 1,
            fecha_inicio: r.fecha_inicio || '',
            fecha_fin: r.fecha_fin || '',
            motivo: r.motivo || ''
        } : null;
    };
    const docenteEsperadoMap = new Map();
    const paresMap = new Map();

    const registrarPar = (curso, asignatura) => {
        const k = claveParPlanificacion(curso, asignatura);
        if (!paresMap.has(k)) {
            paresMap.set(k, { curso, asignatura });
        }
        return k;
    };

    paresHor.forEach(r => {
        const k = registrarPar(r.curso, r.asignatura);
        if (r.profesor && !docenteEsperadoMap.has(k)) {
            docenteEsperadoMap.set(k, r.profesor);
        }
    });
    paresCarga.forEach(r => {
        const k = registrarPar(r.curso, r.asignatura);
        if (r.docente_nombre) {
            docenteEsperadoMap.set(k, `${r.docente_nombre} (Carga)`);
        }
    });

    const indicePlanes = construirIndicePlanesVinculados(planes, avancePorPlan);
    planes.forEach(p => {
        let vincs = [];
        try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
        registrarPar(p.curso, p.asignatura);
        vincs.forEach(cVin => registrarPar(cVin, p.asignatura));
    });

    const pares = Array.from(paresMap.values()).sort((a, b) =>
        a.curso.localeCompare(b.curso, 'es') || a.asignatura.localeCompare(b.asignatura, 'es')
    );

    const resultados = [];
    let totalConPlan = 0;
    let totalVisadas = 0;
    let sumaPctCobertura = 0;
    const coberturaCachePorPlan = new Map();

    for (const item of pares) {
        const k = claveParPlanificacion(item.curso, item.asignatura);
        const p = indicePlanes.buscarPlanPorCursoAsignatura(item.curso, item.asignatura);

        let cob = {
            cobertura_oas_pct: 0,
            cobertura_basales_pct: 0,
            oas_cubiertos: 0,
            oas_totales_programa: 0,
            evaluaciones_calendarizadas: 0,
            semaforo: 'Rojo'
        };

        if (p) {
            totalConPlan++;
            if (p.estado === 'Visada') totalVisadas++;
            try {
                if (!coberturaCachePorPlan.has(p.id)) {
                    const cobMaster = await calcularCoberturaCurricular({
                        anio: anioNum,
                        curso: p.curso,
                        asignatura: p.asignatura,
                        planId: p.id
                    });
                    coberturaCachePorPlan.set(p.id, cobMaster);
                }
                cob = coberturaCachePorPlan.get(p.id);
                sumaPctCobertura += cob.cobertura_oas_pct;
            } catch (e) { }
        }

        const avanceSem = p ? (p.avance_compartido || indicePlanes.avanceCompartidoPorPlanId.get(p.id) || calcularAvanceSemanalUnidades([])) : calcularAvanceSemanalUnidades([]);

        const docenteRespFinal = p ? p.docente_responsable : (docenteEsperadoMap.get(k) || 'Sin asignar');
        resultados.push({
            curso: item.curso,
            asignatura: item.asignatura,
            nivel: inferirNivelDesdeCurso(item.curso),
            planificacion_id: p ? p.id : null,
            docente_responsable: docenteRespFinal,
            reemplazo_activo: buscarReemplazoDeDocente(docenteRespFinal),
            estado: p ? p.estado : 'Sin planificación',
            es_vinculado: p ? !!p.es_vinculado : false,
            curso_principal: p ? p.curso_principal : null,
            visado_por: p ? p.visado_por : null,
            visado_fecha: p ? p.visado_fecha : null,
            cobertura_oas_pct: cob.cobertura_oas_pct,
            cobertura_basales_pct: cob.cobertura_basales_pct,
            oas_cubiertos: cob.oas_cubiertos,
            oas_totales_programa: cob.oas_totales_programa,
            evaluaciones_calendarizadas: cob.evaluaciones_calendarizadas,
            semaforo: cob.semaforo,
            avance_semanal: avanceSem
        });
    }

    const totalCursosAsignaturas = pares.length;
    const promedioCobertura = totalConPlan > 0 ? Math.round(sumaPctCobertura / totalConPlan) : 0;

    return {
        anio: anioNum,
        kpis: {
            total_cursos_asignaturas: totalCursosAsignaturas,
            con_planificacion: totalConPlan,
            visadas: totalVisadas,
            pendientes_visado: totalConPlan - totalVisadas,
            promedio_cobertura_oas: promedioCobertura,
            en_alerta_roja: resultados.filter(r => r.semaforo === 'Rojo').length
        },
        filas: resultados
    };
}

// -------------------------------------------------------------
// 12. Gestión de Solicitud de Eliminación y Cambio de Propietario
// -------------------------------------------------------------

async function solicitarEliminacionPlan(planId, { motivo = '' } = {}, usuario = {}) {
    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    const uEmail = (usuario.email || '').trim().toLowerCase();
    const uNombre = (usuario.nombre || '').trim().toLowerCase();
    const rolNorm = (usuario.rol || '').trim().toLowerCase();
    const esAdmin = rolNorm.includes('admin') || rolNorm.includes('directiv') || rolNorm.includes('coordinaci');

    const esCreador = (plan.creado_por && plan.creado_por.toLowerCase() === uEmail) ||
                      (plan.docente_responsable && (plan.docente_responsable.toLowerCase() === uNombre || plan.docente_responsable.toLowerCase() === uEmail));

    if (!esCreador && !esAdmin) {
        throw new Error("Solo el creador, docente responsable o un administrador pueden solicitar la eliminación de esta planificación.");
    }

    const motivoFinal = motivo.trim() || 'El docente indicó que se equivocó de curso o asignatura.';
    const solicitadoPor = usuario.nombre || usuario.email || 'Docente';

    await queryRun(`
        UPDATE planificaciones 
        SET solicitud_eliminacion = 1,
            solicitud_eliminacion_motivo = ?,
            solicitud_eliminacion_por = ?,
            solicitud_eliminacion_fecha = CURRENT_TIMESTAMP
        WHERE id = ?
    `, [motivoFinal, solicitadoPor, planId]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Solicitud Eliminación',
        descripcion: `${solicitadoPor} solicitó eliminar la planificación de ${plan.curso} - ${plan.asignatura}: "${motivoFinal}"`,
        detalles: { plan_id: planId, curso: plan.curso, asignatura: plan.asignatura, motivo: motivoFinal },
        nivel: 'warning'
    });

    return {
        success: true,
        message: 'Solicitud de eliminación registrada. Quedará pendiente de aprobación por el equipo directivo/UTP.'
    };
}

async function cancelarSolicitudEliminacion(planId, usuario = {}) {
    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    await queryRun(`
        UPDATE planificaciones 
        SET solicitud_eliminacion = 0,
            solicitud_eliminacion_motivo = NULL,
            solicitud_eliminacion_por = NULL,
            solicitud_eliminacion_fecha = NULL
        WHERE id = ?
    `, [planId]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Cancelar Solicitud Eliminación',
        descripcion: `Se canceló la solicitud de eliminación de la planificación de ${plan.curso} - ${plan.asignatura}`,
        detalles: { plan_id: planId },
        nivel: 'info'
    });

    return { success: true, message: 'Solicitud de eliminación cancelada. La planificación sigue activa.' };
}

async function eliminarPlanificacion(planId, usuario = {}) {
    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    // Desvincular de otras planificaciones si estaba en cursos_vinculados
    try {
        const planesVinculantes = await queryAll(
            `SELECT id, cursos_vinculados FROM planificaciones WHERE anio = ? AND asignatura = ? AND id != ?`,
            [plan.anio, plan.asignatura, planId]
        );
        for (const pv of planesVinculantes) {
            let vArr = [];
            try { vArr = JSON.parse(pv.cursos_vinculados || '[]'); } catch(e) { vArr = []; }
            if (vArr.includes(plan.curso)) {
                vArr = vArr.filter(c => c !== plan.curso);
                await queryRun(`UPDATE planificaciones SET cursos_vinculados = ? WHERE id = ?`, [JSON.stringify(vArr), pv.id]);
            }
        }
    } catch(eVinc) {
        console.warn("Advertencia limpiando vínculos paralelos:", eVinc);
    }

    // Borrado en cascada
    await queryRun(`DELETE FROM planificaciones_observaciones WHERE planificacion_id = ?`, [planId]);
    await queryRun(`DELETE FROM planificaciones_versiones WHERE planificacion_id = ?`, [planId]);
    await queryRun(`DELETE FROM planificaciones_unidades WHERE planificacion_id = ?`, [planId]);
    await queryRun(`DELETE FROM planificaciones WHERE id = ?`, [planId]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Eliminar Planificación',
        descripcion: `Se eliminó definitivamente la planificación de ${plan.curso} - ${plan.asignatura} (Año ${plan.anio})`,
        detalles: { plan_id: planId, curso: plan.curso, asignatura: plan.asignatura, anio: plan.anio },
        nivel: 'danger'
    });

    return { success: true, message: `La planificación de ${plan.curso} - ${plan.asignatura} fue eliminada exitosamente.` };
}

async function resolverEliminacionPlan(planId, params = {}, usuario = {}) {
    const accion = (params.accion || params.resolucion || '').toLowerCase();
    const nuevo_propietario = params.nuevo_propietario || params.nuevoDocente || '';
    const motivo_respuesta = params.motivo_respuesta || params.observacion || '';

    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    if (accion === 'aceptar' || accion === 'eliminar') {
        return await eliminarPlanificacion(planId, usuario);
    } else if (accion === 'denegar' || accion === 'rechazar') {
        await queryRun(`
            UPDATE planificaciones 
            SET solicitud_eliminacion = 0,
                solicitud_eliminacion_motivo = NULL,
                solicitud_eliminacion_por = NULL,
                solicitud_eliminacion_fecha = NULL
            WHERE id = ?
        `, [planId]);

        if (motivo_respuesta && motivo_respuesta.trim()) {
            await queryRun(`
                INSERT INTO planificaciones_observaciones (planificacion_id, seccion, autor_email, autor_nombre, autor_rol, comentario, resuelto)
                VALUES (?, 'general', ?, ?, 'Administración', ?, 1)
            `, [planId, usuario.email || 'admin@colegiocerrogrande.cl', usuario.nombre || 'Administración', `Solicitud de eliminación denegada: ${motivo_respuesta.trim()}`]);
        }

        auditoria.registrarAuditoria({
            usuario,
            modulo: 'PLANIFICACIONES',
            accion: 'Denegar Eliminación',
            descripcion: `Se denegó la solicitud de eliminación de ${plan.curso} - ${plan.asignatura}`,
            detalles: { plan_id: planId, motivo_respuesta },
            nivel: 'info'
        });

        return { success: true, message: 'La solicitud de eliminación fue denegada. La planificación permanece activa.' };
    } else if (accion === 'cambiar_propietario' || accion === 'reasignar') {
        if (!nuevo_propietario || !nuevo_propietario.trim()) {
            throw new Error("Debe indicar el nombre o correo del nuevo docente propietario.");
        }
        const propietarioFinal = nuevo_propietario.trim();
        await queryRun(`
            UPDATE planificaciones 
            SET docente_responsable = ?,
                solicitud_eliminacion = 0,
                solicitud_eliminacion_motivo = NULL,
                solicitud_eliminacion_por = NULL,
                solicitud_eliminacion_fecha = NULL
            WHERE id = ?
        `, [propietarioFinal, planId]);

        auditoria.registrarAuditoria({
            usuario,
            modulo: 'PLANIFICACIONES',
            accion: 'Cambiar Propietario',
            descripcion: `Se cambió el propietario de la planificación de ${plan.curso} - ${plan.asignatura} de "${plan.docente_responsable}" a "${propietarioFinal}"`,
            detalles: { plan_id: planId, anterior: plan.docente_responsable, nuevo: propietarioFinal },
            nivel: 'info'
        });

        return { success: true, message: `Propietario actualizado a "${propietarioFinal}". La solicitud de eliminación ha sido resuelta.` };
    } else {
        throw new Error(`Acción no válida ('${accion}'). Debe ser 'aceptar', 'denegar' o 'cambiar_propietario'.`);
    }
}

async function cambiarPropietarioPlan(planId, nuevoPropietario, usuario = {}) {
    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    if (!nuevoPropietario || !nuevoPropietario.trim()) {
        throw new Error("Debe especificar el nuevo docente propietario.");
    }
    const prop = nuevoPropietario.trim();
    await queryRun(`UPDATE planificaciones SET docente_responsable = ? WHERE id = ?`, [prop, planId]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Cambiar Propietario',
        descripcion: `Se reasignó la planificación de ${plan.curso} - ${plan.asignatura} a: ${prop}`,
        detalles: { plan_id: planId, anterior: plan.docente_responsable, nuevo: prop },
        nivel: 'info'
    });

    return { success: true, message: `Propietario reasignado con éxito a "${prop}".` };
}

// -------------------------------------------------------------
// 19. HITOS Y LINEAMIENTOS INSTITUCIONALES (UTP / ADMIN)
// -------------------------------------------------------------
async function listarHitos(anio) {
    const anioNum = parseInt(anio) || 2026;
    const rows = await queryAll(`SELECT * FROM planificaciones_hitos WHERE anio = ? ORDER BY fecha_inicio ASC, id ASC`, [anioNum]);
    return rows.map(r => {
        try { r.asignaturas = typeof r.asignaturas === 'string' ? JSON.parse(r.asignaturas || '[]') : (r.asignaturas || []); } catch(e) { r.asignaturas = []; }
        try { r.cursos = typeof r.cursos === 'string' ? JSON.parse(r.cursos || '[]') : (r.cursos || []); } catch(e) { r.cursos = []; }
        try { r.cursos_excluidos = typeof r.cursos_excluidos === 'string' ? JSON.parse(r.cursos_excluidos || '[]') : (r.cursos_excluidos || []); } catch(e) { r.cursos_excluidos = []; }
        try { r.oas_sugeridos = typeof r.oas_sugeridos === 'string' ? JSON.parse(r.oas_sugeridos || '[]') : (r.oas_sugeridos || []); } catch(e) { r.oas_sugeridos = []; }
        try { r.metodologias_sugeridas = typeof r.metodologias_sugeridas === 'string' ? JSON.parse(r.metodologias_sugeridas || '[]') : (r.metodologias_sugeridas || []); } catch(e) { r.metodologias_sugeridas = []; }
        try { r.recursos_enlaces = typeof r.recursos_enlaces === 'string' ? JSON.parse(r.recursos_enlaces || '[]') : (r.recursos_enlaces || []); } catch(e) { r.recursos_enlaces = []; }
        return r;
    });
}

function normTextoHito(s) {
    return String(s || '').normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/\s+/g, ' ').trim();
}

async function obtenerHitosParaPlan(anio, curso, asignatura) {
    const hitos = await listarHitos(anio);
    const cNorm = normTextoHito(curso);
    const aNorm = normTextoHito(asignatura);

    return hitos.filter(h => {
        if (h.activo === 0) return false;

        // 1. Exclusiones de cursos (prioridad máxima)
        const excluidos = (h.cursos_excluidos || []).map(c => normTextoHito(c));
        if (excluidos.some(exc => {
            if (!exc) return false;
            return cNorm === exc || (exc.length >= 2 && (cNorm.includes(exc) || exc.includes(cNorm)));
        })) {
            return false;
        }

        // 2. Inclusión de cursos
        if (!h.todos_cursos) {
            const cursosInc = (h.cursos || []).map(c => normTextoHito(c));
            if (cursosInc.length > 0 && !cursosInc.includes('TODOS')) {
                const coincideCurso = cursosInc.some(inc => {
                    if (!inc) return false;
                    return cNorm === inc || (inc.length >= 2 && (cNorm.includes(inc) || inc.includes(cNorm)));
                });
                if (!coincideCurso) return false;
            }
        }

        // 3. Inclusión de asignaturas
        if (!h.todas_asignaturas) {
            const asigsInc = (h.asignaturas || []).map(a => normTextoHito(a));
            if (asigsInc.length > 0 && !asigsInc.includes('TODAS')) {
                const coincideAsig = asigsInc.some(inc => {
                    if (!inc) return false;
                    return aNorm === inc || (inc.length >= 3 && (aNorm.includes(inc) || inc.includes(aNorm)));
                });
                if (!coincideAsig) return false;
            }
        }

        return true;
    });
}

async function crearHito(datos, usuario = {}) {
    const anio = parseInt(datos.anio || datos.anno) || 2026;
    const titulo = (datos.titulo || '').trim();
    if (!titulo) throw new Error("El título del hito es obligatorio.");
    if (!datos.fecha_inicio || !datos.fecha_fin) throw new Error("Las fechas de inicio y término son obligatorias.");

    const res = await queryRun(`
        INSERT INTO planificaciones_hitos (
            anio, titulo, tipo, icono, color, fecha_inicio, fecha_fin,
            todas_asignaturas, asignaturas, todos_cursos, cursos, cursos_excluidos,
            lineamientos, oas_sugeridos, metodologias_sugeridas, recursos_enlaces,
            bloquear_edicion, activo, creado_por
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
        anio,
        titulo,
        datos.tipo || 'Semana Temática',
        datos.icono || '🎭',
        datos.color || '#2563eb',
        datos.fecha_inicio,
        datos.fecha_fin,
        datos.todas_asignaturas ? 1 : 0,
        JSON.stringify(Array.isArray(datos.asignaturas) ? datos.asignaturas : []),
        datos.todos_cursos ? 1 : 0,
        JSON.stringify(Array.isArray(datos.cursos) ? datos.cursos : []),
        JSON.stringify(Array.isArray(datos.cursos_excluidos) ? datos.cursos_excluidos : []),
        datos.lineamientos || '',
        JSON.stringify(Array.isArray(datos.oas_sugeridos) ? datos.oas_sugeridos : []),
        JSON.stringify(Array.isArray(datos.metodologias_sugeridas) ? datos.metodologias_sugeridas : []),
        JSON.stringify(Array.isArray(datos.recursos_enlaces) ? datos.recursos_enlaces : []),
        datos.bloquear_edicion ? 1 : 0,
        datos.activo !== undefined ? (datos.activo ? 1 : 0) : 1,
        usuario.email || usuario.nombre || 'admin'
    ]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Crear Hito',
        descripcion: `Creó el hito institucional "${titulo}" (${datos.fecha_inicio} al ${datos.fecha_fin}) para el año ${anio}`,
        detalles: { hito_id: res.lastID, titulo, anio },
        nivel: 'info'
    });

    return { success: true, id: res.lastID, mensaje: `Hito "${titulo}" creado con éxito.` };
}

async function actualizarHito(id, datos, usuario = {}) {
    const hitoActual = await queryGet(`SELECT * FROM planificaciones_hitos WHERE id = ?`, [id]);
    if (!hitoActual) throw new Error("Hito no encontrado.");

    const titulo = (datos.titulo || hitoActual.titulo || '').trim();
    if (!titulo) throw new Error("El título del hito es obligatorio.");

    await queryRun(`
        UPDATE planificaciones_hitos SET
            titulo = ?,
            tipo = ?,
            icono = ?,
            color = ?,
            fecha_inicio = ?,
            fecha_fin = ?,
            todas_asignaturas = ?,
            asignaturas = ?,
            todos_cursos = ?,
            cursos = ?,
            cursos_excluidos = ?,
            lineamientos = ?,
            oas_sugeridos = ?,
            metodologias_sugeridas = ?,
            recursos_enlaces = ?,
            bloquear_edicion = ?,
            activo = ?,
            actualizado_en = CURRENT_TIMESTAMP
        WHERE id = ?
    `, [
        titulo,
        datos.tipo || hitoActual.tipo,
        datos.icono || hitoActual.icono,
        datos.color || hitoActual.color,
        datos.fecha_inicio || hitoActual.fecha_inicio,
        datos.fecha_fin || hitoActual.fecha_fin,
        datos.todas_asignaturas !== undefined ? (datos.todas_asignaturas ? 1 : 0) : hitoActual.todas_asignaturas,
        JSON.stringify(Array.isArray(datos.asignaturas) ? datos.asignaturas : JSON.parse(hitoActual.asignaturas || '[]')),
        datos.todos_cursos !== undefined ? (datos.todos_cursos ? 1 : 0) : hitoActual.todos_cursos,
        JSON.stringify(Array.isArray(datos.cursos) ? datos.cursos : JSON.parse(hitoActual.cursos || '[]')),
        JSON.stringify(Array.isArray(datos.cursos_excluidos) ? datos.cursos_excluidos : JSON.parse(hitoActual.cursos_excluidos || '[]')),
        datos.lineamientos !== undefined ? datos.lineamientos : hitoActual.lineamientos,
        JSON.stringify(Array.isArray(datos.oas_sugeridos) ? datos.oas_sugeridos : JSON.parse(hitoActual.oas_sugeridos || '[]')),
        JSON.stringify(Array.isArray(datos.metodologias_sugeridas) ? datos.metodologias_sugeridas : JSON.parse(hitoActual.metodologias_sugeridas || '[]')),
        JSON.stringify(Array.isArray(datos.recursos_enlaces) ? datos.recursos_enlaces : JSON.parse(hitoActual.recursos_enlaces || '[]')),
        datos.bloquear_edicion !== undefined ? (datos.bloquear_edicion ? 1 : 0) : hitoActual.bloquear_edicion,
        datos.activo !== undefined ? (datos.activo ? 1 : 0) : hitoActual.activo,
        id
    ]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Actualizar Hito',
        descripcion: `Actualizó el hito institucional "${titulo}"`,
        detalles: { hito_id: id, titulo },
        nivel: 'info'
    });

    return { success: true, mensaje: `Hito "${titulo}" actualizado.` };
}

async function eliminarHito(id, usuario = {}) {
    const hito = await queryGet(`SELECT * FROM planificaciones_hitos WHERE id = ?`, [id]);
    if (!hito) throw new Error("Hito no encontrado.");

    await queryRun(`DELETE FROM planificaciones_hitos WHERE id = ?`, [id]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Eliminar Hito',
        descripcion: `Eliminó el hito institucional "${hito.titulo}"`,
        detalles: { hito_id: id, titulo: hito.titulo, anio: hito.anio },
        nivel: 'warning'
    });

    return { success: true, mensaje: `Hito "${hito.titulo}" eliminado correctamente.` };
}

async function marcarHitoCompletadoPlan(planId, hitoId, completado, usuario = {}) {
    const plan = await queryGet(`SELECT id, titulo, curso, asignatura, anio, hitos_completados FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    let completados = [];
    try {
        completados = JSON.parse(plan.hitos_completados || '[]');
    } catch (e) {
        completados = [];
    }

    const hId = parseInt(hitoId);
    if (completado) {
        if (!completados.includes(hId)) {
            completados.push(hId);
        }
    } else {
        completados = completados.filter(id => id !== hId);
    }

    await queryRun(`UPDATE planificaciones SET hitos_completados = ?, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`, [JSON.stringify(completados), planId]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: completado ? 'Completar Hito' : 'Reactivar Hito',
        descripcion: `Hito ID ${hId} marcado como ${completado ? 'completado/planificado' : 'pendiente'} en planificación de ${plan.curso} - ${plan.asignatura}`,
        detalles: { plan_id: planId, hito_id: hId, completado },
        usuario_email: usuario ? usuario.email : null,
        usuario_nombre: usuario ? usuario.nombre : null,
        rol: usuario ? usuario.rol : null,
        nivel: 'info'
    });

    return { success: true, hitos_completados: completados };
}

// -------------------------------------------------------------
// 20. PLANTILLAS E IMPORTACIÓN MASIVA XLS
// -------------------------------------------------------------
function generarPlantillaHitosExcel() {
    const ejemplo = [
        {
            titulo: 'Semana del Teatro',
            tipo: 'Semana Temática',
            icono: '🎭',
            color: '#e11d48',
            fecha_inicio: '2026-05-11',
            fecha_fin: '2026-05-15',
            asignaturas: 'LENGUAJE Y COMUNICACION, LENGUA Y LITERATURA',
            cursos: 'TODOS',
            cursos_excluidos: '1° BASICO, 2° BASICO',
            lineamientos: 'Desarrollar una obra teatral o lectura dramatizada articulando expresión oral, comprensión lectora y puesta en escena escolar.',
            oas_sugeridos: 'OA 01 Lenguaje y Comunicación (3° Básico), OA 03 Lenguaje y Comunicación (3° Básico)',
            metodologias: 'ABP (Proyectos), DUA II: Acción y Expresión, Aprendizaje Colaborativo'
        },
        {
            titulo: 'Mes de la Ciencia y STEM',
            tipo: 'Proyecto Interdisciplinario',
            icono: '🔬',
            color: '#059669',
            fecha_inicio: '2026-08-03',
            fecha_fin: '2026-08-28',
            asignaturas: 'CIENCIAS NATURALES, FISICA, QUIMICA, BIOLOGIA, MATEMATICA, TECNOLOGIA',
            cursos: 'TODOS',
            cursos_excluidos: '',
            lineamientos: 'Feria de ciencias escolar con enfoque experimental y resolución de problemas cotidianos mediante proyectos STEAM.',
            oas_sugeridos: 'OA 01 Ciencias Naturales (4° Básico), OA 04 Matemática (4° Básico)',
            metodologias: 'STEAM, ABP (Proyectos), Rutinas de Pensamiento'
        },
        {
            titulo: 'Día Internacional del Libro',
            tipo: 'Efeméride Institucional',
            icono: '📖',
            color: '#2563eb',
            fecha_inicio: '2026-04-20',
            fecha_fin: '2026-04-24',
            asignaturas: 'TODAS',
            cursos: 'TODOS',
            cursos_excluidos: '',
            lineamientos: 'Actividades transversales de fomento lector, creación literaria y narración oral en todas las materias.',
            oas_sugeridos: 'OA 02 Lenguaje y Comunicación (2° Básico)',
            metodologias: 'DUA III: Compromiso y Motivación'
        }
    ];

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(ejemplo);
    ws['!cols'] = [
        { wch: 25 }, { wch: 22 }, { wch: 8 }, { wch: 10 },
        { wch: 14 }, { wch: 14 }, { wch: 32 }, { wch: 15 },
        { wch: 30 }, { wch: 50 }, { wch: 35 }, { wch: 35 }
    ];
    xlsx.utils.book_append_sheet(wb, ws, "Hitos");
    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

async function importarHitosExcel(buffer, anio, usuario = {}) {
    const workbook = xlsx.read(buffer, { type: 'buffer' });
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(firstSheet);
    if (!rows || rows.length === 0) throw new Error("La planilla no contiene filas de datos.");

    const anioNum = parseInt(anio) || 2026;
    let creados = 0;

    for (const r of rows) {
        const titulo = (r['titulo'] || r['Titulo'] || r['Nombre'] || r['Hito'] || '').toString().trim();
        const fInicio = (r['fecha_inicio'] || r['Fecha Inicio'] || r['Desde'] || r['fecha inicio'] || '').toString().trim();
        const fFin = (r['fecha_fin'] || r['Fecha Fin'] || r['Hasta'] || r['fecha fin'] || '').toString().trim();
        if (!titulo || !fInicio || !fFin) continue;

        const tipo = (r['tipo'] || r['Tipo'] || 'Semana Temática').toString().trim();
        const icono = (r['icono'] || r['Icono'] || '🎭').toString().trim();
        const color = (r['color'] || r['Color'] || '#2563eb').toString().trim();
        
        const asigsRaw = (r['asignaturas'] || r['Asignaturas'] || 'TODAS').toString().trim();
        const todasAsigs = asigsRaw.toUpperCase() === 'TODAS' || asigsRaw === '';
        const asignaturasArr = todasAsigs ? [] : asigsRaw.split(/[,;\n]/).map(s => s.trim().toUpperCase()).filter(Boolean);

        const cursosRaw = (r['cursos'] || r['Cursos'] || 'TODOS').toString().trim();
        const todosCursos = cursosRaw.toUpperCase() === 'TODOS' || cursosRaw === '';
        const cursosArr = todosCursos ? [] : cursosRaw.split(/[,;\n]/).map(s => s.trim().toUpperCase()).filter(Boolean);

        // Cursos o Niveles Excluidos (Excepciones)
        const excluidosRaw = (r['cursos_excluidos'] || r['Excluidos'] || r['cursos excluidos'] || r['Cursos Excluidos'] || r['Niveles Excluidos'] || r['Excepciones'] || '').toString().trim();
        const excluidosArr = excluidosRaw ? excluidosRaw.split(/[,;\n]/).map(s => s.trim().toUpperCase()).filter(Boolean) : [];

        const lineamientos = (r['lineamientos'] || r['Lineamientos'] || r['Orientaciones'] || r['orientaciones'] || '').toString().trim();
        
        // OAs sugeridos con enriquecimiento automático desde currículo MINEDUC
        const oasRaw = (r['oas_sugeridos'] || r['OAs'] || r['oas'] || r['OAs Sugeridos'] || r['OA'] || r['Objetivos'] || '').toString().trim();
        const oasArr = oasRaw ? oasRaw.split(/[,;\n]/).map(s => s.trim()).filter(Boolean) : [];
        const enrichedOas = [];

        for (const rawOa of oasArr) {
            const oaTrim = rawOa.trim();
            if (!oaTrim) continue;
            const matchCod = oaTrim.match(/OA\s*\d+/i);
            if (matchCod) {
                const codClean = matchCod[0].toUpperCase().replace(/\s+/, ' ');
                try {
                    const found = await queryGet(`
                        SELECT o.codigo, o.descripcion, o.categoria, cp.nivel, cp.asignatura 
                        FROM curriculo_objetivos o
                        JOIN curriculo_planes cp ON cp.id = o.plan_id
                        WHERE cp.anio = ? AND (LOWER(o.codigo) = LOWER(?) OR o.codigo LIKE ?)
                        LIMIT 1
                    `, [anioNum, codClean, `%${codClean}%`]);
                    if (found) {
                        enrichedOas.push({
                            codigo: found.codigo,
                            nivel: found.nivel,
                            asignatura: found.asignatura,
                            categoria: found.categoria || 'Basal',
                            descripcion: found.descripcion
                        });
                        continue;
                    }
                } catch(e) {}
            }
            enrichedOas.push(oaTrim);
        }

        const metRaw = (r['metodologias'] || r['Metodologias'] || r['DUA'] || r['dua'] || r['Estrategias'] || '').toString().trim();
        const metArr = metRaw ? metRaw.split(/[,;\n]/).map(s => s.trim()).filter(Boolean) : [];

        await crearHito({
            anio: anioNum,
            titulo,
            tipo,
            icono,
            color,
            fecha_inicio: fInicio,
            fecha_fin: fFin,
            todas_asignaturas: todasAsigs,
            asignaturas: asignaturasArr,
            todos_cursos: todosCursos,
            cursos: cursosArr,
            cursos_excluidos: excluidosArr,
            lineamientos,
            oas_sugeridos: enrichedOas,
            metodologias_sugeridas: metArr
        }, usuario);
        creados++;
    }

    return { success: true, importados: creados, mensaje: `Se importaron ${creados} hitos institucionales exitosamente.` };
}

function generarPlantillaPlanificacionesExcel(anio = 2026) {
    const ejemplo = [
        {
            curso: '4° BASICO A',
            asignatura: 'LENGUAJE Y COMUNICACION',
            titulo: 'Plan Anual de Lenguaje y Comunicación 2026',
            docente_responsable: 'Docente Ejemplo',
            horas_anuales: 152,
            metas_anuales: 'Promover el gusto por la lectura comprensiva y el desarrollo de habilidades comunicativas orales y escritas.'
        },
        {
            curso: '4° BASICO B',
            asignatura: 'MATEMATICA',
            titulo: 'Planificación Curricular Matemática 2026',
            docente_responsable: 'Docente Ejemplo',
            horas_anuales: 152,
            metas_anuales: 'Consolidar el pensamiento lógico-matemático, cálculo mental y resolución de problemas contextualizados.'
        }
    ];

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(ejemplo);
    ws['!cols'] = [
        { wch: 18 }, { wch: 30 }, { wch: 40 }, { wch: 25 }, { wch: 14 }, { wch: 50 }
    ];
    xlsx.utils.book_append_sheet(wb, ws, "Planificaciones");
    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

async function importarPlanificacionesMasivasExcel(buffer, anio, usuario = {}) {
    const workbook = xlsx.read(buffer, { type: 'buffer' });
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(firstSheet);
    if (!rows || rows.length === 0) throw new Error("La planilla no contiene filas de datos.");

    const anioNum = parseInt(anio) || 2026;
    let creadas = 0;
    let actualizadas = 0;

    for (const r of rows) {
        const curso = (r['curso'] || r['Curso'] || '').toString().trim().toUpperCase();
        const asignatura = (r['asignatura'] || r['Asignatura'] || '').toString().trim().toUpperCase();
        if (!curso || !asignatura) continue;

        const titulo = (r['titulo'] || r['Titulo'] || `Planificación ${asignatura} - ${curso}`).toString().trim();
        const docente = (r['docente_responsable'] || r['Docente'] || usuario.nombre || 'Docente').toString().trim();
        const horas = parseInt(r['horas_anuales'] || r['Horas']) || 152;
        const metas = (r['metas_anuales'] || r['Metas'] || '').toString().trim();

        const planExistente = await queryGet(`
            SELECT id FROM planificaciones WHERE anio = ? AND curso = ? AND asignatura = ?
        `, [anioNum, curso, asignatura]);

        if (planExistente) {
            await queryRun(`
                UPDATE planificaciones SET
                    titulo = ?,
                    docente_responsable = ?,
                    horas_anuales = ?,
                    metas_anuales = ?,
                    actualizado_en = CURRENT_TIMESTAMP
                WHERE id = ?
            `, [titulo, docente, horas, metas, planExistente.id]);
            actualizadas++;
        } else {
            const nivel = inferirNivelDesdeCurso(curso);
            const planCurr = await queryGet(`
                SELECT id FROM curriculo_planes WHERE anio = ? AND nivel = ? AND asignatura = ?
            `, [anioNum, nivel, asignatura]);

            await queryRun(`
                INSERT INTO planificaciones (
                    anio, curso, asignatura, titulo, docente_responsable,
                    horas_anuales, metas_anuales, plan_curricular_id, creado_por
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `, [
                anioNum, curso, asignatura, titulo, docente,
                horas, metas, planCurr ? planCurr.id : null, usuario.email || 'sistema'
            ]);
            creadas++;
        }
    }

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Importación Masiva Planificaciones',
        descripcion: `Importó planificaciones masivas para el año ${anioNum}: ${creadas} creadas, ${actualizadas} actualizadas`,
        detalles: { anio: anioNum, creadas, actualizadas },
        nivel: 'success'
    });

    return { success: true, creadas, actualizadas, mensaje: `Proceso completado: ${creadas} planificaciones creadas y ${actualizadas} actualizadas.` };
}

async function generarPlantillaUnidadesExcel(planId) {
    const plan = planId ? await obtenerPlanificacionDetalle(planId) : null;
    
    // Hoja 1: Unidades
    let unidadesDatos = [];
    if (plan && plan.unidades && plan.unidades.length > 0) {
        unidadesDatos = plan.unidades.map(u => ({
            numero_unidad: u.numero_unidad,
            nombre_unidad: u.nombre_unidad,
            semestre: u.semestre || 1,
            fecha_inicio: u.fecha_inicio || '',
            fecha_fin: u.fecha_fin || '',
            horas_estimadas: u.horas_estimadas || 38,
            oas_codigos: (u.oas_seleccionados || []).join(', '),
            habilidades: u.habilidades || '',
            tags_dua: (u.tags || []).join(', ')
        }));
    } else {
        unidadesDatos = [
            {
                numero_unidad: 1,
                nombre_unidad: 'Unidad 1: Descubriendo el mundo de la lectura',
                semestre: 1,
                fecha_inicio: '2026-03-02',
                fecha_fin: '2026-04-17',
                horas_estimadas: 38,
                oas_codigos: 'OA 01, OA 03, OA 06',
                habilidades: 'Comprensión lectora, extracción de información explícita e implícita',
                tags_dua: 'DUA I: Representación, ABP (Proyectos)'
            },
            {
                numero_unidad: 2,
                nombre_unidad: 'Unidad 2: Expresión oral y textos dramáticos',
                semestre: 1,
                fecha_inicio: '2026-04-20',
                fecha_fin: '2026-06-05',
                horas_estimadas: 38,
                oas_codigos: 'OA 04, OA 08',
                habilidades: 'Dramatización, lectura fluida',
                tags_dua: 'DUA II: Acción y Expresión, Aprendizaje Colaborativo'
            }
        ];
    }

    // Hoja 2: Semanas
    let semanasDatos = [];
    if (plan && plan.unidades && plan.unidades.length > 0) {
        plan.unidades.forEach(u => {
            (u.desglose_semanal || []).forEach(s => {
                const oasSemStr = Array.isArray(s.oas_semana) && s.oas_semana.length > 0
                    ? s.oas_semana.map(x => typeof x === 'object' ? x.codigo : String(x)).join(', ')
                    : (s.actividades_formativas || '');
                semanasDatos.push({
                    numero_unidad: u.numero_unidad,
                    semana: s.semana || 1,
                    fecha_inicio: s.fecha_inicio || '',
                    fecha_fin: s.fecha_fin || '',
                    tema: s.tema || '',
                    oas_a_desarrollar: oasSemStr,
                    recursos: s.recursos || '',
                    tags_metodologias: (s.tags || []).join(', ')
                });
            });
        });
    }
    if (semanasDatos.length === 0) {
        semanasDatos = [
            {
                numero_unidad: 1,
                semana: 1,
                fecha_inicio: '2026-03-02',
                fecha_fin: '2026-03-06',
                tema: 'Diagnóstico y activación de conocimientos previos',
                oas_a_desarrollar: 'OA 01, OA 03',
                recursos: 'Texto del estudiante, guía diagnóstica',
                tags_metodologias: 'Formativa, Ticket de Salida'
            },
            {
                numero_unidad: 1,
                semana: 2,
                fecha_inicio: '2026-03-09',
                fecha_fin: '2026-03-13',
                tema: 'Estrategias de comprensión: ideas principales',
                oas_a_desarrollar: 'OA 03, OA 06',
                recursos: 'Cuentos breves, pizarra interactiva',
                tags_metodologias: 'DUA I: Representación, Aprendizaje Colaborativo'
            }
        ];
    }

    const wb = xlsx.utils.book_new();
    const wsU = xlsx.utils.json_to_sheet(unidadesDatos);
    wsU['!cols'] = [{ wch: 15 }, { wch: 40 }, { wch: 10 }, { wch: 14 }, { wch: 14 }, { wch: 15 }, { wch: 25 }, { wch: 40 }, { wch: 30 }];
    xlsx.utils.book_append_sheet(wb, wsU, "Unidades");

    const wsS = xlsx.utils.json_to_sheet(semanasDatos);
    wsS['!cols'] = [{ wch: 15 }, { wch: 10 }, { wch: 14 }, { wch: 14 }, { wch: 35 }, { wch: 50 }, { wch: 30 }, { wch: 30 }];
    xlsx.utils.book_append_sheet(wb, wsS, "Semanas");

    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

function normalizarClaveEncabezadoPlan(k) {
    return String(k || '')
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, '');
}

function obtenerCampoExcelPlan(row, ...candidatos) {
    if (!row || typeof row !== 'object') return undefined;
    const mapa = {};
    for (const [k, v] of Object.entries(row)) {
        mapa[normalizarClaveEncabezadoPlan(k)] = v;
    }
    for (const cand of candidatos) {
        const kNorm = normalizarClaveEncabezadoPlan(cand);
        if (Object.prototype.hasOwnProperty.call(mapa, kNorm)) {
            const val = mapa[kNorm];
            if (val !== undefined && val !== null && String(val).trim() !== '') {
                return val;
            }
        }
    }
    return undefined;
}

function normalizarFechaExcelPlan(val) {
    if (val === undefined || val === null || val === '') return '';
    if (val instanceof Date && !Number.isNaN(val.getTime())) {
        return val.toISOString().slice(0, 10);
    }
    if (typeof val === 'number' && val > 30000 && val < 70000) {
        const utcMs = Math.round((val - 25569) * 86400 * 1000);
        const d = new Date(utcMs);
        if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
    }
    const str = String(val).trim();
    if (/^\d{5}$/.test(str)) {
        const serial = parseInt(str, 10);
        if (serial > 30000 && serial < 70000) {
            const d = new Date(Math.round((serial - 25569) * 86400 * 1000));
            if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
        }
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
    const mDMY = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (mDMY) {
        return `${mDMY[3]}-${mDMY[2].padStart(2, '0')}-${mDMY[1].padStart(2, '0')}`;
    }
    return str;
}

function separarCodigosOAyOAHPlan(rawStr) {
    const txt = String(rawStr || '').trim();
    if (!txt) return { oasContenido: [], oasHabilidades: [] };
    const tokens = txt.split(/[,;|]+/).map(t => t.trim()).filter(Boolean);
    const oasContenido = [];
    const oasHabilidades = [];
    for (const tok of tokens) {
        const mNum = tok.match(/^(?:OA?\s*)?(\d+)$/i);
        if (mNum) {
            const cod = `OA ${String(parseInt(mNum[1], 10)).padStart(2, '0')}`;
            if (!oasContenido.includes(cod)) oasContenido.push(cod);
            continue;
        }
        const mHab = tok.match(/^OAH?\s*([a-z])$/i);
        if (mHab) {
            const codH = `OA ${mHab[1].toLowerCase()}`;
            if (!oasHabilidades.includes(codH)) oasHabilidades.push(codH);
            continue;
        }
        if (!oasContenido.includes(tok)) oasContenido.push(tok);
    }
    return { oasContenido, oasHabilidades };
}

function extraerNumeroUnidadFlexible(val, fallback = 1) {
    if (val === undefined || val === null || String(val).trim() === '') return fallback;
    if (typeof val === 'number' && !Number.isNaN(val)) return Math.trunc(val);
    const m = String(val).match(/(\d+)/);
    return m ? parseInt(m[1], 10) : fallback;
}

async function importarUnidadesSemanasExcel(planId, buffer, usuario = {}) {
    const plan = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [planId]);
    if (!plan) throw new Error("Planificación no encontrada.");

    const workbook = xlsx.read(buffer, { type: 'buffer' });
    const sheetNames = workbook.SheetNames;
    if (!sheetNames || sheetNames.length === 0) throw new Error("Archivo Excel inválido o vacío.");

    // Hoja 1: Unidades (búsqueda tolerante a mayúsculas/tildes)
    const sheetNameU = sheetNames.find(n => normalizarClaveEncabezadoPlan(n).includes('unidad')) || sheetNames[0];
    const wsU = workbook.Sheets[sheetNameU];
    const unidadesRows = xlsx.utils.sheet_to_json(wsU, { defval: '' });
    if (!unidadesRows || unidadesRows.length === 0) throw new Error("No se encontraron registros en la hoja de Unidades.");

    // Hoja 2: Semanas
    let semanasRows = [];
    const sheetNameS = sheetNames.find(n => normalizarClaveEncabezadoPlan(n).includes('semana'));
    if (sheetNameS && workbook.Sheets[sheetNameS]) {
        semanasRows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetNameS], { defval: '' });
    } else if (sheetNames.length > 1) {
        semanasRows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetNames[1]], { defval: '' });
    }

    const mapaSemanasPorUnidad = {};
    const metaSemanasPorUnidad = {};
    for (const sr of semanasRows) {
        const rawUNum = obtenerCampoExcelPlan(sr, 'numero_unidad', 'Numero Unidad', 'Unidad', 'N_Unidad');
        const temaVal = String(obtenerCampoExcelPlan(sr, 'tema', 'Tema', 'Contenido', 'Objetivo de clase') ?? '').trim();
        const oasSemRaw = String(obtenerCampoExcelPlan(sr, 'oas_a_desarrollar', 'OAs a desarrollar', 'oas_semana', 'OAs', 'Objetivos') ?? '').trim();
        if (rawUNum === undefined && !temaVal && !oasSemRaw) continue;

        const uNum = extraerNumeroUnidadFlexible(rawUNum, 1);
        if (!mapaSemanasPorUnidad[uNum]) {
            mapaSemanasPorUnidad[uNum] = [];
            metaSemanasPorUnidad[uNum] = { oas: new Set(), oahs: new Set(), tags: new Set() };
        }

        const tagsRaw = String(obtenerCampoExcelPlan(sr, 'tags_metodologias', 'tags_dua', 'tags', 'DUA', 'Metodologias') ?? '').trim();
        const tagsArr = tagsRaw ? tagsRaw.split(/[,;|]+/).map(t => t.trim()).filter(Boolean) : [];
        tagsArr.forEach(t => metaSemanasPorUnidad[uNum].tags.add(t));

        const { oasContenido, oasHabilidades } = separarCodigosOAyOAHPlan(oasSemRaw);
        oasContenido.forEach(c => metaSemanasPorUnidad[uNum].oas.add(c));
        oasHabilidades.forEach(h => metaSemanasPorUnidad[uNum].oahs.add(h));

        const oasSemanaFinal = Array.from(new Set([...oasContenido, ...oasHabilidades]));
        const actCol = obtenerCampoExcelPlan(sr, 'actividades', 'Actividades', 'Actividades formativas');
        const actLegacy = String(actCol !== undefined ? actCol : oasSemRaw).trim();
        const semRaw = obtenerCampoExcelPlan(sr, 'semana', 'Semana', 'N_Semana');
        const fIniSem = normalizarFechaExcelPlan(obtenerCampoExcelPlan(sr, 'fecha_inicio', 'Fecha Inicio'));
        const fFinSem = normalizarFechaExcelPlan(obtenerCampoExcelPlan(sr, 'fecha_fin', 'Fecha Fin'));

        mapaSemanasPorUnidad[uNum].push({
            semana: parseInt(semRaw, 10) || (mapaSemanasPorUnidad[uNum].length + 1),
            fecha_inicio: fIniSem,
            fecha_fin: fFinSem,
            tema: temaVal,
            oas_semana: oasSemanaFinal,
            actividades_formativas: actLegacy,
            recursos: String(obtenerCampoExcelPlan(sr, 'recursos', 'Recursos', 'Materiales') ?? '').trim(),
            tags: tagsArr,
            dividir_clases: false,
            clases: []
        });
    }

    // Consolidar filas de Unidades (evitando duplicados si vienen varias filas por unidad)
    const unidadesConsolidadas = new Map();
    const ordenUnidades = [];
    for (const ur of unidadesRows) {
        const rawNumU = obtenerCampoExcelPlan(ur, 'numero_unidad', 'Numero Unidad', 'Unidad', 'N_Unidad');
        const rawNombreU = obtenerCampoExcelPlan(ur, 'nombre_unidad', 'Nombre de la Unidad', 'Nombre Unidad', 'Nombre', 'Titulo');
        if (rawNumU === undefined && rawNombreU === undefined) continue;

        const numU = extraerNumeroUnidadFlexible(rawNumU, ordenUnidades.length + 1);
        const nombreU = String(rawNombreU ?? `Unidad ${numU}`).trim() || `Unidad ${numU}`;
        const semRaw = obtenerCampoExcelPlan(ur, 'semestre', 'Semestre');
        const semestre = parseInt(semRaw, 10) || (numU > 2 ? 2 : 1);
        const fInicio = normalizarFechaExcelPlan(obtenerCampoExcelPlan(ur, 'fecha_inicio', 'Fecha Inicio'));
        const fFin = normalizarFechaExcelPlan(obtenerCampoExcelPlan(ur, 'fecha_fin', 'Fecha Fin'));
        const horasRaw = obtenerCampoExcelPlan(ur, 'horas_estimadas', 'Horas estimadas', 'Horas');
        const horas = parseInt(horasRaw, 10) || 38;

        const oasRaw = String(obtenerCampoExcelPlan(ur, 'oas_codigos', 'OAs_Codigos', 'OAs', 'Codigos OA', 'Codigo_OA') ?? '').trim();
        const { oasContenido, oasHabilidades } = separarCodigosOAyOAHPlan(oasRaw);

        const habsCol = String(obtenerCampoExcelPlan(ur, 'habilidades', 'Habilidades') ?? '').trim();
        const habs = habsCol || oasHabilidades.join(', ');
        const indicadoresCol = String(obtenerCampoExcelPlan(ur, 'indicadores_evaluacion', 'Indicadores de evaluacion', 'Indicadores') ?? '').trim();
        const actitudesCol = String(obtenerCampoExcelPlan(ur, 'actitudes', 'Actitudes') ?? '').trim();
        const instrumentosCol = String(obtenerCampoExcelPlan(ur, 'instrumentos_evaluacion', 'Instrumentos de evaluacion', 'Instrumentos') ?? '').trim();

        const tagsRaw = String(obtenerCampoExcelPlan(ur, 'tags_dua', 'tags', 'DUA', 'Metodologias') ?? '').trim();
        const tagsArr = tagsRaw ? tagsRaw.split(/[,;|]+/).map(t => t.trim()).filter(Boolean) : [];
        const tipoCol = obtenerCampoExcelPlan(ur, 'tipo_unidad', 'Tipo Unidad');
        const tipoUnidad = String(tipoCol ?? (numU === 0 ? 'diagnostico' : 'estandar')).trim() || 'estandar';

        if (!unidadesConsolidadas.has(numU)) {
            ordenUnidades.push(numU);
            unidadesConsolidadas.set(numU, {
                numU,
                nombreU,
                semestre,
                fInicio,
                fFin,
                horas,
                oasSet: new Set([...oasContenido, ...oasHabilidades]),
                habsList: habs ? [habs] : [],
                indicadoresList: indicadoresCol ? [indicadoresCol] : [],
                actitudesList: actitudesCol ? [actitudesCol] : [],
                instrumentosList: instrumentosCol ? [instrumentosCol] : [],
                tagsSet: new Set(tagsArr),
                tipoUnidad
            });
        } else {
            const prev = unidadesConsolidadas.get(numU);
            oasContenido.forEach(c => prev.oasSet.add(c));
            oasHabilidades.forEach(h => prev.oasSet.add(h));
            if (habs && !prev.habsList.includes(habs)) prev.habsList.push(habs);
            if (indicadoresCol && !prev.indicadoresList.includes(indicadoresCol)) prev.indicadoresList.push(indicadoresCol);
            if (actitudesCol && !prev.actitudesList.includes(actitudesCol)) prev.actitudesList.push(actitudesCol);
            if (instrumentosCol && !prev.instrumentosList.includes(instrumentosCol)) prev.instrumentosList.push(instrumentosCol);
            tagsArr.forEach(t => prev.tagsSet.add(t));
            if (!prev.fInicio && fInicio) prev.fInicio = fInicio;
            if (!prev.fFin && fFin) prev.fFin = fFin;
        }
    }

    // Incorporar automáticamente unidades presentes en la hoja Semanas que no hayan sido declaradas en la hoja Unidades (ej: Unidad 5 de profundización)
    const numsSemanas = Object.keys(mapaSemanasPorUnidad).map(n => parseInt(n, 10)).sort((a, b) => a - b);
    for (const uNum of numsSemanas) {
        if (unidadesConsolidadas.has(uNum)) continue;
        const sems = mapaSemanasPorUnidad[uNum] || [];
        if (sems.length === 0) continue;
        const fechasIni = sems.map(s => s.fecha_inicio).filter(Boolean).sort();
        const fechasFin = sems.map(s => s.fecha_fin).filter(Boolean).sort();
        const meta = metaSemanasPorUnidad[uNum] || { oas: new Set(), oahs: new Set(), tags: new Set() };
        const tituloAuto = uNum === 0
            ? 'Unidad 0: Diagnóstico y activación de conocimientos previos'
            : `Unidad ${uNum}: Profundización y síntesis`;
        ordenUnidades.push(uNum);
        unidadesConsolidadas.set(uNum, {
            numU: uNum,
            nombreU: tituloAuto,
            semestre: uNum <= 2 ? 1 : 2,
            fInicio: fechasIni[0] || '',
            fFin: fechasFin[fechasFin.length - 1] || '',
            horas: Math.max(6, sems.length * 6),
            oasSet: meta.oas,
            habsList: meta.oahs.size > 0 ? [Array.from(meta.oahs).join(', ')] : [],
            indicadoresList: [],
            actitudesList: [],
            instrumentosList: [],
            tagsSet: meta.tags,
            tipoUnidad: uNum === 0 ? 'diagnostico' : 'estandar'
        });
    }

    ordenUnidades.sort((a, b) => a - b);

    // Limpiar unidades anteriores de esta planificación
    await queryRun(`DELETE FROM planificaciones_unidades WHERE planificacion_id = ?`, [planId]);

    let unidadesCreadas = 0;
    for (const numU of ordenUnidades) {
        const u = unidadesConsolidadas.get(numU);
        const semanasDeEstaUnidad = mapaSemanasPorUnidad[numU] || [];
        const meta = metaSemanasPorUnidad[numU];
        if (u.tagsSet.size === 0 && meta && meta.tags.size > 0) {
            meta.tags.forEach(t => u.tagsSet.add(t));
        }

        await queryRun(`
            INSERT INTO planificaciones_unidades (
                planificacion_id, numero_unidad, nombre_unidad, semestre,
                fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados,
                habilidades, actitudes, indicadores_evaluacion, instrumentos_evaluacion,
                desglose_semanal, orden, tags, tipo_unidad
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            planId,
            u.numU,
            u.nombreU,
            u.semestre,
            u.fInicio,
            u.fFin,
            u.horas,
            JSON.stringify(Array.from(u.oasSet)),
            u.habsList.join('\n'),
            u.actitudesList.join('\n'),
            u.indicadoresList.join('\n'),
            u.instrumentosList.join(', '),
            JSON.stringify(semanasDeEstaUnidad),
            unidadesCreadas + 1,
            JSON.stringify(Array.from(u.tagsSet)),
            u.tipoUnidad
        ]);
        unidadesCreadas++;
    }

    await queryRun(`UPDATE planificaciones SET actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`, [planId]);

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Importar Unidades y Semanas',
        descripcion: `Importó ${unidadesCreadas} unidades desde Excel para ${plan.curso} - ${plan.asignatura}`,
        detalles: { plan_id: planId, unidades_creadas: unidadesCreadas },
        nivel: 'info'
    });

    return { success: true, unidades_creadas: unidadesCreadas, mensaje: `Se importaron ${unidadesCreadas} unidades y sus semanas exitosamente.` };
}

function generarPlantillaCurriculoExcel() {
    const ejemplo = [
        {
            Nivel: '6° BASICO',
            Asignatura: 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES',
            Unidad: 1,
            Nombre_Unidad: 'Unidad 1: Constitución y organización política de Chile',
            Eje: 'Formación Ciudadana',
            Codigo_OA: 'OA 15',
            Descripcion_OA: 'Explicar algunos elementos fundamentales de la organización democrática de Chile, incluyendo la división de poderes del Estado.',
            Basal_Complementario: 'Basal',
            Indicadores: 'Distinguen los poderes del Estado | Reconocen autoridades elegidas democráticamente',
            Tipo_Plan: 'MINEDUC',
            Suplantar_MINEDUC: 'NO',
            Habilidades: 'Pensamiento temporal y espacial, análisis de fuentes y pensamiento crítico'
        },
        {
            Nivel: '4° BASICO',
            Asignatura: 'INGLES INSTITUCIONAL',
            Unidad: 1,
            Nombre_Unidad: 'Unit 1: Communication and Daily Life',
            Eje: 'Comprensión Oral y Escrita',
            Codigo_OA: 'OA 01',
            Descripcion_OA: 'Demostrar comprensión de textos orales y escritos propios del programa institucional.',
            Basal_Complementario: 'Basal',
            Indicadores: 'Identifican vocabulario clave | Siguen instrucciones en inglés',
            Tipo_Plan: 'PROPIO',
            Suplantar_MINEDUC: 'SI',
            Habilidades: 'Comprensión auditiva, expresión oral y escrita'
        }
    ];

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(ejemplo);
    ws['!cols'] = [
        { wch: 15 }, { wch: 38 }, { wch: 10 }, { wch: 45 }, { wch: 28 }, { wch: 14 },
        { wch: 60 }, { wch: 20 }, { wch: 45 }, { wch: 14 }, { wch: 18 }, { wch: 38 }
    ];
    xlsx.utils.book_append_sheet(wb, ws, "Curriculo");
    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

// -------------------------------------------------------------
// 12. Clases Planificadas del Docente para el Día (Libro Digital)
// -------------------------------------------------------------
const HORARIOS_BLOQUES_OFICIALES = {
    1: { inicio: '08:00', fin: '08:45', duracion: 45 },
    2: { inicio: '08:45', fin: '09:30', duracion: 45 },
    3: { inicio: '09:45', fin: '10:30', duracion: 45 },
    4: { inicio: '10:30', fin: '11:15', duracion: 45 },
    5: { inicio: '11:30', fin: '12:15', duracion: 45 },
    6: { inicio: '12:15', fin: '13:00', duracion: 45 },
    7: { inicio: '13:45', fin: '14:30', duracion: 45 },
    8: { inicio: '14:30', fin: '15:15', duracion: 45 },
    9: { inicio: '15:30', fin: '16:15', duracion: 45 },
    10: { inicio: '16:15', fin: '17:00', duracion: 45 }
};

async function obtenerClasesPlanificadasDocente(usuario = {}, fechaStr, anio = 2026) {
    let fechaObj;
    if (fechaStr && /^\d{4}-\d{2}-\d{2}$/.test(fechaStr)) {
        fechaObj = new Date(`${fechaStr}T12:00:00`);
    } else {
        fechaObj = new Date();
    }

    const pad = (n) => String(n).padStart(2, '0');
    const anioNum = fechaObj.getFullYear() || parseInt(anio, 10) || 2026;
    const mesNum = fechaObj.getMonth() + 1;
    const diaMes = fechaObj.getDate();
    const fechaIso = `${anioNum}-${pad(mesNum)}-${pad(diaMes)}`;

    // Fechas anterior y siguiente para navegación rápida
    const dAnt = new Date(fechaObj);
    dAnt.setDate(dAnt.getDate() - 1);
    const fechaAnterior = `${dAnt.getFullYear()}-${pad(dAnt.getMonth() + 1)}-${pad(dAnt.getDate())}`;

    const dSig = new Date(fechaObj);
    dSig.setDate(dSig.getDate() + 1);
    const fechaSiguiente = `${dSig.getFullYear()}-${pad(dSig.getMonth() + 1)}-${pad(dSig.getDate())}`;

    const diasSemanaNombres = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const diaSemana = diasSemanaNombres[fechaObj.getDay()];

    const userEmail = (usuario.email || '').trim().toLowerCase();
    const userNombre = (usuario.nombre || '').trim();

    // Buscar en horarios
    let bloquesDocente = await queryAll(`
        SELECT curso, asignatura, bloque, dia, profesor
        FROM horarios
        WHERE (anno = ? OR (anno IS NULL AND ? = 2026))
          AND (
            LOWER(profesor) LIKE '%' || LOWER(?) || '%' 
            OR LOWER(?) LIKE '%' || LOWER(profesor) || '%'
            OR LOWER(profesor) LIKE '%' || LOWER(?) || '%'
            OR LOWER(?) LIKE '%' || LOWER(profesor) || '%'
          )
          AND (
            LOWER(dia) = LOWER(?)
            OR (LOWER(?) = 'miercoles' AND LOWER(dia) = 'miércoles')
            OR (LOWER(?) = 'miércoles' AND LOWER(dia) = 'miercoles')
            OR (LOWER(?) = 'sabado' AND LOWER(dia) = 'sábado')
            OR (LOWER(?) = 'sábado' AND LOWER(dia) = 'sabado')
          )
        ORDER BY bloque ASC
    `, [
        anioNum, anioNum,
        userNombre || userEmail, userNombre || userEmail,
        userEmail || userNombre, userEmail || userNombre,
        diaSemana, diaSemana, diaSemana, diaSemana, diaSemana
    ]);

    // Agrupar bloques contiguos de la misma asignatura y curso (ej: bloques 1 y 2 -> 90 min)
    const clasesAgrupadas = [];
    const porCursoAsig = {};
    bloquesDocente.forEach(b => {
        const k = `${b.curso}___${b.asignatura}`;
        if (!porCursoAsig[k]) porCursoAsig[k] = [];
        porCursoAsig[k].push(b);
    });

    Object.keys(porCursoAsig).forEach(k => {
        const items = porCursoAsig[k].sort((a, b) => a.bloque - b.bloque);
        let i = 0;
        while (i < items.length) {
            const bActual = items[i];
            const numB1 = parseInt(bActual.bloque, 10);
            if (i + 1 < items.length && parseInt(items[i + 1].bloque, 10) === numB1 + 1) {
                // Clase doble de 90 min
                const numB2 = parseInt(items[i + 1].bloque, 10);
                const info1 = HORARIOS_BLOQUES_OFICIALES[numB1] || { inicio: '08:00', fin: '08:45' };
                const info2 = HORARIOS_BLOQUES_OFICIALES[numB2] || { inicio: '08:45', fin: '09:30' };
                clasesAgrupadas.push({
                    curso: bActual.curso,
                    asignatura: bActual.asignatura,
                    profesor: bActual.profesor,
                    bloques: [numB1, numB2],
                    bloquesTexto: `Bloques ${numB1} y ${numB2}`,
                    horaInicio: info1.inicio,
                    horaFin: info2.fin,
                    horarioTexto: `${info1.inicio} - ${info2.fin}`,
                    duracionMinutos: 90
                });
                i += 2;
            } else {
                // Clase individual de 45 min
                const info = HORARIOS_BLOQUES_OFICIALES[numB1] || { inicio: '08:00', fin: '08:45' };
                clasesAgrupadas.push({
                    curso: bActual.curso,
                    asignatura: bActual.asignatura,
                    profesor: bActual.profesor,
                    bloques: [numB1],
                    bloquesTexto: `Bloque ${numB1}`,
                    horaInicio: info.inicio,
                    horaFin: info.fin,
                    horarioTexto: `${info.inicio} - ${info.fin}`,
                    duracionMinutos: 45
                });
                i += 1;
            }
        }
    });

    // Ordenar cronológicamente por hora de inicio
    clasesAgrupadas.sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));

    // Obtener todas las planificaciones para este año escolar
    const planesDocente = await queryAll(`
        SELECT p.id, p.titulo, p.curso, p.asignatura, p.anio, p.horas_anuales, p.metas_anuales,
               p.docente_responsable, p.docentes_colaboradores, cp.unidades_oficiales as cp_unidades
        FROM planificaciones p
        LEFT JOIN curriculo_planes cp ON cp.id = p.plan_curricular_id
        WHERE (p.anio = ? OR p.anio = 2026)
    `, [anioNum]);

    // Para cada clase del horario, encontrar la planificación y la sesión correspondiente a la fecha
    const clasesConPlan = [];

    for (let idx = 0; idx < clasesAgrupadas.length; idx++) {
        const c = clasesAgrupadas[idx];
        const nivelC = inferirNivelDesdeCurso(c.curso);

        // Buscar plan correspondiente priorizando coincidencia de docente
        let planMatch = planesDocente.find(p => 
            (p.docente_responsable && (
                p.docente_responsable.toLowerCase().includes(userEmail) ||
                (userNombre && p.docente_responsable.toLowerCase().includes(userNombre.toLowerCase()))
            ) || (p.docentes_colaboradores && (
                p.docentes_colaboradores.toLowerCase().includes(userEmail) ||
                (userNombre && p.docentes_colaboradores.toLowerCase().includes(userNombre.toLowerCase()))
            ))) &&
            matchNivelCurricular(inferirNivelDesdeCurso(p.curso), nivelC) &&
            matchAsignaturaCurricular(p.asignatura, c.asignatura, nivelC)
        );

        // Fallback: Si no coincide por docente, buscar el plan activo del colegio para ese curso y asignatura
        if (!planMatch) {
            planMatch = planesDocente.find(p => 
                matchNivelCurricular(inferirNivelDesdeCurso(p.curso), nivelC) &&
                matchAsignaturaCurricular(p.asignatura, c.asignatura, nivelC)
            );
        }

        let planData = null;

        if (planMatch) {
            // Cargar unidades del plan
            const unidades = await queryAll(`
                SELECT * FROM planificaciones_unidades 
                WHERE planificacion_id = ? 
                ${ORDER_UNIDADES_SQL}
            `, [planMatch.id]);

            unidades.forEach(u => {
                try { u.oas_seleccionados = JSON.parse(u.oas_seleccionados || '[]'); } catch(e) { u.oas_seleccionados = []; }
                try { u.desglose_semanal = JSON.parse(u.desglose_semanal || '[]'); } catch(e) { u.desglose_semanal = []; }
                try { u.habilidades = JSON.parse(u.habilidades || '[]'); } catch(e) { u.habilidades = []; }
                try { u.actitudes = JSON.parse(u.actitudes || '[]'); } catch(e) { u.actitudes = []; }
            });

            // 1. Identificar Unidad correspondiente a la fecha
            let unidadActiva = unidades.find(u => u.fecha_inicio && u.fecha_fin && u.fecha_inicio <= fechaIso && fechaIso <= u.fecha_fin);
            if (!unidadActiva && unidades.length > 0) {
                // Verificar si alguna unidad tiene semanas cuyas fechas coincidan con fechaIso
                unidadActiva = unidades.find(u => 
                    Array.isArray(u.desglose_semanal) && u.desglose_semanal.some(s => s.fecha_inicio && s.fecha_fin && s.fecha_inicio <= fechaIso && fechaIso <= s.fecha_fin)
                );
            }
            if (!unidadActiva && unidades.length > 0) {
                const esSegundoSem = (mesNum >= 7);
                const unidadesSemestre = unidades.filter(u => esSegundoSem ? u.semestre == 2 : u.semestre == 1);
                const tieneContenido = u => Array.isArray(u.desglose_semanal) && u.desglose_semanal.some(s => (s.actividades && s.actividades.trim()) || (s.clases && s.clases.length > 0) || (s.oas_semana && s.oas_semana.length > 0));
                unidadActiva = unidadesSemestre.find(tieneContenido) ||
                               unidades.find(tieneContenido) ||
                               unidadesSemestre[0] ||
                               unidades[0];
            }

            // 2. Identificar Semana lectiva correspondiente
            let semanaActiva = null;
            let semanaNum = 1;
            let semanaRango = '';
            let clasesSemana = [];

            const diaNorm = (diaSemana || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

            const tieneContenidoReal = (s) => {
                if (!s) return false;
                if (s.dividir_clases && Array.isArray(s.clases) && s.clases.length > 0) {
                    const tieneClaseConDatos = s.clases.some(cl => 
                        (cl.actividades && cl.actividades.trim()) ||
                        (Array.isArray(cl.habilidades_tags) && cl.habilidades_tags.length > 0) ||
                        (Array.isArray(cl.indicadores_tags) && cl.indicadores_tags.length > 0) ||
                        (Array.isArray(cl.recursos_tags) && cl.recursos_tags.length > 0) ||
                        (Array.isArray(cl.dua_tags) && cl.dua_tags.length > 0) ||
                        (cl.recursos && cl.recursos.trim()) ||
                        (cl.dua && cl.dua.trim())
                    );
                    if (tieneClaseConDatos) return true;
                }
                if (s.actividades && s.actividades.trim() && !/^OA\s*\d+/i.test(s.actividades.trim())) {
                    return true;
                }
                if (s.recursos && s.recursos.trim()) return true;
                if (s.dua_adecuaciones && s.dua_adecuaciones.trim()) return true;
                return false;
            };

            if (unidadActiva && Array.isArray(unidadActiva.desglose_semanal) && unidadActiva.desglose_semanal.length > 0) {
                // Primero buscar por coincidencia de rango de fechas
                const sMatch = unidadActiva.desglose_semanal.find(s => 
                    s.fecha_inicio && s.fecha_fin && s.fecha_inicio <= fechaIso && fechaIso <= s.fecha_fin
                );

                if (sMatch && tieneContenidoReal(sMatch)) {
                    semanaActiva = sMatch;
                } else {
                    // Si la semana del calendario no tiene clases divididas o actividades detalladas por el docente,
                    // buscar en la unidad semanas que sí tengan planificación real
                    const semanasConContenido = unidadActiva.desglose_semanal.filter(s => tieneContenidoReal(s));

                    // Priorizar semana que tenga sesión planificada específicamente para hoy (diaSemana)
                    const semanaConDiaMatch = semanasConContenido.find(s => 
                        Array.isArray(s.clases) && s.clases.some(cl => {
                            const cDia = (cl.dia || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                            const cLab = (cl.label || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                            return (cDia && cDia.includes(diaNorm)) || (cLab && cLab.includes(diaNorm));
                        })
                    );

                    if (semanaConDiaMatch) {
                        semanaActiva = semanaConDiaMatch;
                    } else if (semanasConContenido.length > 0) {
                        // Ordenar por cercanía numérica a la semana del calendario
                        const targetSemNum = sMatch ? sMatch.semana : 1;
                        semanasConContenido.sort((a, b) => Math.abs(a.semana - targetSemNum) - Math.abs(b.semana - targetSemNum));
                        semanaActiva = semanasConContenido[0];
                    } else {
                        semanaActiva = sMatch || unidadActiva.desglose_semanal[0];
                    }
                }

                semanaNum = semanaActiva.semana || 1;
                semanaRango = (semanaActiva.fecha_inicio && semanaActiva.fecha_fin) 
                    ? `${semanaActiva.fecha_inicio} al ${semanaActiva.fecha_fin}` 
                    : '';
                const cCurNorm = (c.curso || '').trim().toUpperCase();
                if (semanaActiva.clases_por_curso && Array.isArray(semanaActiva.clases_por_curso[cCurNorm])) {
                    clasesSemana = semanaActiva.clases_por_curso[cCurNorm];
                } else if (Array.isArray(semanaActiva.clases)) {
                    const clasesCurso = semanaActiva.clases.filter(cl => (cl.curso || '').trim().toUpperCase() === cCurNorm);
                    clasesSemana = (clasesCurso.length > 0) ? clasesCurso : semanaActiva.clases;
                } else {
                    clasesSemana = [];
                }
            }

            // 3. Determinar el orden de sesión de esta clase en la semana (para correlativo con clasesSemana)
            let sesionIndexSemana = 0;
            try {
                const bloquesSemana = await queryAll(`
                    SELECT dia, bloque FROM horarios
                    WHERE (anno = ? OR (anno IS NULL AND ? = 2026))
                      AND curso = ?
                      AND asignatura = ?
                    ORDER BY 
                      CASE LOWER(dia)
                        WHEN 'lunes' THEN 1
                        WHEN 'martes' THEN 2
                        WHEN 'miercoles' THEN 3
                        WHEN 'miércoles' THEN 3
                        WHEN 'jueves' THEN 4
                        WHEN 'viernes' THEN 5
                        WHEN 'sabado' THEN 6
                        WHEN 'sábado' THEN 6
                        ELSE 7
                      END,
                      bloque ASC
                `, [anioNum, anioNum, c.curso, c.asignatura]);

                const sesionesSemana = [];
                let sIdx = 0;
                while (sIdx < bloquesSemana.length) {
                    const bCur = bloquesSemana[sIdx];
                    const numB = parseInt(bCur.bloque, 10);
                    if (sIdx + 1 < bloquesSemana.length && 
                        bloquesSemana[sIdx + 1].dia === bCur.dia && 
                        parseInt(bloquesSemana[sIdx + 1].bloque, 10) === numB + 1) {
                        sesionesSemana.push({ dia: bCur.dia, bloqueInicio: numB });
                        sIdx += 2;
                    } else {
                        sesionesSemana.push({ dia: bCur.dia, bloqueInicio: numB });
                        sIdx += 1;
                    }
                }

                const diaNorm = (diaSemana || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                const bInicioClase = c.bloques && c.bloques.length > 0 ? c.bloques[0] : 1;
                const matchPos = sesionesSemana.findIndex(ses => {
                    const sDiaNorm = (ses.dia || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                    return sDiaNorm === diaNorm && ses.bloqueInicio === bInicioClase;
                });
                if (matchPos >= 0) {
                    sesionIndexSemana = matchPos;
                }
            } catch (errHor) {
                // Silencioso
            }

            // 4. Identificar Sesión específica de la semana (por día, label o correlativo calculado)
            let sesionActiva = null;
            if (clasesSemana.length > 0) {
                const diaNorm = (diaSemana || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                sesionActiva = clasesSemana.find(cs => {
                    const cDia = (cs.dia || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                    const cLab = (cs.label || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                    return (cDia && cDia.includes(diaNorm)) || (cLab && cLab.includes(diaNorm));
                });
                if (!sesionActiva) {
                    sesionActiva = clasesSemana.find(cs => cs.numero === (sesionIndexSemana + 1)) ||
                                   clasesSemana[sesionIndexSemana] ||
                                   clasesSemana[0];
                }
            }

            // 5. Extraer OAs específicos asignados a esta clase / semana (NUNCA VOLCAR LA UNIDAD COMPLETA)
            const oasCodigosClase = [];
            const agregarCodOa = (cod) => {
                if (!cod) return;
                const cLimpio = String(cod).trim().toUpperCase();
                if (cLimpio && !oasCodigosClase.includes(cLimpio)) {
                    oasCodigosClase.push(cLimpio);
                }
            };

            // 5a. Prioridad 1: OAs asignados directamente a la sesión (oas_tags, oas_seleccionados, oas)
            if (sesionActiva) {
                const oasSesion = Array.isArray(sesionActiva.oas_tags) ? sesionActiva.oas_tags :
                                  (Array.isArray(sesionActiva.oas_seleccionados) ? sesionActiva.oas_seleccionados :
                                  (Array.isArray(sesionActiva.oas) ? sesionActiva.oas : []));
                oasSesion.forEach(o => agregarCodOa(typeof o === 'object' ? o.codigo : o));

                // 5b. Prioridad 2: Extraer códigos [OA XX] desde los indicadores asociados a esta sesión
                if (Array.isArray(sesionActiva.indicadores_tags)) {
                    sesionActiva.indicadores_tags.forEach(ind => {
                        const m = String(ind).match(/\[(OA\s*\d+)\]/i);
                        if (m) agregarCodOa(m[1]);
                    });
                }
            }

            // 5c. Prioridad 3: Si la sesión no especificó OAs propios, heredar los de la semana (oas_semana / actividades_formativas)
            if (oasCodigosClase.length === 0 && semanaActiva) {
                const oasSem = Array.isArray(semanaActiva.oas_semana) ? semanaActiva.oas_semana :
                               (Array.isArray(semanaActiva.oas_seleccionados) ? semanaActiva.oas_seleccionados :
                               (Array.isArray(semanaActiva.oas) ? semanaActiva.oas : []));
                oasSem.forEach(o => agregarCodOa(typeof o === 'object' ? o.codigo : o));

                if (oasCodigosClase.length === 0 && semanaActiva.actividades_formativas) {
                    const matchesOa = String(semanaActiva.actividades_formativas).match(/OA\s*\d+/gi);
                    if (matchesOa) {
                        matchesOa.forEach(m => agregarCodOa(m));
                    }
                }
            }

            // 5d. Mapear códigos encontrados a sus metadatos (descripcion, categoria) de la unidad
            const oasUnidad = Array.isArray(unidadActiva?.oas_seleccionados) ? unidadActiva.oas_seleccionados : [];
            const oasFinales = oasCodigosClase.map(cod => {
                const found = oasUnidad.find(ou => {
                    const c = (typeof ou === 'object' ? ou.codigo : String(ou)).trim().toUpperCase();
                    return c === cod;
                });
                if (found && typeof found === 'object') {
                    return { codigo: cod, descripcion: found.descripcion || '', categoria: found.categoria || 'Basal' };
                }
                return { codigo: cod, descripcion: '', categoria: 'Basal' };
            });

            // 6. Habilidades e Indicadores
            const habs = sesionActiva && Array.isArray(sesionActiva.habilidades_tags) && sesionActiva.habilidades_tags.length > 0
                ? sesionActiva.habilidades_tags.map(h => typeof h === 'object' ? h.label : String(h))
                : [];

            const inds = sesionActiva && Array.isArray(sesionActiva.indicadores_tags) && sesionActiva.indicadores_tags.length > 0
                ? sesionActiva.indicadores_tags
                : [];

            // 7. Actividades de la clase registradas (NUNCA VOLCAR DESCRIPCIONES DE OA)
            let actividades = '';
            if (sesionActiva && sesionActiva.actividades && sesionActiva.actividades.trim()) {
                actividades = sesionActiva.actividades.trim();
            } else if (sesionActiva && sesionActiva.descripcion && sesionActiva.descripcion.trim()) {
                actividades = sesionActiva.descripcion.trim();
            } else if (semanaActiva) {
                if (semanaActiva.actividades && semanaActiva.actividades.trim()) {
                    actividades = semanaActiva.actividades.trim();
                } else if (semanaActiva.descripcion && semanaActiva.descripcion.trim()) {
                    actividades = semanaActiva.descripcion.trim();
                } else if (semanaActiva.tema && semanaActiva.tema.trim()) {
                    const temaTrim = semanaActiva.tema.trim();
                    // Si el tema contiene código o descripción de OA (ej: "OA 04: Practicar..."), NO es una actividad de clase
                    const esSoloOA = /^OA\s*\d+\s*[:\-]/i.test(temaTrim) || 
                                     /^Desarrollo de OA\s*\d+/i.test(temaTrim) ||
                                     oasUnidad.some(ou => ou.descripcion && ou.descripcion.trim() === temaTrim);
                    if (!esSoloOA) {
                        actividades = temaTrim;
                    }
                }
            }

            // Recursos: combinar tags de sesión + texto libre de sesión; respaldo a semana solo si ambos vacíos
            const recursosTagsSesion = (sesionActiva && Array.isArray(sesionActiva.recursos_tags))
                ? sesionActiva.recursos_tags.map(t => String(t).trim()).filter(Boolean)
                : [];
            const recursosTextoSesion = (sesionActiva && sesionActiva.recursos && sesionActiva.recursos.trim())
                ? sesionActiva.recursos.trim()
                : '';
            const recCombinados = [];
            const recVistos = new Set();
            recursosTagsSesion.forEach(t => {
                const k = normalizarClaveTag(t);
                if (!recVistos.has(k)) { recVistos.add(k); recCombinados.push(t); }
            });
            if (recursosTextoSesion) {
                const kTxt = normalizarClaveTag(recursosTextoSesion);
                if (!recVistos.has(kTxt)) { recVistos.add(kTxt); recCombinados.push(recursosTextoSesion); }
            }
            const recursos = recCombinados.length > 0
                ? recCombinados.join(', ')
                : ((semanaActiva && semanaActiva.recursos && semanaActiva.recursos.trim()) ? semanaActiva.recursos.trim() : '');

            // DUA: combinar tags de sesión + texto libre de sesión; respaldo a semana si ambos vacíos
            const duaTagsSesion = (sesionActiva && Array.isArray(sesionActiva.dua_tags))
                ? sesionActiva.dua_tags.map(t => String(t).trim()).filter(Boolean)
                : [];
            const duaTextoSesion = (sesionActiva && sesionActiva.dua && sesionActiva.dua.trim())
                ? sesionActiva.dua.trim()
                : '';
            let dua = '';
            if (duaTagsSesion.length > 0 || duaTextoSesion) {
                const duaComb = [];
                const duaVistos = new Set();
                duaTagsSesion.forEach(t => {
                    const k = normalizarClaveTag(t);
                    if (!duaVistos.has(k)) { duaVistos.add(k); duaComb.push(t); }
                });
                if (duaTextoSesion) {
                    const kTxt = normalizarClaveTag(duaTextoSesion);
                    if (!duaVistos.has(kTxt)) { duaVistos.add(kTxt); duaComb.push(duaTextoSesion); }
                }
                dua = duaComb.join(' · ');
            } else {
                const tagsDua = (semanaActiva && Array.isArray(semanaActiva.tags) && semanaActiva.tags.length > 0)
                    ? semanaActiva.tags.join(', ')
                    : '';
                const duaTexto = (semanaActiva && semanaActiva.dua_adecuaciones && semanaActiva.dua_adecuaciones.trim())
                    ? semanaActiva.dua_adecuaciones.trim()
                    : '';
                const duaPartes = [];
                if (duaTexto) duaPartes.push(duaTexto);
                if (tagsDua && !duaTexto.includes(tagsDua)) {
                    duaPartes.push(duaTexto ? `Metodologías DUA: ${tagsDua}` : tagsDua);
                }
                dua = duaPartes.join(' - ');
            }

            // Limpiar viñetas en habilidades e indicadores
            const habsLimpias = habs.map(h => String(h).replace(/^[•\-\*]\s*/, '').trim()).filter(Boolean);
            const indsLimpios = inds.map(i => String(i).replace(/^[•\-\*]\s*/, '').trim()).filter(Boolean);

            // 8. Formateo exacto solicitado para el Libro Digital
            const oaCodigosStr = oasFinales.map(o => o.codigo).filter(Boolean).join(', ');
            const textoOasLibro = oaCodigosStr ? `OAs de la Sesión [${oaCodigosStr}]` : '';
            const textoHabilidadesLibro = habsLimpias.length > 0 ? `Habilidades\n${habsLimpias.join('\n')}` : '';
            const textoIndicadoresLibro = indsLimpios.length > 0 ? `Indicadores de Evaluación\n${indsLimpios.join('\n')}` : '';
            const textoActividadesLibro = actividades ? `Actividades de la Sesión\n${actividades}` : '';
            const textoRecursosLibro = recursos ? `Recursos\n${recursos}` : '';
            const textoDuaLibro = dua ? `DUA & Adecuaciones\n${dua}` : '';

            // Bloque unificado estructurado para el Libro Digital (secciones separadas por doble salto de línea)
            const seccionesLibro = [
                textoOasLibro,
                textoHabilidadesLibro,
                textoIndicadoresLibro,
                textoActividadesLibro,
                textoRecursosLibro,
                textoDuaLibro
            ].filter(Boolean);

            const textoCompletoLibroDigital = seccionesLibro.join('\n\n');

            const sIdxUnidadDia = (unidadActiva && Array.isArray(unidadActiva.desglose_semanal) && semanaActiva)
                ? Math.max(0, unidadActiva.desglose_semanal.indexOf(semanaActiva))
                : 0;
            const cIdxDia = sesionActiva && Array.isArray(clasesSemana) && clasesSemana.indexOf(sesionActiva) >= 0
                ? clasesSemana.indexOf(sesionActiva)
                : sesionIndexSemana;
            const infoSesionDia = sesionActiva
                ? calcularEtiquetaClaseUnidad(unidadActiva, sIdxUnidadDia, cIdxDia, sesionActiva, planMatch.modo_numeracion_clases || 'semanal')
                : null;

            planData = {
                planId: planMatch.id,
                planTitulo: planMatch.titulo,
                tienePlan: true,
                unidadNumero: unidadActiva ? parseNumeroUnidad(unidadActiva.numero_unidad, 1) : 1,
                unidadNombre: unidadActiva ? unidadActiva.nombre_unidad : 'Unidad 1',
                semanaNumero: semanaNum,
                semanaRango: semanaRango,
                sesionNumero: infoSesionDia ? infoSesionDia.numero : 1,
                sesionLabel: infoSesionDia ? infoSesionDia.label : c.bloquesTexto,
                oas: oasFinales,
                oasCodigos: oaCodigosStr,
                habilidades: habsLimpias,
                indicadores: indsLimpios,
                actividades: actividades,
                recursos: recursos,
                dua: dua,
                textoCompletoLibro: textoCompletoLibroDigital,
                textoOAs: textoOasLibro,
                textoActividades: textoActividadesLibro,
                textoHabilidades: textoHabilidadesLibro,
                textoIndicadores: textoIndicadoresLibro,
                textoRecursos: textoRecursosLibro,
                textoDUA: textoDuaLibro
            };
        } else {
            planData = {
                tienePlan: false,
                mensaje: `Sin planificación creada aún para ${c.curso} • ${c.asignatura}`,
                textoCompletoLibro: `Clase: ${c.asignatura} - ${c.curso}\nHorario: ${c.horarioTexto} (${c.bloquesTexto})`
            };
        }

        clasesConPlan.push({
            id: `clase_${idx + 1}`,
            numeroClase: idx + 1,
            curso: c.curso,
            asignatura: c.asignatura,
            profesor: c.profesor,
            bloques: c.bloques,
            bloquesTexto: c.bloquesTexto,
            horaInicio: c.horaInicio,
            horaFin: c.horaFin,
            horarioTexto: c.horarioTexto,
            duracionMinutos: c.duracionMinutos,
            plan: planData
        });
    }

    return {
        fecha: fechaIso,
        dia: diaSemana,
        fechaAnterior,
        fechaSiguiente,
        esFinDeSemana: (diaSemana === 'Sábado' || diaSemana === 'Domingo'),
        totalClases: clasesConPlan.length,
        clases: clasesConPlan
    };
}

/**
 * Obtiene todas las clases de la semana para el docente (Lunes a Viernes),
 * vinculadas con sus Planificaciones Anuales, Unidades, Semanas, Pools de OAs/Habilidades/Indicadores,
 * Semana Anterior, Evaluaciones agendadas e Hitos UTP vigentes.
 */
async function obtenerPlanificadorSemanalDocente(usuario = {}, fechaStr = '', anio = 2026) {
    let fechaObj;
    if (fechaStr && /^\d{4}-\d{2}-\d{2}$/.test(fechaStr)) {
        fechaObj = new Date(`${fechaStr}T12:00:00`);
    } else {
        fechaObj = new Date();
    }

    const pad = (n) => String(n).padStart(2, '0');
    const formatIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

    // Calcular Lunes y Viernes de la semana consultada
    const dayOfWeek = fechaObj.getDay(); // 0=Dom, 1=Lun, ..., 6=Sab
    const diffToMonday = dayOfWeek === 0 ? -6 : (1 - dayOfWeek);
    const dLunes = new Date(fechaObj);
    dLunes.setDate(fechaObj.getDate() + diffToMonday);

    const dViernes = new Date(dLunes);
    dViernes.setDate(dLunes.getDate() + 4);

    const dSemAnt = new Date(dLunes);
    dSemAnt.setDate(dLunes.getDate() - 7);

    const dSemSig = new Date(dLunes);
    dSemSig.setDate(dLunes.getDate() + 7);

    const fechaLunes = formatIso(dLunes);
    const fechaViernes = formatIso(dViernes);
    const fechaSemanaAnterior = formatIso(dSemAnt);
    const fechaSemanaSiguiente = formatIso(dSemSig);
    const anioNum = dLunes.getFullYear() || parseInt(anio, 10) || 2026;
    const mesNum = dLunes.getMonth() + 1;

    const nombresDias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    const mesesCortos = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const diasSemana = nombresDias.map((nombre, idx) => {
        const d = new Date(dLunes);
        d.setDate(dLunes.getDate() + idx);
        const iso = formatIso(d);
        return {
            nombre,
            diaNumero: idx + 1,
            fecha: iso,
            labelCorto: `${nombre.slice(0, 3)} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`,
            labelLargo: `${nombre} ${d.getDate()} de ${mesesCortos[d.getMonth()]}`
        };
    });

    const userEmail = (usuario.email || '').trim().toLowerCase();
    const userNombre = (usuario.nombre || '').trim();

    // 1. Obtener todos los bloques de horario del docente en la semana
    let bloquesDocente = await queryAll(`
        SELECT curso, asignatura, bloque, dia, profesor
        FROM horarios
        WHERE (anno = ? OR (anno IS NULL AND ? = 2026))
          AND (
            LOWER(profesor) LIKE '%' || LOWER(?) || '%' 
            OR LOWER(?) LIKE '%' || LOWER(profesor) || '%'
            OR LOWER(profesor) LIKE '%' || LOWER(?) || '%'
            OR LOWER(?) LIKE '%' || LOWER(profesor) || '%'
          )
          AND curso IS NOT NULL AND TRIM(curso) != ''
        ORDER BY bloque ASC
    `, [
        anioNum, anioNum,
        userNombre || userEmail, userNombre || userEmail,
        userEmail || userNombre, userEmail || userNombre
    ]);

    const normalizarDiaNombre = (dStr) => {
        const s = (dStr || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (s.startsWith('lun')) return 'Lunes';
        if (s.startsWith('mar')) return 'Martes';
        if (s.startsWith('mie')) return 'Miércoles';
        if (s.startsWith('jue')) return 'Jueves';
        if (s.startsWith('vie')) return 'Viernes';
        return 'Lunes';
    };

    const ordenDiaMap = { 'Lunes': 1, 'Martes': 2, 'Miércoles': 3, 'Jueves': 4, 'Viernes': 5 };

    // 2. Agrupar bloques por Curso + Asignatura y por Día (uniendo bloques contiguos en sesiones de 45 o 90 min)
    const mapaCursosAsig = {};
    bloquesDocente.forEach(b => {
        const cursoClean = (b.curso || '').trim();
        const asigClean = (b.asignatura || '').trim();
        const key = `${cursoClean}___${asigClean}`;
        if (!mapaCursosAsig[key]) {
            mapaCursosAsig[key] = {
                key,
                curso: cursoClean,
                asignatura: asigClean,
                profesor: b.profesor,
                porDia: {}
            };
        }
        const diaNombre = normalizarDiaNombre(b.dia);
        if (!mapaCursosAsig[key].porDia[diaNombre]) {
            mapaCursosAsig[key].porDia[diaNombre] = [];
        }
        const numBloque = parseInt(b.bloque, 10);
        if (!mapaCursosAsig[key].porDia[diaNombre].includes(numBloque)) {
            mapaCursosAsig[key].porDia[diaNombre].push(numBloque);
        }
    });

    // Construir sesiones semanales por cada curso/asignatura
    const listaCursosAsig = Object.values(mapaCursosAsig);
    listaCursosAsig.forEach(grupo => {
        const diasOrdenados = Object.keys(grupo.porDia).sort((a, b) => (ordenDiaMap[a] || 9) - (ordenDiaMap[b] || 9));
        const sesionesHorario = [];
        let numSesion = 1;

        diasOrdenados.forEach(dia => {
            const bloques = grupo.porDia[dia].sort((a, b) => a - b);
            const diaInfo = diasSemana.find(d => d.nombre === dia) || diasSemana[0];
            let i = 0;
            while (i < bloques.length) {
                const b1 = bloques[i];
                if (i + 1 < bloques.length && bloques[i + 1] === b1 + 1) {
                    const b2 = bloques[i + 1];
                    const info1 = HORARIOS_BLOQUES_OFICIALES[b1] || { inicio: '08:00', fin: '08:45' };
                    const info2 = HORARIOS_BLOQUES_OFICIALES[b2] || { inicio: '08:45', fin: '09:30' };
                    sesionesHorario.push({
                        numero: numSesion++,
                        dia,
                        diaOrden: ordenDiaMap[dia] || 1,
                        fecha: diaInfo.fecha,
                        bloques: [b1, b2],
                        bloquesTexto: `Bloques ${b1} y ${b2}`,
                        horaInicio: info1.inicio,
                        horaFin: info2.fin,
                        horarioTexto: `${info1.inicio} - ${info2.fin}`,
                        duracion: 90,
                        label: `Clase ${numSesion - 1} (${dia} - 90 min)`
                    });
                    i += 2;
                } else {
                    const info = HORARIOS_BLOQUES_OFICIALES[b1] || { inicio: '08:00', fin: '08:45' };
                    sesionesHorario.push({
                        numero: numSesion++,
                        dia,
                        diaOrden: ordenDiaMap[dia] || 1,
                        fecha: diaInfo.fecha,
                        bloques: [b1],
                        bloquesTexto: `Bloque ${b1}`,
                        horaInicio: info.inicio,
                        horaFin: info.fin,
                        horarioTexto: `${info.inicio} - ${info.fin}`,
                        duracion: 45,
                        label: `Clase ${numSesion - 1} (${dia} - 45 min)`
                    });
                    i += 1;
                }
            }
        });

        grupo.sesionesHorario = sesionesHorario;
    });

    // 2b. Si no existen bloques en horarios para un curso/asignatura del docente, usar carga_docente_detalle (solo cantidad de clases, sin día fijo)
    try {
        const cargaAll = await cargaDocenteService.obtenerCargaDocenteResumenPorEmail(anioNum);
        const misDetalles = cargaAll.detalles.filter(d => cargaDocenteService.coincideFilaCargaConDocente(d, userEmail, userNombre));
        misDetalles.forEach(d => {
            const cClean = (d.curso || '').trim();
            const aClean = (d.asignatura || '').trim();
            const normKey = `${normalizar(cClean)}___${normalizar(aClean)}`;
            const yaExiste = listaCursosAsig.find(g => `${normalizar(g.curso)}___${normalizar(g.asignatura)}` === normKey);
            const cantClases = Math.max(1, parseInt(d.clases_semanales, 10) || 1);
            if (!yaExiste) {
                const sesionesSinDia = [];
                for (let k = 1; k <= cantClases; k++) {
                    sesionesSinDia.push({
                        numero: k,
                        dia: '',
                        diaOrden: 99,
                        fecha: '',
                        bloques: [],
                        bloquesTexto: 'Carga docente',
                        horaInicio: '',
                        horaFin: '',
                        horarioTexto: 'Sin día en horario',
                        duracion: 90,
                        label: `Clase ${k}`
                    });
                }
                listaCursosAsig.push({
                    key: `${cClean}___${aClean}`,
                    curso: cClean,
                    asignatura: aClean,
                    profesor: d.docente_nombre || userNombre,
                    porDia: {},
                    sesionesHorario: sesionesSinDia
                });
            } else if (yaExiste.sesionesHorario.length < cantClases) {
                for (let k = yaExiste.sesionesHorario.length + 1; k <= cantClases; k++) {
                    yaExiste.sesionesHorario.push({
                        numero: k,
                        dia: '',
                        diaOrden: 99,
                        fecha: '',
                        bloques: [],
                        bloquesTexto: 'Carga docente',
                        horaInicio: '',
                        horaFin: '',
                        horarioTexto: 'Sin día en horario',
                        duracion: 90,
                        label: `Clase ${k}`
                    });
                }
            }
        });
    } catch (e) {}

    // 2c. Reemplazos activos donde este docente reemplaza a un titular
    try {
        const reemplazosActivos = await cargaDocenteService.obtenerReemplazosActivosAnno(anioNum);
        const misReemplazos = reemplazosActivos.filter(r =>
            cargaDocenteService.coincideFilaCargaConDocente(
                { docente_email: r.reemplazante_email, docente_nombre: r.reemplazante_nombre, docente_norm: r.reemplazante_norm },
                userEmail,
                userNombre
            )
        );
        if (misReemplazos.length > 0) {
            const cargaAll = await cargaDocenteService.obtenerCargaDocenteResumenPorEmail(anioNum);
            const allHorariosAnio = await queryAll(
                `SELECT curso, asignatura, bloque, dia, profesor FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026)) AND curso IS NOT NULL AND TRIM(curso) != '' ORDER BY bloque ASC`,
                [anioNum, anioNum]
            );
            for (const r of misReemplazos) {
                const bloquesTitular = allHorariosAnio.filter(b => cargaDocenteService.coincideFilaCargaConDocente({ docente_nombre: b.profesor, docente_email: '', docente_norm: '' }, r.titular_email, r.titular_nombre));
                const mapaTit = {};
                bloquesTitular.forEach(b => {
                    const cClean = (b.curso || '').trim();
                    const aClean = (b.asignatura || '').trim();
                    const kNorm = `${normalizar(cClean)}___${normalizar(aClean)}`;
                    if (listaCursosAsig.some(g => `${normalizar(g.curso)}___${normalizar(g.asignatura)}` === kNorm)) return;
                    if (!mapaTit[kNorm]) mapaTit[kNorm] = { key: `${cClean}___${aClean}`, curso: cClean, asignatura: aClean, profesor: r.titular_nombre, porDia: {}, esReemplazo: true, reemplazandoA: r.titular_nombre };
                    const diaNom = normalizarDiaNombre(b.dia);
                    if (!mapaTit[kNorm].porDia[diaNom]) mapaTit[kNorm].porDia[diaNom] = [];
                    const nb = parseInt(b.bloque, 10);
                    if (!mapaTit[kNorm].porDia[diaNom].includes(nb)) mapaTit[kNorm].porDia[diaNom].push(nb);
                });
                Object.values(mapaTit).forEach(grupo => {
                    const diasOrd = Object.keys(grupo.porDia).sort((a, b) => (ordenDiaMap[a] || 9) - (ordenDiaMap[b] || 9));
                    const sesionesH = [];
                    let ns = 1;
                    diasOrd.forEach(dia => {
                        const bls = grupo.porDia[dia].sort((a, b) => a - b);
                        const dInfo = diasSemana.find(d => d.nombre === dia) || diasSemana[0];
                        let i = 0;
                        while (i < bls.length) {
                            const b1 = bls[i];
                            if (i + 1 < bls.length && bls[i + 1] === b1 + 1) {
                                const b2 = bls[i + 1];
                                const i1 = HORARIOS_BLOQUES_OFICIALES[b1] || { inicio: '08:00', fin: '08:45' };
                                const i2 = HORARIOS_BLOQUES_OFICIALES[b2] || { inicio: '08:45', fin: '09:30' };
                                sesionesH.push({ numero: ns++, dia, diaOrden: ordenDiaMap[dia] || 1, fecha: dInfo.fecha, bloques: [b1, b2], bloquesTexto: `Bloques ${b1} y ${b2}`, horaInicio: i1.inicio, horaFin: i2.fin, horarioTexto: `${i1.inicio} - ${i2.fin}`, duracion: 90, label: `Clase ${ns - 1} (${dia} - 90 min)` });
                                i += 2;
                            } else {
                                const info = HORARIOS_BLOQUES_OFICIALES[b1] || { inicio: '08:00', fin: '08:45' };
                                sesionesH.push({ numero: ns++, dia, diaOrden: ordenDiaMap[dia] || 1, fecha: dInfo.fecha, bloques: [b1], bloquesTexto: `Bloque ${b1}`, horaInicio: info.inicio, horaFin: info.fin, horarioTexto: `${info.inicio} - ${info.fin}`, duracion: 45, label: `Clase ${ns - 1} (${dia} - 45 min)` });
                                i += 1;
                            }
                        }
                    });
                    grupo.sesionesHorario = sesionesH;
                    listaCursosAsig.push(grupo);
                });

                cargaAll.detalles
                    .filter(d => cargaDocenteService.coincideFilaCargaConDocente(d, r.titular_email, r.titular_nombre))
                    .forEach(d => {
                        const cClean = (d.curso || '').trim();
                        const aClean = (d.asignatura || '').trim();
                        const normKey = `${normalizar(cClean)}___${normalizar(aClean)}`;
                        const cantClases = Math.max(1, parseInt(d.clases_semanales, 10) || 1);
                        if (!listaCursosAsig.some(g => `${normalizar(g.curso)}___${normalizar(g.asignatura)}` === normKey)) {
                            const sArr = [];
                            for (let k = 1; k <= cantClases; k++) {
                                sArr.push({ numero: k, dia: '', diaOrden: 99, fecha: '', bloques: [], bloquesTexto: 'Carga docente', horaInicio: '', horaFin: '', horarioTexto: 'Sin día en horario', duracion: 90, label: `Clase ${k}` });
                            }
                            listaCursosAsig.push({ key: `${cClean}___${aClean}`, curso: cClean, asignatura: aClean, profesor: r.titular_nombre, porDia: {}, sesionesHorario: sArr, esReemplazo: true, reemplazandoA: r.titular_nombre });
                        }
                    });
            }
        }
    } catch (e) {}

    // 3. Cargar planificaciones del año para vincular
    const planesAnio = await queryAll(`
        SELECT p.id, p.titulo, p.curso, p.cursos_vinculados, p.asignatura, p.anio,
               p.docente_responsable, p.docentes_colaboradores
        FROM planificaciones p
        WHERE (p.anio = ? OR p.anio = 2026)
    `, [anioNum]);

    const cursosPlanificador = [];

    for (const grupo of listaCursosAsig) {
        const nivelC = inferirNivelDesdeCurso(grupo.curso);

        // Evaluaciones de la semana para este curso
        let evaluacionesSemana = [];
        try {
            evaluacionesSemana = await queryAll(`
                SELECT id, fecha, curso, asignatura, tipo, detalles, profesor_nombre
                FROM evaluaciones
                WHERE LOWER(TRIM(curso)) = LOWER(TRIM(?))
                  AND fecha >= ? AND fecha <= ?
                ORDER BY fecha ASC
            `, [grupo.curso, fechaLunes, fechaViernes]);
        } catch (errEv) {
            evaluacionesSemana = [];
        }

        // Hitos UTP vigentes en esta semana para este curso y asignatura
        let hitosSemana = [];
        try {
            const todosHitosCurso = await obtenerHitosParaPlan(anioNum, grupo.curso, grupo.asignatura);
            hitosSemana = (todosHitosCurso || []).filter(h => {
                if (!h.fecha_inicio || !h.fecha_fin) return false;
                return !(h.fecha_fin < fechaLunes || h.fecha_inicio > fechaViernes);
            });
        } catch (errH) {
            hitosSemana = [];
        }

        // Buscar planificación coincidente (primero curso exacto o vinculado + docente, luego nivel + asignatura)
        const coincideCursoExactoOVinculado = (p) => {
            if (normalizar(p.curso) === normalizar(grupo.curso)) return true;
            try {
                const vinc = JSON.parse(p.cursos_vinculados || '[]');
                if (Array.isArray(vinc) && vinc.some(cv => normalizar(cv) === normalizar(grupo.curso))) return true;
            } catch (e) {}
            return false;
        };

        const coincideDocente = (p) => {
            const resp = (p.docente_responsable || '').toLowerCase();
            const colab = (p.docentes_colaboradores || '').toLowerCase();
            return (userEmail && (resp.includes(userEmail) || colab.includes(userEmail))) ||
                   (userNombre && (resp.includes(userNombre.toLowerCase()) || colab.includes(userNombre.toLowerCase())));
        };

        let planMatch = planesAnio.find(p =>
            coincideDocente(p) &&
            coincideCursoExactoOVinculado(p) &&
            matchAsignaturaCurricular(p.asignatura, grupo.asignatura, nivelC)
        );

        if (!planMatch) {
            planMatch = planesAnio.find(p =>
                coincideDocente(p) &&
                matchNivelCurricular(inferirNivelDesdeCurso(p.curso), nivelC) &&
                matchAsignaturaCurricular(p.asignatura, grupo.asignatura, nivelC)
            );
        }

        if (!planMatch) {
            planMatch = planesAnio.find(p =>
                coincideCursoExactoOVinculado(p) &&
                matchAsignaturaCurricular(p.asignatura, grupo.asignatura, nivelC)
            );
        }

        if (!planMatch) {
            cursosPlanificador.push({
                key: grupo.key,
                curso: grupo.curso,
                asignatura: grupo.asignatura,
                profesor: grupo.profesor,
                esReemplazo: Boolean(grupo.esReemplazo),
                reemplazandoA: grupo.reemplazandoA || '',
                tienePlan: false,
                evaluacionesSemana,
                hitosSemana,
                sesiones: grupo.sesionesHorario.map(sh => ({
                    ...sh,
                    tienePlan: false
                }))
            });
            continue;
        }

        // Obtener detalle completo del plan
        const planDet = await obtenerPlanificacionDetalle(planMatch.id);
        const unidades = Array.isArray(planDet.unidades) ? planDet.unidades : [];

        if (unidades.length === 0) {
            cursosPlanificador.push({
                key: grupo.key,
                curso: grupo.curso,
                asignatura: grupo.asignatura,
                profesor: grupo.profesor,
                esReemplazo: Boolean(grupo.esReemplazo),
                reemplazandoA: grupo.reemplazandoA || '',
                tienePlan: false,
                planId: planDet.id,
                planSinUnidades: true,
                evaluacionesSemana,
                hitosSemana,
                sesiones: grupo.sesionesHorario.map(sh => ({
                    ...sh,
                    tienePlan: false
                }))
            });
            continue;
        }

        // Localizar Unidad y Semana correspondiente al rango [fechaLunes, fechaViernes]
        let uIdx = unidades.findIndex(u =>
            Array.isArray(u.desglose_semanal) &&
            u.desglose_semanal.some(s => s.fecha_inicio && s.fecha_fin && !(s.fecha_fin < fechaLunes || s.fecha_inicio > fechaViernes))
        );

        if (uIdx < 0) {
            uIdx = unidades.findIndex(u =>
                u.fecha_inicio && u.fecha_fin && !(u.fecha_fin < fechaLunes || u.fecha_inicio > fechaViernes)
            );
        }

        if (uIdx < 0) {
            const esSegundoSem = (mesNum >= 7);
            uIdx = unidades.findIndex(u => esSegundoSem ? Number(u.semestre) === 2 : Number(u.semestre) === 1);
            if (uIdx < 0) uIdx = 0;
        }

        const unidadActiva = unidades[uIdx];
        if (!Array.isArray(unidadActiva.desglose_semanal) || unidadActiva.desglose_semanal.length === 0) {
            unidadActiva.desglose_semanal = [{
                semana: 1,
                fecha_inicio: fechaLunes,
                fecha_fin: fechaViernes,
                tema: '',
                oas_semana: [],
                actividades_formativas: '',
                recursos: '',
                dua_adecuaciones: '',
                tags: [],
                dividir_clases: true,
                clases: []
            }];
        }

        let sIdx = unidadActiva.desglose_semanal.findIndex(s =>
            s.fecha_inicio && s.fecha_fin && !(s.fecha_fin < fechaLunes || s.fecha_inicio > fechaViernes)
        );
        if (sIdx < 0) sIdx = 0;

        const semanaActiva = unidadActiva.desglose_semanal[sIdx];

        // Buscar semana inmediatamente anterior para el botón "Continuar de la semana anterior"
        let semanaAnterior = null;
        if (sIdx > 0) {
            semanaAnterior = unidadActiva.desglose_semanal[sIdx - 1];
        } else if (uIdx > 0 && Array.isArray(unidades[uIdx - 1].desglose_semanal) && unidades[uIdx - 1].desglose_semanal.length > 0) {
            const desgloseAnt = unidades[uIdx - 1].desglose_semanal;
            semanaAnterior = desgloseAnt[desgloseAnt.length - 1];
        }

        // Construir Pool de OAs de la Unidad enriquecidos con descripción e indicadores_sugeridos
        const catalogoOAs = Array.isArray(planDet.oas_disponibles) ? planDet.oas_disponibles : [];
        const oasSelRaw = Array.isArray(unidadActiva.oas_seleccionados) ? unidadActiva.oas_seleccionados : [];
        const oasUnidad = oasSelRaw.map(o => {
            const cod = (typeof o === 'object' ? o.codigo : String(o)).trim();
            const delCat = catalogoOAs.find(c => c.codigo && c.codigo.trim().toUpperCase() === cod.toUpperCase());
            return {
                codigo: cod,
                categoria: (typeof o === 'object' && o.categoria) ? o.categoria : (delCat?.categoria || 'Basal'),
                descripcion: (typeof o === 'object' && o.descripcion) ? o.descripcion : (delCat?.descripcion || ''),
                indicadores_sugeridos: (delCat && Array.isArray(delCat.indicadores_sugeridos))
                    ? delCat.indicadores_sugeridos
                    : ((typeof o === 'object' && Array.isArray(o.indicadores_sugeridos)) ? o.indicadores_sugeridos : [])
            };
        });

        // OAs asignados a la semana actual
        const oasSemanaSet = new Set();
        if (Array.isArray(semanaActiva.oas_semana)) {
            semanaActiva.oas_semana.forEach(c => { if (c) oasSemanaSet.add(String(c).trim()); });
        }
        if (oasSemanaSet.size === 0 && semanaActiva.actividades_formativas) {
            const matches = String(semanaActiva.actividades_formativas).match(/OA\s*\d+/gi) || [];
            matches.forEach(m => oasSemanaSet.add(m.trim().toUpperCase()));
        }
        const oasSemana = Array.from(oasSemanaSet);

        // Pool de Habilidades filtrado por los OAs de la semana/unidad (con respaldo a habilidades escritas manualmente en la unidad)
        const poolHabilidades = [];
        const habVistos = new Set();
        const codsFiltroHab = new Set((oasSemana.length > 0 ? oasSemana : oasUnidad.map(o => o.codigo)).map(c => String(c).trim().toUpperCase()));

        // 1. Primero habilidades oficiales asociadas directamente a los OAs seleccionados en la semana/unidad
        oasUnidad.forEach(oa => {
            if (codsFiltroHab.size > 0 && !codsFiltroHab.has(String(oa.codigo).trim().toUpperCase())) return;
            if (Array.isArray(oa.habilidades_sugeridas)) {
                oa.habilidades_sugeridas.forEach(h => {
                    if (!h || !h.nombre) return;
                    const label = h.nombre.trim();
                    const fullText = h.descripcion ? `${label}: ${h.descripcion.trim()}` : label;
                    const k = label.toLowerCase();
                    if (!habVistos.has(k)) {
                        habVistos.add(k);
                        poolHabilidades.push({ label, fullText, oaCodigo: oa.codigo });
                    }
                });
            }
        });

        // 2. Añadir habilidades personalizadas escritas manualmente en la unidad (si no son otras OAH no asignadas a los OAs de esta semana)
        const nombresCatalogoPlan = new Set(
            ((planDet.plan_curricular && Array.isArray(planDet.plan_curricular.habilidades_sugeridas)) ? planDet.plan_curricular.habilidades_sugeridas : [])
                .map(h => (h && h.nombre ? h.nombre.trim().toLowerCase() : ''))
                .filter(Boolean)
        );
        if (unidadActiva.habilidades && typeof unidadActiva.habilidades === 'string' && unidadActiva.habilidades.trim()) {
            unidadActiva.habilidades.split(/\r?\n/).map(l => l.replace(/^[•\-\*]\s*/, '').trim()).filter(Boolean).forEach(linea => {
                const idxDosPuntos = linea.indexOf(':');
                let label = linea;
                if (idxDosPuntos > 0 && idxDosPuntos < 80) {
                    label = linea.slice(0, idxDosPuntos).trim();
                } else if (linea.length > 65) {
                    label = linea.slice(0, 62).trim() + '...';
                }
                const k = label.toLowerCase();
                // Si ya cargamos habilidades filtradas por los OAs de la semana, evitar reinyectar otras habilidades oficiales del catálogo que no pertenecen a esos OAs
                if (poolHabilidades.length > 0 && nombresCatalogoPlan.has(k)) return;
                if (!habVistos.has(k)) {
                    habVistos.add(k);
                    poolHabilidades.push({ label, fullText: linea });
                }
            });
        }

        // 3. Respaldo al catálogo del plan solo si aún no hay OAs ni habilidades en la unidad
        if (poolHabilidades.length === 0 && planDet.plan_curricular && Array.isArray(planDet.plan_curricular.habilidades_sugeridas)) {
            planDet.plan_curricular.habilidades_sugeridas.forEach(h => {
                if (!h || !h.nombre) return;
                const label = h.nombre.trim();
                const fullText = h.descripcion ? `${label}: ${h.descripcion.trim()}` : label;
                const k = label.toLowerCase();
                if (!habVistos.has(k)) {
                    habVistos.add(k);
                    poolHabilidades.push({ label, fullText });
                }
            });
        }

        // Pool de Indicadores de la Unidad (con su código de OA para filtrado reactivo en el cliente)
        const poolIndicadoresUnidad = [];
        const indVistos = new Set();
        if (unidadActiva.indicadores_evaluacion && typeof unidadActiva.indicadores_evaluacion === 'string' && unidadActiva.indicadores_evaluacion.trim()) {
            unidadActiva.indicadores_evaluacion.split(/\r?\n/).map(l => l.replace(/^[•\-\*]\s*/, '').trim()).filter(Boolean).forEach(linea => {
                const m = linea.match(/^\[([^\]]+)\]\s*(.*)$/);
                const oaCodigo = m ? m[1].trim().toUpperCase() : 'UNIDAD';
                const k = linea.toLowerCase();
                if (!indVistos.has(k)) {
                    indVistos.add(k);
                    poolIndicadoresUnidad.push({ oaCodigo, texto: linea });
                }
            });
        }
        oasUnidad.forEach(oa => {
            if (Array.isArray(oa.indicadores_sugeridos)) {
                oa.indicadores_sugeridos.forEach(ind => {
                    const texto = `[${oa.codigo}] ${String(ind).trim()}`;
                    const k = texto.toLowerCase();
                    if (!indVistos.has(k)) {
                        indVistos.add(k);
                        poolIndicadoresUnidad.push({ oaCodigo: oa.codigo.trim().toUpperCase(), texto });
                    }
                });
            }
        });

        // Resolver cursos vinculados al plan
        let vincsArr = [];
        try { vincsArr = JSON.parse(planDet.cursos_vinculados || '[]'); } catch (e) { vincsArr = []; }
        const todosCursosPlan = [planDet.curso, ...vincsArr];
        const cursosVinculados = todosCursosPlan.filter(c => normalizar(c) !== normalizar(grupo.curso));

        // Emparejar las sesiones del horario con semanaActiva.clases (soportando clases_por_curso)
        const grupoCursoNorm = (grupo.curso || '').trim().toUpperCase();
        let clasesGuardadas = [];
        if (semanaActiva.clases_por_curso && Array.isArray(semanaActiva.clases_por_curso[grupoCursoNorm])) {
            clasesGuardadas = semanaActiva.clases_por_curso[grupoCursoNorm];
        } else if (Array.isArray(semanaActiva.clases)) {
            const deEsteCurso = semanaActiva.clases.filter(cl => (cl.curso || '').trim().toUpperCase() === grupoCursoNorm);
            if (deEsteCurso.length > 0) {
                clasesGuardadas = deEsteCurso;
            } else {
                clasesGuardadas = semanaActiva.clases;
            }
        }

        // Buscar clases de la semana inmediatamente anterior para este curso
        let clasesSemanaAnterior = [];
        if (semanaAnterior) {
            if (semanaAnterior.clases_por_curso && Array.isArray(semanaAnterior.clases_por_curso[grupoCursoNorm])) {
                clasesSemanaAnterior = semanaAnterior.clases_por_curso[grupoCursoNorm];
            } else if (Array.isArray(semanaAnterior.clases)) {
                const deEsteAnt = semanaAnterior.clases.filter(cl => (cl.curso || '').trim().toUpperCase() === grupoCursoNorm);
                clasesSemanaAnterior = (deEsteAnt.length > 0) ? deEsteAnt : semanaAnterior.clases;
            }
        }
        const oasSemanaAnterior = (semanaAnterior && Array.isArray(semanaAnterior.oas_semana)) ? semanaAnterior.oas_semana : [];

        // Obtener clases planificadas en cursos vinculados para esta semana (para permitir copiar clases entre paralelos)
        const clasesCursosVinculados = [];
        for (const cVinc of cursosVinculados) {
            const cVincNorm = cVinc.trim().toUpperCase();
            let clasesVinc = [];
            if (semanaActiva.clases_por_curso && Array.isArray(semanaActiva.clases_por_curso[cVincNorm])) {
                clasesVinc = semanaActiva.clases_por_curso[cVincNorm];
            } else if (Array.isArray(semanaActiva.clases)) {
                const deVinc = semanaActiva.clases.filter(cl => (cl.curso || '').trim().toUpperCase() === cVincNorm);
                if (deVinc.length > 0) {
                    clasesVinc = deVinc;
                } else if (normalizar(cVinc) === normalizar(planDet.curso)) {
                    clasesVinc = semanaActiva.clases;
                }
            }

            // También buscar en otros planes del año si cVinc tuviera su propia planificación
            if (clasesVinc.length === 0) {
                const otroPlanVinc = planesAnio.find(p => p.id !== planDet.id && normalizar(p.curso) === normalizar(cVinc) && matchAsignaturaCurricular(p.asignatura, grupo.asignatura, nivelC));
                if (otroPlanVinc) {
                    try {
                        const otroDet = await obtenerPlanificacionDetalle(otroPlanVinc.id);
                        if (otroDet && Array.isArray(otroDet.unidades) && otroDet.unidades[uIdx]) {
                            const otraSem = (otroDet.unidades[uIdx].desglose_semanal || [])[sIdx];
                            if (otraSem && Array.isArray(otraSem.clases)) {
                                clasesVinc = otraSem.clases;
                            }
                        }
                    } catch(e) {}
                }
            }

            clasesVinc.forEach((cl, i) => {
                const tieneContenido = (cl.actividades && cl.actividades.trim()) ||
                                       (Array.isArray(cl.oas_tags) && cl.oas_tags.length > 0) ||
                                       (Array.isArray(cl.indicadores_tags) && cl.indicadores_tags.length > 0) ||
                                       (Array.isArray(cl.recursos_tags) && cl.recursos_tags.length > 0) ||
                                       (Array.isArray(cl.dua_tags) && cl.dua_tags.length > 0) ||
                                       (cl.recursos && cl.recursos.trim()) ||
                                       (cl.dua && cl.dua.trim());
                if (tieneContenido) {
                    clasesCursosVinculados.push({
                        curso: cVinc,
                        numero: cl.numero || (i + 1),
                        dia: cl.dia || '',
                        label: cl.label || `Clase ${cl.numero || (i + 1)}${cl.dia ? ' (' + cl.dia + ')' : ''}`,
                        actividades: cl.actividades || '',
                        oas_tags: Array.isArray(cl.oas_tags) ? cl.oas_tags : [],
                        habilidades_tags: Array.isArray(cl.habilidades_tags) ? cl.habilidades_tags : [],
                        indicadores_tags: Array.isArray(cl.indicadores_tags) ? cl.indicadores_tags : [],
                        recursos_tags: Array.isArray(cl.recursos_tags) ? cl.recursos_tags : [],
                        dua_tags: Array.isArray(cl.dua_tags) ? cl.dua_tags : [],
                        recursos: cl.recursos || '',
                        dua: cl.dua || ''
                    });
                }
            });
        }

        const { poolRecursos, poolDua } = construirPoolsRecursosYDua(unidadActiva, semanaActiva, sIdx);

        const sesionesVinculadas = grupo.sesionesHorario.map((sh, idx) => {
            const diaNorm = sh.dia.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            let cMatch = clasesGuardadas.find(cg => {
                const cgDia = (cg.dia || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                return cgDia === diaNorm && Number(cg.numero) === sh.numero;
            });
            if (!cMatch) {
                cMatch = clasesGuardadas.find(cg => {
                    const cgDia = (cg.dia || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                    const cgLab = (cg.label || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                    return (cgDia && cgDia.includes(diaNorm)) || (cgLab && cgLab.includes(diaNorm));
                });
            }
            if (!cMatch) {
                cMatch = clasesGuardadas[idx] || null;
            }

            // Buscar clase homóloga de la semana anterior
            let cAntMatch = clasesSemanaAnterior.find(ca => {
                const caDia = (ca.dia || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                return (caDia && caDia.includes(diaNorm)) || Number(ca.numero) === sh.numero;
            }) || clasesSemanaAnterior[idx] || null;

            const datosSemanaAnterior = semanaAnterior ? {
                semanaNumero: semanaAnterior.semana || (sIdx),
                oas_tags: (cAntMatch && Array.isArray(cAntMatch.oas_tags) && cAntMatch.oas_tags.length > 0)
                    ? cAntMatch.oas_tags
                    : oasSemanaAnterior,
                habilidades_tags: (cAntMatch && Array.isArray(cAntMatch.habilidades_tags)) ? cAntMatch.habilidades_tags : [],
                indicadores_tags: (cAntMatch && Array.isArray(cAntMatch.indicadores_tags)) ? cAntMatch.indicadores_tags : [],
                recursos_tags: (cAntMatch && Array.isArray(cAntMatch.recursos_tags)) ? cAntMatch.recursos_tags : [],
                dua_tags: (cAntMatch && Array.isArray(cAntMatch.dua_tags)) ? cAntMatch.dua_tags : [],
                actividades: (cAntMatch && cAntMatch.actividades) ? cAntMatch.actividades : (semanaAnterior.actividades || ''),
                recursos: (cAntMatch && cAntMatch.recursos) ? cAntMatch.recursos : (semanaAnterior.recursos || ''),
                dua: (cAntMatch && cAntMatch.dua) ? cAntMatch.dua : (semanaAnterior.dua_adecuaciones || '')
            } : null;

            const infoClasePlan = calcularEtiquetaClaseUnidad(
                unidadActiva,
                sIdx,
                idx,
                sh,
                planDet.modo_numeracion_clases || 'semanal'
            );

            return {
                ...sh,
                numero: infoClasePlan.numero,
                label: infoClasePlan.label,
                claseIndex: idx,
                tienePlan: true,
                oas_tags: (cMatch && Array.isArray(cMatch.oas_tags)) ? cMatch.oas_tags : [...oasSemana],
                habilidades_tags: (cMatch && Array.isArray(cMatch.habilidades_tags)) ? cMatch.habilidades_tags : [],
                indicadores_tags: (cMatch && Array.isArray(cMatch.indicadores_tags)) ? cMatch.indicadores_tags : [],
                recursos_tags: (cMatch && Array.isArray(cMatch.recursos_tags)) ? cMatch.recursos_tags : [],
                dua_tags: (cMatch && Array.isArray(cMatch.dua_tags)) ? cMatch.dua_tags : [],
                actividades: (cMatch && typeof cMatch.actividades === 'string') ? cMatch.actividades : '',
                recursos: (cMatch && typeof cMatch.recursos === 'string') ? cMatch.recursos : '',
                dua: (cMatch && typeof cMatch.dua === 'string') ? cMatch.dua : '',
                semanaAnterior: datosSemanaAnterior,
                clasesVinculadas: clasesCursosVinculados,
                claseVinculadaSugerida: clasesCursosVinculados.find(cv => cv.numero === sh.numero) ||
                                        clasesCursosVinculados[idx] ||
                                        (clasesCursosVinculados.length === 1 ? clasesCursosVinculados[0] : null)
            };
        });

        cursosPlanificador.push({
            key: grupo.key,
            curso: grupo.curso,
            asignatura: grupo.asignatura,
            profesor: grupo.profesor,
            esReemplazo: Boolean(grupo.esReemplazo),
            reemplazandoA: grupo.reemplazandoA || '',
            tienePlan: true,
            planId: planDet.id,
            planTitulo: planDet.titulo,
            modoNumeracionClases: planDet.modo_numeracion_clases || 'semanal',
            unidadId: unidadActiva.id,
            unidadIndex: uIdx,
            unidadNumero: unidadActiva.numero_unidad,
            unidadNombre: unidadActiva.nombre_unidad,
            unidadActitudes: unidadActiva.actitudes || '',
            semanaIndex: sIdx,
            semanaNumero: semanaActiva.semana || (sIdx + 1),
            semanaFechaInicio: semanaActiva.fecha_inicio || fechaLunes,
            semanaFechaFin: semanaActiva.fecha_fin || fechaViernes,
            semanaTema: semanaActiva.tema || '',
            oasSemana,
            oasUnidad,
            poolHabilidades,
            poolIndicadoresUnidad,
            poolRecursos,
            poolDua,
            evaluacionesSemana,
            hitosSemana,
            cursosVinculados,
            esCursoVinculado: normalizar(planDet.curso) !== normalizar(grupo.curso),
            cursoPrincipalPlan: planDet.curso,
            clasesCursosVinculados,
            sesiones: sesionesVinculadas
        });
    }

    return {
        anio: anioNum,
        fechaLunes,
        fechaViernes,
        fechaSemanaAnterior,
        fechaSemanaSiguiente,
        diasSemana,
        cursos: cursosPlanificador
    };
}

/**
 * Guarda los cambios de una semana/sesiones desde el modal "Planificar mis clases para esta semana"
 * sincronizándolos directamente en planificaciones_unidades.desglose_semanal
 */
async function guardarSesionPlanificadorSemanal(usuario = {}, payload = {}) {
    const { planId, unidadId, semanaIndex, oas_semana, sesiones, curso } = payload;
    if (!planId || !unidadId) {
        throw new Error('Faltan identificadores de planificación o unidad (planId, unidadId).');
    }

    const rowUnidad = await queryGet(`
        SELECT id, planificacion_id, desglose_semanal
        FROM planificaciones_unidades
        WHERE id = ? AND planificacion_id = ?
    `, [unidadId, planId]);

    if (!rowUnidad) {
        throw new Error('No se encontró la unidad especificada en la planificación.');
    }

    let desglose = [];
    try {
        desglose = JSON.parse(rowUnidad.desglose_semanal || '[]');
    } catch (e) {
        desglose = [];
    }

    const sIdx = (typeof semanaIndex === 'number' && semanaIndex >= 0 && semanaIndex < desglose.length)
        ? semanaIndex
        : 0;

    if (!desglose[sIdx]) {
        desglose[sIdx] = {
            semana: sIdx + 1,
            oas_semana: [],
            dividir_clases: true,
            clases: []
        };
    }

    const sem = desglose[sIdx];
    sem.dividir_clases = true;

    // Sincronizar oas_semana incluyendo cualquier OA asignado en las sesiones individuales
    const oasSet = new Set(Array.isArray(oas_semana) ? oas_semana.map(c => String(c).trim()).filter(Boolean) : (sem.oas_semana || []));
    if (Array.isArray(sesiones)) {
        sesiones.forEach(ses => {
            if (Array.isArray(ses.oas_tags)) {
                ses.oas_tags.forEach(c => {
                    if (c) oasSet.add(String(c).trim());
                });
            }
        });
    }
    sem.oas_semana = Array.from(oasSet);
    sem.actividades_formativas = sem.oas_semana.join(', ');

    sem.clases_por_curso = sem.clases_por_curso || {};
    if (Array.isArray(sesiones)) {
        const cursoNorm = (curso || '').trim().toUpperCase();
        const nuevasClases = sesiones.map((ses, i) => ({
            numero: ses.numero || (i + 1),
            curso: cursoNorm || ses.curso || '',
            dia: ses.dia || '',
            duracion: ses.duracion || 45,
            label: ses.label || `Clase ${ses.numero || (i + 1)}`,
            oas_tags: Array.isArray(ses.oas_tags) ? ses.oas_tags : [],
            habilidades_tags: Array.isArray(ses.habilidades_tags) ? ses.habilidades_tags : [],
            indicadores_tags: Array.isArray(ses.indicadores_tags) ? ses.indicadores_tags : [],
            recursos_tags: Array.isArray(ses.recursos_tags) ? ses.recursos_tags : [],
            dua_tags: Array.isArray(ses.dua_tags) ? ses.dua_tags : [],
            actividades: typeof ses.actividades === 'string' ? ses.actividades : '',
            recursos: typeof ses.recursos === 'string' ? ses.recursos : '',
            dua: typeof ses.dua === 'string' ? ses.dua : ''
        }));

        if (cursoNorm) {
            sem.clases_por_curso[cursoNorm] = nuevasClases;
        }

        let clasesExistentes = Array.isArray(sem.clases) ? sem.clases : [];
        if (cursoNorm) {
            clasesExistentes = clasesExistentes.filter(c => {
                const cCur = (c.curso || '').trim().toUpperCase();
                return cCur && cCur !== cursoNorm;
            });
            sem.clases = [...clasesExistentes, ...nuevasClases];
        } else {
            sem.clases = nuevasClases;
        }
    }

    await queryRun(`
        UPDATE planificaciones_unidades
        SET desglose_semanal = ?
        WHERE id = ? AND planificacion_id = ?
    `, [JSON.stringify(desglose), unidadId, planId]);

    await queryRun(`
        UPDATE planificaciones
        SET actualizado_en = CURRENT_TIMESTAMP
        WHERE id = ?
    `, [planId]);

    return {
        success: true,
        planId,
        unidadId,
        semanaIndex: sIdx,
        oas_semana: sem.oas_semana,
        clases: sem.clases
    };
}

function parseYmdUtc(str) {
    if (!str || typeof str !== 'string') return null;
    const m = str.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    const y = parseInt(m[1], 10);
    const mo = parseInt(m[2], 10);
    const d = parseInt(m[3], 10);
    const dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return dt;
}

function formatYmdUtc(dt) {
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function addDaysUtc(dt, days) {
    return new Date(dt.getTime() + days * 86400000);
}

function ajustarPrimerDiaHabil(dt) {
    const day = dt.getUTCDay();
    if (day === 6) return addDaysUtc(dt, 2); // Sábado -> Lunes
    if (day === 0) return addDaysUtc(dt, 1); // Domingo -> Lunes
    return dt;
}

function estimarSemanasUnidad(u, horasSemanales) {
    let desglose = u.desglose_semanal;
    if (typeof desglose === 'string') {
        try { desglose = JSON.parse(desglose); } catch { desglose = []; }
    }
    if (Array.isArray(desglose) && desglose.length > 0) {
        return desglose.length;
    }
    const horas = Number(u.horas_estimadas) || 0;
    const hrsSem = Number(horasSemanales) > 0 ? Number(horasSemanales) : 4;
    if (horas > 0) {
        return Math.max(1, Math.round(horas / hrsSem));
    }
    return 4;
}

/**
 * Calcula fecha_inicio y fecha_fin continuas (Lunes a Viernes) por semestre
 * manteniendo la duración fija de cada unidad y emitiendo advertencias si
 * alguna unidad excede el término del semestre o del año escolar.
 */
function calcularFechasInteligentesUnidades(unidades, annoConfig, opts = {}) {
    const advertencias = [];
    if (!Array.isArray(unidades) || unidades.length === 0) {
        return { unidadesConFechas: [], advertencias };
    }
    if (!annoConfig || !annoConfig.fecha_inicio) {
        advertencias.push('El año escolar destino no tiene fecha de inicio configurada; las fechas quedaron vacías.');
        return {
            unidadesConFechas: unidades.map(u => ({ ...u, fecha_inicio: null, fecha_fin: null })),
            advertencias
        };
    }

    const horasSemanales = Number(opts.horasSemanales) || 4;
    const etiquetaPlan = opts.etiquetaPlan ? `${opts.etiquetaPlan}: ` : '';

    const fInicioS1 = parseYmdUtc(annoConfig.fecha_inicio);
    const fFinS1 = parseYmdUtc(annoConfig.fecha_termino_primer_semestre);
    const fInicioS2 = parseYmdUtc(annoConfig.fecha_inicio_segundo_semestre)
        || (fFinS1 ? ajustarPrimerDiaHabil(addDaysUtc(fFinS1, 16)) : null);
    const fFinAnio = parseYmdUtc(annoConfig.fecha_fin);

    if (!fInicioS1) {
        advertencias.push(`${etiquetaPlan}Fecha de inicio del año destino inválida (${annoConfig.fecha_inicio}); fechas omitidas.`);
        return {
            unidadesConFechas: unidades.map(u => ({ ...u, fecha_inicio: null, fecha_fin: null })),
            advertencias
        };
    }

    const ordenadas = [...unidades].sort((a, b) => {
        const oa = (Number(a.orden) > 0) ? Number(a.orden) : 999999;
        const ob = (Number(b.orden) > 0) ? Number(b.orden) : 999999;
        if (oa !== ob) return oa - ob;
        const na = Number(a.numero_unidad) || 0;
        const nb = Number(b.numero_unidad) || 0;
        if (na !== nb) return na - nb;
        return (Number(a.id) || 0) - (Number(b.id) || 0);
    });

    const fechasPorRef = new Map();

    const asignarGrupo = (grupo, inicioBase, limiteFin, nombreSemestre) => {
        if (grupo.length === 0) return;
        if (!inicioBase) {
            advertencias.push(`${etiquetaPlan}Sin fecha de inicio para ${nombreSemestre}; unidades quedaron sin fechas.`);
            grupo.forEach(u => fechasPorRef.set(u, { fecha_inicio: null, fecha_fin: null }));
            return;
        }
        let cursor = ajustarPrimerDiaHabil(inicioBase);
        for (const u of grupo) {
            const semanas = estimarSemanasUnidad(u, horasSemanales);
            const inicioUnidad = cursor;
            const diasHastaViernes = 5 - inicioUnidad.getUTCDay();
            const finUnidad = addDaysUtc(inicioUnidad, diasHastaViernes + (semanas - 1) * 7);

            const fIniStr = formatYmdUtc(inicioUnidad);
            const fFinStr = formatYmdUtc(finUnidad);
            fechasPorRef.set(u, { fecha_inicio: fIniStr, fecha_fin: fFinStr });

            if (limiteFin && finUnidad.getTime() > limiteFin.getTime()) {
                const nomU = u.nombre_unidad || `Unidad ${u.numero_unidad}`;
                advertencias.push(`${etiquetaPlan}"${nomU}" (${nombreSemestre}, ${semanas} sem.) termina el ${fFinStr}, superando el límite (${formatYmdUtc(limiteFin)}).`);
            }

            cursor = addDaysUtc(finUnidad, 3);
        }
    };

    const s1 = ordenadas.filter(u => Number(u.semestre) !== 2);
    const s2 = ordenadas.filter(u => Number(u.semestre) === 2);

    asignarGrupo(s1, fInicioS1, fFinS1 || fFinAnio, '1° Semestre');
    asignarGrupo(s2, fInicioS2, fFinAnio, '2° Semestre');

    const unidadesConFechas = ordenadas.map(u => {
        const f = fechasPorRef.get(u) || { fecha_inicio: null, fecha_fin: null };
        return { ...u, fecha_inicio: f.fecha_inicio, fecha_fin: f.fecha_fin };
    });

    return { unidadesConFechas, advertencias };
}

// -------------------------------------------------------------
// EXPORTACIÓN MASIVA XLSX, VACIADO ANUAL Y ASIGNACIÓN MASIVA
// -------------------------------------------------------------
async function exportarPlanificacionesMasivasExcel({ anio = 2026, curso = '', estado = '', soloMias = false, usuario = {} } = {}) {
    const anioNum = parseInt(anio, 10) || 2026;
    const where = ['p.anio = ?'];
    const params = [anioNum];

    if (curso && curso !== 'todos') {
        where.push('(p.curso = ? OR p.cursos_vinculados LIKE ?)');
        params.push(curso, `%"${curso}"%`);
    }
    if (estado && estado !== 'todos') {
        where.push('p.estado = ?');
        params.push(estado);
    }

    const planesRaw = await queryAll(`
        SELECT p.*
        FROM planificaciones p
        WHERE ${where.join(' AND ')}
        ORDER BY p.curso ASC, p.asignatura ASC
    `, params);

    const rolNorm = String((usuario && usuario.rol) || '').toLowerCase().trim();
    const esAdminOCoord = rolNorm.includes('admin') || rolNorm.includes('directiv') || rolNorm.includes('coordinaci');
    const reemplazosActivos = await cargaDocenteService.obtenerReemplazosActivosAnno(anioNum).catch(() => []);
    const uEmail = String((usuario && usuario.email) || '').trim().toLowerCase();
    const uNombre = String((usuario && usuario.nombre) || '').trim();

    let planes = planesRaw;
    if (soloMias || !esAdminOCoord) {
        const titularesQueCubro = reemplazosActivos.filter(r =>
            cargaDocenteService.coincideFilaCargaConDocente(
                { docente_email: r.reemplazante_email, docente_nombre: r.reemplazante_nombre, docente_norm: r.reemplazante_norm },
                uEmail, uNombre
            )
        );
        planes = planesRaw.filter(p => {
            const resp = String(p.docente_responsable || '');
            const esResp = cargaDocenteService.coincideFilaCargaConDocente(
                { docente_email: resp.includes('@') ? resp : '', docente_nombre: resp, docente_norm: '' },
                uEmail, uNombre
            );
            const esCreador = uEmail && String(p.creado_por || '').toLowerCase().trim() === uEmail;
            let colabs = [];
            try { colabs = JSON.parse(p.docentes_colaboradores || '[]'); } catch (e) { colabs = []; }
            const esColab = Array.isArray(colabs) && colabs.some(c => {
                const txt = typeof c === 'string' ? c : (c && (c.email || c.nombre) || '');
                return cargaDocenteService.coincideFilaCargaConDocente(
                    { docente_email: String(txt).includes('@') ? txt : '', docente_nombre: String(txt), docente_norm: '' },
                    uEmail, uNombre
                );
            });
            const esPorReemp = titularesQueCubro.some(r =>
                cargaDocenteService.coincideFilaCargaConDocente(
                    { docente_email: r.titular_email, docente_nombre: r.titular_nombre, docente_norm: r.titular_norm },
                    resp.includes('@') ? resp : '',
                    resp
                )
            );
            return esResp || esCreador || esColab || esPorReemp;
        });
    }

    const planIds = planes.map(p => p.id);
    const unidadesRows = planIds.length > 0
        ? await queryAll(
            `SELECT * FROM planificaciones_unidades WHERE planificacion_id IN (${planIds.map(() => '?').join(',')}) ORDER BY planificacion_id ASC, orden ASC, numero_unidad ASC`,
            planIds
        )
        : [];

    const unidadesPorPlan = new Map();
    unidadesRows.forEach(u => {
        if (!unidadesPorPlan.has(u.planificacion_id)) unidadesPorPlan.set(u.planificacion_id, []);
        unidadesPorPlan.get(u.planificacion_id).push(u);
    });

    const sheetPlanificaciones = [];
    const sheetUnidades = [];
    const sheetSemanas = [];
    const sheetClases = [];

    for (const p of planes) {
        const units = unidadesPorPlan.get(p.id) || [];
        const avance = calcularAvanceSemanalUnidades(units);
        let cobPct = 0;
        try {
            const cob = await calcularCoberturaCurricular({ anio: p.anio, curso: p.curso, asignatura: p.asignatura, planId: p.id });
            cobPct = cob.cobertura_oas_pct || 0;
        } catch (e) {}

        let vincs = [];
        try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
        let colabs = [];
        try { colabs = JSON.parse(p.docentes_colaboradores || '[]'); } catch (e) { colabs = []; }
        const respStr = String(p.docente_responsable || '');
        const reemp = reemplazosActivos.find(r =>
            cargaDocenteService.coincideFilaCargaConDocente(
                { docente_email: r.titular_email, docente_nombre: r.titular_nombre, docente_norm: r.titular_norm },
                respStr.includes('@') ? respStr : '',
                respStr
            )
        );

        sheetPlanificaciones.push({
            id: p.id,
            anio: p.anio,
            curso: p.curso,
            cursos_vinculados: Array.isArray(vincs) ? vincs.join(', ') : '',
            asignatura: p.asignatura,
            titulo: p.titulo,
            docente_responsable: p.docente_responsable || '',
            reemplazo_activo: reemp ? reemp.reemplazante_nombre : '',
            docentes_colaboradores: Array.isArray(colabs) ? colabs.join(', ') : '',
            estado: p.estado || 'En edición',
            visado_por: p.visado_por || '',
            horas_anuales: p.horas_anuales || 0,
            total_unidades: units.length,
            cobertura_oas_pct: cobPct,
            avance_semanal_pct: avance.avance_semanal_pct,
            semanas_completas: avance.semanas_completas,
            total_semanas: avance.total_semanas,
            tema_ok: avance.tema_ok,
            oas_ok: avance.oas_ok,
            dua_ok: avance.dua_ok,
            metas_anuales: p.metas_anuales || '',
            actualizado_en: p.actualizado_en || ''
        });

        for (const u of units) {
            let oasSel = [];
            try { oasSel = JSON.parse(u.oas_seleccionados || '[]'); } catch (e) { oasSel = []; }
            let tagsU = [];
            try { tagsU = JSON.parse(u.tags || '[]'); } catch (e) { tagsU = []; }
            let desglose = [];
            try { desglose = JSON.parse(u.desglose_semanal || '[]'); } catch (e) { desglose = []; }

            sheetUnidades.push({
                planificacion_id: p.id,
                curso: p.curso,
                asignatura: p.asignatura,
                docente_responsable: p.docente_responsable || '',
                numero_unidad: u.numero_unidad,
                tipo_unidad: u.tipo_unidad || 'estandar',
                nombre_unidad: u.nombre_unidad || '',
                semestre: u.semestre || 1,
                fecha_inicio: u.fecha_inicio || '',
                fecha_fin: u.fecha_fin || '',
                horas_estimadas: u.horas_estimadas || 0,
                oas_seleccionados: Array.isArray(oasSel) ? oasSel.map(o => typeof o === 'object' ? o.codigo : o).join(', ') : '',
                habilidades: u.habilidades || '',
                actitudes: u.actitudes || '',
                indicadores_evaluacion: u.indicadores_evaluacion || '',
                instrumentos_evaluacion: u.instrumentos_evaluacion || '',
                tags_dua: Array.isArray(tagsU) ? tagsU.join(', ') : ''
            });

            for (const s of (Array.isArray(desglose) ? desglose : [])) {
                const clases = Array.isArray(s.clases) ? s.clases : [];
                sheetSemanas.push({
                    planificacion_id: p.id,
                    curso: p.curso,
                    asignatura: p.asignatura,
                    docente_responsable: p.docente_responsable || '',
                    numero_unidad: u.numero_unidad,
                    semana: s.semana || '',
                    fecha_inicio: s.fecha_inicio || '',
                    fecha_fin: s.fecha_fin || '',
                    tema: s.tema || '',
                    oas_semana: Array.isArray(s.oas_semana) ? s.oas_semana.join(', ') : '',
                    recursos: s.recursos || '',
                    dua_tags: Array.isArray(s.tags) ? s.tags.join(', ') : '',
                    dua_adecuaciones: s.dua_adecuaciones || '',
                    dividir_clases: s.dividir_clases ? 'SI' : 'NO',
                    n_clases: clases.length
                });

                clases.forEach((cl, cIdx) => {
                    sheetClases.push({
                        planificacion_id: p.id,
                        curso: p.curso,
                        asignatura: p.asignatura,
                        numero_unidad: u.numero_unidad,
                        semana: s.semana || '',
                        clase_numero: cl.numero || (cIdx + 1),
                        dia: cl.dia || '',
                        duracion: cl.duracion || '',
                        oas_tags: Array.isArray(cl.oas_tags) ? cl.oas_tags.join(', ') : '',
                        habilidades_tags: Array.isArray(cl.habilidades_tags) ? cl.habilidades_tags.map(h => typeof h === 'object' ? (h.label || h.fullText || '') : String(h)).join(', ') : '',
                        indicadores_tags: Array.isArray(cl.indicadores_tags) ? cl.indicadores_tags.join(' | ') : '',
                        actividades: cl.actividades || '',
                        recursos: cl.recursos || '',
                        dua: cl.dua || ''
                    });
                });
            }
        }
    }

    const wb = xlsx.utils.book_new();
    const mkSheet = (arr, emptyMsg) => xlsx.utils.json_to_sheet(arr.length > 0 ? arr : [{ Informacion: emptyMsg }]);
    xlsx.utils.book_append_sheet(wb, mkSheet(sheetPlanificaciones, 'Sin planificaciones para los filtros seleccionados'), 'Planificaciones');
    xlsx.utils.book_append_sheet(wb, mkSheet(sheetUnidades, 'Sin unidades registradas'), 'Unidades');
    xlsx.utils.book_append_sheet(wb, mkSheet(sheetSemanas, 'Sin desglose semanal registrado'), 'Desglose_Semanal');
    xlsx.utils.book_append_sheet(wb, mkSheet(sheetClases, 'Sin sesiones individuales registradas'), 'Sesiones_Clases');

    const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
    const sufijo = soloMias ? 'Mis_Planificaciones' : 'Planificaciones_Hechas';
    return {
        buffer,
        filename: `${sufijo}_${anioNum}.xlsx`,
        total_planificaciones: sheetPlanificaciones.length,
        total_unidades: sheetUnidades.length,
        total_semanas: sheetSemanas.length
    };
}

async function vaciarPlanificacionesAnio(anio, usuario = {}) {
    const anioNum = parseInt(anio, 10);
    if (!anioNum || anioNum < 2000 || anioNum > 2200) {
        throw new Error('Año escolar inválido.');
    }

    const cntPlanes = await queryGet('SELECT COUNT(*) AS c FROM planificaciones WHERE anio = ?', [anioNum]);
    const cntUnidades = await queryGet(
        'SELECT COUNT(*) AS c FROM planificaciones_unidades WHERE planificacion_id IN (SELECT id FROM planificaciones WHERE anio = ?)',
        [anioNum]
    );

    const db = getDb();
    await new Promise((resolve, reject) => {
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');
            db.run('DELETE FROM planificaciones_observaciones WHERE planificacion_id IN (SELECT id FROM planificaciones WHERE anio = ?)', [anioNum]);
            db.run('DELETE FROM planificaciones_versiones WHERE planificacion_id IN (SELECT id FROM planificaciones WHERE anio = ?)', [anioNum]);
            db.run('DELETE FROM planificaciones_unidades WHERE planificacion_id IN (SELECT id FROM planificaciones WHERE anio = ?)', [anioNum]);
            db.run('DELETE FROM planificaciones WHERE anio = ?', [anioNum]);
            db.run('COMMIT', (err) => {
                if (err) db.run('ROLLBACK', () => reject(err));
                else resolve();
            });
        });
    });

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Vaciar Planificaciones Año',
        nivel: 'danger',
        descripcion: `Se vaciaron ${cntPlanes ? cntPlanes.c : 0} planificaciones y ${cntUnidades ? cntUnidades.c : 0} unidades del Año Escolar ${anioNum}.`,
        detalles: { anio: anioNum, planificaciones_eliminadas: cntPlanes ? cntPlanes.c : 0, unidades_eliminadas: cntUnidades ? cntUnidades.c : 0 }
    });

    return {
        success: true,
        anio: anioNum,
        planificaciones_eliminadas: cntPlanes ? cntPlanes.c : 0,
        unidades_eliminadas: cntUnidades ? cntUnidades.c : 0
    };
}

async function obtenerCandidatosAsignacion(anio, origen) {
    const anioNum = parseInt(anio, 10) || 2026;
    if (origen !== 'carga_docente' && origen !== 'horarios') {
        throw new Error("Origen inválido. Use 'carga_docente' o 'horarios'.");
    }

    const candidatosMap = new Map();

    if (origen === 'carga_docente') {
        const rows = await queryAll(
            'SELECT curso, asignatura, docente_nombre, docente_email, clases_semanales FROM carga_docente_detalle WHERE anno = ? ORDER BY curso ASC, asignatura ASC, id ASC',
            [anioNum]
        );
        rows.forEach(r => {
            const cur = String(r.curso || '').trim().toUpperCase();
            const asig = String(r.asignatura || '').trim().toUpperCase();
            if (!cur || !asig) return;
            const k = `${normalizar(cur)}___${normalizar(asig)}`;
            const clases = Math.max(1, parseInt(r.clases_semanales, 10) || 1);
            if (!candidatosMap.has(k)) {
                candidatosMap.set(k, {
                    curso: cur,
                    asignatura: asig,
                    docente_responsable: String(r.docente_nombre || r.docente_email || 'Sin asignar').trim(),
                    docentes_colaboradores: [],
                    horas_anuales: clases * 2 * 38,
                    origen_detalle: `${clases} cl./sem`
                });
            } else {
                const entry = candidatosMap.get(k);
                const nom = String(r.docente_nombre || '').trim();
                if (nom && nom !== entry.docente_responsable && !entry.docentes_colaboradores.includes(nom)) {
                    entry.docentes_colaboradores.push(nom);
                }
            }
        });
    } else {
        const rows = await queryAll(
            `SELECT curso, asignatura, profesor, COUNT(*) AS bloques
             FROM horarios
             WHERE (anno = ? OR (anno IS NULL AND ? = 2026))
               AND curso IS NOT NULL AND TRIM(curso) != ''
               AND asignatura IS NOT NULL AND TRIM(asignatura) != ''
             GROUP BY curso, asignatura, profesor
             ORDER BY curso ASC, asignatura ASC, bloques DESC`,
            [anioNum, anioNum]
        );
        rows.forEach(r => {
            const cur = String(r.curso || '').trim().toUpperCase();
            const asig = String(r.asignatura || '').trim().toUpperCase();
            const k = `${normalizar(cur)}___${normalizar(asig)}`;
            const prof = String(r.profesor || 'Sin asignar').trim();
            const bl = parseInt(r.bloques, 10) || 0;
            if (!candidatosMap.has(k)) {
                candidatosMap.set(k, {
                    curso: cur,
                    asignatura: asig,
                    docente_responsable: prof,
                    docentes_colaboradores: [],
                    bloques_semanales: bl,
                    horas_anuales: bl * 38,
                    origen_detalle: `${bl} bl./sem`
                });
            } else {
                const entry = candidatosMap.get(k);
                entry.bloques_semanales += bl;
                entry.horas_anuales = entry.bloques_semanales * 38;
                entry.origen_detalle = `${entry.bloques_semanales} bl./sem`;
                if (prof && prof !== entry.docente_responsable && !entry.docentes_colaboradores.includes(prof)) {
                    entry.docentes_colaboradores.push(prof);
                }
            }
        });
    }

    const planesExist = await queryAll(`
        SELECT p.id, p.curso, p.asignatura, p.cursos_vinculados, p.docente_responsable, p.horas_anuales,
               p.plan_curricular_id, COALESCE(p.plan_curricular_manual, 0) as plan_curricular_manual,
               cp.nivel as cp_nivel, cp.asignatura as cp_asignatura, cp.tipo as cp_tipo
        FROM planificaciones p
        LEFT JOIN curriculo_planes cp ON cp.id = p.plan_curricular_id
        WHERE p.anio = ?
    `, [anioNum]);
    const planMap = new Map();
    planesExist.forEach(p => {
        planMap.set(`${normalizar(p.curso)}___${normalizar(p.asignatura)}`, p);
        let vincs = [];
        try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
        if (Array.isArray(vincs)) {
            vincs.forEach(cv => planMap.set(`${normalizar(cv)}___${normalizar(p.asignatura)}`, p));
        }
    });

    const lista = Array.from(candidatosMap.values()).sort((a, b) => a.curso.localeCompare(b.curso, 'es') || a.asignatura.localeCompare(b.asignatura, 'es'));
    const resultado = [];
    for (const c of lista) {
        const k = `${normalizar(c.curso)}___${normalizar(c.asignatura)}`;
        const p = planMap.get(k) || null;
        const pcDetectado = await buscarPlanCurricularCoincidente(c.curso, c.asignatura, anioNum);
        const vinculoDesalineado = Boolean(
            p && p.plan_curricular_manual !== 1 &&
            ((p.plan_curricular_id || null) !== (pcDetectado ? pcDetectado.id : null))
        );
        resultado.push({
            ...c,
            ya_existe: Boolean(p),
            planificacion_id: p ? p.id : null,
            docente_actual: p ? (p.docente_responsable || '') : '',
            horas_actuales: p ? (p.horas_anuales || 0) : 0,
            programa_detectado: pcDetectado
                ? { id: pcDetectado.id, nivel: pcDetectado.nivel, asignatura: pcDetectado.asignatura, tipo: pcDetectado.tipo }
                : null,
            programa_actual: (p && p.plan_curricular_id)
                ? { id: p.plan_curricular_id, nivel: p.cp_nivel, asignatura: p.cp_asignatura, tipo: p.cp_tipo }
                : null,
            vinculo_desalineado: vinculoDesalineado
        });
    }
    return resultado;
}

async function previsualizarAsignacionMasiva(anio = 2026, origen = 'carga_docente') {
    const annoNum = parseInt(anio, 10) || 2026;
    const candidatos = await obtenerCandidatosAsignacion(annoNum, origen);
    const yaExist = candidatos.filter(c => c.ya_existe).length;
    const desalineadas = candidatos.filter(c => c.vinculo_desalineado).length;
    return {
        anio: annoNum,
        origen,
        total_detectados: candidatos.length,
        nuevas: candidatos.length - yaExist,
        ya_existentes: yaExist,
        vinculos_desalineados: desalineadas,
        muestra: candidatos.slice(0, 50)
    };
}

async function asignarPlanificacionesMasivas({ anio = 2026, origen = 'carga_docente', modo_existentes = 'omitir', precargar_unidades_curriculo = true, reparar_vinculos_curriculares = true } = {}, usuario = {}) {
    const annoNum = parseInt(anio, 10) || 2026;
    const candidatos = await obtenerCandidatosAsignacion(annoNum, origen);

    let creadas = 0;
    let actualizadas = 0;
    let omitidas = 0;
    let reparadas = 0;

    for (const c of candidatos) {
        if (c.ya_existe) {
            if (reparar_vinculos_curriculares && c.vinculo_desalineado && c.planificacion_id) {
                const rowExist = await queryGet(`SELECT * FROM planificaciones WHERE id = ?`, [c.planificacion_id]);
                if (rowExist) {
                    const rep = await repararPlanificacionSiDesalineada(rowExist);
                    if (rep.reparado) reparadas++;
                }
            }
            if (modo_existentes === 'actualizar_docente' && c.planificacion_id) {
                const nuevasHoras = c.horas_actuales > 0 ? c.horas_actuales : (c.horas_anuales || 152);
                await queryRun(
                    `UPDATE planificaciones SET docente_responsable = ?, docentes_colaboradores = ?, horas_anuales = ?, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`,
                    [c.docente_responsable, JSON.stringify(c.docentes_colaboradores || []), nuevasHoras, c.planificacion_id]
                );
                actualizadas++;
            } else {
                omitidas++;
            }
            continue;
        }

        const pc = await buscarPlanCurricularCoincidente(c.curso, c.asignatura, annoNum);
        const planCurricularId = pc ? pc.id : null;
        const titulo = `Planificación Anual ${c.asignatura} - ${c.curso} (${annoNum})`;
        const horasAnuales = parseInt(c.horas_anuales, 10) || 152;

        const ins = await queryRun(`
            INSERT INTO planificaciones
            (anio, curso, asignatura, plan_curricular_id, plan_curricular_manual, titulo, docente_responsable, docentes_colaboradores, estado, metas_anuales, horas_anuales, creado_por)
            VALUES (?, ?, ?, ?, 0, ?, ?, ?, 'En edición', '', ?, ?)
        `, [annoNum, c.curso, c.asignatura, planCurricularId, titulo, c.docente_responsable, JSON.stringify(c.docentes_colaboradores || []), horasAnuales, usuario.email || 'sistema']);

        const planId = ins.lastID;
        let unidadesIniciales = [];
        if (precargar_unidades_curriculo && planCurricularId) {
            const planCurrRow = await queryGet('SELECT * FROM curriculo_planes WHERE id = ?', [planCurricularId]);
            const oasPlanCurr = await queryAll(
                'SELECT id, codigo, descripcion, categoria, unidad_sugerida, nombre_unidad_oficial, indicadores_sugeridos, habilidades_sugeridas, orden FROM curriculo_objetivos WHERE plan_id = ? AND activo = 1 ORDER BY orden ASC, codigo ASC',
                [planCurricularId]
            );
            unidadesIniciales = construirUnidadesInicialesDesdeCurriculo(planCurrRow, oasPlanCurr, annoNum, horasAnuales);
        }

        if (unidadesIniciales.length > 0) {
            for (const u of unidadesIniciales) {
                await queryRun(`
                    INSERT INTO planificaciones_unidades
                    (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, oas_seleccionados, habilidades, indicadores_evaluacion, orden)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `, [planId, u.numero_unidad, u.nombre_unidad, u.semestre, u.fecha_inicio, u.fecha_fin, u.horas_estimadas, JSON.stringify(u.oas_seleccionados || []), u.habilidades || '', u.indicadores_evaluacion || '', u.orden]);
            }
        } else {
            await queryRun(`
                INSERT INTO planificaciones_unidades
                (planificacion_id, numero_unidad, nombre_unidad, semestre, fecha_inicio, fecha_fin, horas_estimadas, orden)
                VALUES (?, 1, 'Unidad 1: Introducción y Fundamentos', 1, ?, ?, 38, 1)
            `, [planId, `${annoNum}-03-02`, `${annoNum}-04-30`]);
        }

        await crearCheckpointVersion(planId, `V1.0: Asignación automática desde ${origen === 'carga_docente' ? 'Carga Horaria' : 'Horario de Clases'}`, usuario, 'checkpoint');
        creadas++;
    }

    auditoria.registrarAuditoria({
        usuario,
        modulo: 'PLANIFICACIONES',
        accion: 'Asignar Planificaciones Masivas',
        nivel: 'success',
        descripcion: `Asignación masiva (${annoNum}, origen=${origen}): ${creadas} creadas, ${actualizadas} actualizadas, ${reparadas} vínculos reparados, ${omitidas} omitidas.`,
        detalles: { anio: annoNum, origen, modo_existentes, creadas, actualizadas, reparadas, omitidas }
    });

    return {
        success: true,
        anio: annoNum,
        origen,
        creadas,
        actualizadas,
        reparadas,
        omitidas,
        total_procesados: candidatos.length
    };
}

module.exports = {
    extraerRecursosComoTags,
    extraerDuaComoTags,
    construirPoolsRecursosYDua,
    obtenerClasesPlanificadasDocente,
    obtenerPlanificadorSemanalDocente,
    guardarSesionPlanificadorSemanal,
    obtenerCursosDocente,
    obtenerPoolDocentes,
    obtenerSesionesClasesSemana,
    listarPlanificaciones,
    obtenerPlanificacionDetalle,
    crearPlanificacion,
    cargarUnidadesOficialesEnPlan,
    vincularPlanCurricular,
    guardarPlanificacion,
    clonarPlanificacion,
    vincularCurso,
    desvincularCurso,
    promoverPlanificacionIndividual,
    crearCheckpointVersion,
    restaurarVersion,
    cambiarEstadoVisado,
    solicitarEliminacionPlan,
    cancelarSolicitudEliminacion,
    eliminarPlanificacion,
    resolverEliminacionPlan,
    cambiarPropietarioPlan,
    agregarObservacion,
    calcularCoberturaCurricular,
    obtenerDashboardCoberturaColegio,
    inferirNivelDesdeCurso,
    parseNivelesCanonicos,
    matchNivelCurricular,
    matchAsignaturaCurricular,
    normalizar,
    construirUnidadesInicialesDesdeCurriculo,
    buscarPlanCurricularCoincidente,
    repararVinculosCurricularesAutomaticos,
    // Hitos y Plantillas Masivas XLS
    listarHitos,
    obtenerHitosParaPlan,
    crearHito,
    actualizarHito,
    eliminarHito,
    marcarHitoCompletadoPlan,
    generarPlantillaHitosExcel,
    importarHitosExcel,
    generarPlantillaPlanificacionesExcel,
    importarPlanificacionesMasivasExcel,
    generarPlantillaUnidadesExcel,
    importarUnidadesSemanasExcel,
    generarPlantillaCurriculoExcel,
    calcularFechasInteligentesUnidades,
    calcularEtiquetaClaseUnidad,
    calcularAvanceSemanalUnidades,
    exportarPlanificacionesMasivasExcel,
    vaciarPlanificacionesAnio,
    previsualizarAsignacionMasiva,
    asignarPlanificacionesMasivas
};

