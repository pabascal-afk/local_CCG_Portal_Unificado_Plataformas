const express = require('express');
const crypto = require('crypto');
const auditoria = require('../services/auditoria');

const KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generarCodigoKey() {
    const bytes = crypto.randomBytes(12);
    let raw = '';
    for (let i = 0; i < 12; i++) {
        raw += KEY_ALPHABET[bytes[i] % KEY_ALPHABET.length];
    }
    return `CCG-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

function esAdmin(user) {
    if (!user) return false;
    if (user.esAdminBase) return true;
    const rol = (user.rolOriginal || user.rol || '').toLowerCase().trim();
    return rol.includes('admin') || rol.includes('directiv');
}

function obtenerIpCliente(req) {
    const fwd = req.headers['x-forwarded-for'];
    if (fwd && typeof fwd === 'string') {
        return fwd.split(',')[0].trim();
    }
    return req.ip || (req.connection && req.connection.remoteAddress) || '';
}

module.exports = function createLauncherKeysRouter(db) {
    const router = express.Router();

    const requireAdmin = (req, res, next) => {
        if (req.isAuthenticated && req.isAuthenticated()) {
            if (esAdmin(req.user)) return next();
            return res.status(403).json({ error: 'Acceso denegado: solo Administración puede gestionar Keys de dispositivos.' });
        }
        if (!process.env.GOOGLE_CLIENT_ID) return next();
        return res.status(401).json({ error: 'No autenticado' });
    };

    // Endpoint público para lanzadores (.exe y .apk)
    router.post('/validar-key', (req, res) => {
        const keyCode = (req.body && req.body.key ? String(req.body.key) : '').trim().toUpperCase();
        const deviceId = (req.body && req.body.device_id ? String(req.body.device_id) : '').trim();
        const deviceName = (req.body && req.body.device_name ? String(req.body.device_name) : '').trim().slice(0, 120);
        const plataforma = (req.body && req.body.plataforma ? String(req.body.plataforma) : '').trim().toLowerCase().slice(0, 30);
        const osVersion = (req.body && req.body.os_version ? String(req.body.os_version) : '').trim().slice(0, 120);
        const appVersion = (req.body && req.body.app_version ? String(req.body.app_version) : '').trim().slice(0, 30);
        const ip = obtenerIpCliente(req);

        if (!keyCode || !deviceId) {
            return res.status(400).json({
                ok: false,
                code: 'DATOS_INCOMPLETOS',
                message: 'Debes ingresar una Key válida y un identificador de dispositivo.'
            });
        }

        db.get("SELECT * FROM launcher_keys WHERE key_code = ?", [keyCode], (err, row) => {
            if (err) return res.status(500).json({ ok: false, code: 'ERROR_SERVIDOR', message: err.message });
            if (!row) {
                return res.status(401).json({
                    ok: false,
                    code: 'KEY_INVALIDA',
                    message: 'La Key ingresada no existe. Verifica con Administración.'
                });
            }

            if (row.estado !== 'activa') {
                return res.status(403).json({
                    ok: false,
                    code: 'KEY_REVOCADA',
                    message: 'Esta Key fue revocada por el administrador.'
                });
            }

            db.get("SELECT email, nombre, activo FROM usuarios WHERE LOWER(email) = LOWER(?)", [row.usuario_email], (uErr, userRow) => {
                if (uErr) return res.status(500).json({ ok: false, code: 'ERROR_SERVIDOR', message: uErr.message });
                if (!userRow || userRow.activo === 0) {
                    return res.status(403).json({
                        ok: false,
                        code: 'USUARIO_INACTIVO',
                        message: 'El usuario vinculado a esta Key no existe o está inactivo.'
                    });
                }

                // Política 1 Key = 1 solo dispositivo
                if (!row.device_id) {
                    db.run(
                        `UPDATE launcher_keys
                         SET device_id = ?, device_name = ?, plataforma = ?, os_version = ?, app_version = ?,
                             ultima_ip = ?, activado_en = CURRENT_TIMESTAMP, ultimo_acceso = CURRENT_TIMESTAMP
                         WHERE id = ?`,
                        [deviceId, deviceName || 'Dispositivo', plataforma || 'desconocida', osVersion, appVersion, ip, row.id],
                        function(updErr) {
                            if (updErr) return res.status(500).json({ ok: false, code: 'ERROR_SERVIDOR', message: updErr.message });
                            auditoria.registrarAuditoria({
                                req,
                                usuario_email: userRow.email,
                                usuario_nombre: userRow.nombre,
                                modulo: 'Lanzador',
                                accion: 'Activación de Dispositivo',
                                nivel: 'info',
                                entidad: 'launcher_keys',
                                entidad_id: String(row.id),
                                descripcion: `Dispositivo "${deviceName || deviceId}" (${plataforma}) activado con Key ${row.key_code} para ${userRow.email}`,
                                detalles: { key_id: row.id, device_id: deviceId, device_name: deviceName, plataforma, os_version: osVersion, app_version: appVersion, ip }
                            });
                            return res.json({
                                ok: true,
                                usuario_email: userRow.email,
                                usuario_nombre: userRow.nombre,
                                device_id: deviceId
                            });
                        }
                    );
                    return;
                }

                if (row.device_id !== deviceId) {
                    auditoria.registrarAuditoria({
                        req,
                        usuario_email: userRow.email,
                        usuario_nombre: userRow.nombre,
                        modulo: 'Lanzador',
                        accion: 'Intento de Key en otro dispositivo',
                        nivel: 'warning',
                        entidad: 'launcher_keys',
                        entidad_id: String(row.id),
                        descripcion: `Intento rechazado de usar Key ${row.key_code} en "${deviceName || deviceId}" (ya vinculada a "${row.device_name || row.device_id}")`,
                        detalles: { key_id: row.id, intento_device_id: deviceId, intento_device_name: deviceName, plataforma, ip }
                    });
                    return res.status(403).json({
                        ok: false,
                        code: 'KEY_EN_USO',
                        message: `Esta Key ya está vinculada a otro dispositivo (${row.device_name || 'desconocido'}).`
                    });
                }

                // Mismo dispositivo: actualizar telemetría de último acceso
                db.run(
                    `UPDATE launcher_keys
                     SET device_name = COALESCE(NULLIF(?, ''), device_name),
                         plataforma = COALESCE(NULLIF(?, ''), plataforma),
                         os_version = COALESCE(NULLIF(?, ''), os_version),
                         app_version = COALESCE(NULLIF(?, ''), app_version),
                         ultima_ip = ?,
                         ultimo_acceso = CURRENT_TIMESTAMP
                     WHERE id = ?`,
                    [deviceName, plataforma, osVersion, appVersion, ip, row.id],
                    (updErr) => {
                        if (updErr) console.error('Error actualizando ultimo_acceso launcher_keys:', updErr.message);
                        return res.json({
                            ok: true,
                            usuario_email: userRow.email,
                            usuario_nombre: userRow.nombre,
                            device_id: deviceId
                        });
                    }
                );
            });
        });
    });

    // Listar Keys y dispositivos (Admin)
    router.get('/keys', requireAdmin, (req, res) => {
        const email = (req.query.email || '').trim().toLowerCase();
        const sql = email
            ? "SELECT * FROM launcher_keys WHERE LOWER(usuario_email) = ? ORDER BY creado_en DESC, id DESC"
            : "SELECT * FROM launcher_keys ORDER BY creado_en DESC, id DESC";
        const params = email ? [email] : [];
        db.all(sql, params, (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows || []);
        });
    });

    // Generar nueva Key para un usuario (Admin)
    router.post('/keys', requireAdmin, (req, res) => {
        const usuarioEmail = (req.body && req.body.usuario_email ? String(req.body.usuario_email) : '').trim().toLowerCase();
        const notas = (req.body && req.body.notas ? String(req.body.notas) : '').trim().slice(0, 200);
        if (!usuarioEmail) {
            return res.status(400).json({ error: 'Debes seleccionar un usuario.' });
        }

        db.get("SELECT email, nombre, activo FROM usuarios WHERE LOWER(email) = ?", [usuarioEmail], (err, userRow) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!userRow) return res.status(404).json({ error: 'El usuario indicado no existe en la plataforma.' });
            if (userRow.activo === 0) return res.status(400).json({ error: 'El usuario está inactivo.' });

            const keyCode = generarCodigoKey();
            const creadoPor = (req.user && req.user.email) ? req.user.email : 'admin';

            db.run(
                `INSERT INTO launcher_keys (key_code, usuario_email, usuario_nombre, estado, creado_por, notas)
                 VALUES (?, ?, ?, 'activa', ?, ?)`,
                [keyCode, userRow.email, userRow.nombre, creadoPor, notas],
                function(insErr) {
                    if (insErr) return res.status(500).json({ error: insErr.message });
                    const newId = this.lastID;
                    auditoria.registrarAuditoria({
                        req,
                        modulo: 'Lanzador',
                        accion: 'Generar Key de Dispositivo',
                        nivel: 'info',
                        entidad: 'launcher_keys',
                        entidad_id: String(newId),
                        descripcion: `Key ${keyCode} generada para ${userRow.nombre} (${userRow.email})`,
                        detalles: { key_id: newId, usuario_email: userRow.email, notas }
                    });
                    db.get("SELECT * FROM launcher_keys WHERE id = ?", [newId], (getErr, created) => {
                        if (getErr) return res.status(500).json({ error: getErr.message });
                        res.status(201).json(created);
                    });
                }
            );
        });
    });

    // Revocar Key (Admin)
    router.post('/keys/:id/revocar', requireAdmin, (req, res) => {
        const id = req.params.id;
        db.run("UPDATE launcher_keys SET estado = 'revocada' WHERE id = ?", [id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Key no encontrada.' });
            auditoria.registrarAuditoria({
                req,
                modulo: 'Lanzador',
                accion: 'Revocar Key',
                nivel: 'warning',
                entidad: 'launcher_keys',
                entidad_id: String(id),
                descripcion: `Key #${id} revocada`
            });
            res.json({ ok: true, message: 'Key revocada' });
        });
    });

    // Reactivar Key (Admin)
    router.post('/keys/:id/reactivar', requireAdmin, (req, res) => {
        const id = req.params.id;
        db.run("UPDATE launcher_keys SET estado = 'activa' WHERE id = ?", [id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Key no encontrada.' });
            auditoria.registrarAuditoria({
                req,
                modulo: 'Lanzador',
                accion: 'Reactivar Key',
                nivel: 'info',
                entidad: 'launcher_keys',
                entidad_id: String(id),
                descripcion: `Key #${id} reactivada`
            });
            res.json({ ok: true, message: 'Key reactivada' });
        });
    });

    // Desvincular dispositivo actual (Admin)
    router.post('/keys/:id/desvincular', requireAdmin, (req, res) => {
        const id = req.params.id;
        db.run(
            `UPDATE launcher_keys
             SET device_id = NULL, device_name = NULL, plataforma = NULL, os_version = NULL,
                 app_version = NULL, activado_en = NULL
             WHERE id = ?`,
            [id],
            function(err) {
                if (err) return res.status(500).json({ error: err.message });
                if (this.changes === 0) return res.status(404).json({ error: 'Key no encontrada.' });
                auditoria.registrarAuditoria({
                    req,
                    modulo: 'Lanzador',
                    accion: 'Desvincular Dispositivo',
                    nivel: 'warning',
                    entidad: 'launcher_keys',
                    entidad_id: String(id),
                    descripcion: `Dispositivo desvinculado de Key #${id}`
                });
                res.json({ ok: true, message: 'Dispositivo desvinculado' });
            }
        );
    });

    // Eliminar Key (Admin)
    router.delete('/keys/:id', requireAdmin, (req, res) => {
        const id = req.params.id;
        db.run("DELETE FROM launcher_keys WHERE id = ?", [id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Key no encontrada.' });
            auditoria.registrarAuditoria({
                req,
                modulo: 'Lanzador',
                accion: 'Eliminar Key',
                nivel: 'warning',
                entidad: 'launcher_keys',
                entidad_id: String(id),
                descripcion: `Key #${id} eliminada`
            });
            res.json({ ok: true, message: 'Key eliminada' });
        });
    });

    return router;
};
