/**
 * Servicio: Generador de Informes Personalizados de Asistencia
 * Plataforma Unificada - Colegio Cerro Grande La Serena
 *
 * Permite generar informes (Vista previa JSON, PDF institucional y Excel .xlsx)
 * filtrando por:
 *  - Todo el registro disponible o rango de fechas personalizado (desde / hasta)
 *  - Todo el colegio, un curso específico o un estudiante específico
 *  - Año escolar, inclusión de retirados y umbral de alerta de asistencia (ej. 85%)
 */

const xlsx = require('xlsx');
const PDFDocument = require('pdfkit');
const asistenciaService = require('./asistencia');

function queryGet(sql, params = []) {
    return new Promise((resolve, reject) => {
        asistenciaService.getDb().get(sql, params, (err, row) => err ? reject(err) : resolve(row));
    });
}

function queryAll(sql, params = []) {
    return new Promise((resolve, reject) => {
        asistenciaService.getDb().all(sql, params, (err, rows) => err ? reject(err) : resolve(rows || []));
    });
}

function formatearFechaCL(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '-';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
}

function nombreDiaSemana(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return dias[dt.getDay()] || '';
}

function redondear1(n) {
    return Math.round((Number(n) || 0) * 10) / 10;
}

// ============================================================================
// 1. OPCIONES PARA EL FORMULARIO (fechas min/max, años, cursos, estudiantes)
// ============================================================================
async function obtenerOpcionesInforme({ anno = null, curso = null, incluirRetirados = true } = {}) {
    let annoActivo = parseInt(anno, 10);
    if (!annoActivo) {
        const cfg = await queryGet("SELECT valor FROM config_global WHERE clave = 'anno_activo_predeterminado'");
        annoActivo = (cfg && cfg.valor) ? parseInt(cfg.valor, 10) : new Date().getFullYear();
    }

    const rangoDiaria = await queryGet(
        "SELECT MIN(fecha) as min_fecha, MAX(fecha) as max_fecha, COUNT(DISTINCT fecha) as total_dias FROM asistencia_diaria WHERE tomada = 1"
    );
    const rangoReg = await queryGet(
        "SELECT MIN(fecha) as min_fecha, MAX(fecha) as max_fecha FROM asistencia_registros"
    );

    const fechasMin = [rangoDiaria?.min_fecha, rangoReg?.min_fecha].filter(Boolean).sort();
    const fechasMax = [rangoDiaria?.max_fecha, rangoReg?.max_fecha].filter(Boolean).sort();

    const annosRows = await queryAll("SELECT DISTINCT anno FROM asistencia_estudiantes ORDER BY anno DESC");
    const annosSet = new Set(annosRows.map(r => r.anno).filter(Boolean));
    annosSet.add(annoActivo);

    let sqlEst = "SELECT id, nombre, curso, curso_normalizado, orden, retirado, fecha_retiro, anno FROM asistencia_estudiantes WHERE anno = ?";
    const paramsEst = [annoActivo];
    if (curso && curso !== 'TODOS') {
        sqlEst += " AND curso_normalizado = ?";
        paramsEst.push(asistenciaService.normalizarCurso(curso));
    }
    if (!incluirRetirados) {
        sqlEst += " AND retirado = 0";
    }
    sqlEst += " ORDER BY curso_normalizado ASC, orden ASC, nombre ASC";
    const estudiantes = await queryAll(sqlEst, paramsEst);

    const cfgAsis = await asistenciaService.obtenerConfiguracion();

    return {
        annoActivo,
        annosDisponibles: Array.from(annosSet).sort((a, b) => b - a),
        fechaMinima: fechasMin[0] || `${annoActivo}-03-01`,
        fechaMaxima: fechasMax[fechasMax.length - 1] || asistenciaService.obtenerFechaHoraChile().fecha,
        totalDiasRegistrados: rangoDiaria ? (rangoDiaria.total_dias || 0) : 0,
        cursos: asistenciaService.CURSOS_OFICIALES,
        estudiantes,
        calendarioSemestre: {
            fecha_inicio_anno: cfgAsis.anno_escolar_sugerido ? (cfgAsis.anno_escolar_sugerido.fecha_inicio || `${annoActivo}-03-01`) : `${annoActivo}-03-01`,
            cierre_semestre_1: cfgAsis.cierre_semestre_1 || '',
            inicio_semestre_2: cfgAsis.inicio_semestre_2 || '',
            cierre_semestre_2: cfgAsis.cierre_semestre_2 || ''
        }
    };
}

