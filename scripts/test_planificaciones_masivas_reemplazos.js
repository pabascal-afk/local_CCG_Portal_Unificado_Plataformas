const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const xlsx = require('xlsx');
const sqlite3 = require('sqlite3').verbose();

const cargaService = require('../server/services/carga_docente');
const planService = require('../server/services/planificacion');

const TEST_ANNO = 2099;
const TITULAR_EMAIL = 'titular.2099@colegiocerrogrande.cl';
const TITULAR_NOMBRE = 'Docente Titular 2099';
const TEMP_EMAIL = 'temp.reemp.2099@colegiocerrogrande.cl';
const TEMP_NOMBRE = 'Docente Temporal 2099';
const ADMIN_USER = { email: 'admin.test@colegiocerrogrande.cl', nombre: 'Admin Test', rol: 'Administrador' };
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
        if (!m[1] || !m[1].trim()) continue;
        new vm.Script(m[1], { filename: `${relPath}#script${count}` });
        count++;
    }
    return count;
}

async function cleanup(db) {
    await planService.vaciarPlanificacionesAnio(TEST_ANNO, ADMIN_USER).catch(() => {});
    await cargaService.vaciarHorariosAnno(TEST_ANNO).catch(() => {});
    await dbRun(db, 'DELETE FROM docentes_reemplazos WHERE anno = ?', [TEST_ANNO]).catch(() => {});
    await dbRun(db, 'DELETE FROM carga_docente_detalle WHERE anno = ?', [TEST_ANNO]).catch(() => {});
    await dbRun(db, 'DELETE FROM carga_docente_resumen WHERE anno = ?', [TEST_ANNO]).catch(() => {});
    await dbRun(db, 'DELETE FROM usuarios WHERE email IN (?, ?)', [TITULAR_EMAIL, TEMP_EMAIL]).catch(() => {});
}

