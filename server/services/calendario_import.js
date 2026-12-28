const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const xlsx = require('xlsx');
const auditoria = require('./auditoria');
const {
    clasificarFamiliaSemantica,
    inferirAlcanceEvento,
    humanizarEvento,
    obtenerRangoSemanaIso,
    formatearCursoHumano
} = require('./calendario_normalizer');

const DEFAULT_DB_PATH = path.join(__dirname, '..', 'db', 'colegio.db');

const CATEGORIAS_BASE = [
    ['Evaluacion Institucional', '#dc2626'],
    ['EVALUACION DIA', '#dc2626'],
    ['EVALUACION', '#dc2626'],
    ['Ensayos SIMCE', '#dc2626'],
    ['Ensayos PAES', '#dc2626'],
    ['CONSEJOS TECNICOS', '#2563eb'],
    ['TRABAJO DOCENTE', '#2563eb'],
    ['COORDINACION ACADEMICA', '#2563eb'],
    ['HITO', '#2563eb'],
    ['RECUPERACION', '#2563eb'],
    ['ACTIVIDAD', '#16a34a'],
    ['ACTO', '#16a34a'],
    ['REUNION APODERADOS', '#16a34a'],
    ['EXTENSION', '#16a34a'],
    ['FERIADO', '#64748b']
];

function openDb(dbPath = DEFAULT_DB_PATH) {
    return new sqlite3.Database(dbPath);
}

function queryAll(db, sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows || [])));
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

function esFechaValida(anio, mes, dia) {
    if (!Number.isInteger(anio) || !Number.isInteger(mes) || !Number.isInteger(dia)) return false;
    if (anio < 1990 || anio > 2100 || mes < 1 || mes > 12 || dia < 1 || dia > 31) return false;
    const d = new Date(Date.UTC(anio, mes - 1, dia));
    return d.getUTCFullYear() === anio && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
}

function formatYMD(anio, mes, dia) {
    return `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

function parsearFechaCeldaExcel(val) {
    if (val === null || val === undefined || val === '') return null;

    if (typeof val === 'number' && Number.isFinite(val) && val > 20000 && val < 90000) {
        const parsed = xlsx.SSF.parse_date_code(val);
        if (parsed && esFechaValida(parsed.y, parsed.m, parsed.d)) {
            return formatYMD(parsed.y, parsed.m, parsed.d);
        }
        return null;
    }

    if (val instanceof Date && !isNaN(val.getTime())) {
        const y = val.getUTCFullYear();
        const m = val.getUTCMonth() + 1;
        const d = val.getUTCDate();
        return esFechaValida(y, m, d) ? formatYMD(y, m, d) : null;
    }

    const raw = String(val).trim();
    if (!raw) return null;

    // Numeric string representing Excel serial date
    if (/^\d{5}(\.\d+)?$/.test(raw)) {
        const num = Number(raw);
        if (num > 20000 && num < 90000) {
            const parsed = xlsx.SSF.parse_date_code(num);
            if (parsed && esFechaValida(parsed.y, parsed.m, parsed.d)) {
                return formatYMD(parsed.y, parsed.m, parsed.d);
            }
        }
    }

    const datePart = raw.split(/[ T]/)[0];

    // YYYY-MM-DD or YYYY/MM/DD
    let m = datePart.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (m) {
        const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
        return esFechaValida(y, mo, d) ? formatYMD(y, mo, d) : null;
    }

    // DD/MM/YYYY, M/D/YYYY (when 12:00:00 is present from Apps Script) or DD-MM-YYYY
    m = datePart.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (m) {
        const a = Number(m[1]), b = Number(m[2]), y = Number(m[3]);
        let mo, d;
        if (b > 12) {
            mo = a; d = b;
        } else if (a > 12) {
            d = a; mo = b;
        } else if (raw.includes('12:00:00')) {
            // Historical Apps Script strings use US format M/D/YYYY 12:00:00
            mo = a; d = b;
        } else {
            // Standard Chilean format DD/MM/YYYY
            d = a; mo = b;
        }
        return esFechaValida(y, mo, d) ? formatYMD(y, mo, d) : null;
    }

    return null;
}

function normalizarHeader(h) {
    return String(h || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
}

function normalizarClaveEvento(fecha, titulo, categoria) {
    return `${String(fecha || '').trim()}|${String(titulo || '').trim().toLowerCase()}|${String(categoria || '').trim().toLowerCase()}`;
}

function normalizarColorHex(val) {
    const s = String(val || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toLowerCase();
    if (/^[0-9a-fA-F]{6}$/.test(s)) return `#${s.toLowerCase()}`;
    return null;
}