// ============================================================================
// 2. RECOPILACIÓN DE DATOS DEL INFORME PERSONALIZADO
// ============================================================================
async function generarDatosInforme({
    alcance = 'colegio',       // 'colegio' | 'curso' | 'estudiante'
    todoElRegistro = true,
    fechaInicio = null,
    fechaFin = null,
    curso = null,
    estudianteId = null,
    anno = null,
    incluirRetirados = false,
    umbralAlerta = 85,
    soloAusenciasDetalle = true
} = {}) {
    let annoNum = parseInt(anno, 10);
    if (!annoNum) {
        const cfg = await queryGet("SELECT valor FROM config_global WHERE clave = 'anno_activo_predeterminado'");
        annoNum = (cfg && cfg.valor) ? parseInt(cfg.valor, 10) : new Date().getFullYear();
    }
    const umbral = Math.min(100, Math.max(0, parseFloat(umbralAlerta) || 85));

    // Determinar rango de fechas efectivo
    let fIni = fechaInicio && /^\d{4}-\d{2}-\d{2}$/.test(fechaInicio) ? fechaInicio : null;
    let fFin = fechaFin && /^\d{4}-\d{2}-\d{2}$/.test(fechaFin) ? fechaFin : null;

    if (todoElRegistro || !fIni || !fFin) {
        const r1 = await queryGet(
            "SELECT MIN(fecha) as min_f, MAX(fecha) as max_f FROM asistencia_diaria WHERE tomada = 1 AND fecha LIKE ?",
            [`${annoNum}-%`]
        );
        const r2 = await queryGet(
            "SELECT MIN(fecha) as min_f, MAX(fecha) as max_f FROM asistencia_registros WHERE fecha LIKE ?",
            [`${annoNum}-%`]
        );
        const mins = [r1?.min_f, r2?.min_f].filter(Boolean).sort();
        const maxs = [r1?.max_f, r2?.max_f].filter(Boolean).sort();
        if (todoElRegistro) {
            fIni = mins[0] || `${annoNum}-03-01`;
            fFin = maxs[maxs.length - 1] || asistenciaService.obtenerFechaHoraChile().fecha;
        } else {
            fIni = fIni || mins[0] || `${annoNum}-03-01`;
            fFin = fFin || maxs[maxs.length - 1] || asistenciaService.obtenerFechaHoraChile().fecha;
        }
    }

    if (fIni > fFin) {
        const tmp = fIni;
        fIni = fFin;
        fFin = tmp;
    }

    // Validar alcance
    let cursoNorm = null;
    let cursoLegible = 'Todos los cursos';
    let estudianteObj = null;

    if (alcance === 'estudiante') {
        if (!estudianteId) throw new Error('Debe seleccionar un estudiante para el informe individual.');
        estudianteObj = await queryGet("SELECT * FROM asistencia_estudiantes WHERE id = ?", [estudianteId]);
        if (!estudianteObj) throw new Error('Estudiante no encontrado.');
        cursoNorm = estudianteObj.curso_normalizado;
        cursoLegible = asistenciaService.formatearCursoLegible(cursoNorm);
        annoNum = estudianteObj.anno || annoNum;
    } else if (alcance === 'curso') {
        if (!curso) throw new Error('Debe seleccionar un curso.');
        cursoNorm = asistenciaService.normalizarCurso(curso);
        cursoLegible = asistenciaService.formatearCursoLegible(cursoNorm);
    }

    // 0. Contexto de exclusión por cierre de semestre o término anticipado/extendido por curso
    const extrasRows = await queryAll(
        "SELECT fecha FROM asistencia_dias_especiales WHERE tipo = 'CLASE_EXTRA' AND fecha >= ? AND fecha <= ?",
        [fIni, fFin]
    );
    const extrasSet = new Set(extrasRows.map(r => r.fecha));
    const ctxPorAnno = new Map();
    async function estaExcluidoCursoFecha(cNorm, fStr) {
        if (!fStr || extrasSet.has(fStr)) return false;
        const y = parseInt(String(fStr).slice(0, 4), 10) || annoNum;
        if (!ctxPorAnno.has(y)) {
            ctxPorAnno.set(y, await asistenciaService.obtenerContextoCierreAsistencia(y));
        }
        const ctx = ctxPorAnno.get(y);
        return asistenciaService.evaluarExclusionCursoEnFecha(cNorm, fStr, ctx).excluido;
    }

    // 1. Obtener días efectivamente tomados en el rango
    let sqlDiaria = "SELECT * FROM asistencia_diaria WHERE tomada = 1 AND fecha >= ? AND fecha <= ?";
    const paramsDiaria = [fIni, fFin];
    if (cursoNorm) {
        sqlDiaria += " AND curso_normalizado = ?";
        paramsDiaria.push(cursoNorm);
    }
    sqlDiaria += " ORDER BY fecha ASC, curso_normalizado ASC";
    const diariasRaw = await queryAll(sqlDiaria, paramsDiaria);
    const diarias = [];
    for (const d of diariasRaw) {
        if (!(await estaExcluidoCursoFecha(d.curso_normalizado, d.fecha))) {
            diarias.push(d);
        }
    }

    // Mapa de fechas tomadas por curso
    const fechasPorCurso = new Map();
    const resumenDiarioPorCurso = new Map();
    for (const d of diarias) {
        if (!fechasPorCurso.has(d.curso_normalizado)) fechasPorCurso.set(d.curso_normalizado, new Set());
        fechasPorCurso.get(d.curso_normalizado).add(d.fecha);

        if (!resumenDiarioPorCurso.has(d.curso_normalizado)) {
            resumenDiarioPorCurso.set(d.curso_normalizado, {
                curso_normalizado: d.curso_normalizado,
                curso: asistenciaService.formatearCursoLegible(d.curso_normalizado),
                dias_registrados: 0,
                suma_matricula: 0,
                suma_presentes: 0,
                suma_ausentes: 0
            });
        }
        const agg = resumenDiarioPorCurso.get(d.curso_normalizado);
        agg.dias_registrados++;
        agg.suma_matricula += Number(d.matricula_total || 0);
        agg.suma_presentes += Number(d.presentes || 0);
        agg.suma_ausentes += Number(d.ausentes || 0);
    }

    // 2. Obtener estudiantes involucrados
    let sqlEst = "SELECT * FROM asistencia_estudiantes WHERE anno = ?";
    const paramsEst = [annoNum];
    if (alcance === 'estudiante') {
        sqlEst += " AND id = ?";
        paramsEst.push(estudianteObj.id);
    } else if (cursoNorm) {
        sqlEst += " AND curso_normalizado = ?";
        paramsEst.push(cursoNorm);
    }
    if (!incluirRetirados && alcance !== 'estudiante') {
        sqlEst += " AND retirado = 0";
    }
    sqlEst += " ORDER BY curso_normalizado ASC, orden ASC, nombre ASC";
    const estudiantes = await queryAll(sqlEst, paramsEst);

    // 3. Obtener registros individuales de inasistencias/observaciones en el rango
    let sqlReg = "SELECT * FROM asistencia_registros WHERE fecha >= ? AND fecha <= ?";
    const paramsReg = [fIni, fFin];
    if (alcance === 'estudiante') {
        sqlReg += " AND estudiante_id = ?";
        paramsReg.push(estudianteObj.id);
    } else if (cursoNorm) {
        sqlReg += " AND curso_normalizado = ?";
        paramsReg.push(cursoNorm);
    }
    sqlReg += " ORDER BY fecha ASC";
    const registrosRaw = await queryAll(sqlReg, paramsReg);
    const registros = [];
    for (const r of registrosRaw) {
        if (!(await estaExcluidoCursoFecha(r.curso_normalizado, r.fecha))) {
            registros.push(r);
        }
    }

    // Indexar registros por estudiante y fecha
    const regPorEst = new Map();
    for (const r of registros) {
        if (!regPorEst.has(r.estudiante_id)) regPorEst.set(r.estudiante_id, new Map());
        regPorEst.get(r.estudiante_id).set(r.fecha, r);
        // Asegurar que la fecha también exista en fechasPorCurso si hubiera un registro suelto
        if (!fechasPorCurso.has(r.curso_normalizado)) fechasPorCurso.set(r.curso_normalizado, new Set());
        fechasPorCurso.get(r.curso_normalizado).add(r.fecha);
    }

    // 4. Calcular métricas por estudiante
    const detalleEstudiantes = [];
    const historialDiarioEstudiante = [];
    const detalleInasistencias = [];

    for (const est of estudiantes) {
        const setFechasCurso = fechasPorCurso.get(est.curso_normalizado) || new Set();
        const fechasOrdenadas = Array.from(setFechasCurso).sort();
        const mapaRegEst = regPorEst.get(est.id) || new Map();

        let diasHabilesEst = 0;
        let presentes = 0;
        let ausentes = 0;
        const fechasAusentes = [];

        for (const f of fechasOrdenadas) {
            // Si el estudiante fue retirado antes de esta fecha, no contar días posteriores a su retiro
            if (est.retirado && est.fecha_retiro && f > est.fecha_retiro) continue;
            diasHabilesEst++;
            const reg = mapaRegEst.get(f);
            const esAusente = reg && Number(reg.ausente) === 1;
            const obs = reg ? (reg.observacion || '') : '';

            if (esAusente) {
                ausentes++;
                fechasAusentes.push(f);
                detalleInasistencias.push({
                    fecha: f,
                    fecha_cl: formatearFechaCL(f),
                    dia_semana: nombreDiaSemana(f),
                    curso: asistenciaService.formatearCursoLegible(est.curso_normalizado),
                    estudiante_id: est.id,
                    estudiante: est.nombre,
                    observacion: obs
                });
            } else {
                presentes++;
            }

            if (alcance === 'estudiante') {
                if (!soloAusenciasDetalle || esAusente || obs) {
                    historialDiarioEstudiante.push({
                        fecha: f,
                        fecha_cl: formatearFechaCL(f),
                        dia_semana: nombreDiaSemana(f),
                        estado: esAusente ? 'Ausente' : 'Presente',
                        ausente: !!esAusente,
                        observacion: obs,
                        registrado_por: reg ? (reg.registrado_nombre || reg.registrado_por || '') : ''
                    });
                }
            }
        }

        const pct = diasHabilesEst > 0 ? redondear1((presentes / diasHabilesEst) * 100) : 100;
        const enRiesgo = diasHabilesEst > 0 && pct < umbral;

        detalleEstudiantes.push({
            id: est.id,
            orden: est.orden,
            nombre: est.nombre,
            curso: asistenciaService.formatearCursoLegible(est.curso_normalizado),
            curso_normalizado: est.curso_normalizado,
            retirado: !!est.retirado,
            fecha_retiro: est.fecha_retiro || null,
            dias_registrados: diasHabilesEst,
            presentes,
            ausentes,
            porcentaje: pct,
            en_riesgo: enRiesgo,
            ultima_ausencia: fechasAusentes.length ? fechasAusentes[fechasAusentes.length - 1] : null
        });
    }

    // 5. Resumen por curso (ordenado según catálogo oficial)
    const resumenCursos = [];
    const cursosConDatos = new Set([
        ...Array.from(resumenDiarioPorCurso.keys()),
        ...detalleEstudiantes.map(e => e.curso_normalizado)
    ]);

    for (const cNorm of cursosConDatos) {
        const agg = resumenDiarioPorCurso.get(cNorm);
        const estsCurso = detalleEstudiantes.filter(e => e.curso_normalizado === cNorm);
        const estsRiesgo = estsCurso.filter(e => e.en_riesgo).length;

        const sumPres = agg ? agg.suma_presentes : estsCurso.reduce((a, b) => a + b.presentes, 0);
        const sumAus = agg ? agg.suma_ausentes : estsCurso.reduce((a, b) => a + b.ausentes, 0);
        const sumTot = sumPres + sumAus;
        const pctCurso = sumTot > 0 ? redondear1((sumPres / sumTot) * 100) : 0;

        resumenCursos.push({
            curso_normalizado: cNorm,
            curso: asistenciaService.formatearCursoLegible(cNorm),
            dias_registrados: agg ? agg.dias_registrados : (fechasPorCurso.get(cNorm)?.size || 0),
            total_estudiantes: estsCurso.length,
            estudiantes_en_riesgo: estsRiesgo,
            total_presentes: sumPres,
            total_ausentes: sumAus,
            porcentaje_promedio: pctCurso
        });
    }

    const resumenCursosOrdenado = asistenciaService.ordenarPorCurso(resumenCursos, 'curso_normalizado');

    // 6. KPIs Globales del Informe
    const fechasUnicas = new Set(diarias.map(d => d.fecha));
    const totalPresentesGlobal = detalleEstudiantes.length > 0
        ? detalleEstudiantes.reduce((acc, e) => acc + e.presentes, 0)
        : resumenCursosOrdenado.reduce((acc, c) => acc + c.total_presentes, 0);
    const totalAusentesGlobal = detalleEstudiantes.length > 0
        ? detalleEstudiantes.reduce((acc, e) => acc + e.ausentes, 0)
        : resumenCursosOrdenado.reduce((acc, c) => acc + c.total_ausentes, 0);
    const totalAsistPosibles = totalPresentesGlobal + totalAusentesGlobal;
    const porcentajeGlobal = totalAsistPosibles > 0
        ? redondear1((totalPresentesGlobal / totalAsistPosibles) * 100)
        : 0;
    const totalEnRiesgo = detalleEstudiantes.filter(e => e.en_riesgo).length;

    const { fecha: hoyStr, hora: horaStr } = asistenciaService.obtenerFechaHoraChile();

    return {
        meta: {
            alcance,
            todo_el_registro: !!todoElRegistro,
            fecha_inicio: fIni,
            fecha_fin: fFin,
            fecha_inicio_cl: formatearFechaCL(fIni),
            fecha_fin_cl: formatearFechaCL(fFin),
            anno: annoNum,
            curso: cursoLegible,
            curso_normalizado: cursoNorm,
            estudiante: estudianteObj ? {
                id: estudianteObj.id,
                nombre: estudianteObj.nombre,
                curso: cursoLegible,
                retirado: !!estudianteObj.retirado,
                fecha_retiro: estudianteObj.fecha_retiro || null
            } : null,
            incluir_retirados: !!incluirRetirados,
            umbral_alerta: umbral,
            generado_en: `${formatearFechaCL(hoyStr)} ${horaStr}`
        },
        kpis: {
            dias_con_registro: alcance === 'estudiante' && detalleEstudiantes[0]
                ? detalleEstudiantes[0].dias_registrados
                : fechasUnicas.size,
            total_cursos: resumenCursosOrdenado.length,
            total_estudiantes: detalleEstudiantes.length,
            total_presentes: totalPresentesGlobal,
            total_ausentes: totalAusentesGlobal,
            porcentaje_asistencia: porcentajeGlobal,
            estudiantes_en_riesgo: totalEnRiesgo
        },
        resumen_cursos: resumenCursosOrdenado,
        estudiantes: detalleEstudiantes,
        historial_estudiante: historialDiarioEstudiante,
        detalle_inasistencias: detalleInasistencias.sort((a, b) => b.fecha.localeCompare(a.fecha))
    };
}

