/**
 * Servicio: Submódulo Visor, Cruce de Datos y Analítica por Curso
 * Integrado en Control de Pendientes - Plataforma Unificada CCG
 */

const xlsx = require('xlsx');
const base = require('./pendientes');

const {
    dbRun,
    dbGet,
    dbAll,
    normalizarTexto,
    normCursoCmp,
    tokenizarNombre,
    claveTokens,
    safeJsonParse,
    emparejarEstudiante,
    evaluarSiPendiente,
    obtenerCampoConArea,
    resolverEstadoValorParaAccion,
    listarEstudiantesAsistencia,
    obtenerAnnoActivo,
    obtenerConfiguracionCompleta,
    usuarioTieneAccesoArea,
    aplicarCargaMasiva
} = base;

async function inicializarTablasVisor() {
    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_visores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        anno INTEGER NOT NULL DEFAULT 2026,
        nombre TEXT NOT NULL,
        descripcion TEXT DEFAULT '',
        campo_ids_asignados TEXT DEFAULT '[]',
        hoja_preferida TEXT DEFAULT 'Datos',
        promover_cursos INTEGER DEFAULT 0,
        creado_por_email TEXT DEFAULT '',
        creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
        activo INTEGER DEFAULT 1
    )`);

    try {
        const cols = await dbAll('PRAGMA table_info(pendientes_visores)');
        if (!cols.some(c => c.name === 'promover_cursos')) {
            await dbRun('ALTER TABLE pendientes_visores ADD COLUMN promover_cursos INTEGER DEFAULT 0');
        }
    } catch (e) {}

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_visor_lotes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        visor_id INTEGER NOT NULL,
        nombre_archivo TEXT NOT NULL,
        total_en_archivo INTEGER DEFAULT 0,
        nuevos_agregados INTEGER DEFAULT 0,
        duplicados_omitidos INTEGER DEFAULT 0,
        sin_rut INTEGER DEFAULT 0,
        usuario_email TEXT DEFAULT '',
        usuario_nombre TEXT DEFAULT '',
        fecha_carga DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (visor_id) REFERENCES pendientes_visores(id) ON DELETE CASCADE
    )`);

    await dbRun(`CREATE TABLE IF NOT EXISTS pendientes_visor_registros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        visor_id INTEGER NOT NULL,
        lote_id INTEGER NOT NULL,
        rut_normalizado TEXT NOT NULL,
        rut_visual TEXT DEFAULT '',
        nombre_completo TEXT NOT NULL,
        curso_planilla TEXT DEFAULT '',
        apoderado_completo TEXT DEFAULT '',
        telefono_apoderado TEXT DEFAULT '',
        email_apoderado TEXT DEFAULT '',
        estado_revision TEXT NOT NULL DEFAULT 'Pendiente',
        observacion TEXT DEFAULT '',
        estudiante_id INTEGER DEFAULT NULL,
        tipo_match TEXT DEFAULT 'no_encontrado',
        raw_json TEXT DEFAULT '{}',
        actualizado_por_email TEXT DEFAULT '',
        actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(visor_id, rut_normalizado),
        FOREIGN KEY (visor_id) REFERENCES pendientes_visores(id) ON DELETE CASCADE,
        FOREIGN KEY (lote_id) REFERENCES pendientes_visor_lotes(id) ON DELETE CASCADE,
        FOREIGN KEY (estudiante_id) REFERENCES asistencia_estudiantes(id) ON DELETE SET NULL
    )`);

    await dbRun('CREATE INDEX IF NOT EXISTS idx_visor_reg_visor ON pendientes_visor_registros(visor_id)');
    await dbRun('CREATE INDEX IF NOT EXISTS idx_visor_reg_est ON pendientes_visor_registros(estudiante_id)');
}

// ============================================================================
// HELPERS DE PARSEO Y NORMALIZACIÓN
// ============================================================================

function obtenerValorRow(row, posiblesClaves) {
    if (!row || typeof row !== 'object') return '';
    const keys = Object.keys(row);
    for (const clave of posiblesClaves) {
        if (row[clave] !== undefined && row[clave] !== null && String(row[clave]).trim() !== '') {
            return String(row[clave]).trim();
        }
        const claveNorm = normalizarTexto(clave);
        const found = keys.find(k => normalizarTexto(k) === claveNorm);
        if (found && row[found] !== undefined && row[found] !== null && String(row[found]).trim() !== '') {
            return String(row[found]).trim();
        }
    }
    return '';
}

function normalizarRut(rutRaw, dvRaw) {
    let r = String(rutRaw || '').replace(/[^0-9kK]/g, '').toUpperCase();
    let d = String(dvRaw || '').replace(/[^0-9kK]/g, '').toUpperCase();
    if (!r) return '';
    if (!d && r.length >= 2) {
        // Si viene todo junto (ej. 21456789-K)
        return r;
    }
    return `${r}${d}`;
}

