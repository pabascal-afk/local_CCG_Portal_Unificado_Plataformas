/**
 * Router API: Control de Pendientes y Habilitación Estudiantil
 * Privacidad estricta por área + fuente única `asistencia_estudiantes`.
 */

const express = require('express');
const router = express.Router();
const xlsx = require('xlsx');
const multer = require('multer');
const pendientesService = require('../services/pendientes');
const pendientesVisor = require('../services/pendientes_visor');
const auditoria = require('../services/auditoria');

const uploadXlsx = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});

function authMiddleware(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        req.esAdmin = pendientesService.esAdminODirectivo(req.user);
        return next();
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
        const rolActivo = (req.session && req.session.rolActivo) ? req.session.rolActivo : 'Administrador';
        req.user = {
            id: 1,
            email: 'admin@colegiocerrogrande.cl',
            nombre: 'Administrador Local',
            rol: rolActivo
        };
        req.esAdmin = pendientesService.esAdminODirectivo(req.user);
        return next();
    }
    return res.status(401).json({ error: 'No autenticado. Por favor inicie sesión.' });
}

router.use(authMiddleware);

// 0. Endpoint de verificación de visibilidad en menú lateral (no lanza 403)
router.get('/acceso', async (req, res) => {
    try {
        const areas = await pendientesService.obtenerAreasPermitidas(req.user);
        const tieneAcceso = req.esAdmin || areas.length > 0;
        const tieneAccesoRevision = await pendientesService.usuarioTieneAccesoRevision(req.user);
        res.json({
            tieneAcceso,
            tieneAccesoRevision,
            esAdmin: req.esAdmin,
            areasCount: areas.length,
            areasNombres: areas.map(a => a.nombre)
        });
    } catch (e) {
        res.status(500).json({ tieneAcceso: false, tieneAccesoRevision: false, error: e.message });
    }
});

// 0.1 Vista de Revisión de Bloqueos (solo casos bloqueados, sin detalle interno)
router.get('/revision-bloqueos', async (req, res) => {
    try {
        const permitido = await pendientesService.usuarioTieneAccesoRevision(req.user);
        if (!permitido) {
            return res.status(403).json({
                error: 'Acceso denegado: no tienes permisos para la vista de revisión de pendientes.'
            });
        }
        const data = await pendientesService.obtenerRevisionBloqueos({
            anno: req.query.anno,
            curso: req.query.curso,
            busqueda: req.query.busqueda
        });
        res.json(data);
    } catch (e) {
        res.status(e.statusCode || 500).json({ error: e.message });
    }
});

// Middleware estricto: bloquea con 403 a usuarios sin áreas asignadas (ej. Profesor)
async function requireAccesoModulo(req, res, next) {
    try {
        const permitido = await pendientesService.usuarioTieneAccesoModulo(req.user);
        if (!permitido) {
            return res.status(403).json({
                error: 'Acceso denegado: no tienes áreas asignadas en el módulo de Control de Pendientes.'
            });
        }
        next();
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

router.use(requireAccesoModulo);

// 1. Metadata inicial (estrictamente filtrada a las áreas del usuario)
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
                areasAsignadas: config.areas.map(a => a.nombre)
            }
        });
    } catch (e) {
        res.status(e.statusCode || 500).json({ error: e.message });
    }
});

// 2. Matriz principal de control (solo áreas/checks autorizados del usuario)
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
        res.status(e.statusCode || 500).json({ error: e.message });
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
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

// 4. Detalle completo + historial de un estudiante (solo áreas/checks autorizados)
router.get('/estudiantes/:id/detalle', async (req, res) => {
    try {
        const data = await pendientesService.obtenerDetalleEstudiante(req.params.id, req.query.anno, req.user);
        res.json(data);
    } catch (e) {
        res.status(e.statusCode || 404).json({ error: e.message });
    }
});

// 5. Exportar matriz actual a Excel (solo áreas/checks autorizados)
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
                'Estado General': est.bloqueantes_count > 0 ? 'PENDIENTE DE CONTACTO' : (est.pendientes_count > 0 ? 'CON PENDIENTES' : 'AL DÍA')
            };
            data.campos_visibles.forEach(c => {
                const chk = est.checks[c.id];
                let txt = 'Al día';
                if (chk) {
                    if (chk.estado === 'no_aplica') txt = 'No aplica';
                    else if (c.tipo === 'checkbox') txt = chk.es_pendiente ? 'Pendiente (No)' : 'Entregado (Sí)';
                    else if (c.tipo === 'checkbox_pendiente_si') txt = chk.es_pendiente ? 'Pendiente (Sí)' : 'Al día (No)';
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
        res.status(e.statusCode || 500).json({ error: e.message });
    }
});