// ============================================================================
// 3. GENERACIÓN DE EXCEL (.xlsx)
// ============================================================================
function generarExcelInforme(datos) {
    const wb = xlsx.utils.book_new();
    const { meta, kpis } = datos;

    // Hoja 1: Resumen Ejecutivo
    const resumenRows = [
        ['COLEGIO CERRO GRANDE LA SERENA — INFORME DE ASISTENCIA'],
        ['Generado el:', meta.generado_en],
        ['Alcance:', meta.alcance === 'estudiante' ? `Estudiante: ${meta.estudiante.nombre} (${meta.curso})` : (meta.alcance === 'curso' ? `Curso: ${meta.curso}` : 'Todo el establecimiento')],
        ['Período:', meta.todo_el_registro ? `Todo el registro disponible (${meta.fecha_inicio_cl} al ${meta.fecha_fin_cl})` : `${meta.fecha_inicio_cl} al ${meta.fecha_fin_cl}`],
        ['Año Escolar:', meta.anno],
        ['Umbral de Alerta:', `${meta.umbral_alerta}%`],
        [],
        ['INDICADOR', 'VALOR'],
        ['Días con asistencia registrada', kpis.dias_con_registro],
        ['Total cursos evaluados', kpis.total_cursos],
        ['Total estudiantes evaluados', kpis.total_estudiantes],
        ['Total asistencias (presentes)', kpis.total_presentes],
        ['Total inasistencias (ausentes)', kpis.total_ausentes],
        ['Porcentaje de asistencia promedio', `${kpis.porcentaje_asistencia}%`],
        [`Estudiantes bajo umbral (< ${meta.umbral_alerta}%)`, kpis.estudiantes_en_riesgo]
    ];
    const wsResumen = xlsx.utils.aoa_to_sheet(resumenRows);
    wsResumen['!cols'] = [{ wch: 38 }, { wch: 46 }];
    xlsx.utils.book_append_sheet(wb, wsResumen, 'Resumen');

    // Hoja 2: Resumen por Curso (si alcance es colegio o curso)
    if (datos.resumen_cursos && datos.resumen_cursos.length > 0 && meta.alcance !== 'estudiante') {
        const rowsCursos = datos.resumen_cursos.map(c => ({
            'Curso': c.curso,
            'Días Registrados': c.dias_registrados,
            'Estudiantes': c.total_estudiantes,
            'Presentes': c.total_presentes,
            'Ausentes': c.total_ausentes,
            '% Asistencia': `${c.porcentaje_promedio}%`,
            [`Bajo ${meta.umbral_alerta}%`]: c.estudiantes_en_riesgo
        }));
        const wsCursos = xlsx.utils.json_to_sheet(rowsCursos);
        wsCursos['!cols'] = [{ wch: 16 }, { wch: 16 }, { wch: 13 }, { wch: 12 }, { wch: 12 }, { wch: 14 }, { wch: 13 }];
        xlsx.utils.book_append_sheet(wb, wsCursos, 'Por Curso');
    }

    // Hoja 3: Detalle por Estudiante
    if (datos.estudiantes && datos.estudiantes.length > 0) {
        const rowsEst = datos.estudiantes.map(e => ({
            'Curso': e.curso,
            'N°': e.orden || '',
            'Estudiante': e.nombre,
            'Estado Matrícula': e.retirado ? `Retirado (${e.fecha_retiro || ''})` : 'Activo',
            'Días Registrados': e.dias_registrados,
            'Presentes': e.presentes,
            'Ausentes': e.ausentes,
            '% Asistencia': `${e.porcentaje}%`,
            'Situación': e.en_riesgo ? `ALERTA (< ${meta.umbral_alerta}%)` : 'Normal',
            'Última Ausencia': e.ultima_ausencia ? formatearFechaCL(e.ultima_ausencia) : '-'
        }));
        const wsEst = xlsx.utils.json_to_sheet(rowsEst);
        wsEst['!cols'] = [{ wch: 15 }, { wch: 6 }, { wch: 32 }, { wch: 18 }, { wch: 16 }, { wch: 11 }, { wch: 11 }, { wch: 14 }, { wch: 18 }, { wch: 16 }];
        xlsx.utils.book_append_sheet(wb, wsEst, 'Estudiantes');
    }

    // Hoja 4: Detalle Cronológico (Individual o Inasistencias)
    if (meta.alcance === 'estudiante') {
        const rowsHist = (datos.historial_estudiante || []).map(h => ({
            'Fecha': h.fecha_cl,
            'Día': h.dia_semana,
            'Estado': h.estado,
            'Observación': h.observacion || '',
            'Registrado Por': h.registrado_por || ''
        }));
        const wsHist = xlsx.utils.json_to_sheet(rowsHist.length ? rowsHist : [{ Mensaje: 'Sin registros en el período seleccionado.' }]);
        wsHist['!cols'] = [{ wch: 14 }, { wch: 13 }, { wch: 12 }, { wch: 42 }, { wch: 24 }];
        xlsx.utils.book_append_sheet(wb, wsHist, 'Detalle Diario');
    } else {
        const rowsInas = (datos.detalle_inasistencias || []).map(i => ({
            'Fecha': i.fecha_cl,
            'Día': i.dia_semana,
            'Curso': i.curso,
            'Estudiante': i.estudiante,
            'Observación': i.observacion || ''
        }));
        const wsInas = xlsx.utils.json_to_sheet(rowsInas.length ? rowsInas : [{ Mensaje: 'Sin inasistencias registradas en el período.' }]);
        wsInas['!cols'] = [{ wch: 14 }, { wch: 13 }, { wch: 15 }, { wch: 32 }, { wch: 40 }];
        xlsx.utils.book_append_sheet(wb, wsInas, 'Inasistencias');
    }

    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
}

