const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const xlsx = require('xlsx');
const sqlite3 = require('sqlite3').verbose();

const cargaService = require('../server/services/carga_docente');
const planService = require('../server/services/planificacion');
const horariosCargaRouter = require('../server/api/horarios_carga');

const TEST_ANNO = 2099;
const TEST_EMAIL = 'test.carga.2099@colegiocerrogrande.cl';
const TEST_NOMBRE = 'Juan López Test 2099';
const dbPath = path.join(__dirname, '..', 'server', 'db', 'colegio.db');

function dbRun(db, sql, params = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
}

function dbGet(db, sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

function validarScriptsHtml(relPath) {
    const full = path.join(__dirname, '..', relPath);
    const html = fs.readFileSync(full, 'utf8');
    const re = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
    let m;
    let count = 0;
    while ((m = re.exec(html)) !== null) {
        const code = m[1];
        if (!code || !code.trim()) continue;
        new vm.Script(code, { filename: `${relPath}#script${count}` });
        count++;
    }
    return count;
}

function extraerFuncionCalcularProgresoUnidad() {
    const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'planificacion.html'), 'utf8');
    const start = html.indexOf('function calcularProgresoUnidad(u)');
    const end = html.indexOf('function renderizarHtmlResumenAvanceSemanal(u, idx)');
    assert(start > -1 && end > start, 'No se encontró calcularProgresoUnidad en planificacion.html');
    const fnCode = html.slice(start, end);
    const sandbox = { calcularSemanasEscolaresRango: () => 0 };
    vm.runInNewContext(fnCode, sandbox);
    return sandbox.calcularProgresoUnidad;
}