// 5.1 Carga masiva XLSX: Descargar plantilla personalizable
router.get('/carga-masiva/plantilla', async (req, res) => {
    try {
        const { buffer, filename } = await pendientesService.generarPlantillaCargaMasiva({
            campo_id: req.query.campo_id,
            anno: req.query.anno,
            curso: req.query.curso,
            modo: req.query.modo,
            incluir_retirados: req.query.incluir_retirados === '1',
            user: req.user
        });
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buffer);
    } catch (e) {
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

// 5.2 Carga masiva XLSX: Analizar archivo y previsualizar coincidencias
router.post('/carga-masiva/previsualizar', uploadXlsx.single('archivo'), async (req, res) => {
    try {
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ error: 'Debe adjuntar un archivo Excel (.xlsx, .xls o .csv).' });
        }
        const data = await pendientesService.previsualizarCargaMasiva({
            buffer: req.file.buffer,
            campo_id: req.body.campo_id,
            anno: req.body.anno,
            accion: req.body.accion,
            observacion_defecto: req.body.observacion_defecto,
            incluir_retirados: req.body.incluir_retirados === '1' || req.body.incluir_retirados === true,
            user: req.user
        });
        res.json(data);
    } catch (e) {
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

// 5.3 Carga masiva XLSX: Aplicar actualización confirmada
router.post('/carga-masiva/aplicar', async (req, res) => {
    try {
        const { campo_id, anno, accion, observacion_defecto, items } = req.body;
        const resultado = await pendientesService.aplicarCargaMasiva({
            campo_id,
            anno,
            accion,
            observacion_defecto,
            items,
            user: req.user
        });

        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: 'Carga Masiva XLSX',
            nivel: resultado.accion === 'bloquear' ? 'warning' : 'info',
            entidad: 'pendientes_registros',
            entidad_id: `campo_${resultado.campo_id}_anno_${resultado.anno}`,
            descripcion: `Carga masiva (${resultado.accion}) en "${resultado.area_nombre} - ${resultado.campo_nombre}": ${resultado.aplicados} actualizados, ${resultado.sin_cambios} sin cambios.`,
            detalles: resultado
        });

        res.json(resultado);
    } catch (e) {
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

// 6. CRUD Áreas (solo Admin/Directivo)
router.post('/areas', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden configurar áreas.' });
    try {
        const r = await pendientesService.guardarArea(req.body);
        res.json(r);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/areas/:id', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden eliminar áreas.' });
    try {
        await pendientesService.eliminarArea(req.params.id);
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// 7. CRUD Campos y Checks Personalizados (solo Admin/Directivo)
router.post('/campos', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden crear o modificar campos personalizados.' });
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
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden eliminar campos.' });
    try {
        await pendientesService.eliminarCampo(req.params.id);
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// 8. CRUD Agrupaciones de Checks (solo Admin/Directivo)
router.post('/agrupaciones', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden configurar agrupaciones.' });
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
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden eliminar agrupaciones.' });
    try {
        await pendientesService.eliminarAgrupacion(req.params.id);
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// 9. Completar / Restaurar configuración estándar (solo Admin/Directivo)
router.post('/config/restaurar-estandar', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden restaurar la configuración estándar.' });
    try {
        const reset = !!req.body.reset_completo;
        const r = await pendientesService.aplicarConfiguracionEstandar(reset);
        res.json(r);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 10. Configuración de Revisores autorizados (solo Admin/Directivo)
router.get('/revisores', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden ver la configuración de revisores.' });
    try {
        const cfg = await pendientesService.obtenerConfigRevisores();
        res.json(cfg);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.post('/revisores', async (req, res) => {
    if (!req.esAdmin) return res.status(403).json({ error: 'Solo administradores o directivos pueden configurar revisores.' });
    try {
        const r = await pendientesService.guardarConfigRevisores({
            roles: req.body.roles,
            emails: req.body.emails
        });
        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: 'Configurar Revisores de Pendientes',
            nivel: 'info',
            entidad: 'config_global',
            entidad_id: 'pendientes_revisores_config',
            descripcion: `Revisores actualizados (${r.roles.length} roles, ${r.emails.length} correos).`
        });
        res.json(r);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// ============================================================================
// 11. SUBMÓDULO VISOR, CRUCE DE DATOS Y ESTADÍSTICAS POR CURSO
// ============================================================================

router.get('/visor/lista', async (req, res) => {
    try {
        const visores = await pendientesVisor.listarVisores(req.query.anno, req.user);
        res.json({ visores });
    } catch (e) {
        res.status(e.statusCode || 500).json({ error: e.message });
    }
});

router.post('/visor', async (req, res) => {
    if (!req.esAdmin) {
        return res.status(403).json({ error: 'Solo administradores o directivos pueden configurar visores.' });
    }
    try {
        const visor = await pendientesVisor.guardarVisor(req.body, req.user);
        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: req.body.id ? 'Editar Visor' : 'Crear Visor',
            nivel: 'info',
            entidad: 'pendientes_visores',
            entidad_id: String(visor.id),
            descripcion: `Visor "${visor.nombre}" guardado para el año ${visor.anno}.`
        });
        res.json(visor);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/visor/:id', async (req, res) => {
    if (!req.esAdmin) {
        return res.status(403).json({ error: 'Solo administradores o directivos pueden eliminar visores.' });
    }
    try {
        await pendientesVisor.eliminarVisor(req.params.id);
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/visor/:id/reiniciar', async (req, res) => {
    if (!req.esAdmin) {
        return res.status(403).json({ error: 'Solo administradores o directivos pueden reiniciar la lista del visor.' });
    }
    try {
        await pendientesVisor.reiniciarRegistrosVisor(req.params.id);
        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: 'Reiniciar Lista Visor',
            nivel: 'warning',
            entidad: 'pendientes_visores',
            entidad_id: String(req.params.id),
            descripcion: `Se vaciaron los registros del visor ID ${req.params.id}.`
        });
        res.json({ ok: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/visor/:id/datos', async (req, res) => {
    try {
        const data = await pendientesVisor.obtenerDatosVisor({
            visor_id: req.params.id,
            curso: req.query.curso,
            estado: req.query.estado,
            solo_nuevos: req.query.solo_nuevos === '1',
            match_estado: req.query.match_estado,
            busqueda: req.query.busqueda,
            user: req.user
        });
        res.json(data);
    } catch (e) {
        res.status(e.statusCode || 500).json({ error: e.message });
    }
});

router.post('/visor/:id/importar', uploadXlsx.single('archivo'), async (req, res) => {
    try {
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ error: 'Debe adjuntar un archivo (.xlsx, .xls o .csv).' });
        }
        const resultado = await pendientesVisor.importarPlanillaVisor({
            visor_id: req.params.id,
            buffer: req.file.buffer,
            fileName: req.file.originalname,
            user: req.user
        });
        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: 'Importar Planilla en Visor',
            nivel: 'info',
            entidad: 'pendientes_visor_lotes',
            entidad_id: String(resultado.lote_id),
            descripcion: `Importación en visor ${req.params.id} (${req.file.originalname}): +${resultado.nuevos_agregados} nuevos, ${resultado.duplicados_omitidos} duplicados.`,
            detalles: resultado
        });
        res.json(resultado);
    } catch (e) {
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

router.patch('/visor/registro/:regId', async (req, res) => {
    try {
        const updated = await pendientesVisor.actualizarRegistroVisor({
            id: req.params.regId,
            estado_revision: req.body.estado_revision,
            observacion: req.body.observacion,
            estudiante_id: req.body.estudiante_id,
            user: req.user
        });
        res.json(updated);
    } catch (e) {
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

router.post('/visor/:id/cruce/previsualizar', async (req, res) => {
    try {
        const data = await pendientesVisor.previsualizarCruceCheck({
            visor_id: req.params.id,
            campo_id: req.body.campo_id,
            criterio_estado: req.body.criterio_estado,
            accion: req.body.accion,
            observacion_defecto: req.body.observacion_defecto,
            user: req.user
        });
        res.json(data);
    } catch (e) {
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

router.post('/visor/:id/cruce/aplicar', express.json({ limit: '5mb' }), async (req, res) => {
    try {
        const resultado = await pendientesVisor.aplicarCruceCheck({
            visor_id: req.params.id,
            campo_id: req.body.campo_id,
            accion: req.body.accion,
            observacion_defecto: req.body.observacion_defecto,
            items: req.body.items,
            user: req.user
        });
        auditoria.registrarAuditoria({
            req,
            modulo: 'Control de Pendientes',
            accion: 'Cruce Visor a Check',
            nivel: resultado.accion === 'bloquear' ? 'warning' : 'info',
            entidad: 'pendientes_registros',
            entidad_id: `visor_${req.params.id}_campo_${resultado.campo_id}`,
            descripcion: `Cruce desde Visor ${req.params.id} hacia "${resultado.area_nombre} - ${resultado.campo_nombre}": ${resultado.aplicados} actualizados.`,
            detalles: resultado
        });
        res.json(resultado);
    } catch (e) {
        res.status(e.statusCode || 400).json({ error: e.message });
    }
});

router.get('/visor/:id/exportar', async (req, res) => {
    try {
        const { buffer, filename, contentType } = await pendientesVisor.exportarVisor({
            visor_id: req.params.id,
            formato: req.query.formato || 'xlsx',
            vista: req.query.vista || 'registros',
            user: req.user
        });
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('Content-Type', contentType);
        res.send(buffer);
    } catch (e) {
        res.status(e.statusCode || 500).json({ error: e.message });
    }
});

module.exports = router;