function formatearRutVisual(rutRaw, dvRaw) {
    const clean = normalizarRut(rutRaw, dvRaw);
    if (!clean) return 'S/R';
    if (clean.length < 2) return clean;
    const cuerpo = clean.slice(0, -1);
    const dv = clean.slice(-1);
    const cuerpoFmt = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${cuerpoFmt}-${dv}`;
}

function construirIndiceEstudiantes(estudiantes) {
    const indice = {
        porNombreNorm: new Map(),
        porTokensKey: new Map()
    };
    estudiantes.forEach(est => {
        const norm = normalizarTexto(est.nombre_normalizado || est.nombre);
        const tokens = tokenizarNombre(est.nombre);
        est._tokens = tokens;
        est._tokenSet = new Set(tokens);
        const tKey = claveTokens(tokens);

        if (!indice.porNombreNorm.has(norm)) indice.porNombreNorm.set(norm, []);
        indice.porNombreNorm.get(norm).push(est);

        if (tKey) {
            if (!indice.porTokensKey.has(tKey)) indice.porTokensKey.set(tKey, []);
            indice.porTokensKey.get(tKey).push(est);
        }
    });
    return indice;
}

function tieneValorAfirmativo(val) {
    const v = normalizarTexto(val);
    if (!v) return false;
    return !['no', 'ninguno', 'ninguna', 'n/a', 'na', '-', '0', 'false', 'sin'].includes(v);
}

const ROMAN_TO_NUM = { i: 1, ii: 2, iii: 3, iv: 4 };
const NUM_TO_ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };

function claveCanonicaCurso(raw) {
    const s = normalizarTexto(raw).replace(/[°º]/g, '').replace(/\s+/g, ' ').trim();
    if (!s || s === 'sin curso') return 'sin_curso';

    let m = s.match(/^(?:pk|pre\s*-?\s*kinder)\s*([a-z])?$/);
    if (m) return `pk_${m[1] || ''}`;
    m = s.match(/^(?:k|kinder)\s*([a-z])?$/);
    if (m) return `k_${m[1] || ''}`;

    m = s.match(/^(i{1,3}|iv|[1-4])\s*(?:m|medio)\s*([a-z])$/);
    if (m) {
        const g = ROMAN_TO_NUM[m[1]] || parseInt(m[1], 10);
        return `medio_${g}_${m[2]}`;
    }

    m = s.match(/^([1-8])\s*(?:b|basico)?\s*([a-z])$/);
    if (m) {
        return `basico_${m[1]}_${m[2]}`;
    }

    return normCursoCmp(raw);
}

function construirMapaCursosOficiales(estudiantesOficiales) {
    const mapa = new Map();
    (estudiantesOficiales || []).forEach(e => {
        const key = claveCanonicaCurso(e.curso);
        if (key && !mapa.has(key)) mapa.set(key, e.curso);
    });
    return mapa;
}

function resolverCursoCanonico(raw, mapaOficial) {
    const key = claveCanonicaCurso(raw);
    if (mapaOficial && mapaOficial.has(key)) return mapaOficial.get(key);
    const mMed = key.match(/^medio_([1-4])_([a-z])$/);
    if (mMed) return `${NUM_TO_ROMAN[mMed[1]]}° Medio ${mMed[2].toUpperCase()}`;
    const mBas = key.match(/^basico_([1-8])_([a-z])$/);
    if (mBas) return `${mBas[1]}° Básico ${mBas[2].toUpperCase()}`;
    const mKin = key.match(/^k_([a-z])$/);
    if (mKin) return `Kinder ${mKin[1].toUpperCase()}`;
    const mPk = key.match(/^pk_([a-z])$/);
    if (mPk) return `Pre-Kinder ${mPk[1].toUpperCase()}`;
    return raw || 'Sin curso';
}

function promoverCursoSiguiente(raw, mapaOficial) {
    const key = claveCanonicaCurso(raw);
    let nextKey = null;

    let m = key.match(/^pk_([a-z]?)$/);
    if (m) nextKey = `k_${m[1] || ''}`;

    if (!nextKey) {
        m = key.match(/^k_([a-z]?)$/);
        if (m) nextKey = `basico_1_${m[1] || ''}`;
    }
    if (!nextKey) {
        m = key.match(/^basico_([1-8])_([a-z])$/);
        if (m) {
            const g = parseInt(m[1], 10);
            nextKey = g < 8 ? `basico_${g + 1}_${m[2]}` : `medio_1_${m[2]}`;
        }
    }
    if (!nextKey) {
        m = key.match(/^medio_([1-4])_([a-z])$/);
        if (m) {
            const g = parseInt(m[1], 10);
            if (g >= 4) return null; // IV° Medio egresa, no se considera
            nextKey = `medio_${g + 1}_${m[2]}`;
        }
    }

    if (!nextKey) return resolverCursoCanonico(raw, mapaOficial);
    if (mapaOficial && mapaOficial.has(nextKey)) return mapaOficial.get(nextKey);

    const mMed = nextKey.match(/^medio_([1-4])_([a-z])$/);
    if (mMed) return `${NUM_TO_ROMAN[mMed[1]]}° Medio ${mMed[2].toUpperCase()}`;
    const mBas = nextKey.match(/^basico_([1-8])_([a-z])$/);
    if (mBas) return `${mBas[1]}° Básico ${mBas[2].toUpperCase()}`;
    const mKin = nextKey.match(/^k_([a-z])$/);
    if (mKin) return `Kinder ${mKin[1].toUpperCase()}`;
    return raw;
}

function prepararEstudiantesParaVisor(estudiantesOficiales, promoverCursos, mapaCursos) {
    if (!promoverCursos) {
        return (estudiantesOficiales || []).map(e => ({
            ...e,
            curso_origen: e.curso,
            curso_proyectado: resolverCursoCanonico(e.curso, mapaCursos)
        }));
    }
    const lista = [];
    for (const e of (estudiantesOficiales || [])) {
        const proy = promoverCursoSiguiente(e.curso, mapaCursos);
        if (!proy) continue; // Excluir IV° Medio
        lista.push({
            ...e,
            curso_origen: e.curso,
            curso_proyectado: proy,
            curso: proy,
            curso_normalizado: normalizarTexto(proy)
        });
    }
    return lista;
}

// ============================================================================
// CRUD DE VISORES
// ============================================================================

async function listarVisores(anno, user) {
    const annoNum = parseInt(anno, 10) || await obtenerAnnoActivo();
    const config = await obtenerConfiguracionCompleta(user);
    const allowedFieldIds = new Set(config.campos.map(c => c.id));

    const visores = await dbAll(
        `SELECT v.*,
            (SELECT COUNT(*) FROM pendientes_visor_registros r WHERE r.visor_id = v.id) as total_registros,
            (SELECT MAX(l.fecha_carga) FROM pendientes_visor_lotes l WHERE l.visor_id = v.id) as ultima_carga
         FROM pendientes_visores v
         WHERE v.activo = 1 AND v.anno = ?
         ORDER BY v.id DESC`,
        [annoNum]
    );

    return visores.map(v => {
        const allIds = safeJsonParse(v.campo_ids_asignados, []);
        return {
            ...v,
            campo_ids_asignados: allIds.filter(id => allowedFieldIds.has(Number(id))).map(Number),
            campo_ids_todos: allIds.map(Number)
        };
    });
}

async function guardarVisor({ id, anno, nombre, descripcion, campo_ids_asignados, hoja_preferida, promover_cursos }, user) {
    const annoNum = parseInt(anno, 10) || await obtenerAnnoActivo();
    const nom = String(nombre || '').trim();
    if (!nom) throw new Error('El nombre del visor es obligatorio.');

    const campoIds = Array.isArray(campo_ids_asignados)
        ? [...new Set(campo_ids_asignados.map(x => parseInt(x, 10)).filter(n => !isNaN(n)))]
        : [];
    const hoja = String(hoja_preferida || 'Datos').trim() || 'Datos';
    const promFlag = promover_cursos ? 1 : 0;

    if (id) {
        await dbRun(
            `UPDATE pendientes_visores
             SET nombre = ?, descripcion = ?, campo_ids_asignados = ?, hoja_preferida = ?, anno = ?, promover_cursos = ?
             WHERE id = ?`,
            [nom, String(descripcion || '').trim(), JSON.stringify(campoIds), hoja, annoNum, promFlag, id]
        );
        // Re-emparejar registros sin match o sugeridos contra la nómina (promovida o normal)
        const regs = await dbAll(
            "SELECT id, nombre_completo, curso_planilla FROM pendientes_visor_registros WHERE visor_id = ? AND tipo_match IN ('no_encontrado', 'sugerido')",
            [id]
        );
        if (regs.length > 0) {
            const estRaw = (await listarEstudiantesAsistencia(annoNum, 'TODOS')).filter(e => !e.retirado);
            const mapaC = construirMapaCursosOficiales(estRaw);
            const estBase = prepararEstudiantesParaVisor(estRaw, Boolean(promFlag), mapaC);
            const idx = construirIndiceEstudiantes(estBase);
            for (const rg of regs) {
                const cNorm = resolverCursoCanonico(rg.curso_planilla, mapaC);
                const m = emparejarEstudiante(rg.nombre_completo, cNorm === 'Sin curso' ? '' : cNorm, estBase, idx);
                if (m.estudiante) {
                    await dbRun(
                        'UPDATE pendientes_visor_registros SET estudiante_id = ?, tipo_match = ? WHERE id = ?',
                        [m.estudiante.id, m.tipo_match, rg.id]
                    );
                }
            }
        }
        return dbGet('SELECT * FROM pendientes_visores WHERE id = ?', [id]);
    }

    const ins = await dbRun(
        `INSERT INTO pendientes_visores (anno, nombre, descripcion, campo_ids_asignados, hoja_preferida, promover_cursos, creado_por_email)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [annoNum, nom, String(descripcion || '').trim(), JSON.stringify(campoIds), hoja, promFlag, user?.email || '']
    );
    return dbGet('SELECT * FROM pendientes_visores WHERE id = ?', [ins.lastID]);
}

