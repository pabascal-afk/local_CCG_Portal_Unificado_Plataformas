/**
 * Router API: Control de Pendientes y Habilitación Estudiantil
 * Conectado directamente a la nómina de `asistencia_estudiantes`.
 */

const express = require('express');
const router = express.Router();
const xlsx = require('xlsx');
const pendientesService = require('../services/pendientes');
const auditoria = require('../services/auditoria');

function authMiddleware(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        const rolNorm = (req.user.rol || '').toLowerCase();
        req.esAdmin = rolNorm.includes('admin') || rolNorm.includes('directiv');
        req.esCoordinador = req.esAdmin || rolNorm.includes('coordinaci') || rolNorm.includes('convivencia') || rolNorm.includes('inspector') || rolNorm.includes('finanza') || rolNorm.includes('secretar');
        return next();
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
        req.user = {
            id: 1,
            email: 'admin@colegiocerrogrande.cl',
            nombre: 'Administrador Local',
            rol: 'Administrador'
        };
        req.esAdmin = true;
        req.esCoordinador = true;
        return next();
    }
    return res.status(401).json({ error: 'No autenticado. Por favor inicie sesión.' });
}

router.use(authMiddleware);

// 1. Metadata inicial
router.get('/bootstrap', async (req, res) => {
    try {
        const anno = parseInt(req.query.anno, 10) || await pendientesService.obtenerAnnoActivo();
        const cursos = await pendientesService.listarCursosDisponibles(anno);
        const config = await pendientesService.obtenerConfiguracionCompleta(req.user);
        res.json({
            anno,
            cursos,
            config,
            usuario: {
                email: req.user.email,
                nombre: req.user.nombre,
                rol: req.user.rol,
                esAdmin: req.esAdmin,
                esCoordinador: req.esCoordinador
            }
        });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 2. Matriz principal de control (lee estudiantes desde asistencia_estudiantes)
router.get('/matriz', async (req, res) => {
    try {
        const data = await pendientesService.obtenerMatriz({
            anno: req.query.anno,
            curso: req.query.curso,
            agrupacion_id: req.query.agrupacion_id,
            area_id: req.query.area_id,
            solo_pendientes: req.query.solo_pendientes,
            busqueda: req.query.busqueda,
            incluir_retirados: req.query.incluir_retirados === '1',
            user: req.user
        });
        res.json(data);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 3. Actualizar un check / campo de un estudiante
router.post('/registro', async (req, res) => {
    try {
        const { estudiante_id, campo_id, anno, estado, valor, observacion } = req.body;
        const resultado = await pendientesService.actualizarRegistroCheck({
            estudiante_id,
            campo_id,
            anno,
            estado,
            valor,
            observacion,
            user: req.user
        });

        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: 'Actualizar Check Estudiante',
            nivel: resultado.es_pendiente ? 'warning' : 'info',
            entidad: 'pendientes_registros',
            entidad_id: `${estudiante_id}_${campo_id}`,
            descripcion: `Estado actualizado a "${resultado.estado}" (Estudiante ID ${estudiante_id}, Campo ID ${campo_id})`,
            detalles: { estudiante_id, campo_id, estado: resultado.estado, valor: resultado.valor, observacion }
        });

        res.json(resultado);
    } catch (e) {
        const status = e.message.includes('permisos') ? 403 : 400;
        res.status(status).json({ error: e.message });
    }
});

// 4. Detalle completo + historial de un estudiante
router.get('/estudiantes/:id/detalle', async (req, res) => {
    try {
        const data = await pendientesService.obtenerDetalleEstudiante(req.params.id, req.query.anno, req.user);
        res.json(data);
    } catch (e) {
        res.status(404).json({ error: e.message });
    }
});

// 5. Exportar matriz actual a Excel
router.get('/exportar-excel', async (req, res) => {
    try {
        const data = await pendientesService.obtenerMatriz({
            anno: req.query.anno,
            curso: req.query.curso,
            agrupacion_id: req.query.agrupacion_id,
            area_id: req.query.area_id,
            solo_pendientes: req.query.solo_pendientes,
            busqueda: req.query.busqueda,
            incluir_retirados: req.query.incluir_retirados === '1',
            user: req.user
        });

        const rows = data.estudiantes.map(est => {
            const obj = {
                Curso: est.curso,
                Estudiante: est.nombre,
                Situacion: est.retirado ? 'Retirado' : 'Activo',
                'Total Pendientes': est.pendientes_count,
                'Estado General': est.bloqueantes_count > 0 ? 'BLOQUEADO' : (est.pendientes_count > 0 ? 'CON PENDIENTES' : 'AL DÍA')
            };
            data.campos_visibles.forEach(c => {
                const chk = est.checks[c.id];
                let txt = 'Al día';
                if (chk) {
                    if (chk.estado === 'no_aplica') txt = 'No aplica';
                    else if (c.tipo === 'checkbox') txt = chk.es_pendiente ? 'Pendiente (No)' : 'Entregado (Sí)';
                    else if (c.tipo === 'texto' || c.tipo === 'fecha' || c.tipo === 'seleccion') {
                        txt = (chk.valor || (chk.es_pendiente ? 'Pendiente' : 'Al día'));
                    } else {
                        txt = chk.es_pendiente ? 'PENDIENTE' : 'Al día';
                    }
                    if (chk.observacion) txt += ` [${chk.observacion}]`;
                }
                obj[`${c.area_nombre} - ${c.nombre}`] = txt;
            });
            return obj;
        });

        const ws = xlsx.utils.json_to_sheet(rows);
        const wb = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(wb, ws, 'Control_Pendientes');
        const buf = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Disposition', `attachment; filename="control_pendientes_${data.anno}.xlsx"`);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buf);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 6. CRUD Áreas
router.post('/areas', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores pueden configurar áreas.' });
    try {
        const r = await pendientesService.guardarArea(req.body);
        res.json(r);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/areas/:id', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores pueden eliminar áreas.' });
    try {
        await pendientesService.eliminarArea(req.params.id);
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// 7. CRUD Campos y Checks Personalizados
router.post('/campos', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores pueden crear o modificar campos personalizados.' });
    try {
        const r = await pendientesService.guardarCampo(req.body);
        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: req.body.id ? 'Editar Campo Personalizado' : 'Crear Campo Personalizado',
            nivel: 'info',
            entidad: 'pendientes_campos',
            entidad_id: String(r.id),
            descripcion: `Campo/check "${req.body.nombre}" (${req.body.tipo || 'estado'}) guardado.`
        });
        res.json(r);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/campos/:id', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores pueden eliminar campos.' });
    try {
        await pendientesService.eliminarCampo(req.params.id);
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// 8. CRUD Agrupaciones de Checks
router.post('/agrupaciones', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores pueden configurar agrupaciones.' });
    try {
        const r = await pendientesService.guardarAgrupacion(req.body);
        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: req.body.id ? 'Editar Agrupación' : 'Crear Agrupación',
            nivel: 'info',
            entidad: 'pendientes_agrupaciones',
            entidad_id: String(r.id),
            descripcion: `Agrupación "${req.body.nombre}" guardada con ${(req.body.campo_ids || []).length} checks.`
        });
        res.json(r);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/agrupaciones/:id', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores pueden eliminar agrupaciones.' });
    try {
        await pendientesService.eliminarAgrupacion(req.params.id);
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// 9. Completar / Restaurar configuración estándar
router.post('/config/restaurar-estandar', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores pueden restaurar la configuración estándar.' });
    try {
        const reset = !!req.body.reset_completo;
        const r = await pendientesService.aplicarConfiguracionEstandar(reset);
        res.json(r);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

module.exports = router;
