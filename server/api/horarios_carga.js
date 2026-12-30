const express = require('express');
const multer = require('multer');
const cargaService = require('../services/carga_docente');
const auditoria = require('../services/auditoria');

const router = express.Router();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});

function esAdminActivoEstricto(req) {
    if (!req.isAuthenticated || !req.isAuthenticated() || !req.user || req.user.esVisitanteInstitucional) {
        return false;
    }
    const rolActivo = (req.user.rol || '').toLowerCase().trim();
    return rolActivo.includes('admin') || rolActivo.includes('directiv');
}

function esAdminOCoordinacion(req) {
    if (!req.isAuthenticated || !req.isAuthenticated() || !req.user || req.user.esVisitanteInstitucional) {
        return false;
    }
    const rolActivo = (req.user.rol || '').toLowerCase().trim();
    return rolActivo.includes('admin') || rolActivo.includes('directiv') || rolActivo.includes('coordinaci');
}

function requireAdminEstricto(req, res, next) {
    if (!req.isAuthenticated || !req.isAuthenticated()) {
        return res.status(401).json({ error: 'No autenticado' });
    }
    if (!esAdminActivoEstricto(req)) {
        return res.status(403).json({ error: 'Acceso denegado: esta acción es exclusiva para Administradores.' });
    }
    next();
}

function requireAdminOCoord(req, res, next) {
    if (!req.isAuthenticated || !req.isAuthenticated()) {
        return res.status(401).json({ error: 'No autenticado' });
    }
    if (!esAdminOCoordinacion(req)) {
        return res.status(403).json({ error: 'Acceso denegado: exclusivo para Administración y Coordinación.' });
    }
    next();
}

router.get('/carga', requireAdminOCoord, async (req, res) => {
    try {
        const anno = parseInt(req.query.anno, 10) || 2026;
        const data = await cargaService.listarCargaDocente(anno);
        res.json(data);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.post('/carga/docente', requireAdminEstricto, async (req, res) => {
    try {
        const result = await cargaService.guardarCargaDocente({
            ...req.body,
            actualizado_por: req.user.email || req.user.nombre || ''
        });
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Guardar Carga Docente',
            nivel: 'info',
            entidad: 'carga_docente',
            entidad_id: `${result.anno}:${result.docente_norm}`,
            descripcion: `Carga docente guardada (${result.anno}): ${result.docente_nombre} (${result.horas_contrato}h, ${result.asignaciones_guardadas} cursos, ${result.total_clases_semanales} clases/sem)`
        });
        res.json({ success: true, ...result });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/carga/docente', requireAdminEstricto, async (req, res) => {
    try {
        const anno = req.query.anno || (req.body && req.body.anno) || 2026;
        const docenteNorm = req.query.docente_norm || (req.body && req.body.docente_norm) || '';
        const result = await cargaService.eliminarCargaDocente(anno, docenteNorm);
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Eliminar Carga Docente',
            nivel: 'warning',
            entidad: 'carga_docente',
            entidad_id: `${result.anno}:${result.docente_norm}`,
            descripcion: `Carga docente eliminada (${result.anno}): ${result.docente_norm}`
        });
        res.json({ success: true, ...result });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/carga/plantilla', requireAdminEstricto, (req, res) => {
    try {
        const buf = cargaService.generarPlantillaCargaExcel();
        res.setHeader('Content-Disposition', 'attachment; filename="Plantilla_Carga_Docente.xlsx"');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buf);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.post('/carga/importar', requireAdminEstricto, upload.single('archivo'), async (req, res) => {
    try {
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ error: 'Debes seleccionar un archivo .xlsx o .xls.' });
        }
        const anno = parseInt(req.body.anno, 10) || 2026;
        const modo = req.body.modo === 'reemplazar_anno' ? 'reemplazar_anno' : 'actualizar_docentes';
        const result = await cargaService.importarCargaExcel(req.file.buffer, {
            anno,
            modo,
            actualizado_por: req.user.email || req.user.nombre || ''
        });
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Importar Carga Docente XLSX',
            nivel: 'info',
            descripcion: `Importación masiva de carga docente (${anno}, modo=${modo}): ${result.docentes_importados} docentes, ${result.asignaciones_importadas} asignaciones.`
        });
        res.json({ success: true, ...result });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/horarios/plantilla', requireAdminEstricto, (req, res) => {
    try {
        const buf = cargaService.generarPlantillaHorariosExcel();
        res.setHeader('Content-Disposition', 'attachment; filename="Plantilla_Horarios.xlsx"');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buf);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.post('/horarios/importar', requireAdminEstricto, upload.single('archivo'), async (req, res) => {
    try {
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ error: 'Debes seleccionar un archivo .xlsx o .xls.' });
        }
        const anno = parseInt(req.body.anno, 10) || 2026;
        const modo = req.body.modo === 'combinar' ? 'combinar' : 'reemplazar_anno';
        const result = await cargaService.importarHorariosExcel(req.file.buffer, { anno, modo });
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Importar Horarios XLSX',
            nivel: 'info',
            descripcion: `Importación masiva de horarios (${anno}, modo=${modo}): ${result.bloques_importados} bloques, ${result.cursos_detectados} cursos.`
        });
        res.json({ success: true, ...result });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/horarios', requireAdminEstricto, async (req, res) => {
    try {
        const anno = parseInt(req.query.anno || (req.body && req.body.anno), 10) || 2026;
        const result = await cargaService.vaciarHorariosAnno(anno);
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Vaciar Horarios',
            nivel: 'warning',
            entidad: 'horarios',
            entidad_id: String(anno),
            descripcion: `Se vaciaron ${result.eliminados} bloques horarios del Año Escolar ${anno}.`
        });
        res.json({ success: true, ...result });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// --- Reemplazos Docentes y Licencias ---