async function eliminarVisor(id) {
    await dbRun('DELETE FROM pendientes_visores WHERE id = ?', [id]);
    return { ok: true };
}

async function reiniciarRegistrosVisor(visor_id) {
    const visor = await dbGet('SELECT id FROM pendientes_visores WHERE id = ?', [visor_id]);
    if (!visor) throw new Error('Visor no encontrado.');
    await dbRun('DELETE FROM pendientes_visor_registros WHERE visor_id = ?', [visor_id]);
    await dbRun('DELETE FROM pendientes_visor_lotes WHERE visor_id = ?', [visor_id]);
    return { ok: true };
}

// ============================================================================
// IMPORTACIÓN ACUMULATIVA CON DEDUPLICACIÓN POR RUT Y EMPAREJAMIENTO
// ============================================================================

async function importarPlanillaVisor({ visor_id, buffer, fileName, user }) {
    const visor = await dbGet('SELECT * FROM pendientes_visores WHERE id = ? AND activo = 1', [visor_id]);
    if (!visor) throw new Error('Visor no encontrado.');
    if (!buffer || buffer.length === 0) throw new Error('Debe adjuntar un archivo Excel (.xlsx, .xls o .csv).');

    const wb = xlsx.read(buffer, { type: 'buffer', cellDates: false, raw: false });
    if (!wb.SheetNames || wb.SheetNames.length === 0) {
        throw new Error('El archivo no contiene hojas legibles.');
    }

    const hojaPref = normalizarTexto(visor.hoja_preferida || 'Datos');
    let sheetName = wb.SheetNames.find(n => normalizarTexto(n) === hojaPref);
    if (!sheetName) {
        sheetName = wb.SheetNames.find(n => normalizarTexto(n) === 'datos') || wb.SheetNames[0];
    }

    const ws = wb.Sheets[sheetName];
    const rows = xlsx.utils.sheet_to_json(ws, { defval: '' });
    if (!rows || rows.length === 0) {
        throw new Error(`La hoja "${sheetName}" está vacía o no tiene filas de datos.`);
    }

    const existentesRows = await dbAll(
        'SELECT rut_normalizado FROM pendientes_visor_registros WHERE visor_id = ?',
        [visor_id]
    );
    const existentesSet = new Set(existentesRows.map(r => r.rut_normalizado));

    const estudiantesRaw = (await listarEstudiantesAsistencia(visor.anno, 'TODOS')).filter(e => !e.retirado);
    const mapaCursos = construirMapaCursosOficiales(estudiantesRaw);
    const estudiantesOficiales = prepararEstudiantesParaVisor(estudiantesRaw, Boolean(visor.promover_cursos), mapaCursos);
    const indice = construirIndiceEstudiantes(estudiantesOficiales);

    let nuevosCount = 0;
    let duplicadosCount = 0;
    let sinRutCount = 0;
    const registrosParaInsertar = [];

    for (const row of rows) {
        const rutRaw = obtenerValorRow(row, ['Rut', 'rut', 'RUT', 'Run', 'RUN']);
        const dvRaw = obtenerValorRow(row, ['Dv', 'dv', 'DV']);
        const idRut = normalizarRut(rutRaw, dvRaw);

        if (!idRut) {
            sinRutCount++;
            continue;
        }
        if (existentesSet.has(idRut)) {
            duplicadosCount++;
            continue;
        }
        existentesSet.add(idRut);
        nuevosCount++;

        const paterno = obtenerValorRow(row, ['Paterno', 'paterno', 'Apellido_paterno', 'Apellido Paterno']);
        const materno = obtenerValorRow(row, ['Materno', 'materno', 'Apellido_materno', 'Apellido Materno']);
        const nombres = obtenerValorRow(row, ['Nombres', 'nombres', 'Nombre']);
        let nombreCompleto = `${paterno} ${materno} ${nombres}`.replace(/\s+/g, ' ').trim();
        if (!nombreCompleto) {
            nombreCompleto = obtenerValorRow(row, ['Estudiante', 'Nombre Completo', 'Nombre_completo', 'Alumno']) || 'Sin nombre';
        }

        const cursoPlanillaRaw = obtenerValorRow(row, ['Curso', 'curso', 'Grado']) || 'Sin curso';
        const cursoPlanilla = cursoPlanillaRaw === 'Sin curso' ? 'Sin curso' : resolverCursoCanonico(cursoPlanillaRaw, mapaCursos);

        const apNombre = obtenerValorRow(row, ['Nombre_apoderado', 'nombre_apoderado', 'Apoderado']);
        const apPaterno = obtenerValorRow(row, ['Paterno_apoderado', 'paterno_apoderado']);
        const apMaterno = obtenerValorRow(row, ['Materno_apoderado', 'materno_apoderado']);
        const apoderadoCompleto = `${apNombre} ${apPaterno} ${apMaterno}`.replace(/\s+/g, ' ').trim() || 'Sin apoderado';

        const telAp = obtenerValorRow(row, ['Telefono_apoderado', 'telefono_apoderado', 'Celular_apoderado', 'Telefono']);
        const emailAp = obtenerValorRow(row, ['Email_apoderado', 'email_apoderado', 'Correo_apoderado', 'Email']);

        // Emparejar contra lista oficial
        const match = emparejarEstudiante(nombreCompleto, cursoPlanilla === 'Sin curso' ? '' : cursoPlanilla, estudiantesOficiales, indice);

        registrosParaInsertar.push({
            rut_normalizado: idRut,
            rut_visual: formatearRutVisual(rutRaw, dvRaw),
            nombre_completo: nombreCompleto,
            curso_planilla: cursoPlanilla,
            apoderado_completo: apoderadoCompleto,
            telefono_apoderado: telAp,
            email_apoderado: emailAp,
            estudiante_id: match.estudiante ? match.estudiante.id : null,
            tipo_match: match.tipo_match,
            raw_json: JSON.stringify(row)
        });
    }

    let loteId = null;
    await dbRun('BEGIN TRANSACTION');
    try {
        const loteRes = await dbRun(
            `INSERT INTO pendientes_visor_lotes
             (visor_id, nombre_archivo, total_en_archivo, nuevos_agregados, duplicados_omitidos, sin_rut, usuario_email, usuario_nombre)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                visor_id,
                fileName || 'planilla.xlsx',
                rows.length,
                nuevosCount,
                duplicadosCount,
                sinRutCount,
                user?.email || '',
                user?.nombre || ''
            ]
        );
        loteId = loteRes.lastID;

        for (const reg of registrosParaInsertar) {
            await dbRun(
                `INSERT INTO pendientes_visor_registros
                 (visor_id, lote_id, rut_normalizado, rut_visual, nombre_completo, curso_planilla,
                  apoderado_completo, telefono_apoderado, email_apoderado, estado_revision,
                  estudiante_id, tipo_match, raw_json, actualizado_por_email)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pendiente', ?, ?, ?, ?)`,
                [
                    visor_id,
                    loteId,
                    reg.rut_normalizado,
                    reg.rut_visual,
                    reg.nombre_completo,
                    reg.curso_planilla,
                    reg.apoderado_completo,
                    reg.telefono_apoderado,
                    reg.email_apoderado,
                    reg.estudiante_id,
                    reg.tipo_match,
                    reg.raw_json,
                    user?.email || ''
                ]
            );
        }
        await dbRun('COMMIT');
    } catch (err) {
        await dbRun('ROLLBACK').catch(() => {});
        throw err;
    }

    return {
        ok: true,
        visor_id: Number(visor_id),
        lote_id: loteId,
        hoja_leida: sheetName,
        total_en_archivo: rows.length,
        nuevos_agregados: nuevosCount,
        duplicados_omitidos: duplicadosCount,
        sin_rut: sinRutCount
    };
}