function normalizarBloqueo(bloqueaRaw, bloquesRaw) {
    const bFlag = String(bloqueaRaw || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
    const blq = String(bloquesRaw || '').trim();

    const indicaBloqueo = ['si', 'yes', 'true', '1', 'x', 'todos'].includes(bFlag);
    if (!indicaBloqueo && !blq) return null;

    if (!blq || blq.toUpperCase() === 'TODOS' || blq.toUpperCase() === 'TODO' || blq.toUpperCase() === 'TODO EL DIA') {
        return 'TODOS';
    }

    const nums = blq
        .split(/[,;\s]+/)
        .map(s => s.trim())
        .filter(Boolean);
    if (nums.length === 0) return 'TODOS';
    return nums.join(', ');
}

function detectarIndicesColumnas(headerRow) {
    const normHeaders = (headerRow || []).map(normalizarHeader);
    const findIdx = (patterns) => normHeaders.findIndex(h => patterns.some(p => p.test(h)));

    const idx = {
        fecha: findIdx([/^fecha$/]),
        titulo: findIdx([/^evento$/, /^titulo$/, /^actividad$/, /^motivo$/, /^descripcion$/]),
        categoria: findIdx([/^tipo$/, /^categoria$/]),
        bloquea: findIdx([/bloquea/]),
        bloques: findIdx([/^bloques(\s+sin|\s+afectados)?/, /^bloques$/]),
        cursos: findIdx([/^cursos?(\s+afectados)?$/]),
        recurso: findIdx([/^recurso$/, /^espacio$/]),
        ubicacion: findIdx([/^ubicacion$/, /^sala(\s+modalidad)?$/, /^modalidad$/]),
        responsable: findIdx([/^responsable/, /^encargado$/]),
        observaciones: findIdx([/^observaciones$/, /^detalles$/, /^notas$/]),
        link_pauta: findIdx([/^enlace(\s+pauta)?$/, /^link(\s+pauta)?$/, /^pauta$/])
    };

    // Fallback to standard DatosWeb positions (A: Fecha, B: Evento, C: Tipo, D: Bloquea, E: Bloques)
    if (idx.fecha === -1 && idx.titulo === -1 && normHeaders.length >= 3) {
        return {
            fecha: 0, titulo: 1, categoria: 2, bloquea: 3, bloques: 4,
            cursos: -1, recurso: -1, ubicacion: -1, responsable: -1, observaciones: -1, link_pauta: -1
        };
    }
    return idx;
}

function extraerCategoriasDeWorkbook(wb) {
    const sheetName = wb.SheetNames.find(n => {
        const norm = normalizarHeader(n);
        return norm === 'configuracion' || norm === 'categorias' || norm === 'colores';
    });
    if (!sheetName) return [];

    const rows = xlsx.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, defval: '' });
    if (rows.length < 2) return [];

    const seen = new Set();
    const categorias = [];
    for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        if (!r) continue;
        const cat = String(r[0] || '').trim();
        const color = normalizarColorHex(r[1]);
        if (!cat || !color) continue;
        const key = cat.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        categorias.push({ categoria: cat, color });
    }
    return categorias;
}

