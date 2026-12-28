const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const xlsx = require('xlsx');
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
    'DESICION VOCACIONAL Y PROYECTO DE VIDA': 'DECISION VOCACIONAL Y PROYECTO DE VIDA'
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
    });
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

function normalizarAsignaturaEntrada(asigRaw) {
    const clean = stripAccents(String(asigRaw || ''))
        .toUpperCase()
        .replace(/\s+/g, ' ')
        .trim();
    if (!clean) return '';
    return ALIAS_ASIGNATURA[clean] || clean;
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
    const [resumenes, detalles, usuarios, planes, asigsHor, asigsCurr] = await Promise.all([
        queryAll('SELECT * FROM carga_docente_resumen WHERE anno = ? ORDER BY docente_nombre ASC', [annoNum]),
        queryAll('SELECT * FROM carga_docente_detalle WHERE anno = ? ORDER BY docente_nombre ASC, curso ASC, asignatura ASC', [annoNum]),
        queryAll('SELECT id, email, nombre, rol, activo FROM usuarios ORDER BY nombre ASC'),
        queryAll('SELECT id, curso, asignatura, cursos_vinculados, estado FROM planificaciones WHERE anio = ?', [annoNum]),
        queryAll('SELECT DISTINCT asignatura FROM horarios WHERE asignatura IS NOT NULL AND TRIM(asignatura) != ""'),
        queryAll('SELECT DISTINCT asignatura FROM curriculo_planes WHERE asignatura IS NOT NULL AND TRIM(asignatura) != ""')
    ]);

    const planMap = {};
    planes.forEach(p => {
        const asigKey = normalizarAsignaturaEntrada(p.asignatura);
        const curKey = normalizarToken(p.curso);
        planMap[`${curKey}___${asigKey}`] = p;
        let vincs = [];
        try { vincs = JSON.parse(p.cursos_vinculados || '[]'); } catch (e) { vincs = []; }
        vincs.forEach(vc => {
            planMap[`${normalizarToken(vc)}___${asigKey}`] = p;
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
        const plan = planMap[`${normalizarToken(d.curso)}___${normalizarAsignaturaEntrada(d.asignatura)}`] || null;
        entry.asignaciones.push({
            id: d.id,
            curso: d.curso,
            asignatura: d.asignatura,
            clases_semanales: parseInt(d.clases_semanales, 10) || 1,
            planificacion_id: plan ? plan.id : null,
            estado_plan: plan ? plan.estado : 'Sin iniciar'
        });
    });

    let totalHoras = 0;
    let totalClases = 0;
    let totalAsignaciones = 0;

    const docentes = Array.from(mapDoc.values()).map(doc => {
        doc.total_clases_semanales = doc.asignaciones.reduce((acc, a) => acc + a.clases_semanales, 0);
        doc.total_cursos = doc.asignaciones.length;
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
    const resolved = resolverDocenteContraUsuarios(docente_email, docente_nombre, usuarios);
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
        total_clases_semanales: detallesFinal.reduce((acc, d) => acc + d.clases_semanales, 0)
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
        const asigNorm = normalizarAsignaturaEntrada(asigRaw);

        if (!cursoNorm || !diaNorm || !Number.isInteger(bloqueNum) || bloqueNum < 1 || bloqueNum > 14 || !asigNorm) {
            advertencias.push(`Fila ${filaExcel}: datos incompletos o inválidos (${cursoRaw} / ${diaRaw} / B${bloqueRaw} / ${asigRaw}).`);
            return;
        }

        cursosSet.add(cursoNorm);
        if (profRaw) profesSet.add(profRaw);
        registros.push({
            curso: cursoNorm,
            dia: diaNorm,
            bloque: bloqueNum,
            asignatura: asigNorm,
            profesor: profRaw || 'Sin asignar'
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
    obtenerCargaDocenteResumenPorEmail
};