async function runTests() {
    const db = new sqlite3.Database(dbPath);
    try {
        await cargaService.vaciarHorariosAnno(TEST_ANNO);
        await dbRun(db, 'DELETE FROM carga_docente_detalle WHERE anno = ?', [TEST_ANNO]);
        await dbRun(db, 'DELETE FROM carga_docente_resumen WHERE anno = ?', [TEST_ANNO]);
        await dbRun(db, 'DELETE FROM usuarios WHERE email = ?', [TEST_EMAIL]);

        // 1. Admin role guard (strict active role)
        const { esAdminActivoEstricto } = horariosCargaRouter._helpers;
        const makeReq = (rol, esAdminBase = false) => ({
            isAuthenticated: () => true,
            user: { email: 'u@colegio.cl', rol, esAdminBase, esVisitanteInstitucional: false }
        });
        assert.strictEqual(esAdminActivoEstricto(makeReq('Administrador', true)), true, 'Administrador debe pasar');
        assert.strictEqual(esAdminActivoEstricto(makeReq('ADMIN', true)), true, 'ADMIN debe pasar');
        assert.strictEqual(esAdminActivoEstricto(makeReq('Profesor', true)), false, 'Admin en modo Profesor NO debe pasar');
        assert.strictEqual(esAdminActivoEstricto(makeReq('Coordinación Pedagógica', false)), false, 'Coordinación NO debe pasar');
        assert.strictEqual(esAdminActivoEstricto(makeReq('Profesor', false)), false, 'Profesor NO debe pasar');
        console.log('OK: Guard de rol Admin estricto');

        // 2. Manual carga docente + expansion + XLSX template/import
        await dbRun(db, 'INSERT INTO usuarios (email, nombre, rol, activo) VALUES (?, ?, ?, 1)', [TEST_EMAIL, TEST_NOMBRE, 'Profesor']);
        await cargaService.guardarCargaDocente({
            anno: TEST_ANNO,
            docente_email: TEST_EMAIL,
            docente_nombre: TEST_NOMBRE,
            horas_contrato: 38,
            asignaciones: [
                { curso: '5to basico A', asignatura: 'Matemáticas', clases_semanales: 3 },
                { curso: '3ro basico A', asignatura: 'Biología', clases_semanales: 2 }
            ],
            actualizado_por: 'test@colegio.cl'
        });

        const listaManual = await cargaService.listarCargaDocente(TEST_ANNO);
        const docM = listaManual.docentes.find(d => d.docente_email === TEST_EMAIL);
        assert(docM, 'Debe existir docente en listado de carga');
        assert.strictEqual(docM.horas_contrato, 38);
        assert.strictEqual(docM.total_clases_semanales, 5);
        assert.strictEqual(docM.asignaciones.length, 2);

        const plantBuf = cargaService.generarPlantillaCargaExcel();
        assert(Buffer.isBuffer(plantBuf) && plantBuf.length > 0, 'Plantilla carga XLSX debe generarse');

        // Test XLSX import expanding "5to básico" to A y B
        const wbC = xlsx.utils.book_new();
        const wsC = xlsx.utils.json_to_sheet([
            { Docente_Nombre: 'Profe Expand 2099', Docente_Email: '', Horas_Contrato: 30, Curso: '5to básico', Asignatura: 'CIENCIAS NATURALES', Clases_Semanales: 2 }
        ]);
        xlsx.utils.book_append_sheet(wbC, wsC, 'Carga_Docente');
        const resImpC = await cargaService.importarCargaExcel(xlsx.write(wbC, { type: 'buffer', bookType: 'xlsx' }), { anno: TEST_ANNO, modo: 'actualizar_docentes' });
        assert.strictEqual(resImpC.asignaciones_importadas, 2, '5to básico debe expandirse a A y B');
        assert.strictEqual(resImpC.usuarios_creados, 1, 'Debe crear usuario faltante desde la carga');
        const uAuto = await dbGet(db, 'SELECT email, nombre, rol, activo FROM usuarios WHERE nombre = ?', ['Profe Expand 2099']);
        assert(uAuto && uAuto.rol === 'Profesor' && uAuto.activo === 1, 'Usuario auto-creado debe quedar activo con rol Profesor');
        console.log('OK: Carga manual y XLSX con expansión de nivel + auto-creación de usuario');

        // 3. Hybrid sessions: sin horarios -> carga docente (sin día)
        const sesSinHor = await planService.obtenerSesionesClasesSemana('5° BASICO A', 'MATEMATICA', TEST_ANNO);
        assert.strictEqual(sesSinHor.origen, 'carga_docente');
        assert.strictEqual(sesSinHor.sesiones.length, 3);
        assert.strictEqual(sesSinHor.sesiones[0].dia, '');

        const cursosDoc = await planService.obtenerCursosDocente(TEST_EMAIL, TEST_NOMBRE, TEST_ANNO);
        assert(cursosDoc.todosLosCursos.length >= 20, 'todosLosCursos no debe quedar vacío sin horarios');
        assert(cursosDoc.todasLasAsignaturas.length > 0, 'todasLasAsignaturas no debe quedar vacío sin horarios');
        assert.strictEqual(cursosDoc.miCargaResumen.horas_contrato, 38);
        assert.strictEqual(cursosDoc.miCargaResumen.total_clases_semanales, 5);
        const asigMat = cursosDoc.misAsignaciones.find(a => a.curso === '5° BASICO A' && a.asignatura === 'MATEMATICA');
        const asigBio = cursosDoc.misAsignaciones.find(a => a.curso === '3° BASICO A' && a.asignatura === 'BIOLOGIA');
        assert(asigMat && asigMat.clases_semanales === 3);
        assert(asigBio && asigBio.clases_semanales === 2);

        const semPlanSinHor = await planService.obtenerPlanificadorSemanalDocente({ email: TEST_EMAIL, nombre: TEST_NOMBRE }, '2099-03-10', TEST_ANNO);
        const cMatSem = semPlanSinHor.cursos.find(c => c.curso === '5° BASICO A' && c.asignatura === 'MATEMATICA');
        const cBioSem = semPlanSinHor.cursos.find(c => c.curso === '3° BASICO A' && c.asignatura === 'BIOLOGIA');
        assert(cMatSem && cMatSem.sesiones.length === 3 && cMatSem.sesiones[0].dia === '');
        assert(cBioSem && cBioSem.sesiones.length === 2 && cBioSem.sesiones[0].dia === '');
        console.log('OK: Fallback híbrido sin horarios (solo cantidad de clases)');

        // 4. Import horarios XLSX -> extrae día exacto; vaciarHorariosAnno -> vuelve a carga_docente
        const plantHorBuf = cargaService.generarPlantillaHorariosExcel();
        assert(Buffer.isBuffer(plantHorBuf) && plantHorBuf.length > 0);
        const wbH = xlsx.utils.book_new();
        const wsH = xlsx.utils.json_to_sheet([
            { CURSO: '5° BASICO A', DIA: 'LUNES', BLOQUE: 1, ASIGNATURA: 'MATEMATICA', PROFESOR: TEST_NOMBRE },
            { CURSO: '5° BASICO A', DIA: 'LUNES', BLOQUE: 2, ASIGNATURA: 'MATEMATICA', PROFESOR: TEST_NOMBRE },
            { CURSO: '5° BASICO A', DIA: 'MIERCOLES', BLOQUE: 3, ASIGNATURA: 'MATEMATICA', PROFESOR: TEST_NOMBRE }
        ]);
        xlsx.utils.book_append_sheet(wbH, wsH, 'Horarios');
        const resImpH = await cargaService.importarHorariosExcel(xlsx.write(wbH, { type: 'buffer', bookType: 'xlsx' }), { anno: TEST_ANNO, modo: 'reemplazar_anno' });
        assert.strictEqual(resImpH.bloques_importados, 3);

        const sesConHor = await planService.obtenerSesionesClasesSemana('5° BASICO A', 'MATEMATICA', TEST_ANNO);
        assert.strictEqual(sesConHor.origen, 'horarios');
        assert.strictEqual(sesConHor.sesiones.length, 3);
        assert.strictEqual(sesConHor.sesiones[0].dia, 'Lunes');
        assert.strictEqual(sesConHor.sesiones[1].dia, 'Miercoles');
        assert.strictEqual(sesConHor.sesiones[2].dia, ''); // 3ra clase desde carga

        const resVaciar = await cargaService.vaciarHorariosAnno(TEST_ANNO);
        assert.strictEqual(resVaciar.eliminados, 3);
        const cntHor = await dbGet(db, 'SELECT COUNT(*) AS c FROM horarios WHERE anno = ?', [TEST_ANNO]);
        assert.strictEqual(cntHor.c, 0);
        const sesPostVaciar = await planService.obtenerSesionesClasesSemana('5° BASICO A', 'MATEMATICA', TEST_ANNO);
        assert.strictEqual(sesPostVaciar.origen, 'carga_docente');
        assert.strictEqual(sesPostVaciar.sesiones.length, 3);
        console.log('OK: Importación horarios XLSX, extracción de día y vaciarHorariosAnno');

        // 5. Weekly progress formula (backend + frontend exact match, ONLY 3 dimensions)
        const calcFront = extraerFuncionCalcularProgresoUnidad();

        const unidad8SemSoloOA1 = {
            desglose_semanal: Array.from({ length: 8 }, (_, i) => ({
                semana: i + 1,
                tema: '',
                oas_semana: i === 0 ? ['OA 1'] : [],
                recursos: 'Guía PDF no debe contar como tic',
                tags: [],
                dua_adecuaciones: ''
            }))
        };
        const avBack1 = planService.calcularAvanceSemanalUnidades([unidad8SemSoloOA1]);
        const avFront1 = calcFront(unidad8SemSoloOA1);
        assert.strictEqual(avBack1.total_semanas, 8);
        assert.strictEqual(avBack1.oas_ok, 1);
        assert.strictEqual(avBack1.tema_ok, 0);
        assert.strictEqual(avBack1.dua_ok, 0);
        assert.strictEqual(avBack1.tics_completados, 1);
        assert.strictEqual(avBack1.tics_totales, 24);
        assert.strictEqual(avBack1.completa, false);
        assert.strictEqual(avFront1.dimensiones.oas.completados, 1);
        assert.strictEqual(avFront1.dimensiones.oas.total, 8);
        assert.strictEqual(avFront1.dimensiones.tema.completados, 0);
        assert.strictEqual(avFront1.dimensiones.dua.completados, 0);
        assert.strictEqual(avFront1.completados, 1);
        assert.strictEqual(avFront1.total, 24);
        assert.strictEqual(avFront1.completa, false);

        const unidad0Sem = { desglose_semanal: [] };
        const avFront0 = calcFront(unidad0Sem);
        assert.strictEqual(avFront0.completa, false);
        assert.strictEqual(avFront0.porcentaje, 0);

        const unidad8Completa = {
            desglose_semanal: Array.from({ length: 8 }, (_, i) => ({
                semana: i + 1,
                tema: `Tema ${i + 1}`,
                oas_semana: ['OA 1'],
                tags: ['DUA'],
                dua_adecuaciones: ''
            }))
        };
        const avBackFull = planService.calcularAvanceSemanalUnidades([unidad8Completa]);
        const avFrontFull = calcFront(unidad8Completa);
        assert.strictEqual(avBackFull.tics_completados, 24);
        assert.strictEqual(avBackFull.avance_semanal_pct, 100);
        assert.strictEqual(avBackFull.completa, true);
        assert.strictEqual(avFrontFull.completados, 24);
        assert.strictEqual(avFrontFull.porcentaje, 100);
        assert.strictEqual(avFrontFull.completa, true);
        console.log('OK: Fórmula de avance semanal (Tema / OAs / DUA, X de N semanas)');

        // 6. Frontend <script> syntax validation
        const sHor = validarScriptsHtml('public/horarios.html');
        const sUsr = validarScriptsHtml('public/usuarios.html');
        const sPlan = validarScriptsHtml('public/planificacion.html');
        console.log(`OK: Sintaxis JS embebida válida (horarios:${sHor}, usuarios:${sUsr}, planificacion:${sPlan})`);
    } finally {
        await cargaService.vaciarHorariosAnno(TEST_ANNO).catch(() => {});
        await dbRun(db, 'DELETE FROM carga_docente_detalle WHERE anno = ?', [TEST_ANNO]).catch(() => {});
        await dbRun(db, 'DELETE FROM carga_docente_resumen WHERE anno = ?', [TEST_ANNO]).catch(() => {});
        await dbRun(db, 'DELETE FROM usuarios WHERE email = ? OR nombre = ?', [TEST_EMAIL, 'Profe Expand 2099']).catch(() => {});
        db.close();
    }
}

runTests().catch(err => {
    console.error('TEST FAIL:', err);
    process.exit(1);
});