async function inicializarCalendarioDB(dbPath = DEFAULT_DB_PATH) {
    const db = openDb(dbPath);
    try {
        await queryRun(db, `
            CREATE TABLE IF NOT EXISTS eventos_categorias (
                categoria TEXT PRIMARY KEY,
                color TEXT NOT NULL,
                actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Ensure optional detail columns exist on eventos
        const colsToAdd = ['ubicacion TEXT', 'responsable TEXT', 'observaciones TEXT', 'link_pauta TEXT'];
        for (const colDef of colsToAdd) {
            try {
                await queryRun(db, `ALTER TABLE eventos ADD COLUMN ${colDef}`);
            } catch (_) {
                // Column already exists
            }
        }

        // Sync base & existing categories to semantic 4-family palette (prevents legacy neon overrides)
        for (const [categoria] of CATEGORIAS_BASE) {
            const semColor = clasificarFamiliaSemantica(categoria).color;
            await queryRun(
                db,
                `INSERT INTO eventos_categorias (categoria, color, actualizado_en)
                 VALUES (?, ?, CURRENT_TIMESTAMP)
                 ON CONFLICT(categoria) DO UPDATE SET color = excluded.color, actualizado_en = CURRENT_TIMESTAMP`,
                [categoria, semColor]
            );
        }

        const existingCats = await queryAll(db, `SELECT DISTINCT categoria FROM eventos WHERE categoria IS NOT NULL AND TRIM(categoria) != ''`);
        for (const row of existingCats) {
            const cat = String(row.categoria).trim();
            const semColor = clasificarFamiliaSemantica(cat).color;
            await queryRun(
                db,
                `INSERT INTO eventos_categorias (categoria, color, actualizado_en)
                 VALUES (?, ?, CURRENT_TIMESTAMP)
                 ON CONFLICT(categoria) DO UPDATE SET color = excluded.color, actualizado_en = CURRENT_TIMESTAMP`,
                [cat, semColor]
            );
        }

        // Normalize legacy eventos.fecha to YYYY-MM-DD and enrich cursos/ubicacion non-destructively (NEVER touch titulo)
        const rows = await queryAll(db, `SELECT id, fecha, titulo, categoria, cursos, ubicacion FROM eventos`);
        let normalizados = 0;
        let enriquecidosCursos = 0;
        let enriquecidosUbicacion = 0;

        for (const row of rows) {
            const fechaActual = String(row.fecha || '').trim();
            if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaActual)) {
                const fechaIso = parsearFechaCeldaExcel(row.fecha);
                if (fechaIso && fechaIso !== row.fecha) {
                    await queryRun(db, `UPDATE eventos SET fecha = ? WHERE id = ?`, [fechaIso, row.id]);
                    normalizados++;
                }
            }

            const cursosTrim = String(row.cursos || '').trim();
            const faltaCursos = !cursosTrim || cursosTrim.toUpperCase() === 'TODOS';
            const faltaUbicacion = !String(row.ubicacion || '').trim();

            if (faltaCursos || faltaUbicacion) {
                const alcance = inferirAlcanceEvento(row.titulo, row.categoria, faltaCursos ? 'TODOS' : cursosTrim);
                const humano = humanizarEvento(row.titulo, row.categoria, alcance, { ubicacion: row.ubicacion || '' });

                if (faltaCursos && !alcance.esGeneral && alcance.cursos.length > 0) {
                    await queryRun(db, `UPDATE eventos SET cursos = ? WHERE id = ?`, [alcance.cursos.join(', '), row.id]);
                    enriquecidosCursos++;
                }
                if (faltaUbicacion && humano.ubicacionExtraida) {
                    await queryRun(db, `UPDATE eventos SET ubicacion = ? WHERE id = ?`, [humano.ubicacionExtraida, row.id]);
                    enriquecidosUbicacion++;
                }
            }
        }
        return { normalizados, enriquecidosCursos, enriquecidosUbicacion };
    } finally {
        db.close();
    }
}

async function previsualizarExcelCalendario(buffer, dbPath = DEFAULT_DB_PATH) {
    const wb = xlsx.read(buffer, { type: 'buffer', cellDates: false });
    if (!wb.SheetNames || wb.SheetNames.length === 0) {
        throw new Error('El archivo Excel no contiene hojas.');
    }

    const sheetEventosName =
        wb.SheetNames.find(n => normalizarHeader(n) === 'datosweb') ||
        wb.SheetNames.find(n => {
            const norm = normalizarHeader(n);
            return norm !== 'configuracion' && norm !== 'categorias' && norm !== 'colores';
        }) ||
        wb.SheetNames[0];

    const rows = xlsx.utils.sheet_to_json(wb.Sheets[sheetEventosName], { header: 1, defval: '' });
    if (!rows || rows.length < 2) {
        throw new Error(`La hoja "${sheetEventosName}" no contiene filas de datos.`);
    }

    const colIdx = detectarIndicesColumnas(rows[0]);
    if (colIdx.fecha === -1 || colIdx.titulo === -1) {
        throw new Error('No se encontraron las columnas obligatorias "Fecha" y "Evento" en el archivo.');
    }

    // Map any categories from legacy Configuracion sheet to the 4 semantic families
    const categoriasRaw = extraerCategoriasDeWorkbook(wb);
    const categorias = categoriasRaw.map(c => ({
        categoria: c.categoria,
        color: clasificarFamiliaSemantica(c.categoria).color
    }));

    const db = openDb(dbPath);
    let clavesExistentes;
    let conteoPorAnio = {};
    const cargaSemanal = {}; // `${claveSemana}|${cursoNorm}` -> count

    const registrarCarga = (fechaIso, cursoNorm) => {
        const sem = obtenerRangoSemanaIso(fechaIso);
        if (!sem || !cursoNorm) return;
        const k = `${sem.claveSemana}|${cursoNorm}`;
        cargaSemanal[k] = (cargaSemanal[k] || 0) + 1;
    };

    try {
        const existentes = await queryAll(db, `SELECT fecha, titulo, categoria, cursos FROM eventos`);
        clavesExistentes = new Set();
        existentes.forEach(e => {
            const fNorm = parsearFechaCeldaExcel(e.fecha) || String(e.fecha || '').trim();
            clavesExistentes.add(normalizarClaveEvento(fNorm, e.titulo, e.categoria));
            const ym = String(fNorm).match(/^(\d{4})-/);
            if (ym) {
                conteoPorAnio[ym[1]] = (conteoPorAnio[ym[1]] || 0) + 1;
            }
            const sem = clasificarFamiliaSemantica(e.categoria, e.titulo);
            if (sem.esEvaluacionConTope) {
                const alc = inferirAlcanceEvento(e.titulo, e.categoria, e.cursos || 'TODOS');
                if (!alc.esGeneral) {
                    alc.cursos.forEach(c => registrarCarga(fNorm, c));
                }
            }
        });

        const evalsExistentes = await queryAll(db, `SELECT fecha, curso, tipo FROM evaluaciones WHERE tipo NOT LIKE '%BLOQUEO%'`).catch(() => []);
        evalsExistentes.forEach(ev => {
            const fNorm = parsearFechaCeldaExcel(ev.fecha) || String(ev.fecha || '').trim();
            const cNorm = String(ev.curso || '').trim().toUpperCase().replace(/[ºª]/g, '°');
            if (fNorm && cNorm) registrarCarga(fNorm, cNorm);
        });
    } finally {
        db.close();
    }

    const eventos = [];
    const errores = [];
    const clavesLote = new Set();
    const aniosSet = new Set();
    const semanasSobrecargaSet = new Set();
    let duplicados = 0;
    let duplicadosEnArchivo = 0;
    let conBloqueo = 0;
    let cursosAutoDetectados = 0;

    for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        if (!r) continue;

        const rawFecha = r[colIdx.fecha];
        const rawTitulo = colIdx.titulo >= 0 ? r[colIdx.titulo] : '';
        const rawTipo = colIdx.categoria >= 0 ? r[colIdx.categoria] : '';
        const rawBloquea = colIdx.bloquea >= 0 ? r[colIdx.bloquea] : '';
        const rawBloques = colIdx.bloques >= 0 ? r[colIdx.bloques] : '';
        const rawCursos = colIdx.cursos >= 0 ? r[colIdx.cursos] : '';
        const rawRecurso = colIdx.recurso >= 0 ? r[colIdx.recurso] : '';
        const rawUbicacion = colIdx.ubicacion >= 0 ? r[colIdx.ubicacion] : '';
        const rawResponsable = colIdx.responsable >= 0 ? r[colIdx.responsable] : '';
        const rawObservaciones = colIdx.observaciones >= 0 ? r[colIdx.observaciones] : '';
        const rawLinkPauta = colIdx.link_pauta >= 0 ? r[colIdx.link_pauta] : '';

        const fechaTrim = String(rawFecha ?? '').trim();
        const titulo = String(rawTitulo ?? '').trim();
        const categoria = String(rawTipo ?? '').trim() || 'General';

        // Skip completely blank spacer rows
        if (!fechaTrim && !titulo) continue;

        const fecha = parsearFechaCeldaExcel(rawFecha);
        if (!fecha) {
            errores.push({ fila: i + 1, motivo: `Fecha inválida o vacía: "${fechaTrim}"` });
            continue;
        }
        if (!titulo) {
            errores.push({ fila: i + 1, motivo: 'El título/evento está vacío.' });
            continue;
        }

        const bloques = normalizarBloqueo(rawBloquea, rawBloques);
        const recurso = String(rawRecurso ?? '').trim() || null;
        const responsable = String(rawResponsable ?? '').trim() || null;
        const link_pauta = String(rawLinkPauta ?? '').trim() || null;

        const sem = clasificarFamiliaSemantica(categoria, titulo);
        const cursosTrimRaw = String(rawCursos ?? '').trim();
        const alcance = inferirAlcanceEvento(titulo, categoria, cursosTrimRaw || 'TODOS');
        const humano = humanizarEvento(titulo, categoria, alcance, {
            ubicacion: String(rawUbicacion ?? '').trim(),
            observaciones: String(rawObservaciones ?? '').trim()
        });

        const cursosInferidos = (!cursosTrimRaw || cursosTrimRaw.toUpperCase() === 'TODOS') && !alcance.esGeneral && alcance.cursos.length > 0;
        const cursos = cursosInferidos
            ? alcance.cursos.join(', ')
            : (cursosTrimRaw || 'TODOS');
        if (cursosInferidos) cursosAutoDetectados++;

        const ubicacion = String(rawUbicacion ?? '').trim() || humano.ubicacionExtraida || null;
        const observaciones = String(rawObservaciones ?? '').trim() || null;

        const clave = normalizarClaveEvento(fecha, titulo, categoria);
        const esDuplicadoArchivo = clavesLote.has(clave);
        const esDuplicadoBD = clavesExistentes.has(clave);
        clavesLote.add(clave);

        if (esDuplicadoArchivo) duplicadosEnArchivo++;
        if (esDuplicadoBD || esDuplicadoArchivo) duplicados++;
        if (bloques) conBloqueo++;

        // Preventive weekly overload check for new evaluation items
        let alertaCarga = null;
        if (sem.esEvaluacionConTope && !alcance.esGeneral && !(esDuplicadoBD || esDuplicadoArchivo)) {
            const semInfo = obtenerRangoSemanaIso(fecha);
            if (semInfo) {
                let maxCount = 0;
                let cursoPeak = '';
                alcance.cursos.forEach(c => {
                    const k = `${semInfo.claveSemana}|${c}`;
                    const nextVal = (cargaSemanal[k] || 0) + 1;
                    cargaSemanal[k] = nextVal;
                    if (nextVal > maxCount) {
                        maxCount = nextVal;
                        cursoPeak = c;
                    }
                });
                if (maxCount >= 2) {
                    semanasSobrecargaSet.add(`${semInfo.claveSemana}|${cursoPeak}`);
                    alertaCarga = `${formatearCursoHumano(cursoPeak)} suma ${maxCount} eval. esa semana`;
                }
            }
        }

        aniosSet.add(Number(fecha.slice(0, 4)));

        eventos.push({
            fila: i + 1,
            fecha,
            titulo,
            tituloHumano: humano.tituloHumano,
            categoria,
            familia: sem.familia,
            etiquetaFamilia: sem.etiquetaCorta,
            icono: sem.icono,
            colorSemantico: sem.color,
            bloques,
            cursos,
            cursoBadge: alcance.cursoBadge,
            cursosInferidos,
            recurso,
            ubicacion,
            responsable,
            observaciones,
            link_pauta,
            alertaCarga,
            duplicado: esDuplicadoBD || esDuplicadoArchivo
        });
    }

    const aniosDetectados = Array.from(aniosSet).sort((a, b) => a - b);

    return {
        hoja: sheetEventosName,
        resumen: {
            totalValidos: eventos.length,
            nuevos: eventos.length - duplicados,
            duplicados,
            duplicadosEnArchivo,
            errores: errores.length,
            conBloqueo,
            categoriasConColor: categorias.length,
            cursosAutoDetectados,
            semanasConSobrecarga: semanasSobrecargaSet.size,
            aniosDetectados,
            existentesPorAnio: conteoPorAnio
        },
        categorias,
        eventos,
        errores
    };
}

async function aplicarImportacionCalendario(payload = {}, req = null, usuario = null, dbPath = DEFAULT_DB_PATH) {
    const modo = payload.modo === 'reemplazar_anio' ? 'reemplazar_anio' : 'agregar';
    const anio = payload.anio ? parseInt(payload.anio, 10) : null;
    const eventosIn = Array.isArray(payload.eventos) ? payload.eventos : [];
    const categoriasIn = Array.isArray(payload.categorias) ? payload.categorias : [];

    if (eventosIn.length === 0) {
        throw new Error('No hay eventos para importar.');
    }
    if (modo === 'reemplazar_anio' && (!anio || anio < 2000 || anio > 2100)) {
        throw new Error('Debe especificar un año válido para reemplazar eventos.');
    }

    const emailCreador = (usuario && usuario.email) || 'importado@colegio.edu';
    const db = openDb(dbPath);
    let insertados = 0;
    let omitidos = 0;
    let eliminados = 0;
    let coloresActualizados = 0;
    const feriadosNuevosIds = [];

    try {
        await queryRun(db, 'BEGIN IMMEDIATE TRANSACTION');

        // 1. Upsert category colors forced to semantic 4-family palette
        for (const c of categoriasIn) {
            const cat = String(c && c.categoria ? c.categoria : '').trim();
            if (!cat) continue;
            const color = clasificarFamiliaSemantica(cat).color;
            await queryRun(
                db,
                `INSERT INTO eventos_categorias (categoria, color, actualizado_en)
                 VALUES (?, ?, CURRENT_TIMESTAMP)
                 ON CONFLICT(categoria) DO UPDATE SET color = excluded.color, actualizado_en = CURRENT_TIMESTAMP`,
                [cat, color]
            );
            coloresActualizados++;
        }

        // 2. Replace year if requested
        if (modo === 'reemplazar_anio') {
            const delRes = await queryRun(db, `DELETE FROM eventos WHERE fecha LIKE ?`, [`${anio}-%`]);
            eliminados = delRes.changes || 0;
        }

        // 3. Build existing key set for deduplication
        const existentes = await queryAll(db, `SELECT fecha, titulo, categoria FROM eventos`);
        const clavesSet = new Set(
            existentes.map(e => normalizarClaveEvento(e.fecha, e.titulo, e.categoria))
        );

        // 4. Insert events
        for (const ev of eventosIn) {
            const fecha = parsearFechaCeldaExcel(ev.fecha);
            const titulo = String(ev.titulo || '').trim();
            const categoria = String(ev.categoria || '').trim() || 'General';
            if (!fecha || !titulo) {
                omitidos++;
                continue;
            }
            if (modo === 'reemplazar_anio' && !fecha.startsWith(`${anio}-`)) {
                omitidos++;
                continue;
            }

            const clave = normalizarClaveEvento(fecha, titulo, categoria);
            if (clavesSet.has(clave)) {
                omitidos++;
                continue;
            }

            const bloques = ev.bloques ? normalizarBloqueo('si', ev.bloques) : null;
            const rawCursosEv = String(ev.cursos || '').trim();
            const alcance = inferirAlcanceEvento(titulo, categoria, rawCursosEv || 'TODOS');
            const cursos = (!rawCursosEv || rawCursosEv.toUpperCase() === 'TODOS') && !alcance.esGeneral && alcance.cursos.length > 0
                ? alcance.cursos.join(', ')
                : (rawCursosEv || 'TODOS');
            const humano = humanizarEvento(titulo, categoria, alcance, {
                ubicacion: String(ev.ubicacion || '').trim(),
                observaciones: String(ev.observaciones || '').trim()
            });
            const recurso = String(ev.recurso || '').trim() || null;
            const ubicacion = String(ev.ubicacion || '').trim() || humano.ubicacionExtraida || null;
            const responsable = String(ev.responsable || '').trim() || null;
            const observaciones = String(ev.observaciones || '').trim() || null;
            const link_pauta = String(ev.link_pauta || '').trim() || null;

            const insRes = await queryRun(
                db,
                `INSERT INTO eventos (fecha, titulo, categoria, bloques, creador_email, cursos, externos, recurso, ubicacion, responsable, observaciones, link_pauta)
                 VALUES (?, ?, ?, ?, ?, ?, '[]', ?, ?, ?, ?, ?)`,
                [fecha, titulo, categoria, bloques, emailCreador, cursos, recurso, ubicacion, responsable, observaciones, link_pauta]
            );
            clavesSet.add(clave);
            insertados++;
            if (categoria.toUpperCase() === 'FERIADO' && insRes && insRes.lastID) {
                feriadosNuevosIds.push(insRes.lastID);
            }
        }

        await queryRun(db, 'COMMIT');
    } catch (err) {
        try {
            await queryRun(db, 'ROLLBACK');
        } catch (_) {}
        throw err;
    } finally {
        db.close();
    }

    if (feriadosNuevosIds.length > 0) {
        try {
            const calendarioIntegraciones = require('./calendario_integraciones');
            for (const fId of feriadosNuevosIds) {
                await calendarioIntegraciones.sincronizarDiaSinClases(fId, { excluirAsistencia: true, excluirLibro: true }, usuario, dbPath);
            }
        } catch (_) {}
    }

    if (req || usuario) {
        try {
            auditoria.registrarAuditoria({
                req,
                usuario,
                modulo: 'Calendario',
                accion: 'Importar Calendario XLSX',
                nivel: modo === 'reemplazar_anio' ? 'warning' : 'info',
                entidad: 'eventos',
                descripcion:
                    modo === 'reemplazar_anio'
                        ? `Importación XLSX (reemplazo año ${anio}): ${insertados} insertados, ${eliminados} eliminados, ${omitidos} omitidos, ${coloresActualizados} colores actualizados.`
                        : `Importación XLSX (agregar): ${insertados} insertados, ${omitidos} omitidos, ${coloresActualizados} colores actualizados.`,
                detalles: { modo, anio, insertados, eliminados, omitidos, coloresActualizados }
            });
        } catch (_) {}
    }

    return { modo, anio, insertados, eliminados, omitidos, coloresActualizados };
}

async function generarPlantillaCalendarioXlsx({ incluirDatosActuales = false, anio = null } = {}, dbPath = DEFAULT_DB_PATH) {
    const db = openDb(dbPath);
    let eventosRows = [];
    let categoriasRows = [];
    try {
        categoriasRows = await queryAll(db, `SELECT categoria, color FROM eventos_categorias ORDER BY categoria ASC`);
        if (incluirDatosActuales) {
            if (anio) {
                eventosRows = await queryAll(
                    db,
                    `SELECT fecha, titulo, categoria, bloques, cursos, recurso, ubicacion, responsable, observaciones, link_pauta FROM eventos WHERE fecha LIKE ? ORDER BY fecha ASC, id ASC`,
                    [`${anio}-%`]
                );
            } else {
                eventosRows = await queryAll(
                    db,
                    `SELECT fecha, titulo, categoria, bloques, cursos, recurso, ubicacion, responsable, observaciones, link_pauta FROM eventos ORDER BY fecha ASC, id ASC`
                );
            }
        }
    } finally {
        db.close();
    }

    const headerDatos = ['Fecha', 'Evento', 'Tipo', 'Bloquea evaluaciones', 'Bloques sin evaluaciones', 'Cursos', 'Recurso', 'Sala / Modalidad', 'Responsable', 'Observaciones', 'Enlace Pauta'];
    const datosAoA = [headerDatos];

    if (incluirDatosActuales && eventosRows.length > 0) {
        for (const e of eventosRows) {
            const tieneBloqueo = e.bloques && String(e.bloques).trim() !== '';
            datosAoA.push([
                e.fecha,
                e.titulo,
                e.categoria,
                tieneBloqueo ? 'Sí' : '',
                tieneBloqueo ? e.bloques : '',
                e.cursos || 'TODOS',
                e.recurso || '',
                e.ubicacion || '',
                e.responsable || '',
                e.observaciones || '',
                e.link_pauta || ''
            ]);
        }
    } else if (!incluirDatosActuales) {
        datosAoA.push(['2026-03-02', 'Inicio Unidad 1', 'HITO', '', '', 'TODOS', '', '', 'UTP', '', '']);
        datosAoA.push(['2026-05-08', 'Día del Alumno', 'ACTO', 'Sí', 'TODOS', 'TODOS', '', 'Patio Central', 'Convivencia Escolar', '', '']);
        datosAoA.push(['2026-06-18', 'Evaluación Institucional', 'Evaluacion Institucional', 'Sí', '1, 2', '7° BASICO A', '', 'Impreso en sala', 'Depto. Matemática', 'Cobertura Unidad 1 y 2', '']);
    }

    const configAoA = [['Categoría', 'Color (Hex)']];
    const catsToExport = categoriasRows.length > 0
        ? categoriasRows.map(c => [c.categoria, clasificarFamiliaSemantica(c.categoria).color])
        : CATEGORIAS_BASE;
    catsToExport.forEach(c => configAoA.push(c));

    const wb = xlsx.utils.book_new();
    const wsDatos = xlsx.utils.aoa_to_sheet(datosAoA);
    wsDatos['!cols'] = [
        { wch: 14 },
        { wch: 45 },
        { wch: 24 },
        { wch: 22 },
        { wch: 24 },
        { wch: 24 },
        { wch: 18 },
        { wch: 22 },
        { wch: 22 },
        { wch: 36 },
        { wch: 30 }
    ];
    xlsx.utils.book_append_sheet(wb, wsDatos, 'DatosWeb');

    const wsConfig = xlsx.utils.aoa_to_sheet(configAoA);
    wsConfig['!cols'] = [{ wch: 28 }, { wch: 14 }];
    xlsx.utils.book_append_sheet(wb, wsConfig, 'Configuracion');

    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

async function vaciarAnioCalendario({ anio, limpiarIntegraciones = false } = {}, req = null, usuario = null, dbPath = DEFAULT_DB_PATH) {
    const anioNum = parseInt(anio, 10);
    if (!anioNum || anioNum < 2000 || anioNum > 2100) {
        throw new Error('Debe especificar un año válido (entre 2000 y 2100).');
    }

    const db = openDb(dbPath);
    let eliminados = 0;
    let integracionesLimpiadas = 0;

    try {
        await queryRun(db, 'BEGIN IMMEDIATE TRANSACTION');

        const rows = await queryAll(
            db,
            `SELECT id, fecha FROM eventos WHERE fecha LIKE ? OR fecha LIKE ?`,
            [`${anioNum}-%`, `%/${anioNum}%`]
        );
        const ids = rows.map(r => r.id).filter(Boolean);

        if (limpiarIntegraciones && ids.length > 0) {
            const placeholders = ids.map(() => '?').join(',');
            const asistRows = await queryAll(db, `SELECT fecha FROM asistencia_dias_especiales WHERE evento_calendario_id IN (${placeholders})`, ids).catch(() => []);

            for (const sql of [
                `DELETE FROM planificaciones_hitos WHERE evento_calendario_id IN (${placeholders})`,
                `DELETE FROM evaluaciones WHERE evento_calendario_id IN (${placeholders})`,
                `DELETE FROM actividades WHERE evento_calendario_id IN (${placeholders})`,
                `DELETE FROM asistencia_dias_especiales WHERE evento_calendario_id IN (${placeholders})`
            ]) {
                try {
                    const r = await queryRun(db, sql, ids);
                    integracionesLimpiadas += r.changes || 0;
                } catch (_) {}
            }

            if (asistRows.length > 0) {
                const dmys = new Set(asistRows.map(a => {
                    const m = String(a.fecha || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
                    return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
                }).filter(Boolean));
                if (dmys.size > 0) {
                    const rowLib = await queryAll(db, `SELECT valor FROM libro_config WHERE clave = 'dias_excluidos'`).catch(() => []);
                    if (rowLib.length > 0 && rowLib[0].valor) {
                        try {
                            const filtered = JSON.parse(rowLib[0].valor).filter(d => !dmys.has(String(d).trim()));
                            await queryRun(db, `UPDATE libro_config SET valor = ? WHERE clave = 'dias_excluidos'`, [JSON.stringify(filtered)]);
                        } catch (_) {}
                    }
                }
            }
        }

        if (ids.length > 0) {
            const placeholders = ids.map(() => '?').join(',');
            const delRes = await queryRun(db, `DELETE FROM eventos WHERE id IN (${placeholders})`, ids);
            eliminados = delRes.changes || 0;
        }

        await queryRun(db, 'COMMIT');
    } catch (err) {
        try { await queryRun(db, 'ROLLBACK'); } catch (_) {}
        throw err;
    } finally {
        db.close();
    }

    if (req || usuario) {
        try {
            auditoria.registrarAuditoria({
                req,
                usuario,
                modulo: 'Calendario',
                accion: 'Vaciar Año Calendario',
                nivel: 'warning',
                entidad: 'eventos',
                descripcion: `Se vació el año ${anioNum} del Calendario Académico (${eliminados} eventos eliminados${limpiarIntegraciones ? `, ${integracionesLimpiadas} registros vinculados limpiados` : ''}).`,
                detalles: { anio: anioNum, eliminados, limpiarIntegraciones, integracionesLimpiadas }
            });
        } catch (_) {}
    }

    return { anio: anioNum, eliminados, integracionesLimpiadas };
}

module.exports = {
    CATEGORIAS_BASE,
    parsearFechaCeldaExcel,
    normalizarBloqueo,
    normalizarColorHex,
    inicializarCalendarioDB,
    previsualizarExcelCalendario,
    aplicarImportacionCalendario,
    generarPlantillaCalendarioXlsx,
    vaciarAnioCalendario
};
