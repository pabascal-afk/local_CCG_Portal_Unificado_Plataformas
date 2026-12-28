const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const calendarioImport = require('../services/calendario_import');
const calendarioIntegraciones = require('../services/calendario_integraciones');

const dbPath = path.join(__dirname, '..', 'db', 'colegio.db');

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname || '').toLowerCase();
        if (ext === '.xlsx' || ext === '.xls') return cb(null, true);
        return cb(new Error('Solo se permiten archivos Excel (.xlsx o .xls).'));
    }
});

function resolverPermisosCalendario(rolNombre) {
    return new Promise((resolve) => {
        const rLower = String(rolNombre || '').toLowerCase();
        const fallback = rLower.includes('admin') || rLower.includes('directiv') || rLower.includes('coordinaci');
        const db = new sqlite3.Database(dbPath);
        db.get('SELECT permisos FROM roles_config WHERE nombre = ?', [rolNombre], (err, row) => {
            db.close();
            if (err || !row || !row.permisos) return resolve(fallback);
            try {
                const p = JSON.parse(row.permisos);
                const esAdmin = !!(
                    p.esAdminGeneral ||
                    p.categorias === '*' ||
                    fallback
                );
                return resolve(esAdmin);
            } catch (_) {
                return resolve(fallback);
            }
        });
    });
}

async function authMiddleware(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        req.esAdminCalendario = await resolverPermisosCalendario(req.user.rol);
        return next();
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
        req.user = {
            id: 1,
            email: 'admin@colegiocerrogrande.cl',
            nombre: 'Administrador Local',
            rol: 'Administrador'
        };
        req.esAdminCalendario = true;
        return next();
    }
    return res.status(401).json({ error: 'No autenticado. Por favor inicie sesión.' });
}

function requireAdminCalendario(req, res, next) {
    if (!req.esAdminCalendario) {
        return res.status(403).json({ error: 'Acceso denegado: Solo Administración o Coordinación pueden importar el Calendario Académico.' });
    }
    next();
}

router.use(authMiddleware);

router.get('/plantilla', async (req, res) => {
    try {
        const buffer = await calendarioImport.generarPlantillaCalendarioXlsx({ incluirDatosActuales: false });
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename="Plantilla_Calendario_Academico.xlsx"');
        res.send(buffer);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.get('/exportar-datos', async (req, res) => {
    try {
        const anio = req.query.anio ? parseInt(req.query.anio, 10) : null;
        const buffer = await calendarioImport.generarPlantillaCalendarioXlsx({
            incluirDatosActuales: true,
            anio: anio && anio >= 2000 && anio <= 2100 ? anio : null
        });
        const suffix = anio ? `_${anio}` : '';
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', `attachment; filename="Respaldo_Calendario_Academico${suffix}.xlsx"`);
        res.send(buffer);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

router.post('/importar/previsualizar', requireAdminCalendario, (req, res) => {
    upload.single('archivo')(req, res, async (uploadErr) => {
        if (uploadErr) {
            return res.status(400).json({ error: uploadErr.message });
        }
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ error: 'Debe seleccionar un archivo Excel (.xlsx o .xls).' });
        }
        try {
            const preview = await calendarioImport.previsualizarExcelCalendario(req.file.buffer);
            res.json(preview);
        } catch (e) {
            res.status(400).json({ error: e.message });
        }
    });
});

router.post('/importar/aplicar', requireAdminCalendario, async (req, res) => {
    try {
        const result = await calendarioImport.aplicarImportacionCalendario(req.body || {}, req, req.user);
        res.json({ success: true, ...result });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/vaciar-anio', requireAdminCalendario, async (req, res) => {
    try {
        const result = await calendarioImport.vaciarAnioCalendario(req.body || {}, req, req.user);
        res.json({ success: true, ...result });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// --- INTEGRACIONES TRANSVERSALES DESDE CALENDARIO ---
router.get('/integraciones/sugerir-hito/:eventoId', requireAdminCalendario, async (req, res) => {
    try {
        const data = await calendarioIntegraciones.sugerirDatosHitoDesdeEvento(Number(req.params.eventoId));
        res.json(data);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/integraciones/planificacion', requireAdminCalendario, async (req, res) => {
    try {
        const body = req.body || {};
        if (Array.isArray(body.eventoIds) && body.eventoIds.length > 0) {
            const results = [];
            for (const eid of body.eventoIds) {
                results.push(await calendarioIntegraciones.enviarAPlanificacionHito(Number(eid), body.opciones || {}, req.user));
            }
            return res.json({ success: true, lote: true, count: results.length, results });
        }
        const r = await calendarioIntegraciones.enviarAPlanificacionHito(Number(body.eventoId), body.opciones || body, req.user);
        res.json({ success: true, ...r });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/integraciones/evaluaciones', requireAdminCalendario, async (req, res) => {
    try {
        const body = req.body || {};
        if (Array.isArray(body.eventoIds) && body.eventoIds.length > 0) {
            let totalCursos = 0;
            for (const eid of body.eventoIds) {
                const r = await calendarioIntegraciones.enviarACalendarioPruebas(Number(eid), body.opciones || {}, req.user);
                totalCursos += r.count || 0;
            }
            return res.json({ success: true, lote: true, eventosCount: body.eventoIds.length, totalCursos });
        }
        const r = await calendarioIntegraciones.enviarACalendarioPruebas(Number(body.eventoId), body.opciones || body, req.user);
        res.json({ success: true, ...r });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/integraciones/dia-sin-clases', requireAdminCalendario, async (req, res) => {
    try {
        const body = req.body || {};
        const r = await calendarioIntegraciones.sincronizarDiaSinClases(Number(body.eventoId), body, req.user);
        res.json({ success: true, ...r });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/integraciones/logistica', requireAdminCalendario, async (req, res) => {
    try {
        const body = req.body || {};
        const r = await calendarioIntegraciones.solicitarLogisticaActividad(Number(body.eventoId), body, req.user);
        res.json({ success: true, ...r });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/integraciones/aviso', requireAdminCalendario, async (req, res) => {
    try {
        const body = req.body || {};
        const r = await calendarioIntegraciones.publicarEnMuroAvisos(Number(body.eventoId), body, req.user);
        res.json({ success: true, ...r });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

module.exports = router;
