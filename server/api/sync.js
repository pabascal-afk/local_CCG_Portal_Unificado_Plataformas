/**
 * Router API de Sincronización Offline y Tareas en Background (/api/sync)
 */

const express = require('express');
const router = express.Router();
const syncWorker = require('../services/sync_worker');
const asistenciaService = require('../services/asistencia');

async function authMiddleware(req, res, next) {
    try {
        if (req.isAuthenticated && req.isAuthenticated()) {
            const perms = await asistenciaService.evaluarPermisosAsistencia(req.user);
            req.permisosAsistencia = perms;
            return next();
        }
        // Fallback en desarrollo local sin Google OAuth configurado
        if (!process.env.GOOGLE_CLIENT_ID && !process.env.GAS_WEB_APP_URL) {
            const rolDev = (req.session && req.session.rolActivo) ? req.session.rolActivo : 'Administrador';
            req.user = req.user || {
                id: 1,
                email: 'admin@colegiocerrogrande.cl',
                nombre: 'Administrador Local',
                rol: rolDev
            };
            req.permisosAsistencia = await asistenciaService.evaluarPermisosAsistencia(req.user);
            return next();
        }
        return res.status(401).json({ error: 'No autenticado. Por favor inicie sesión.' });
    } catch (e) {
        return res.status(500).json({ error: 'Error validando sesión: ' + e.message });
    }
}

router.use(authMiddleware);

function requireAdminSync(req, res, next) {
    if (!req.permisosAsistencia || !req.permisosAsistencia.esAdmin) {
        return res.status(403).json({ error: 'Acceso denegado: Requiere perfil administrador.' });
    }
    next();
}

router.post('/lote', async (req, res) => {
    try {
        const ops = req.body && req.body.operaciones;
        if (!Array.isArray(ops)) {
            return res.status(400).json({ error: 'El campo operaciones debe ser un arreglo.' });
        }
        if (ops.length > 100) {
            return res.status(400).json({ error: 'Máximo 100 operaciones por lote.' });
        }

        const resultado = await syncWorker.procesarLoteOperaciones(ops, req.user);
        const background_estado = await syncWorker.obtenerEstadoBackground();
        res.json({ ...resultado, background_estado });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.get('/estado', async (req, res) => {
    try {
        const estado = await syncWorker.obtenerEstadoBackground();
        const fechaHora = asistenciaService.obtenerFechaHoraChile();
        res.json({
            ...estado,
            hora_servidor: fechaHora.now ? fechaHora.now.toISOString() : new Date().toISOString(),
            fecha_chile: fechaHora.fecha
        });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.get('/jobs', requireAdminSync, async (req, res) => {
    try {
        const { estado, limit } = req.query;
        const rows = await syncWorker.listarJobs({ estado: estado || null, limit: limit || 50 });
        res.json(rows);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.post('/jobs/:id/reintentar', requireAdminSync, async (req, res) => {
    try {
        const job = await syncWorker.reintentarJob(req.params.id);
        res.json({ success: true, job });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

module.exports = router;