// ============================================================================
// 4. GENERACIÓN DE PDF INSTITUCIONAL (Colegio Cerro Grande La Serena)
// ============================================================================
function generarPdfInforme(datos) {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ size: 'LETTER', margin: 42, bufferPages: true });
            const chunks = [];
            doc.on('data', c => chunks.push(c));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);

            const AZUL = '#0B3B8C';
            const ROJO = '#C8102E';
            const GRIS_OSC = '#1E293B';
            const GRIS_MED = '#64748B';
            const BG_SUAVE = '#F1F5F9';
            const pageW = doc.page.width - doc.page.margins.left - doc.page.margins.right;
            const leftX = doc.page.margins.left;

            const { meta, kpis } = datos;

            // Encabezado Institucional
            doc.fillColor(AZUL).font('Helvetica-Bold').fontSize(15)
                .text('COLEGIO CERRO GRANDE LA SERENA', leftX, 36);
            doc.fillColor(GRIS_MED).font('Helvetica').fontSize(9.5)
                .text('INFORME DE ASISTENCIA ESCOLAR', leftX, 54);
            doc.fillColor(GRIS_MED).fontSize(8.5)
                .text(`Generado: ${meta.generado_en}`, leftX, 40, { width: pageW, align: 'right' });

            // Línea institucional azul + acento rojo
            doc.moveTo(leftX, 70).lineTo(leftX + pageW, 70).lineWidth(2).strokeColor(AZUL).stroke();
            doc.moveTo(leftX, 73).lineTo(leftX + 120, 73).lineWidth(1.5).strokeColor(ROJO).stroke();

            // Bloque de Metadata
            let y = 84;
            doc.roundedRect(leftX, y, pageW, 56, 6).fillAndStroke(BG_SUAVE, '#CBD5E1');
            doc.fillColor(GRIS_OSC).font('Helvetica-Bold').fontSize(9.5);

            const tituloAlcance = meta.alcance === 'estudiante'
                ? `Estudiante: ${meta.estudiante.nombre} (${meta.curso})`
                : (meta.alcance === 'curso' ? `Curso: ${meta.curso}` : 'Alcance: Todo el Establecimiento');
            const textoPeriodo = meta.todo_el_registro
                ? `Todo el registro disponible (${meta.fecha_inicio_cl} al ${meta.fecha_fin_cl})`
                : `Del ${meta.fecha_inicio_cl} al ${meta.fecha_fin_cl}`;

            doc.text(tituloAlcance, leftX + 12, y + 10, { width: pageW - 24 });
            doc.font('Helvetica').fontSize(9).fillColor('#334155');
            doc.text(`Período: ${textoPeriodo}   |   Año Escolar: ${meta.anno}   |   Umbral alerta: ${meta.umbral_alerta}%`, leftX + 12, y + 27, { width: pageW - 24 });
            doc.text(`Estudiantes retirados: ${meta.incluir_retirados ? 'Incluidos' : 'Excluidos'}`, leftX + 12, y + 40);

            y += 68;

            // KPIs en 4 cajas
            const boxGap = 8;
            const boxW = (pageW - boxGap * 3) / 4;
            const kpiCards = [
                { lbl: 'Asistencia Promedio', val: `${kpis.porcentaje_asistencia}%`, color: kpis.porcentaje_asistencia < meta.umbral_alerta ? ROJO : '#059669' },
                { lbl: 'Días Registrados', val: String(kpis.dias_con_registro), color: AZUL },
                { lbl: 'Presentes / Ausentes', val: `${kpis.total_presentes} / ${kpis.total_ausentes}`, color: GRIS_OSC },
                { lbl: meta.alcance === 'estudiante' ? 'Estado Mineduc' : `Bajo ${meta.umbral_alerta}%`, val: meta.alcance === 'estudiante' ? (kpis.estudiantes_en_riesgo > 0 ? 'EN RIESGO' : 'NORMAL') : String(kpis.estudiantes_en_riesgo), color: kpis.estudiantes_en_riesgo > 0 ? ROJO : '#059669' }
            ];

            kpiCards.forEach((c, idx) => {
                const bx = leftX + idx * (boxW + boxGap);
                doc.roundedRect(bx, y, boxW, 44, 5).fillAndStroke('#FFFFFF', '#CBD5E1');
                doc.fillColor(GRIS_MED).font('Helvetica').fontSize(7.5).text(c.lbl.toUpperCase(), bx + 8, y + 7, { width: boxW - 16 });
                doc.fillColor(c.color).font('Helvetica-Bold').fontSize(13).text(c.val, bx + 8, y + 20, { width: boxW - 16 });
            });
            y += 58;

            function ensureSpace(needed) {
                if (y + needed > doc.page.height - 52) {
                    doc.addPage();
                    y = 42;
                }
            }

            function drawTableHeader(cols) {
                ensureSpace(24);
                doc.rect(leftX, y, pageW, 20).fill(AZUL);
                doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8);
                let cx = leftX;
                cols.forEach(col => {
                    doc.text(col.label, cx + 4, y + 6, { width: col.w - 8, align: col.align || 'left', ellipsis: true });
                    cx += col.w;
                });
                y += 20;
            }

            function drawTableRow(cols, values, idx, highlightRed = false) {
                const rowH = 18;
                ensureSpace(rowH + 4);
                const bg = highlightRed ? '#FEF2F2' : (idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC');
                doc.rect(leftX, y, pageW, rowH).fill(bg);
                doc.moveTo(leftX, y + rowH).lineTo(leftX + pageW, y + rowH).lineWidth(0.4).strokeColor('#E2E8F0').stroke();

                let cx = leftX;
                cols.forEach((col, i) => {
                    doc.fillColor(highlightRed && col.boldOnAlert ? ROJO : GRIS_OSC)
                        .font(col.bold || (highlightRed && col.boldOnAlert) ? 'Helvetica-Bold' : 'Helvetica')
                        .fontSize(8)
                        .text(String(values[i] ?? ''), cx + 4, y + 5, { width: col.w - 8, align: col.align || 'left', ellipsis: true, lineBreak: false });
                    cx += col.w;
                });
                y += rowH;
            }

            // SECCIÓN A: Si alcance === 'colegio', tabla resumen por curso
            if (meta.alcance === 'colegio') {
                doc.fillColor(AZUL).font('Helvetica-Bold').fontSize(11).text('1. Resumen Consolidado por Curso', leftX, y);
                y += 16;
                const colsCursos = [
                    { label: 'Curso', w: 130, bold: true },
                    { label: 'Días Reg.', w: 65, align: 'center' },
                    { label: 'Alumnos', w: 65, align: 'center' },
                    { label: 'Presentes', w: 75, align: 'center' },
                    { label: 'Ausentes', w: 70, align: 'center' },
                    { label: '% Asist.', w: 65, align: 'center', boldOnAlert: true },
                    { label: `< ${meta.umbral_alerta}%`, w: pageW - 470, align: 'center', boldOnAlert: true }
                ];
                drawTableHeader(colsCursos);
                datos.resumen_cursos.forEach((c, idx) => {
                    drawTableRow(colsCursos, [
                        c.curso, c.dias_registrados, c.total_estudiantes, c.total_presentes, c.total_ausentes, `${c.porcentaje_promedio}%`, c.estudiantes_en_riesgo
                    ], idx, c.porcentaje_promedio < meta.umbral_alerta);
                });
                y += 14;

                // Estudiantes en riesgo en todo el establecimiento
                const enRiesgoLista = datos.estudiantes.filter(e => e.en_riesgo).sort((a, b) => a.porcentaje - b.porcentaje);
                if (enRiesgoLista.length > 0) {
                    ensureSpace(50);
                    doc.fillColor(ROJO).font('Helvetica-Bold').fontSize(11).text(`2. Estudiantes en Riesgo de Asistencia (< ${meta.umbral_alerta}%)`, leftX, y);
                    y += 16;
                    const colsRiesgo = [
                        { label: 'Curso', w: 95 },
                        { label: 'Estudiante', w: 205, bold: true },
                        { label: 'Días', w: 50, align: 'center' },
                        { label: 'Pres.', w: 55, align: 'center' },
                        { label: 'Aus.', w: 55, align: 'center' },
                        { label: '% Asist.', w: pageW - 460, align: 'center', boldOnAlert: true }
                    ];
                    drawTableHeader(colsRiesgo);
                    enRiesgoLista.forEach((e, idx) => {
                        drawTableRow(colsRiesgo, [
                            e.curso, e.nombre, e.dias_registrados, e.presentes, e.ausentes, `${e.porcentaje}%`
                        ], idx, true);
                    });
                }
            }

            // SECCIÓN B: Si alcance === 'curso', lista completa de estudiantes del curso
            if (meta.alcance === 'curso') {
                doc.fillColor(AZUL).font('Helvetica-Bold').fontSize(11).text(`Detalle de Asistencia — ${meta.curso}`, leftX, y);
                y += 16;
                const colsEst = [
                    { label: 'N°', w: 30, align: 'center' },
                    { label: 'Estudiante', w: 220, bold: true },
                    { label: 'Días', w: 50, align: 'center' },
                    { label: 'Presentes', w: 60, align: 'center' },
                    { label: 'Ausentes', w: 60, align: 'center' },
                    { label: '% Asist.', w: 55, align: 'center', boldOnAlert: true },
                    { label: 'Situación', w: pageW - 475, align: 'center', boldOnAlert: true }
                ];
                drawTableHeader(colsEst);
                datos.estudiantes.forEach((e, idx) => {
                    drawTableRow(colsEst, [
                        e.orden || (idx + 1),
                        e.nombre + (e.retirado ? ' (Ret.)' : ''),
                        e.dias_registrados,
                        e.presentes,
                        e.ausentes,
                        `${e.porcentaje}%`,
                        e.en_riesgo ? 'ALERTA' : 'Normal'
                    ], idx, e.en_riesgo);
                });
            }

            // SECCIÓN C: Si alcance === 'estudiante', historial cronológico
            if (meta.alcance === 'estudiante') {
                doc.fillColor(AZUL).font('Helvetica-Bold').fontSize(11).text('Detalle Cronológico de Registros', leftX, y);
                y += 16;
                const hist = datos.historial_estudiante || [];
                if (hist.length === 0) {
                    doc.fillColor(GRIS_MED).font('Helvetica-Oblique').fontSize(9.5)
                        .text('No se registran inasistencias ni observaciones para este estudiante en el período seleccionado.', leftX, y);
                } else {
                    const colsHist = [
                        { label: 'Fecha', w: 75 },
                        { label: 'Día', w: 75 },
                        { label: 'Estado', w: 70, align: 'center', boldOnAlert: true },
                        { label: 'Observación / Justificación', w: pageW - 220 }
                    ];
                    drawTableHeader(colsHist);
                    hist.forEach((h, idx) => {
                        drawTableRow(colsHist, [h.fecha_cl, h.dia_semana, h.estado, h.observacion || '-'], idx, h.ausente);
                    });
                }
            }

            // Numeración de páginas
            const range = doc.bufferedPageRange();
            for (let i = range.start; i < range.start + range.count; i++) {
                doc.switchToPage(i);
                doc.fillColor(GRIS_MED).font('Helvetica').fontSize(8)
                    .text(
                        `Colegio Cerro Grande La Serena — Sistema de Asistencia   |   Página ${i + 1} de ${range.count}`,
                        leftX,
                        doc.page.height - 32,
                        { width: pageW, align: 'right' }
                    );
            }

            doc.end();
        } catch (err) {
            reject(err);
        }
    });
}

module.exports = {
    obtenerOpcionesInforme,
    generarDatosInforme,
    generarExcelInforme,
    generarPdfInforme
};