// ============================================================================
// CONSULTA COMPLETA, CRUCE CON CHECKS Y PORCENTAJES POR CURSO
// ============================================================================

async function obtenerDatosVisor({ visor_id, curso = '', estado = '', solo_nuevos = false, match_estado = '', busqueda = '', user }) {
    const visor = await dbGet('SELECT * FROM pendientes_visores WHERE id = ? AND activo = 1', [visor_id]);
    if (!visor) {
        const err = new Error('Visor no encontrado.');
        err.statusCode = 404;
        throw err;
    }

    const config = await obtenerConfiguracionCompleta(user);
    const campoById = new Map(config.campos.map(c => [c.id, c]));
    const asignadosIdsRaw = safeJsonParse(visor.campo_ids_asignados, []).map(Number);
    const checksAsignados = asignadosIdsRaw.map(id => campoById.get(id)).filter(Boolean);

    const ultimoLote = await dbGet(
        'SELECT * FROM pendientes_visor_lotes WHERE visor_id = ? ORDER BY id DESC LIMIT 1',
        [visor_id]
    );

    const registrosRaw = await dbAll(
        `SELECT r.*, ae.nombre as oficial_nombre, ae.curso as oficial_curso
         FROM pendientes_visor_registros r
         LEFT JOIN asistencia_estudiantes ae ON ae.id = r.estudiante_id
         WHERE r.visor_id = ?
         ORDER BY r.id DESC`,
        [visor_id]
    );

    const estudiantesRaw = (await listarEstudiantesAsistencia(visor.anno, 'TODOS')).filter(e => !e.retirado);
    const mapaCursos = construirMapaCursosOficiales(estudiantesRaw);
    const promover = Boolean(visor.promover_cursos);
    const estudiantesOficiales = prepararEstudiantesParaVisor(estudiantesRaw, promover, mapaCursos);

    // Consultar registros de Control de Pendientes para estudiantes emparejados y checks asignados
    const estEmparejadosIds = [...new Set(registrosRaw.map(r => r.estudiante_id).filter(Boolean))];
    const checkIds = checksAsignados.map(c => c.id);
    const regCheckMap = new Map();

    if (estEmparejadosIds.length > 0 && checkIds.length > 0) {
        const estPh = estEmparejadosIds.map(() => '?').join(',');
        const cmpPh = checkIds.map(() => '?').join(',');
        const pendRegs = await dbAll(
            `SELECT * FROM pendientes_registros
             WHERE anno = ? AND estudiante_id IN (${estPh}) AND campo_id IN (${cmpPh})`,
            [visor.anno, ...estEmparejadosIds, ...checkIds]
        );
        pendRegs.forEach(pr => {
            regCheckMap.set(`${pr.estudiante_id}_${pr.campo_id}`, pr);
        });
    }

    // Enriquecer registros con checks y parsear raw_json para analítica
    const emparejadosEstSet = new Set();
    const registrosEnriquecidos = registrosRaw.map(r => {
        if (r.estudiante_id) emparejadosEstSet.add(r.estudiante_id);
        const raw = safeJsonParse(r.raw_json, {});
        const checks = {};
        for (const c of checksAsignados) {
            if (!r.estudiante_id) {
                checks[c.id] = null;
                continue;
            }
            const pr = regCheckMap.get(`${r.estudiante_id}_${c.id}`) || null;
            const esPend = evaluarSiPendiente(c, pr);
            checks[c.id] = {
                estado: pr ? pr.estado : (c.tipo === 'checkbox' ? 'pendiente' : 'al_dia'),
                valor: pr ? (pr.valor || '') : '',
                observacion: pr ? (pr.observacion || '') : '',
                es_pendiente: esPend
            };
        }

        const esNuevo = ultimoLote ? r.lote_id === ultimoLote.id : false;
        const cursoOrigen = r.oficial_curso ? resolverCursoCanonico(r.oficial_curso, mapaCursos) : null;
        const cursoProyectadoOficial = (promover && r.oficial_curso)
            ? promoverCursoSiguiente(r.oficial_curso, mapaCursos)
            : cursoOrigen;
        const cursoEfectivo = resolverCursoCanonico(cursoProyectadoOficial || r.curso_planilla || 'Sin curso', mapaCursos);

        // Indicadores adicionales de planilla (PIE / Salud)
        const diagPie = obtenerValorRow(raw, ['diagnostico_pie', 'diagnostico_pie_escuela_lenguaje', 'pie_tipo_discapacidad']);
        const condSalud = [
            obtenerValorRow(raw, ['asma']),
            obtenerValorRow(raw, ['diabetes']),
            obtenerValorRow(raw, ['epilepsia']),
            obtenerValorRow(raw, ['alergia_medicamentos'])
        ].some(tieneValorAfirmativo);

        return {
            id: r.id,
            visor_id: r.visor_id,
            lote_id: r.lote_id,
            es_nuevo: esNuevo,
            rut_normalizado: r.rut_normalizado,
            rut_visual: r.rut_visual,
            nombre_completo: r.nombre_completo,
            curso_planilla: r.curso_planilla,
            curso_origen: cursoOrigen,
            curso_efectivo: cursoEfectivo,
            anno_origen: visor.anno,
            anno_destino: promover ? visor.anno + 1 : visor.anno,
            apoderado_completo: r.apoderado_completo,
            telefono_apoderado: r.telefono_apoderado,
            email_apoderado: r.email_apoderado,
            estado_revision: r.estado_revision,
            observacion: r.observacion,
            estudiante_id: r.estudiante_id,
            tipo_match: r.tipo_match,
            oficial_nombre: r.oficial_nombre || '',
            oficial_curso: r.oficial_curso || '',
            actualizado_en: r.actualizado_en,
            checks,
            tiene_pie: tieneValorAfirmativo(diagPie),
            tiene_salud: condSalud,
            raw
        };
    });

    // Faltantes: estudiantes oficiales que no aparecen emparejados en el visor
    const faltantes = estudiantesOficiales.filter(e => !emparejadosEstSet.has(e.id));

    // Estadísticas por curso (siempre sobre el total del visor y matrícula oficial)
    const cursoStatsMap = new Map();
    const asegurarCurso = (cursoNombre) => {
        const nombreCanon = resolverCursoCanonico(cursoNombre, mapaCursos);
        const key = claveCanonicaCurso(nombreCanon) || 'sin_curso';
        if (!cursoStatsMap.has(key)) {
            cursoStatsMap.set(key, {
                curso: nombreCanon,
                matricula_oficial: 0,
                en_visor: 0,
                emparejados: 0,
                revisados: 0,
                pendientes: 0,
                observaciones: 0,
                nuevos_lote: 0,
                faltantes: 0,
                con_pie: 0,
                con_salud: 0,
                checks_al_dia: {}
            });
            checksAsignados.forEach(c => {
                cursoStatsMap.get(key).checks_al_dia[c.id] = 0;
            });
        }
        return cursoStatsMap.get(key);
    };

    estudiantesOficiales.forEach(e => {
        const st = asegurarCurso(e.curso);
        st.matricula_oficial++;
        if (!emparejadosEstSet.has(e.id)) st.faltantes++;
    });

    registrosEnriquecidos.forEach(r => {
        const st = asegurarCurso(r.curso_efectivo);
        st.en_visor++;
        if (r.estudiante_id) st.emparejados++;
        if (r.estado_revision === 'Revisado') st.revisados++;
        else if (r.estado_revision === 'Observación') st.observaciones++;
        else st.pendientes++;
        if (r.es_nuevo) st.nuevos_lote++;
        if (r.tiene_pie) st.con_pie++;
        if (r.tiene_salud) st.con_salud++;

        checksAsignados.forEach(c => {
            const chk = r.checks[c.id];
            if (chk && !chk.es_pendiente) {
                st.checks_al_dia[c.id] = (st.checks_al_dia[c.id] || 0) + 1;
            }
        });
    });

    const resumenCursos = Array.from(cursoStatsMap.values()).map(st => {
        const baseDenom = st.matricula_oficial > 0 ? st.matricula_oficial : st.en_visor;
        const pctCompletacion = baseDenom > 0 ? Math.min(100, Math.round((st.en_visor / baseDenom) * 100)) : 0;
        const pctRevisados = baseDenom > 0 ? Math.min(100, Math.round((st.revisados / baseDenom) * 100)) : 0;
        return {
            ...st,
            porcentaje_completacion: pctCompletacion,
            porcentaje_revisados: pctRevisados
        };
    }).sort((a, b) => a.curso.localeCompare(b.curso, 'es', { numeric: true }));

    // Cursos disponibles para filtro
    const cursosDisponibles = resumenCursos.map(c => c.curso);

    // Aplicar filtros de tabla
    const cursoKeyFiltro = curso && curso !== 'TODOS' ? claveCanonicaCurso(curso) : '';
    const qNorm = busqueda ? normalizarTexto(busqueda) : '';

    const registrosFiltrados = registrosEnriquecidos.filter(r => {
        if (solo_nuevos && !r.es_nuevo) return false;
        if (cursoKeyFiltro && claveCanonicaCurso(r.curso_efectivo) !== cursoKeyFiltro) return false;
        if (estado && r.estado_revision !== estado) return false;
        if (match_estado === 'emparejado' && !r.estudiante_id) return false;
        if (match_estado === 'no_encontrado' && r.estudiante_id) return false;
        if (qNorm) {
            const haystack = normalizarTexto(`${r.rut_normalizado} ${r.rut_visual} ${r.nombre_completo} ${r.apoderado_completo} ${r.oficial_nombre}`);
            if (!haystack.includes(qNorm)) return false;
        }
        return true;
    });

    const faltantesFiltrados = faltantes.filter(e => {
        if (cursoKeyFiltro && claveCanonicaCurso(e.curso) !== cursoKeyFiltro) return false;
        if (qNorm && !normalizarTexto(`${e.nombre} ${e.curso}`).includes(qNorm)) return false;
        return true;
    });

    // KPIs globales
    const kpis = {
        total_visor: registrosEnriquecidos.length,
        nuevos_lote: ultimoLote ? registrosEnriquecidos.filter(r => r.es_nuevo).length : 0,
        pendientes: registrosEnriquecidos.filter(r => r.estado_revision === 'Pendiente').length,
        revisados: registrosEnriquecidos.filter(r => r.estado_revision === 'Revisado').length,
        observaciones: registrosEnriquecidos.filter(r => r.estado_revision === 'Observación').length,
        emparejados: registrosEnriquecidos.filter(r => Boolean(r.estudiante_id)).length,
        sin_emparejar: registrosEnriquecidos.filter(r => !r.estudiante_id).length,
        matricula_oficial: estudiantesOficiales.length,
        faltantes: faltantes.length,
        porcentaje_global: estudiantesOficiales.length > 0
            ? Math.min(100, Math.round((emparejadosEstSet.size / estudiantesOficiales.length) * 100))
            : 0
    };

    return {
        visor: {
            ...visor,
            campo_ids_asignados: checksAsignados.map(c => c.id)
        },
        ultimo_lote: ultimoLote || null,
        checks_asignados: checksAsignados,
        kpis,
        cursos_disponibles: cursosDisponibles,
        resumen_cursos: resumenCursos,
        registros: registrosFiltrados,
        faltantes: faltantesFiltrados,
        estudiantes_oficiales: estudiantesOficiales.map(e => ({ id: e.id, nombre: e.nombre, curso: e.curso }))
    };
}