async function runTests() {
    const db = new sqlite3.Database(dbPath);
    try {
        await cleanup(db);

        // Seed titular + carga docente + horarios
        await dbRun(db, 'INSERT INTO usuarios (email, nombre, rol, activo) VALUES (?, ?, ?, 1)', [TITULAR_EMAIL, TITULAR_NOMBRE, 'Profesor']);
        await cargaService.guardarCargaDocente({
            anno: TEST_ANNO,
            docente_email: TITULAR_EMAIL,
            docente_nombre: TITULAR_NOMBRE,
            horas_contrato: 30,
            asignaciones: [
                { curso: '5° BASICO A', asignatura: 'MATEMATICA', clases_semanales: 3 },
                { curso: '3° BASICO A', asignatura: 'BIOLOGIA', clases_semanales: 2 }
            ],
            actualizado_por: ADMIN_USER.email
        });
        await dbRun(db, 'INSERT INTO horarios (curso, dia, bloque, asignatura, profesor, anno) VALUES (?, ?, ?, ?, ?, ?)', ['6° BASICO B', 'LUNES', 1, 'HISTORIA', TITULAR_NOMBRE, TEST_ANNO]);
        await dbRun(db, 'INSERT INTO horarios (curso, dia, bloque, asignatura, profesor, anno) VALUES (?, ?, ?, ?, ?, ?)', ['6° BASICO B', 'LUNES', 2, 'HISTORIA', TITULAR_NOMBRE, TEST_ANNO]);

        // 1. Preview & assign from carga_docente
        const prevCarga = await planService.previsualizarAsignacionMasiva(TEST_ANNO, 'carga_docente');
        assert.strictEqual(prevCarga.total_detectados, 2);
        assert.strictEqual(prevCarga.nuevas, 2);
        assert.strictEqual(prevCarga.ya_existentes, 0);

        const resAsigCarga = await planService.asignarPlanificacionesMasivas({
            anio: TEST_ANNO,
            origen: 'carga_docente',
            modo_existentes: 'omitir',
            precargar_unidades_curriculo: false
        }, ADMIN_USER);
        assert.strictEqual(resAsigCarga.creadas, 2);
        assert.strictEqual(resAsigCarga.omitidas, 0);

        // Re-run omit mode -> no duplicates
        const resAsigCarga2 = await planService.asignarPlanificacionesMasivas({
            anio: TEST_ANNO,
            origen: 'carga_docente',
            modo_existentes: 'omitir',
            precargar_unidades_curriculo: false
        }, ADMIN_USER);
        assert.strictEqual(resAsigCarga2.creadas, 0);
        assert.strictEqual(resAsigCarga2.omitidas, 2);

        // 2. Preview & assign from horarios
        const prevHor = await planService.previsualizarAsignacionMasiva(TEST_ANNO, 'horarios');
        assert.strictEqual(prevHor.total_detectados, 1);
        assert.strictEqual(prevHor.nuevas, 1);

        const resAsigHor = await planService.asignarPlanificacionesMasivas({
            anio: TEST_ANNO,
            origen: 'horarios',
            modo_existentes: 'omitir',
            precargar_unidades_curriculo: false
        }, ADMIN_USER);
        assert.strictEqual(resAsigHor.creadas, 1);

        // Update docente preserves units
        const pMat = await dbGet(db, 'SELECT id FROM planificaciones WHERE anio = ? AND curso = ? AND asignatura = ?', [TEST_ANNO, '5° BASICO A', 'MATEMATICA']);
        const uCntAntes = await dbGet(db, 'SELECT COUNT(*) AS c FROM planificaciones_unidades WHERE planificacion_id = ?', [pMat.id]);
        await dbRun(db, 'UPDATE planificaciones SET docente_responsable = ? WHERE id = ?', ['Otro Docente Viejo', pMat.id]);
        const resUpd = await planService.asignarPlanificacionesMasivas({
            anio: TEST_ANNO,
            origen: 'carga_docente',
            modo_existentes: 'actualizar_docente'
        }, ADMIN_USER);
        assert.strictEqual(resUpd.actualizadas, 2);
        const pMatDesp = await dbGet(db, 'SELECT docente_responsable FROM planificaciones WHERE id = ?', [pMat.id]);
        const uCntDesp = await dbGet(db, 'SELECT COUNT(*) AS c FROM planificaciones_unidades WHERE planificacion_id = ?', [pMat.id]);
        assert.strictEqual(pMatDesp.docente_responsable, TITULAR_NOMBRE);
        assert.strictEqual(uCntDesp.c, uCntAntes.c);
        console.log('OK: Asignación masiva desde Carga Horaria y Horarios (sin duplicados, preserva unidades)');

        // 3. Replacement with temporary teacher (licencia)
        const resReemp = await cargaService.crearReemplazoDocente({
            anno: TEST_ANNO,
            titular_email: TITULAR_EMAIL,
            titular_nombre: TITULAR_NOMBRE,
            modo_reemplazante: 'temporal',
            reemplazante_nombre: TEMP_NOMBRE,
            reemplazante_email: TEMP_EMAIL,
            pin_temporal: '4321',
            fecha_inicio: '2099-03-01',
            fecha_fin: '2099-03-31',
            motivo: 'Licencia médica test',
            agregar_como_codocente: true
        }, ADMIN_USER);
        assert.strictEqual(resReemp.usuario_temporal_creado, true);
        assert(resReemp.planes_codocente_actualizados >= 3);

        const uTemp = await dbGet(db, 'SELECT email, activo, pin FROM usuarios WHERE email = ?', [TEMP_EMAIL]);
        assert(uTemp && uTemp.activo === 1 && uTemp.pin === '4321');

        const cursosTemp = await planService.obtenerCursosDocente(TEMP_EMAIL, TEMP_NOMBRE, TEST_ANNO);
        assert(cursosTemp.reemplazosQueCubro.length === 1);
        assert(cursosTemp.misAsignaciones.some(a => a.curso === '5° BASICO A' && a.es_reemplazo && a.reemplazando_a === TITULAR_NOMBRE));
        assert(cursosTemp.misAsignaciones.some(a => a.curso === '6° BASICO B' && a.es_reemplazo));

        const semTemp = await planService.obtenerPlanificadorSemanalDocente({ email: TEMP_EMAIL, nombre: TEMP_NOMBRE }, '2099-03-10', TEST_ANNO);
        assert(semTemp.cursos.some(c => c.curso === '5° BASICO A' && c.esReemplazo));
        assert(semTemp.cursos.some(c => c.curso === '6° BASICO B' && c.esReemplazo));

        const planesLista = await planService.listarPlanificaciones({ anio: TEST_ANNO });
        assert(planesLista.every(p => p.reemplazo_activo && p.reemplazo_activo.reemplazante_nombre === TEMP_NOMBRE));

        const cargaLista = await cargaService.listarCargaDocente(TEST_ANNO);
        const titCarga = cargaLista.docentes.find(d => d.docente_email === TITULAR_EMAIL);
        assert(titCarga && titCarga.reemplazo_activo && titCarga.reemplazo_activo.reemplazante_nombre === TEMP_NOMBRE);

        // 4. Bulk export XLSX (4 sheets)
        const exp = await planService.exportarPlanificacionesMasivasExcel({ anio: TEST_ANNO, usuario: ADMIN_USER });
        assert(Buffer.isBuffer(exp.buffer) && exp.total_planificaciones === 3);
        const wb = xlsx.read(exp.buffer, { type: 'buffer' });
        assert.deepStrictEqual(wb.SheetNames, ['Planificaciones', 'Unidades', 'Desglose_Semanal', 'Sesiones_Clases']);
        const rowsPlanes = xlsx.utils.sheet_to_json(wb.Sheets['Planificaciones']);
        assert.strictEqual(rowsPlanes.length, 3);
        assert.strictEqual(rowsPlanes[0].reemplazo_activo, TEMP_NOMBRE);
        console.log('OK: Exportación masiva XLSX (4 hojas y columna reemplazo_activo)');

        // 5. Finalize replacement & deactivate temporary account
        const resFin = await cargaService.finalizarReemplazoDocente(resReemp.id, { desactivar_temporal: true });
        assert.strictEqual(resFin.cuenta_temporal_desactivada, true);
        const uTempOff = await dbGet(db, 'SELECT activo FROM usuarios WHERE email = ?', [TEMP_EMAIL]);
        assert.strictEqual(uTempOff.activo, 0);
        const cursosTempDesp = await planService.obtenerCursosDocente(TEMP_EMAIL, TEMP_NOMBRE, TEST_ANNO);
        assert.strictEqual(cursosTempDesp.reemplazosQueCubro.length, 0);
        console.log('OK: Reemplazos docentes, docente temporal con PIN, herencia de cursos y finalización');

        // 6. Vaciar planificaciones del año (leaves carga_docente & horarios intact)
        const idsAnio = [pMat.id];
        const resVac = await planService.vaciarPlanificacionesAnio(TEST_ANNO, ADMIN_USER);
        assert.strictEqual(resVac.planificaciones_eliminadas, 3);
        assert(resVac.unidades_eliminadas >= 3);
        const pCnt = await dbGet(db, 'SELECT COUNT(*) AS c FROM planificaciones WHERE anio = ?', [TEST_ANNO]);
        const uCnt = await dbGet(db, 'SELECT COUNT(*) AS c FROM planificaciones_unidades WHERE planificacion_id IN (?)', [idsAnio[0]]);
        const vCnt = await dbGet(db, 'SELECT COUNT(*) AS c FROM planificaciones_versiones WHERE planificacion_id IN (?)', [idsAnio[0]]);
        const oCnt = await dbGet(db, 'SELECT COUNT(*) AS c FROM planificaciones_observaciones WHERE planificacion_id IN (?)', [idsAnio[0]]);
        const cCnt = await dbGet(db, 'SELECT COUNT(*) AS c FROM carga_docente_detalle WHERE anno = ?', [TEST_ANNO]);
        const hCnt = await dbGet(db, 'SELECT COUNT(*) AS c FROM horarios WHERE anno = ?', [TEST_ANNO]);
        assert.strictEqual(pCnt.c, 0);
        assert.strictEqual(uCnt.c, 0);
        assert.strictEqual(vCnt.c, 0);
        assert.strictEqual(oCnt.c, 0);
        assert.strictEqual(cCnt.c, 2, 'carga_docente debe permanecer intacta');
        assert.strictEqual(hCnt.c, 2, 'horarios debe permanecer intacto');
        console.log('OK: vaciarPlanificacionesAnio borra todo del año sin tocar carga/horarios');

        // 7. HTML script syntax check
        const sPlan = validarScriptsHtml('public/planificacion.html');
        const sHor = validarScriptsHtml('public/horarios.html');
        console.log(`OK: Sintaxis JS embebida válida (planificacion:${sPlan}, horarios:${sHor})`);
    } finally {
        await cleanup(db);
        db.close();
    }
}

runTests().catch(err => {
    console.error('TEST FAIL:', err);
    process.exit(1);
});