router.get('/reemplazos', requireAdminOCoord, async (req, res) => {
    try {
        const anno = parseInt(req.query.anno, 10) || 2026;
        const data = await cargaService.listarReemplazos(anno);
        res.json(data);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.post('/reemplazos', requireAdminEstricto, async (req, res) => {
    try {
        const result = await cargaService.crearReemplazoDocente(req.body, req.user);
        const r = result.reemplazo || {};
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Asignar Reemplazo Docente',
            nivel: 'info',
            entidad: 'docentes_reemplazos',
            entidad_id: String(result.id),
            descripcion: `Reemplazo asignado (${r.anno}): "${r.reemplazante_nombre}" reemplaza a "${r.titular_nombre}" (${r.motivo || 'Licencia'})${r.es_temporal ? ' [Docente Temporal]' : ''}.`
        });
        res.json(result);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/reemplazos/:id/finalizar', requireAdminEstricto, async (req, res) => {
    try {
        const result = await cargaService.finalizarReemplazoDocente(req.params.id, req.body || {});
        const r = result.reemplazo || {};
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Finalizar Reemplazo Docente',
            nivel: 'info',
            entidad: 'docentes_reemplazos',
            entidad_id: String(req.params.id),
            descripcion: `Reemplazo finalizado: "${r.reemplazante_nombre}" dejó de reemplazar a "${r.titular_nombre}"${result.cuenta_temporal_desactivada ? ' (cuenta temporal deshabilitada)' : ''}.`
        });
        res.json(result);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/reemplazos/:id', requireAdminEstricto, async (req, res) => {
    try {
        const result = await cargaService.eliminarReemplazoDocente(req.params.id);
        auditoria.registrarAuditoria({
            req,
            usuario: req.user,
            modulo: 'Horarios',
            accion: 'Eliminar Reemplazo Docente',
            nivel: 'warning',
            entidad: 'docentes_reemplazos',
            entidad_id: String(req.params.id),
            descripcion: `Registro de reemplazo eliminado (ID: ${req.params.id}).`
        });
        res.json(result);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/horarios/exportar', requireAdminOCoord, async (req, res) => {
    try {
        const anno = parseInt(req.query.anno, 10) || 2026;
        const formato = String(req.query.formato || 'xlsx').toLowerCase() === 'pdf' ? 'pdf' : 'xlsx';
        const opts = {
            anno,
            curso: req.query.curso || '',
            profesor: req.query.profesor || '',
            asignatura: req.query.asignatura || ''
        };
        if (formato === 'pdf') {
            const buf = await cargaService.generarHorariosPDF(opts);
            res.setHeader('Content-Disposition', `attachment; filename="Horarios_${anno}.pdf"`);
            res.setHeader('Content-Type', 'application/pdf');
            return res.send(buf);
        }
        const buf = await cargaService.generarHorariosExcel(opts);
        res.setHeader('Content-Disposition', `attachment; filename="Horarios_${anno}.xlsx"`);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buf);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.get('/carga/exportar', requireAdminOCoord, async (req, res) => {
    try {
        const anno = parseInt(req.query.anno, 10) || 2026;
        const formato = String(req.query.formato || 'xlsx').toLowerCase() === 'pdf' ? 'pdf' : 'xlsx';
        const opts = {
            anno,
            q: req.query.q || '',
            curso: req.query.curso || '',
            asignatura: req.query.asignatura || ''
        };
        if (formato === 'pdf') {
            const buf = await cargaService.generarCargaPDF(opts);
            res.setHeader('Content-Disposition', `attachment; filename="Carga_Docente_${anno}.pdf"`);
            res.setHeader('Content-Type', 'application/pdf');
            return res.send(buf);
        }
        const buf = await cargaService.generarCargaExcel(opts);
        res.setHeader('Content-Disposition', `attachment; filename="Carga_Docente_${anno}.xlsx"`);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buf);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router._helpers = { esAdminActivoEstricto, esAdminOCoordinacion };
module.exports = router;