async function actualizarRegistroVisor({ id, estado_revision, observacion, estudiante_id, user }) {
    const reg = await dbGet('SELECT * FROM pendientes_visor_registros WHERE id = ?', [id]);
    if (!reg) {
        const err = new Error('Registro del visor no encontrado.');
        err.statusCode = 404;
        throw err;
    }

    const estadosValidos = ['Pendiente', 'Revisado', 'Observación'];
    const nuevoEstado = estado_revision && estadosValidos.includes(estado_revision)
        ? estado_revision
        : reg.estado_revision;
    const nuevaObs = observacion !== undefined ? String(observacion) : reg.observacion;

    let nuevoEstId = reg.estudiante_id;
    let nuevoTipoMatch = reg.tipo_match;
    if (estudiante_id !== undefined) {
        nuevoEstId = estudiante_id ? parseInt(estudiante_id, 10) : null;
        nuevoTipoMatch = nuevoEstId ? 'manual' : 'no_encontrado';
    }

    await dbRun(
        `UPDATE pendientes_visor_registros
         SET estado_revision = ?, observacion = ?, estudiante_id = ?, tipo_match = ?,
             actualizado_por_email = ?, actualizado_en = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [nuevoEstado, nuevaObs, nuevoEstId, nuevoTipoMatch, user?.email || '', id]
    );

    return dbGet('SELECT * FROM pendientes_visor_registros WHERE id = ?', [id]);
}

// ============================================================================
// CRUCE BIDIRECCIONAL HACIA CHECKS DE CONTROL DE PENDIENTES
// ============================================================================

async function previsualizarCruceCheck({ visor_id, campo_id, criterio_estado = 'Revisado', accion = 'desbloquear', observacion_defecto = '', user }) {
    const visor = await dbGet('SELECT * FROM pendientes_visores WHERE id = ? AND activo = 1', [visor_id]);
    if (!visor) throw new Error('Visor no encontrado.');

    const campo = await obtenerCampoConArea(campo_id);
    if (!campo) throw new Error('Debe seleccionar un check o campo válido.');
    if (!usuarioTieneAccesoArea(user, campo)) {
        const err = new Error(`Acceso denegado: no tienes permisos para el área "${campo.area_nombre}".`);
        err.statusCode = 403;
        throw err;
    }

    const registros = await dbAll(
        `SELECT r.*, ae.nombre as oficial_nombre, ae.curso as oficial_curso
         FROM pendientes_visor_registros r
         LEFT JOIN asistencia_estudiantes ae ON ae.id = r.estudiante_id
         WHERE r.visor_id = ?`,
        [visor_id]
    );

    const elegibles = registros.filter(r => {
        if (criterio_estado === 'TODOS') return true;
        return r.estado_revision === criterio_estado;
    });

    const emparejados = elegibles.filter(r => Boolean(r.estudiante_id));
    const sinMatch = elegibles.filter(r => !r.estudiante_id);

    const prevMap = new Map();
    if (emparejados.length > 0) {
        const estIds = [...new Set(emparejados.map(r => r.estudiante_id))];
        const ph = estIds.map(() => '?').join(',');
        const prevRows = await dbAll(
            `SELECT * FROM pendientes_registros WHERE anno = ? AND campo_id = ? AND estudiante_id IN (${ph})`,
            [visor.anno, campo.id, ...estIds]
        );
        prevRows.forEach(p => prevMap.set(p.estudiante_id, p));
    }

    const accionFinal = accion === 'bloquear' ? 'bloquear' : 'desbloquear';
    const items = emparejados.map(r => {
        const prev = prevMap.get(r.estudiante_id) || null;
        const { estado: estadoNuevo } = resolverEstadoValorParaAccion(campo, accionFinal, prev);
        const estadoAnterior = prev ? prev.estado : (campo.tipo === 'checkbox' ? 'pendiente' : 'al_dia');
        return {
            visor_registro_id: r.id,
            estudiante_id: r.estudiante_id,
            estudiante_nombre: r.oficial_nombre || r.nombre_completo,
            curso: r.oficial_curso || r.curso_planilla,
            rut_visual: r.rut_visual,
            estado_visor: r.estado_revision,
            estado_anterior: estadoAnterior,
            estado_nuevo: estadoNuevo,
            cambiara: estadoAnterior !== estadoNuevo,
            observacion: r.observacion || observacion_defecto || ''
        };
    });

    return {
        visor_id: visor.id,
        visor_nombre: visor.nombre,
        anno: visor.anno,
        campo: {
            id: campo.id,
            nombre: campo.nombre,
            area_nombre: campo.area_nombre,
            tipo: campo.tipo
        },
        accion: accionFinal,
        criterio_estado,
        resumen: {
            total_criterio: elegibles.length,
            emparejados: emparejados.length,
            sin_match: sinMatch.length,
            con_cambio: items.filter(i => i.cambiara).length
        },
        items
    };
}

async function aplicarCruceCheck({ visor_id, campo_id, accion, observacion_defecto = '', items = [], user }) {
    const visor = await dbGet('SELECT * FROM pendientes_visores WHERE id = ? AND activo = 1', [visor_id]);
    if (!visor) throw new Error('Visor no encontrado.');

    const payloadItems = (items || []).map(it => ({
        estudiante_id: it.estudiante_id,
        aplicar: it.aplicar !== false,
        observacion: it.observacion !== undefined ? it.observacion : observacion_defecto
    }));

    return aplicarCargaMasiva({
        campo_id,
        anno: visor.anno,
        accion: accion === 'bloquear' ? 'bloquear' : 'desbloquear',
        observacion_defecto,
        items: payloadItems,
        user
    });
}

// ============================================================================
// EXPORTACIÓN EXCEL / CSV (REGISTROS O RESUMEN POR CURSO)
// ============================================================================

async function exportarVisor({ visor_id, formato = 'xlsx', vista = 'registros', user }) {
    const datos = await obtenerDatosVisor({ visor_id, user });
    const fecha = new Date().toISOString().slice(0, 10);
    const slug = normalizarTexto(datos.visor.nombre).replace(/[^a-z0-9]+/g, '_').slice(0, 30) || 'visor';

    let rows = [];
    let sheetName = 'Visor';
    if (vista === 'cursos') {
        sheetName = 'Porcentajes_por_Curso';
        rows = datos.resumen_cursos.map(c => {
            const obj = {
                Curso: c.curso,
                'Matrícula Oficial': c.matricula_oficial,
                'En Visor': c.en_visor,
                'Emparejados': c.emparejados,
                'Faltantes': c.faltantes,
                '% Completación': `${c.porcentaje_completacion}%`,
                'Revisados': c.revisados,
                '% Revisados': `${c.porcentaje_revisados}%`,
                'Pendientes': c.pendientes,
                'Con Observaciones': c.observaciones,
                'Nuevos Último Lote': c.nuevos_lote,
                'Con PIE': c.con_pie,
                'Antec. Salud': c.con_salud
            };
            datos.checks_asignados.forEach(chk => {
                obj[`Al día: ${chk.nombre}`] = c.checks_al_dia[chk.id] || 0;
            });
            return obj;
        });
    } else {
        sheetName = 'Registros_Visor';
        rows = datos.registros.map(r => {
            const obj = {
                'Estado Revisión': r.estado_revision,
                'Observación': r.observacion || '',
                'RUT': r.rut_visual,
                'Estudiante': r.nombre_completo,
                'Curso': r.curso_efectivo,
                'Cruce Lista Oficial': r.estudiante_id ? `${r.oficial_nombre} (${r.tipo_match})` : 'Sin coincidencia',
                'Apoderado': r.apoderado_completo,
                'Teléfono': r.telefono_apoderado,
                'Email': r.email_apoderado,
                'Nuevo Último Lote': r.es_nuevo ? 'SÍ' : 'NO',
                'Fecha Carga': r.actualizado_en || ''
            };
            datos.checks_asignados.forEach(chk => {
                const cVal = r.checks[chk.id];
                obj[`Check: ${chk.nombre}`] = !cVal ? 'Sin vínculo' : (cVal.es_pendiente ? 'Pendiente' : 'Al día');
            });
            return obj;
        });
    }

    const ws = xlsx.utils.json_to_sheet(rows);
    const wb = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(wb, ws, sheetName);

    if (formato === 'csv') {
        const csv = xlsx.utils.sheet_to_csv(ws);
        return {
            buffer: Buffer.from('\uFEFF' + csv, 'utf8'),
            filename: `${slug}_${vista}_${fecha}.csv`,
            contentType: 'text/csv; charset=utf-8'
        };
    }

    const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
    return {
        buffer,
        filename: `${slug}_${vista}_${fecha}.xlsx`,
        contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    };
}

module.exports = {
    inicializarTablasVisor,
    listarVisores,
    guardarVisor,
    eliminarVisor,
    reiniciarRegistrosVisor,
    importarPlanillaVisor,
    obtenerDatosVisor,
    actualizarRegistroVisor,
    previsualizarCruceCheck,
    aplicarCruceCheck,
    exportarVisor
};
