require('dotenv').config();

process.on('uncaughtException', (err) => {
    console.error('🔥 [UNCAUGHT EXCEPTION]', err);
});
process.on('unhandledRejection', (reason, promise) => {
    console.error('⚠️ [UNHANDLED REJECTION]', reason);
});

const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
const mailer = require('./services/mailer');
const auditoria = require('./services/auditoria');
const asistenciaService = require('./services/asistencia');
const pendientesService = require('./services/pendientes');
const transporter = mailer.crearTransporter();

async function enviarCorreoConfirmacion(reserva, profesorEmail) {
    if (!profesorEmail) return;
    try {
        db.get("SELECT nombre FROM usuarios WHERE email = ?", [profesorEmail], (err, u) => {
            const nombreProf = (u && u.nombre) ? u.nombre : profesorEmail;
            mailer.enviarConPlantilla({
                clave: 'reserva_confirmada',
                variables: {
                    profesor_nombre: nombreProf,
                    profesor_email: profesorEmail,
                    recurso: reserva.recurso,
                    fecha: reserva.fecha,
                    bloques: reserva.bloques,
                    motivo: reserva.motivo || 'Uso institucional'
                },
                destinatario: profesorEmail,
                modulo: 'Recursos'
            }).catch(e => console.error('Error encolando confirmación de reserva:', e.message));
        });
    } catch(e) {
        console.error('Error en enviarCorreoConfirmacion:', e);
    }
}

const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 9000;

// Configurar DB
const dbPath = path.join(__dirname, 'db', 'colegio.db');
const db = new sqlite3.Database(dbPath);

// Auto-healing migraciones
db.serialize(() => {
  db.run("ALTER TABLE recursos_config ADD COLUMN reglas_reserva TEXT DEFAULT '{}'", () => {});
  db.run("ALTER TABLE reservas ADD COLUMN token_aprobacion TEXT", () => {});
  db.run("ALTER TABLE evaluaciones ADD COLUMN temario TEXT", () => {});
  db.run(`CREATE TABLE IF NOT EXISTS libro_registros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha TEXT NOT NULL,
    profesor TEXT NOT NULL,
    profesor_normalizado TEXT NOT NULL,
    creadas INTEGER DEFAULT 0,
    requeridas INTEGER DEFAULT 0,
    contenido INTEGER DEFAULT 0,
    asistencia INTEGER DEFAULT 0,
    firma INTEGER DEFAULT 0,
    critico INTEGER DEFAULT 0,
    archivo_origen TEXT,
    profesor_plataforma TEXT,
    profesor_email TEXT,
    usuario_id INTEGER,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(fecha, profesor_normalizado) ON CONFLICT REPLACE
  )`, () => {});
  db.run("ALTER TABLE libro_registros ADD COLUMN profesor_plataforma TEXT", () => {});
  db.run("ALTER TABLE libro_registros ADD COLUMN profesor_email TEXT", () => {});
  db.run("ALTER TABLE libro_registros ADD COLUMN usuario_id INTEGER", () => {});
  db.run(`CREATE TABLE IF NOT EXISTS libro_alias_docentes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre_reporte TEXT UNIQUE NOT NULL,
    nombre_normalizado TEXT NOT NULL,
    usuario_id INTEGER,
    nombre_plataforma TEXT NOT NULL,
    email TEXT,
    origen TEXT DEFAULT 'auto',
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {});
  db.run("CREATE INDEX IF NOT EXISTS idx_alias_reporte ON libro_alias_docentes(nombre_normalizado)", () => {});
  db.run(`CREATE TABLE IF NOT EXISTS libro_config (
    clave TEXT PRIMARY KEY,
    valor TEXT
  )`, () => {});
  db.run("ALTER TABLE curriculo_planes ADD COLUMN habilidades_sugeridas TEXT DEFAULT '[]'", () => {});
  db.run("ALTER TABLE curriculo_planes ADD COLUMN excluir_oas_mineduc INTEGER DEFAULT 0", () => {});
  db.run("ALTER TABLE curriculo_objetivos ADD COLUMN unidad_sugerida TEXT DEFAULT 'Unidad 1'", () => {});
  db.run("ALTER TABLE planificaciones ADD COLUMN cursos_vinculados TEXT DEFAULT '[]'", () => {});
  db.run("ALTER TABLE planificaciones_unidades ADD COLUMN tags TEXT DEFAULT '[]'", () => {});
  db.run("ALTER TABLE horarios ADD COLUMN anno INTEGER DEFAULT 2026", () => {});
  db.run("ALTER TABLE usuarios ADD COLUMN activo INTEGER DEFAULT 1", () => {});
  db.run("ALTER TABLE usuarios ADD COLUMN archivado INTEGER DEFAULT 0", () => {});
  db.run("ALTER TABLE usuarios ADD COLUMN archivado_en DATETIME", () => {});
  db.run("ALTER TABLE usuarios ADD COLUMN acceso_sin_google INTEGER DEFAULT 0", () => {});
  db.run("ALTER TABLE usuarios ADD COLUMN pase_inicio DATETIME", () => {});
  db.run("ALTER TABLE usuarios ADD COLUMN pase_expira_en DATETIME", () => {});
  db.run("ALTER TABLE usuarios ADD COLUMN pase_semanas INTEGER", () => {});
  db.run(`CREATE TABLE IF NOT EXISTS launcher_keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key_code TEXT UNIQUE NOT NULL,
    usuario_email TEXT NOT NULL,
    usuario_nombre TEXT,
    estado TEXT NOT NULL DEFAULT 'activa',
    device_id TEXT,
    device_name TEXT,
    plataforma TEXT,
    os_version TEXT,
    app_version TEXT,
    ultima_ip TEXT,
    creado_por TEXT,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    activado_en DATETIME,
    ultimo_acceso DATETIME,
    notas TEXT
  )`, () => {});
  db.run("CREATE INDEX IF NOT EXISTS idx_launcher_keys_email ON launcher_keys(usuario_email)", () => {});
  db.run("CREATE INDEX IF NOT EXISTS idx_launcher_keys_device ON launcher_keys(device_id)", () => {});
  db.run(`CREATE TABLE IF NOT EXISTS annos_escolares (
    anno INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'Activo',
    fecha_inicio TEXT NOT NULL,
    fecha_fin TEXT NOT NULL,
    fecha_termino_primer_semestre TEXT,
    fecha_inicio_segundo_semestre TEXT,
    dias_habiles_estimados INTEGER DEFAULT 180,
    descripcion TEXT,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {});
  db.run("INSERT OR IGNORE INTO config_global (clave, valor) VALUES ('anno_activo_predeterminado', '2026')", () => {});
  db.run(`INSERT OR IGNORE INTO annos_escolares 
    (anno, nombre, estado, fecha_inicio, fecha_fin, fecha_termino_primer_semestre, fecha_inicio_segundo_semestre, descripcion)
    VALUES 
    (2026, 'Año Escolar 2026', 'Activo', '2026-03-02', '2026-12-18', '2026-07-03', '2026-07-27', 'Año escolar en curso')`, () => {});
  db.run(`INSERT OR IGNORE INTO roles_config (nombre, permisos) VALUES ('Inspectoría', ?)`, [
    JSON.stringify({ esAdminGeneral: false, puedeAgendarSinRestricciones: false, tomarAsistencia: true, gestionarAsistencia: true })
  ], () => {});
  const syncWorker = require('./services/sync_worker');
  const calendarioImportService = require('./services/calendario_import');
  mailer.inicializarTablasCorreo();
  auditoria.inicializarTablaAuditoria();
  asistenciaService.inicializarTablasAsistencia();
  pendientesService.inicializarTablasPendientes().catch(e => console.error('Error inicializando pendientes:', e));
  calendarioImportService.inicializarCalendarioDB().catch(e => console.error('Error inicializando calendario:', e));
  asistenciaService.iniciarCronAsistencia();
  syncWorker.inicializarTablasSync();
  syncWorker.iniciarWorkerBackground();
  try {
    const curriculoSeed = require('./services/curriculo_seed');
    curriculoSeed.inicializarCurriculo(db, () => {});
  } catch(e) {}
});

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Archivos estáticos del frontend
// Sesiones
app.use(session({
  secret: process.env.SESSION_SECRET || 'colegio_secreto_super_seguro_123',
  resave: false,
  saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 horas
}));

 

// Configurar Passport (Google OAuth)
app.use(passport.initialize());
app.use(passport.session());

// Middleware para gestionar rol activo en sesión (Modo Administrador vs Modo Profesor)
app.use((req, res, next) => {
  if (req.user && !req.user.esVisitanteInstitucional) {
    req.user.rolOriginal = req.user.rolOriginal || req.user.rol;
    const origNorm = (req.user.rolOriginal || '').toLowerCase().trim();
    const esAdminBase = origNorm.includes('admin') || origNorm.includes('directiv');
    req.user.esAdminBase = esAdminBase;
    req.user.puedeCambiarRol = esAdminBase;
    req.user.rolesDisponibles = esAdminBase ? ['Administrador', 'Profesor'] : [req.user.rolOriginal];

    if (esAdminBase && req.session && req.session.rolActivo) {
      req.user.rol = req.session.rolActivo;
    }
  }
  next();
});

 app.get(['/', '/index.html'], (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.redirect('/login.html');
  }
  if (req.user && req.user.esVisitanteInstitucional) {
    return res.redirect('/calendario-curso.html');
  }
  next();
});

app.get('/tomar-asistencia.html', (req, res, next) => {
  if (!req.isAuthenticated() && (process.env.GOOGLE_CLIENT_ID || process.env.GAS_WEB_APP_URL)) {
    if (req.session) req.session.returnTo = '/tomar-asistencia.html';
    return res.redirect('/login.html');
  }
  next();
});

// Control de acceso estricto a /pendientes.html (solo Admin/Directivo o roles/emails con áreas asignadas)
app.get('/pendientes.html', async (req, res, next) => {
  if (!req.isAuthenticated() && (process.env.GOOGLE_CLIENT_ID || process.env.GAS_WEB_APP_URL)) {
    if (req.session) req.session.returnTo = '/pendientes.html';
    return res.redirect('/login.html');
  }
  const userCheck = (req.isAuthenticated && req.isAuthenticated())
    ? req.user
    : (!process.env.GOOGLE_CLIENT_ID ? {
        id: 1,
        email: 'admin@colegiocerrogrande.cl',
        nombre: 'Administrador Local',
        rol: (req.session && req.session.rolActivo) ? req.session.rolActivo : 'Administrador'
      } : null);
  try {
    const permitido = await pendientesService.usuarioTieneAccesoModulo(userCheck);
    if (!permitido) {
      return res.status(403).send('<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Acceso restringido</title><link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"></head><body class="bg-light d-flex align-items-center justify-content-center" style="min-height:100vh;"><div class="card shadow-sm p-4 text-center" style="max-width:460px;"><h5 class="text-danger fw-bold mb-2">Acceso restringido</h5><p class="text-muted small mb-0">No tienes áreas asignadas en el módulo de Control de Pendientes. Si necesitas acceso, solicítalo a Dirección o Administración.</p></div></body></html>');
    }
    return next();
  } catch (e) {
    return res.status(500).send('Error verificando permisos de acceso.');
  }
});

// Control de acceso a /revisar-pendientes.html (Admin/Directivo, Coordinadores de área o Revisores autorizados)
app.get('/revisar-pendientes.html', async (req, res, next) => {
  if (!req.isAuthenticated() && (process.env.GOOGLE_CLIENT_ID || process.env.GAS_WEB_APP_URL)) {
    if (req.session) req.session.returnTo = '/revisar-pendientes.html';
    return res.redirect('/login.html');
  }
  const userCheck = (req.isAuthenticated && req.isAuthenticated())
    ? req.user
    : (!process.env.GOOGLE_CLIENT_ID ? {
        id: 1,
        email: 'admin@colegiocerrogrande.cl',
        nombre: 'Administrador Local',
        rol: (req.session && req.session.rolActivo) ? req.session.rolActivo : 'Administrador'
      } : null);
  try {
    const permitido = await pendientesService.usuarioTieneAccesoRevision(userCheck);
    if (!permitido) {
      return res.status(403).send('<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Acceso restringido</title><link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"></head><body class="bg-light d-flex align-items-center justify-content-center" style="min-height:100vh;"><div class="card shadow-sm p-4 text-center" style="max-width:460px;"><h5 class="text-danger fw-bold mb-2">Acceso restringido</h5><p class="text-muted small mb-0">No tienes permisos para acceder a la Vista de Revisión de Pendientes. Solicita acceso a Dirección o Administración.</p></div></body></html>');
    }
    return next();
  } catch (e) {
    return res.status(500).send('Error verificando permisos de acceso.');
  }
});

// Archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../public')));

// Ping y comprobación de identidad de la plataforma
app.get('/api/ping', (req, res) => {
  if (req.query.format === 'text') {
    return res.send('pong');
  }
  res.json({
    status: 'ok',
    message: 'pong',
    app: 'plataforma_unificada',
    nombre: 'Plataforma Unificada - Colegio Cerro Grande',
    version: '1.2.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'plataforma_unificada',
    nombre: 'Plataforma Unificada - Colegio Cerro Grande',
    version: '1.2.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/launcher/version', (req, res) => {
  res.json({
    app: 'plataforma_unificada',
    version: '1.2.0',
    downloadUrl: 'https://raw.githubusercontent.com/pabascal-afk/local_CCG_Portal_Unificado_Plataformas/main/Lanzador_Plataforma.exe'
  });
});

app.get('/api/launcher/download', (req, res) => {
  const exePath = path.join(__dirname, '../Lanzador_Plataforma.exe');
  if (fs.existsSync(exePath)) {
    res.download(exePath, 'Lanzador_Plataforma.exe');
  } else {
    res.redirect('https://raw.githubusercontent.com/pabascal-afk/local_CCG_Portal_Unificado_Plataformas/main/Lanzador_Plataforma.exe');
  }
});

app.get('/descargar-lanzador', (req, res) => {
  res.redirect('/api/launcher/download');
});

function esDominioInstitucional(email) {
  if (!email || typeof email !== 'string') return false;
  const em = email.toLowerCase().trim();
  const allowedConfig = process.env.ALLOWED_GOOGLE_DOMAINS 
    ? process.env.ALLOWED_GOOGLE_DOMAINS.split(',').map(d => d.trim().toLowerCase().replace(/^@/, '')) 
    : ['colegiocerrogrande.cl', 'alumnos.colegiocerrogrande.cl'];
  
  const domain = em.split('@')[1];
  if (!domain) return false;
  return allowedConfig.some(allowed => domain === allowed || domain.endsWith('.' + allowed));
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `/auth/google/callback`
    },
    function(accessToken, refreshToken, profile, cb) {
      const email = profile.emails[0].value.toLowerCase();
      db.get("SELECT * FROM usuarios WHERE email = ?", [email], (err, row) => {
        if (err) return cb(err);
        if (row) {
          if (row.activo === 0) {
            return cb(null, false, { message: 'Tu cuenta se encuentra deshabilitada. Contacta al administrador.' });
          }
          return cb(null, row); // Usuario de la BD (profesor/administrador)
        }
        
        // Si no está en BD pero pertenece a un dominio Google institucional:
        if (esDominioInstitucional(email)) {
          const usuarioVisitante = {
            id: 'visitor_' + Buffer.from(email).toString('hex').slice(0, 12),
            email: email,
            nombre: profile.displayName || email.split('@')[0],
            rol: 'Lector',
            esVisitanteInstitucional: true
          };
          return cb(null, usuarioVisitante);
        }

        // Usuario no autorizado
        return cb(null, false, { message: 'Debes iniciar sesión con una cuenta de Google institucional del colegio (@colegiocerrogrande.cl).' });
      });
    }
  ));
}

passport.serializeUser((user, done) => {
  if (user && user.esVisitanteInstitucional) {
    done(null, user);
  } else {
    done(null, (user && user.id) ? user.id : user);
  }
});

passport.deserializeUser((idOrUser, done) => {
  if (idOrUser && typeof idOrUser === 'object' && idOrUser.esVisitanteInstitucional) {
    return done(null, idOrUser);
  }
  const id = (idOrUser && idOrUser.id) ? idOrUser.id : idOrUser;
  db.get("SELECT * FROM usuarios WHERE id = ?", [id], (err, row) => {
    if (err) return done(err);
    if (row) {
      if (row.activo === 0 || row.archivado === 1) return done(null, false);
      if (row.pase_expira_en) {
        const expMs = new Date(row.pase_expira_en).getTime();
        if (Number.isFinite(expMs) && expMs <= Date.now()) {
          return done(null, false);
        }
      }
      return done(null, row);
    }
    if (typeof idOrUser === 'object') return done(null, idOrUser);
    done(null, null);
  });
});

// Middleware de protección
function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ error: 'No autenticado' });
}

// Rutas de Auth
app.get('/auth/google', (req, res, next) => {
  if (req.query.popup === '1' || req.query.popup === 'true') {
    req.session.oauthPopup = true;
  } else {
    req.session.oauthPopup = false;
  }
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});

function obtenerRedirectSeguro(req, fallback = '/') {
  const rt = req.session && req.session.returnTo;
  if (req.session && req.session.returnTo) delete req.session.returnTo;
  if (typeof rt === 'string' && rt.startsWith('/') && !rt.startsWith('//')) {
    return rt;
  }
  return fallback;
}

app.get('/auth/google/callback', (req, res, next) => {
  const isPopup = req.session && req.session.oauthPopup;
  passport.authenticate('google', { 
    failureRedirect: isPopup ? '/auth/popup-callback?error=unauthorized' : '/login.html' 
  })(req, res, () => {
    if (isPopup) {
      delete req.session.oauthPopup;
      return res.redirect('/auth/popup-callback?status=success');
    }
    if (req.user && req.user.esVisitanteInstitucional) {
      return res.redirect('/calendario-curso.html');
    }
    res.redirect(obtenerRedirectSeguro(req, '/'));
  });
});

app.get('/auth/popup-callback', (req, res) => {
  const { status, error } = req.query;
  const isOk = status === 'success';
  res.send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Autenticación Institucional</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; text-align: center; padding: 40px; background: #f8fafc; color: #1e293b;">
  <div style="max-width: 380px; margin: 0 auto; background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.06);">
    <h3 style="margin-top:0; color: ${isOk ? '#16a34a' : '#dc2626'}; font-size: 1.3rem;">
      ${isOk ? '✓ Sesión iniciada con éxito' : '✕ Acceso no autorizado'}
    </h3>
    <p style="font-size: 0.95rem; color: #64748b; line-height: 1.5;">
      ${isOk 
        ? 'Autenticado con tu cuenta institucional. Cerrando ventana y cargando calendario...' 
        : 'Debes utilizar una cuenta de Google institucional del colegio (@colegiocerrogrande.cl).'
      }
    </p>
  </div>
  <script>
    if (window.opener) {
      try {
        window.opener.postMessage({ type: 'AUTH_RESULT', success: ${isOk} }, '*');
      } catch(e){}
    }
    setTimeout(function() { window.close(); }, ${isOk ? 1000 : 3500});
  </script>
</body>
</html>`);
});

app.get('/api/auth/me', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      id: req.user.id,
      email: req.user.email,
      nombre: req.user.nombre,
      rol: req.user.rol,
      rolOriginal: req.user.rolOriginal || req.user.rol,
      esAdminBase: !!req.user.esAdminBase,
      puedeCambiarRol: !!req.user.puedeCambiarRol,
      rolesDisponibles: req.user.rolesDisponibles || [req.user.rol],
      esVisitanteInstitucional: !!req.user.esVisitanteInstitucional,
      acceso_sin_google: !!req.user.acceso_sin_google,
      pase_expira_en: req.user.pase_expira_en || null
    });
  } else {
    // Para modo desarrollo sin Google OAuth (solo si no hay client ID)
    if (!process.env.GOOGLE_CLIENT_ID) {
       const rolActivo = (req.session && req.session.rolActivo) ? req.session.rolActivo : 'Administrador';
       res.json({ 
         email: 'admin@colegio.edu', 
         nombre: 'Admin (Dev)', 
         rol: rolActivo,
         rolOriginal: 'Administrador',
         esAdminBase: true,
         puedeCambiarRol: true,
         rolesDisponibles: ['Administrador', 'Profesor']
       });
    } else {
       res.status(401).json({ error: 'No autenticado' });
    }
  }
});

app.post('/api/auth/cambiar-rol', (req, res) => {
  const { rol } = req.body;
  if (!req.isAuthenticated()) {
    if (!process.env.GOOGLE_CLIENT_ID) {
      const nuevo = (rol && rol.toLowerCase().includes('prof')) ? 'Profesor' : 'Administrador';
      if (!req.session) req.session = {};
      req.session.rolActivo = nuevo;
      return res.json({ success: true, rolActivo: nuevo });
    }
    return res.status(401).json({ error: 'No autenticado' });
  }

  const rolOrig = req.user.rolOriginal || req.user.rol;
  const origNorm = (rolOrig || '').toLowerCase().trim();
  const esAdmin = origNorm.includes('admin') || origNorm.includes('directiv');

  if (!esAdmin) {
    return res.status(403).json({ error: 'Solo los usuarios administradores pueden alternar de rol.' });
  }

  const nuevoRol = (rol && rol.toLowerCase().includes('prof')) ? 'Profesor' : (req.user.rolOriginal || 'Administrador');
  req.session.rolActivo = nuevoRol;
  req.user.rol = nuevoRol;

  auditoria.registrarAuditoria({
      req,
      modulo: 'Seguridad',
      accion: 'Cambio de Modo Activo',
      nivel: 'info',
      descripcion: `Usuario alternó su vista activa a "${nuevoRol}"`,
      detalles: { rolAnterior: rolOrig, nuevoRol }
  });

  res.json({ success: true, rolActivo: nuevoRol });
});

app.get('/api/auth/logout', (req, res) => {
  if (req.user) {
    auditoria.registrarAuditoria({
        req,
        modulo: 'Seguridad',
        accion: 'Cierre de Sesión',
        nivel: 'info',
        descripcion: `Cierre de sesión de ${req.user.nombre || req.user.email}`
    });
  }
  req.logout(() => {
    res.redirect('/login.html');
  });
});


const intentosFallidosPin = new Map();
const MAX_INTENTOS_PIN = 6;
const VENTANA_BLOQUEO_PIN_MS = 10 * 60 * 1000;

function verificarBloqueoPin(clave) {
    const rec = intentosFallidosPin.get(clave);
    if (!rec) return null;
    if (Date.now() - rec.ultimo > VENTANA_BLOQUEO_PIN_MS) {
        intentosFallidosPin.delete(clave);
        return null;
    }
    if (rec.conteo >= MAX_INTENTOS_PIN) {
        const minRest = Math.max(1, Math.ceil((VENTANA_BLOQUEO_PIN_MS - (Date.now() - rec.ultimo)) / 60000));
        return `Demasiados intentos fallidos. Intenta nuevamente en ${minRest} minuto(s).`;
    }
    return null;
}

function registrarFalloPin(clave) {
    const rec = intentosFallidosPin.get(clave) || { conteo: 0, ultimo: 0 };
    if (Date.now() - rec.ultimo > VENTANA_BLOQUEO_PIN_MS) rec.conteo = 0;
    rec.conteo += 1;
    rec.ultimo = Date.now();
    intentosFallidosPin.set(clave, rec);
}

app.post('/api/auth/local', (req, res) => {
    const ip = String(req.ip || (req.connection && req.connection.remoteAddress) || '');
    const isLocal = ip === '::1' || ip === '127.0.0.1' || ip.includes('::ffff:127.0.0.1') ||
                    ip.includes('192.168.') || ip.includes('10.');

    const identificadorRaw = String(req.body.email || req.body.identificador || '').trim();
    const pin = String(req.body.pin || '').trim();
    if (!identificadorRaw || !pin) {
        return res.status(400).json({ error: 'Ingresa tu usuario/correo y tu PIN de acceso.' });
    }

    const identLower = identificadorRaw.toLowerCase();
    const claveRate = `${ip}|${identLower}`;
    const msgBloq = verificarBloqueoPin(claveRate);
    if (msgBloq) {
        return res.status(429).json({ error: msgBloq });
    }

    db.all(
        `SELECT * FROM usuarios
         WHERE LOWER(TRIM(email)) = ?
            OR LOWER(TRIM(email)) = ?
            OR LOWER(SUBSTR(TRIM(email), 1, CASE WHEN INSTR(TRIM(email), '@') > 0 THEN INSTR(TRIM(email), '@') - 1 ELSE LENGTH(TRIM(email)) END)) = ?
            OR LOWER(TRIM(nombre)) = ?`,
        [identLower, `${identLower}@acceso.local`, identLower, identLower],
        (err, rows) => {
            if (err || !rows || rows.length === 0) {
                registrarFalloPin(claveRate);
                return res.status(404).json({ error: 'No se encontró un usuario registrado con ese correo o identificador.' });
            }
            // Priorizar coincidencia exacta de email o @acceso.local; si fue por nombre y hay ambiguos, exigir correo/usuario
            let row = rows.find(r => String(r.email || '').trim().toLowerCase() === identLower)
                || rows.find(r => String(r.email || '').trim().toLowerCase() === `${identLower}@acceso.local`);
            if (!row) {
                if (rows.length > 1) {
                    return res.status(400).json({ error: 'Hay más de un usuario con ese identificador. Ingresa tu correo o usuario completo.' });
                }
                row = rows[0];
            }

            if (row.activo === 0 || row.archivado === 1) {
                return res.status(403).json({ error: 'Esta cuenta de usuario se encuentra deshabilitada.' });
            }

            const tienePaseConfigurado = Boolean(row.pase_expira_en);
            let paseVigente = false;
            if (tienePaseConfigurado) {
                const expMs = new Date(row.pase_expira_en).getTime();
                if (Number.isFinite(expMs) && expMs <= Date.now()) {
                    const fechaFmt = new Date(expMs).toLocaleDateString('es-CL');
                    auditoria.registrarAuditoria({
                        req,
                        usuario: { email: row.email, nombre: row.nombre, rol: row.rol },
                        modulo: 'Seguridad',
                        accion: 'Intento con Pase Temporal Expirado',
                        nivel: 'warning',
                        descripcion: `Intento de acceso con pase temporal expirado (${fechaFmt}) para ${row.nombre} (${row.email})`
                    });
                    return res.status(403).json({ error: `Tu pase temporal expiró el ${fechaFmt}. Solicita su renovación al administrador.` });
                }
                paseVigente = true;
            }

            const habilitadoRemotoSinGoogle = paseVigente || Number(row.acceso_sin_google) === 1;
            if (!habilitadoRemotoSinGoogle && !isLocal) {
                return res.status(403).json({ error: 'Acceso denegado. Para ingresar con PIN fuera de la red del colegio debes contar con un Pase Temporal o acceso sin Google habilitado.' });
            }

            if (!row.pin) {
                return res.status(401).json({ error: 'Este usuario no tiene un PIN configurado. Solicítalo al administrador.' });
            }

            if (String(row.pin).trim() !== pin) {
                registrarFalloPin(claveRate);
                auditoria.registrarAuditoria({
                    req,
                    usuario: { email: row.email, nombre: row.nombre, rol: row.rol },
                    modulo: 'Seguridad',
                    accion: 'Fallo de Autenticación PIN',
                    nivel: 'warning',
                    descripcion: `Intento de acceso fallido con PIN incorrecto para ${row.email}`
                });
                return res.status(401).json({ error: 'PIN de acceso incorrecto.' });
            }

            intentosFallidosPin.delete(claveRate);
            req.login(row, (errLog) => {
                if (errLog) return res.status(500).json({ error: 'Error interno de sesión.' });
                const modoDesc = paseVigente
                    ? `Pase Temporal vigente hasta ${new Date(row.pase_expira_en).toLocaleDateString('es-CL')}`
                    : (Number(row.acceso_sin_google) === 1 ? 'Acceso sin Google (PIN)' : 'PIN local de emergencia');
                auditoria.registrarAuditoria({
                    req,
                    usuario: row,
                    modulo: 'Seguridad',
                    accion: 'Inicio de Sesión PIN',
                    nivel: 'info',
                    descripcion: `Inicio de sesión exitoso por ${modoDesc} (${row.nombre} - ${row.email})`
                });
                return res.json({ success: true, redirect: obtenerRedirectSeguro(req, '/') });
            });
        }
    );
});

const crypto = require('crypto');

app.get('/api/auth/gas-url', (req, res) => {
    res.json({ url: process.env.GAS_WEB_APP_URL || '' });
});

app.get('/api/auth/gas', (req, res) => {
    const { email, timestamp, sig } = req.query;
    if (!email || !timestamp || !sig) return res.status(400).send("Faltan parámetros de seguridad");
    
    const now = Date.now();
    if (now - parseInt(timestamp) > 5 * 60 * 1000) {
        return res.status(401).send("El link de autenticación ha expirado por seguridad.");
    }
    
    const data = email + "|" + timestamp;
    const GAS_SECRET = process.env.GAS_SECRET || 'tu_clave_super_secreta_123';
    const expectedSig = crypto.createHmac('sha256', GAS_SECRET).update(data).digest('hex');
                              
    if (sig !== expectedSig) {
        return res.status(401).send("Firma digital inválida (Posible falsificación detectada)");
    }
    
    db.get("SELECT * FROM usuarios WHERE email = ?", [email.toLowerCase()], (err, row) => {
        if (err) return res.status(500).send("Error de base de datos");
        
        if (!row) {
            if (esDominioInstitucional(email)) {
                const usuarioVisitante = {
                    id: 'visitor_' + Buffer.from(email).toString('hex').slice(0, 12),
                    email: email.toLowerCase(),
                    nombre: email.split('@')[0],
                    rol: 'Lector',
                    esVisitanteInstitucional: true
                };
                return req.login(usuarioVisitante, (errLog) => {
                    if (errLog) return res.status(500).send("Error interno al crear la sesión");
                    if (req.session && req.session.oauthPopup) {
                        delete req.session.oauthPopup;
                        return res.redirect('/auth/popup-callback?status=success');
                    }
                    res.redirect('/calendario-curso.html');
                });
            }
            return res.status(404).send("Debes utilizar una cuenta institucional del colegio (@colegiocerrogrande.cl).");
        }
        if (row.activo === 0) {
            return res.status(403).send("Tu cuenta se encuentra deshabilitada por administración.");
        }
        
        req.login(row, (err) => {
            if (err) return res.status(500).send("Error interno al crear la sesión");
            if (req.session && req.session.oauthPopup) {
                delete req.session.oauthPopup;
                return res.redirect('/auth/popup-callback?status=success');
            }
            res.redirect(obtenerRedirectSeguro(req, '/'));
        });
    });
});



// ==========================================
// API REST - REEMPLAZO DE APPS SCRIPT
// ==========================================

// --- Middleware permisos gestión de usuarios ---
function requireGestionUsuarios(req, res, next) {
  if (!req.isAuthenticated || !req.isAuthenticated() || !req.user || req.user.esVisitanteInstitucional) {
    return res.status(401).json({ error: 'No autenticado' });
  }
  const rolActivo = (req.user.rol || '').toLowerCase().trim();
  if (rolActivo.includes('admin') || rolActivo.includes('directiv')) {
    return next();
  }
  db.get("SELECT permisos FROM roles_config WHERE LOWER(TRIM(nombre)) = LOWER(TRIM(?))", [req.user.rol || ''], (err, row) => {
    if (!err && row && row.permisos) {
      try {
        const p = JSON.parse(row.permisos);
        if (p && (p.gestionarUsuarios === true || p.esAdminGeneral === true)) {
          return next();
        }
      } catch (e) {}
    }
    return res.status(403).json({ error: 'Acceso denegado: no tienes permisos para gestionar usuarios o roles.' });
  });
}

const cargaDocenteService = require('./services/carga_docente');

function obtenerAnnoActivoDb(cb) {
  db.get("SELECT anno FROM annos_escolares WHERE estado = 'Activo' ORDER BY anno DESC LIMIT 1", (err, row) => {
    if (err || !row || !row.anno) return cb(2026);
    cb(parseInt(row.anno, 10) || 2026);
  });
}

// --- Usuarios ---
app.get('/api/usuarios', requireGestionUsuarios, (req, res) => {
  obtenerAnnoActivoDb(async (annoActivo) => {
    try {
      const usuarios = await new Promise((resolve, reject) => {
        db.all("SELECT id, email, nombre, rol, activo, archivado, archivado_en, pin, acceso_sin_google, pase_inicio, pase_expira_en, pase_semanas FROM usuarios ORDER BY nombre ASC", (err, rows) => {
          if (err) reject(err); else resolve(rows || []);
        });
      });

      const keysRows = await new Promise((resolve) => {
        db.all("SELECT LOWER(TRIM(usuario_email)) AS email, COUNT(*) AS cnt FROM launcher_keys WHERE estado = 'activa' GROUP BY LOWER(TRIM(usuario_email))", (err, rows) => {
          resolve(err ? [] : (rows || []));
        });
      });
      const keysMap = new Map(keysRows.map(r => [r.email, r.cnt || 0]));

      let cargaData = { resumenes: [], detalles: [] };
      try {
        cargaData = await cargaDocenteService.obtenerCargaDocenteResumenPorEmail(annoActivo);
      } catch (e) {}

      const data = usuarios.map(u => {
        const em = String(u.email || '').trim().toLowerCase();
        const resCarga = cargaData.resumenes.find(r => cargaDocenteService.coincideFilaCargaConDocente(r, em, u.nombre));
        const dets = cargaData.detalles.filter(d => cargaDocenteService.coincideFilaCargaConDocente(d, em, u.nombre));
        const totalClases = dets.reduce((acc, d) => acc + (parseInt(d.clases_semanales, 10) || 0), 0);
        const nowMs = Date.now();
        const expMs = u.pase_expira_en ? new Date(u.pase_expira_en).getTime() : null;
        let paseEstado = 'ninguno';
        let paseDiasRestantes = null;
        if (expMs && Number.isFinite(expMs)) {
          if (expMs > nowMs) {
            paseEstado = 'activo';
            paseDiasRestantes = Math.max(1, Math.ceil((expMs - nowMs) / (24 * 60 * 60 * 1000)));
          } else {
            paseEstado = 'expirado';
            paseDiasRestantes = 0;
          }
        } else if (Number(u.acceso_sin_google) === 1) {
          paseEstado = 'permanente';
        }
        const esCorreoLocal = em.endsWith('@acceso.local') || em.endsWith('.local');
        const usuarioLogin = esCorreoLocal ? em.split('@')[0] : u.email;

        return {
          id: u.id,
          email: u.email,
          usuario_login: usuarioLogin,
          es_sin_google_local: esCorreoLocal,
          nombre: u.nombre,
          rol: u.rol,
          activo: u.activo === 0 ? 0 : 1,
          archivado: u.archivado === 1 ? 1 : 0,
          archivado_en: u.archivado_en || null,
          tiene_pin: Boolean(u.pin && String(u.pin).trim()),
          acceso_sin_google: Number(u.acceso_sin_google) === 1 ? 1 : 0,
          pase_inicio: u.pase_inicio || null,
          pase_expira_en: u.pase_expira_en || null,
          pase_semanas: u.pase_semanas || null,
          pase_estado: paseEstado,
          pase_dias_restantes: paseDiasRestantes,
          keys_activas: keysMap.get(em) || 0,
          horas_contrato: resCarga ? (Number(resCarga.horas_contrato) || 0) : 0,
          total_clases: totalClases,
          total_cursos: dets.length,
          anno_carga: annoActivo
        };
      });

      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
});

async function propagarCambioEmailUsuario(dbConn, viejoEmailRaw, nuevoEmailRaw, nuevoNombreRaw) {
  const viejoEmail = String(viejoEmailRaw || '').trim().toLowerCase();
  const nuevoEmail = String(nuevoEmailRaw || '').trim().toLowerCase();
  if (!viejoEmail || !nuevoEmail || viejoEmail === nuevoEmail) return;

  const execSafe = (sql, params) => new Promise((resolve) => {
    dbConn.run(sql, params, function() { resolve(); });
  });
  const allSafe = (sql, params) => new Promise((resolve) => {
    dbConn.all(sql, params, (err, rows) => resolve(err ? [] : (rows || [])));
  });

  const actualizacionesDirectas = [
    ["UPDATE launcher_keys SET usuario_email = ?, usuario_nombre = COALESCE(NULLIF(?, ''), usuario_nombre) WHERE LOWER(TRIM(usuario_email)) = ?", [nuevoEmail, nuevoNombreRaw || '', viejoEmail]],
    ["UPDATE carga_docente_resumen SET docente_email = ? WHERE LOWER(TRIM(docente_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE carga_docente_detalle SET docente_email = ? WHERE LOWER(TRIM(docente_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE docentes_reemplazos SET titular_email = ? WHERE LOWER(TRIM(titular_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE docentes_reemplazos SET reemplazante_email = ? WHERE LOWER(TRIM(reemplazante_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE docentes_reemplazos SET creado_por = ? WHERE LOWER(TRIM(creado_por)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE coordinadores_areas SET email = ? WHERE LOWER(TRIM(email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE recursos_config SET responsable = ? WHERE LOWER(TRIM(responsable)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE config_materiales SET responsable = ? WHERE LOWER(TRIM(responsable)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE evaluaciones SET profesor_email = ? WHERE LOWER(TRIM(profesor_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE reservas SET profesor_email = ? WHERE LOWER(TRIM(profesor_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE eventos SET creador_email = ? WHERE LOWER(TRIM(creador_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE eventos SET responsable = ? WHERE LOWER(TRIM(responsable)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE actividades SET solicitante_email = ? WHERE LOWER(TRIM(solicitante_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE actividades_req SET responsable_email = ? WHERE LOWER(TRIM(responsable_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE libro_alias_docentes SET email = ? WHERE LOWER(TRIM(email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE libro_registros SET profesor_email = ? WHERE LOWER(TRIM(profesor_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE planificaciones SET docente_responsable = ? WHERE LOWER(TRIM(docente_responsable)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE planificaciones SET creado_por = ? WHERE LOWER(TRIM(creado_por)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE planificaciones SET visado_por = ? WHERE LOWER(TRIM(visado_por)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE planificaciones SET solicitud_eliminacion_por = ? WHERE LOWER(TRIM(solicitud_eliminacion_por)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE planificaciones_hitos SET creado_por = ? WHERE LOWER(TRIM(creado_por)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE planificaciones_versiones SET autor_email = ? WHERE LOWER(TRIM(autor_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE planificaciones_observaciones SET autor_email = ? WHERE LOWER(TRIM(autor_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE asistencia_envios_log SET profesor_email = ? WHERE LOWER(TRIM(profesor_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE asistencia_novedades SET reportado_por_email = ? WHERE LOWER(TRIM(reportado_por_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE asistencia_novedades SET revisado_por = ? WHERE LOWER(TRIM(revisado_por)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE asistencia_cursos_cierre SET creado_por = ? WHERE LOWER(TRIM(creado_por)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE pendientes_visores SET creado_por_email = ? WHERE LOWER(TRIM(creado_por_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE pendientes_registros SET actualizado_por_email = ? WHERE LOWER(TRIM(actualizado_por_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE pendientes_visor_registros SET actualizado_por_email = ? WHERE LOWER(TRIM(actualizado_por_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE pendientes_visor_lotes SET usuario_email = ? WHERE LOWER(TRIM(usuario_email)) = ?", [nuevoEmail, viejoEmail]],
    ["UPDATE pendientes_historial SET usuario_email = ? WHERE LOWER(TRIM(usuario_email)) = ?", [nuevoEmail, viejoEmail]]
  ];

  for (const [sql, params] of actualizacionesDirectas) {
    await execSafe(sql, params);
  }

  // Actualizar listas JSON de correos (colaboradores, coordinadores de pendientes, destinatarios)
  const tablasJsonEmail = [
    ['planificaciones', 'id', 'docentes_colaboradores'],
    ['pendientes_areas', 'id', 'emails_coordinadores'],
    ['asistencia_novedades', 'id', 'destinatarios']
  ];
  for (const [tabla, pk, col] of tablasJsonEmail) {
    const rows = await allSafe(`SELECT ${pk}, ${col} FROM ${tabla} WHERE LOWER(${col}) LIKE ?`, [`%${viejoEmail}%`]);
    for (const r of rows) {
      try {
        const arr = JSON.parse(r[col] || '[]');
        if (!Array.isArray(arr)) continue;
        let cambiado = false;
        const nuevoArr = arr.map(item => {
          if (typeof item === 'string' && item.trim().toLowerCase() === viejoEmail) {
            cambiado = true;
            return nuevoEmail;
          }
          if (item && typeof item === 'object' && typeof item.email === 'string' && item.email.trim().toLowerCase() === viejoEmail) {
            cambiado = true;
            return { ...item, email: nuevoEmail };
          }
          return item;
        });
        if (cambiado) {
          await execSafe(`UPDATE ${tabla} SET ${col} = ? WHERE ${pk} = ?`, [JSON.stringify(nuevoArr), r[pk]]);
        }
      } catch (e) {}
    }
  }
}

function slugificarIdentificadorLocal(texto) {
  return String(texto || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 32) || 'usuario';
}

async function generarEmailLocalUnico(dbGetFn, baseRaw, excludeId = null) {
  const baseSlug = slugificarIdentificadorLocal(baseRaw);
  let candidato = `${baseSlug}@acceso.local`;
  let n = 2;
  while (true) {
    const col = excludeId
      ? await dbGetFn("SELECT id FROM usuarios WHERE LOWER(email) = ? AND id != ?", [candidato, excludeId])
      : await dbGetFn("SELECT id FROM usuarios WHERE LOWER(email) = ?", [candidato]);
    if (!col) return candidato;
    candidato = `${baseSlug}.${n}@acceso.local`;
    n++;
  }
}

async function guardarOActualizarUsuarioHandler(req, res) {
  try {
    const idParam = req.params.id ? parseInt(req.params.id, 10) : (req.body.id ? parseInt(req.body.id, 10) : null);
    const emailOriginal = String(req.body.email_original || '').trim().toLowerCase();
    let emailClean = String(req.body.email || '').trim().toLowerCase();
    const nombreClean = String(req.body.nombre || '').trim();
    const rolClean = String(req.body.rol || 'Profesor').trim();
    const activoVal = (req.body.activo === 0 || req.body.activo === false || req.body.activo === '0') ? 0 : 1;
    const pinAccion = String(req.body.pin_accion || 'mantener').trim();
    const pinNuevo = String(req.body.pin_nuevo || '').trim();
    const sinCuentaGoogle = Boolean(req.body.sin_cuenta_google === true || req.body.sin_cuenta_google === 1 || req.body.sin_cuenta_google === '1');
    const paseModo = String(req.body.pase_modo || 'mantener').trim(); // 'mantener' | 'semanas' | 'permanente' | 'revocar'
    const paseSemanas = parseFloat(req.body.pase_semanas) || 0;

    if (!nombreClean) {
      return res.status(400).json({ error: 'El nombre es obligatorio.' });
    }
    if (pinAccion === 'actualizar' && (pinNuevo.length < 4 || pinNuevo.length > 8)) {
      return res.status(400).json({ error: 'El PIN debe tener entre 4 y 8 caracteres.' });
    }

    const dbGet = (sql, params = []) => new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => err ? reject(err) : resolve(row || null));
    });
    const dbRun = (sql, params = []) => new Promise((resolve, reject) => {
      db.run(sql, params, function(err) { err ? reject(err) : resolve(this); });
    });

    if (sinCuentaGoogle && (!emailClean || !emailClean.includes('@'))) {
      emailClean = await generarEmailLocalUnico(dbGet, emailClean || nombreClean, idParam);
    }

    if (!emailClean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
      return res.status(400).json({ error: 'Ingresa un correo electrónico válido o marca "Usuario sin cuenta Google".' });
    }

    // Determinar si estamos editando un usuario existente (por id o por email_original)
    let usuarioExistente = null;
    if (idParam && !Number.isNaN(idParam)) {
      usuarioExistente = await dbGet("SELECT * FROM usuarios WHERE id = ?", [idParam]);
    }
    if (!usuarioExistente && emailOriginal) {
      usuarioExistente = await dbGet("SELECT * FROM usuarios WHERE LOWER(email) = ?", [emailOriginal]);
    }

    if (usuarioExistente) {
      const viejoEmail = String(usuarioExistente.email || '').trim().toLowerCase();
      const esMismoUsuarioSesion = Boolean(
        req.user && (
          (req.user.id && req.user.id === usuarioExistente.id) ||
          String(req.user.email || '').trim().toLowerCase() === viejoEmail ||
          String(req.user.email || '').trim().toLowerCase() === emailClean
        )
      );
      if (activoVal === 0 && esMismoUsuarioSesion) {
        return res.status(400).json({ error: 'No puedes deshabilitar tu propia cuenta activa.' });
      }

      const emailCambiado = viejoEmail !== emailClean;
      if (emailCambiado) {
        const colision = await dbGet("SELECT id, nombre, email FROM usuarios WHERE LOWER(email) = ? AND id != ?", [emailClean, usuarioExistente.id]);
        if (colision) {
          return res.status(409).json({ error: `Ya existe otro usuario registrado con el correo ${emailClean} (${colision.nombre}).` });
        }
      }

      await dbRun(
        "UPDATE usuarios SET email = ?, nombre = ?, rol = ?, activo = ? WHERE id = ?",
        [emailClean, nombreClean, rolClean, activoVal, usuarioExistente.id]
      );

      if (pinAccion === 'actualizar') {
        await dbRun("UPDATE usuarios SET pin = ? WHERE id = ?", [pinNuevo, usuarioExistente.id]);
      } else if (pinAccion === 'limpiar') {
        await dbRun("UPDATE usuarios SET pin = NULL WHERE id = ?", [usuarioExistente.id]);
      }

      if (paseModo === 'semanas' && paseSemanas > 0) {
        const inicioIso = new Date().toISOString();
        const expIso = new Date(Date.now() + paseSemanas * 7 * 24 * 60 * 60 * 1000).toISOString();
        await dbRun("UPDATE usuarios SET acceso_sin_google = 1, pase_inicio = ?, pase_expira_en = ?, pase_semanas = ? WHERE id = ?",
          [inicioIso, expIso, paseSemanas, usuarioExistente.id]);
      } else if (paseModo === 'permanente') {
        await dbRun("UPDATE usuarios SET acceso_sin_google = 1, pase_inicio = COALESCE(pase_inicio, ?), pase_expira_en = NULL, pase_semanas = NULL WHERE id = ?",
          [new Date().toISOString(), usuarioExistente.id]);
      } else if (paseModo === 'revocar') {
        await dbRun("UPDATE usuarios SET acceso_sin_google = 0, pase_inicio = NULL, pase_expira_en = NULL, pase_semanas = NULL WHERE id = ?",
          [usuarioExistente.id]);
      } else if (sinCuentaGoogle && !usuarioExistente.acceso_sin_google) {
        await dbRun("UPDATE usuarios SET acceso_sin_google = 1 WHERE id = ?", [usuarioExistente.id]);
      }

      if (emailCambiado) {
        await propagarCambioEmailUsuario(db, viejoEmail, emailClean, nombreClean);
        if (esMismoUsuarioSesion && req.user) {
          req.user.email = emailClean;
          req.user.nombre = nombreClean;
        }
      }

      auditoria.registrarAuditoria({
        req,
        modulo: 'Usuarios',
        accion: emailCambiado ? 'Cambiar Correo de Usuario' : 'Guardar Usuario',
        nivel: 'info',
        entidad: 'usuarios',
        entidad_id: emailClean,
        descripcion: emailCambiado
          ? `Usuario actualizado con cambio de correo: "${nombreClean}" (${viejoEmail} → ${emailClean}), rol [${rolClean}], estado: ${activoVal ? 'Activo' : 'Inactivo'}`
          : `Docente/usuario guardado: "${nombreClean}" (${emailClean}) con rol [${rolClean}], estado: ${activoVal ? 'Activo' : 'Inactivo'}${pinAccion === 'actualizar' ? ' (PIN actualizado)' : (pinAccion === 'limpiar' ? ' (PIN eliminado)' : '')}`,
        detalles: { id: usuarioExistente.id, email_anterior: viejoEmail, email: emailClean, nombre: nombreClean, rol: rolClean, activo: activoVal, pin_accion: pinAccion }
      });

      return res.json({
        message: emailCambiado
          ? `Usuario actualizado y correo migrado (${viejoEmail} → ${emailClean})`
          : 'Usuario guardado correctamente',
        email: emailClean
      });
    }

    // Creación o actualización directa cuando no viene id/email_original
    if (activoVal === 0 && req.user && String(req.user.email || '').toLowerCase() === emailClean) {
      return res.status(400).json({ error: 'No puedes deshabilitar tu propia cuenta activa.' });
    }

    await dbRun(
      "INSERT INTO usuarios (email, nombre, rol, activo) VALUES (?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET nombre=excluded.nombre, rol=excluded.rol, activo=excluded.activo",
      [emailClean, nombreClean, rolClean, activoVal]
    );

    if (pinAccion === 'actualizar') {
      await dbRun("UPDATE usuarios SET pin = ? WHERE LOWER(email) = ?", [pinNuevo, emailClean]);
    } else if (pinAccion === 'limpiar') {
      await dbRun("UPDATE usuarios SET pin = NULL WHERE LOWER(email) = ?", [emailClean]);
    }

    if (paseModo === 'semanas' && paseSemanas > 0) {
      const inicioIso = new Date().toISOString();
      const expIso = new Date(Date.now() + paseSemanas * 7 * 24 * 60 * 60 * 1000).toISOString();
      await dbRun("UPDATE usuarios SET acceso_sin_google = 1, pase_inicio = ?, pase_expira_en = ?, pase_semanas = ? WHERE LOWER(email) = ?",
        [inicioIso, expIso, paseSemanas, emailClean]);
    } else if (paseModo === 'permanente' || sinCuentaGoogle) {
      await dbRun("UPDATE usuarios SET acceso_sin_google = 1, pase_inicio = ?, pase_expira_en = NULL, pase_semanas = NULL WHERE LOWER(email) = ?",
        [new Date().toISOString(), emailClean]);
    }

    auditoria.registrarAuditoria({
      req,
      modulo: 'Usuarios',
      accion: 'Guardar Usuario',
      nivel: 'info',
      entidad: 'usuarios',
      entidad_id: emailClean,
      descripcion: `Docente/usuario guardado: "${nombreClean}" (${emailClean}) con rol [${rolClean}], estado: ${activoVal ? 'Activo' : 'Inactivo'}${pinAccion === 'actualizar' ? ' (PIN actualizado)' : (pinAccion === 'limpiar' ? ' (PIN eliminado)' : '')}`,
      detalles: { email: emailClean, nombre: nombreClean, rol: rolClean, activo: activoVal, pin_accion: pinAccion }
    });
    return res.json({ message: 'Usuario guardado correctamente', email: emailClean });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

app.post('/api/usuarios', requireGestionUsuarios, guardarOActualizarUsuarioHandler);
app.put('/api/usuarios/:id', requireGestionUsuarios, guardarOActualizarUsuarioHandler);

app.post('/api/usuarios/:id/pase-temporal', requireGestionUsuarios, async (req, res) => {
  try {
    const idNum = parseInt(req.params.id, 10);
    if (!idNum) return res.status(400).json({ error: 'ID de usuario inválido.' });

    const dbGet = (sql, params = []) => new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => err ? reject(err) : resolve(row || null));
    });
    const dbRun = (sql, params = []) => new Promise((resolve, reject) => {
      db.run(sql, params, function(err) { err ? reject(err) : resolve(this); });
    });

    const userRow = await dbGet("SELECT * FROM usuarios WHERE id = ?", [idNum]);
    if (!userRow) return res.status(404).json({ error: 'Usuario no encontrado.' });

    const accion = String(req.body.accion || 'otorgar').trim(); // 'otorgar' | 'permanente' | 'revocar'
    if (accion === 'revocar') {
      await dbRun(
        "UPDATE usuarios SET acceso_sin_google = 0, pase_inicio = NULL, pase_expira_en = NULL, pase_semanas = NULL WHERE id = ?",
        [idNum]
      );
      auditoria.registrarAuditoria({
        req,
        modulo: 'Usuarios',
        accion: 'Revocar Pase Temporal',
        nivel: 'warning',
        entidad: 'usuarios',
        entidad_id: userRow.email,
        descripcion: `Pase temporal / acceso sin Google revocado para "${userRow.nombre}" (${userRow.email})`
      });
      return res.json({ success: true, revocado: true, message: 'Pase temporal revocado.' });
    }

    const pinInput = String(req.body.pin || '').trim();
    let pinFinal = String(userRow.pin || '').trim();
    if (pinInput) {
      if (pinInput.length < 4 || pinInput.length > 8) {
        return res.status(400).json({ error: 'El PIN debe tener entre 4 y 8 caracteres.' });
      }
      pinFinal = pinInput;
    }
    if (!pinFinal) {
      return res.status(400).json({ error: 'Debes asignar un PIN (4 a 8 dígitos/caracteres) para habilitar el pase.' });
    }

    const inicioIso = new Date().toISOString();
    let expIso = null;
    let semanasVal = null;

    if (accion === 'otorgar') {
      const semNum = parseFloat(req.body.semanas);
      if (!Number.isFinite(semNum) || semNum <= 0 || semNum > 52) {
        return res.status(400).json({ error: 'Selecciona una duración válida (entre 1 y 52 semanas).' });
      }
      semanasVal = semNum;
      expIso = new Date(Date.now() + semNum * 7 * 24 * 60 * 60 * 1000).toISOString();
    }

    await dbRun(
      `UPDATE usuarios
       SET pin = ?, acceso_sin_google = 1, pase_inicio = ?, pase_expira_en = ?, pase_semanas = ?, activo = 1, archivado = 0, archivado_en = NULL
       WHERE id = ?`,
      [pinFinal, inicioIso, expIso, semanasVal, idNum]
    );

    const emLower = String(userRow.email || '').trim().toLowerCase();
    const usuarioLogin = (emLower.endsWith('@acceso.local') || emLower.endsWith('.local'))
      ? emLower.split('@')[0]
      : userRow.email;

    auditoria.registrarAuditoria({
      req,
      modulo: 'Usuarios',
      accion: accion === 'permanente' ? 'Habilitar Acceso PIN sin Google' : 'Otorgar Pase Temporal',
      nivel: 'info',
      entidad: 'usuarios',
      entidad_id: userRow.email,
      descripcion: accion === 'permanente'
        ? `Acceso permanente con PIN (sin Google) habilitado para "${userRow.nombre}" (${usuarioLogin})`
        : `Pase temporal otorgado a "${userRow.nombre}" (${usuarioLogin}) por ${semanasVal} semana(s), vigente hasta ${new Date(expIso).toLocaleDateString('es-CL')}`
    });

    return res.json({
      success: true,
      nombre: userRow.nombre,
      email: userRow.email,
      usuario_login: usuarioLogin,
      pin_asignado: pinInput || null,
      tiene_pin_previo: !pinInput && Boolean(userRow.pin),
      pase_inicio: inicioIso,
      pase_expira_en: expIso,
      pase_semanas: semanasVal,
      message: accion === 'permanente'
        ? 'Acceso con PIN sin cuenta Google habilitado.'
        : `Pase temporal activado por ${semanasVal} semana(s).`
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

app.patch('/api/usuarios/:email/estado', requireGestionUsuarios, (req, res) => {
  const emailObj = String(req.params.email || '').trim().toLowerCase();
  const activoVal = (req.body.activo === 1 || req.body.activo === true || req.body.activo === '1') ? 1 : 0;
  if (!emailObj) return res.status(400).json({ error: 'Email requerido.' });
  if (activoVal === 0 && req.user && String(req.user.email || '').toLowerCase() === emailObj) {
    return res.status(400).json({ error: 'No puedes deshabilitar tu propia cuenta.' });
  }
  const sql = activoVal === 1
    ? "UPDATE usuarios SET activo = 1, archivado = 0, archivado_en = NULL WHERE LOWER(email) = ?"
    : "UPDATE usuarios SET activo = 0 WHERE LOWER(email) = ?";
  db.run(sql, [emailObj], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Usuario no encontrado.' });
    auditoria.registrarAuditoria({
      req,
      modulo: 'Usuarios',
      accion: activoVal ? 'Reactivar Usuario' : 'Deshabilitar Usuario',
      nivel: activoVal ? 'info' : 'warning',
      entidad: 'usuarios',
      entidad_id: emailObj,
      descripcion: `Cuenta ${activoVal ? 'reactivada' : 'deshabilitada'}: ${emailObj}`
    });
    res.json({ success: true, email: emailObj, activo: activoVal, archivado: activoVal ? 0 : undefined });
  });
});

app.patch('/api/usuarios/:email/archivar', requireGestionUsuarios, (req, res) => {
  const emailObj = String(req.params.email || '').trim().toLowerCase();
  const archivar = (req.body.archivado === 1 || req.body.archivado === true || req.body.archivado === '1') ? 1 : 0;
  if (!emailObj) return res.status(400).json({ error: 'Email requerido.' });
  if (archivar === 1 && req.user && String(req.user.email || '').toLowerCase() === emailObj) {
    return res.status(400).json({ error: 'No puedes archivar tu propia cuenta.' });
  }
  const sql = archivar === 1
    ? "UPDATE usuarios SET archivado = 1, activo = 0, archivado_en = CURRENT_TIMESTAMP WHERE LOWER(email) = ?"
    : "UPDATE usuarios SET archivado = 0, archivado_en = NULL WHERE LOWER(email) = ?";
  db.run(sql, [emailObj], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Usuario no encontrado.' });
    auditoria.registrarAuditoria({
      req,
      modulo: 'Usuarios',
      accion: archivar ? 'Archivar Usuario' : 'Desarchivar Usuario',
      nivel: archivar ? 'warning' : 'info',
      entidad: 'usuarios',
      entidad_id: emailObj,
      descripcion: `Usuario ${archivar ? 'archivado (conservado en histórico)' : 'restaurado desde archivo'}: ${emailObj}`
    });
    res.json({ success: true, email: emailObj, archivado: archivar, activo: archivar ? 0 : undefined });
  });
});

app.delete('/api/usuarios/:email', requireGestionUsuarios, (req, res) => {
  const emailEliminar = String(req.params.email || '').trim().toLowerCase();
  if (req.user && String(req.user.email || '').toLowerCase() === emailEliminar) {
    return res.status(400).json({ error: 'No puedes eliminar tu propia cuenta activa.' });
  }
  db.run("DELETE FROM usuarios WHERE LOWER(email) = ?", [emailEliminar], function(err) {
    if (err) return res.status(500).json({error: err.message});
    auditoria.registrarAuditoria({
      req,
      modulo: 'Usuarios',
      accion: 'Eliminar Usuario',
      nivel: 'warning',
      entidad: 'usuarios',
      entidad_id: emailEliminar,
      descripcion: `Usuario eliminado del sistema: ${emailEliminar}`
    });
    res.json({ message: 'Usuario eliminado' });
  });
});


// --- Recursos Config ---

app.get('/api/recursos/config', (req, res) => {
  db.all("SELECT * FROM recursos_config WHERE activo = 1", (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

app.post('/api/recursos/config', (req, res) => {
  const userRole = (req.user && req.user.rol) ? req.user.rol.toLowerCase() : '';
  const esAdmin = userRole.includes('admin') || userRole.includes('directiv');
  if (!esAdmin) return res.status(403).json({ error: 'Solo los administradores pueden crear recursos.' });

  const { nombre, responsable, duracion_bloque, horario_inicio, horario_fin, disponibilidad } = req.body;
  const dispStr = disponibilidad ? JSON.stringify(disponibilidad) : '{}';
  db.run("INSERT INTO recursos_config (nombre, responsable, duracion_bloque, horario_inicio, horario_fin, disponibilidad) VALUES (?, ?, ?, ?, ?, ?)",
    [nombre, responsable, duracion_bloque || 45, horario_inicio || '08:00', horario_fin || '18:00', dispStr], function(err) {
    if (err) return res.status(500).json({error: err.message});
    const nuevoId = this.lastID;
    auditoria.registrarAuditoria({
      req,
      modulo: 'Recursos',
      accion: 'Crear Recurso',
      nivel: 'info',
      entidad: 'recursos_config',
      entidad_id: String(nuevoId),
      descripcion: `Nuevo recurso físico creado: "${nombre}" (Encargado: ${responsable})`,
      detalles: { id: nuevoId, nombre, responsable, duracion_bloque }
    });
    res.json({ message: 'Recurso creado', id: nuevoId });
  });
});

app.put('/api/recursos/config/:id', (req, res) => {
  const userRole = (req.user && req.user.rol) ? req.user.rol.toLowerCase() : '';
  const esAdmin = userRole.includes('admin') || userRole.includes('directiv');
  if (!esAdmin) return res.status(403).json({ error: 'Solo los administradores pueden modificar recursos.' });

  const { disponibilidad, bloques_agrupados, horarios_exactos, bloqueos_fechas, reglas_reserva } = req.body;
  db.run("UPDATE recursos_config SET disponibilidad = COALESCE(?, disponibilidad), bloques_agrupados = COALESCE(?, bloques_agrupados), horarios_exactos = ?, bloqueos_fechas = COALESCE(?, bloqueos_fechas), reglas_reserva = COALESCE(?, reglas_reserva) WHERE id = ?", 
      [disponibilidad ? JSON.stringify(disponibilidad) : null, bloques_agrupados ? JSON.stringify(bloques_agrupados) : null, horarios_exactos !== undefined ? horarios_exactos : null, bloqueos_fechas ? JSON.stringify(bloqueos_fechas) : null, reglas_reserva ? JSON.stringify(reglas_reserva) : null, req.params.id], function(err) {
    if (err) return res.status(500).json({error: err.message});
    auditoria.registrarAuditoria({
      req,
      modulo: 'Recursos',
      accion: 'Modificar Configuración Recurso',
      nivel: 'info',
      entidad: 'recursos_config',
      entidad_id: String(req.params.id),
      descripcion: `Parámetros y reglas de reserva modificados para recurso ID ${req.params.id}`,
      detalles: { id: req.params.id, reglas_reserva }
    });
    res.json({ message: 'Configuración actualizada' });
  });
});

app.delete('/api/recursos/config/:id', (req, res) => {
  const userRole = (req.user && req.user.rol) ? req.user.rol.toLowerCase() : '';
  const esAdmin = userRole.includes('admin') || userRole.includes('directiv');
  if (!esAdmin) return res.status(403).json({ error: 'Solo los administradores pueden eliminar recursos.' });

  db.run("DELETE FROM recursos_config WHERE id = ?", [req.params.id], function(err) {
    if (err) return res.status(500).json({error: err.message});
    auditoria.registrarAuditoria({
      req,
      modulo: 'Recursos',
      accion: 'Eliminar Recurso',
      nivel: 'warning',
      entidad: 'recursos_config',
      entidad_id: String(req.params.id),
      descripcion: `Recurso físico eliminado del sistema (ID: ${req.params.id})`
    });
    res.json({ message: 'Recurso eliminado correctamente' });
  });
});

// --- Motor de Reglas de Agendamiento ---
async function validarReglasReserva(fecha, recursoNombre, bloques, profesor_email, idExcluir = null, esAdmin = false) {
    const recurso = await new Promise((res, rej) => {
        db.get("SELECT * FROM recursos_config WHERE nombre = ?", [recursoNombre], (err, row) => {
            if (err) rej(err); else res(row);
        });
    });
    if (!recurso) return { error: "Recurso no encontrado" };

    let reglas = {};
    if (recurso.reglas_reserva) {
        try { reglas = JSON.parse(recurso.reglas_reserva); } catch(e){}
    }

    // 0. Contigüidad de Bloques (Una reserva no puede tener bloques separados/discontinuos)
    const numsContig = bloques.map(Number).sort((a,b)=>a-b);
    if (numsContig.length > 1) {
        for (let i = 0; i < numsContig.length - 1; i++) {
            if (numsContig[i + 1] !== numsContig[i] + 1) {
                return { error: 'Los bloques seleccionados deben ser contiguos en una misma reserva (sin espacios intermedios). Para horarios separados, agenda reservas independientes.' };
            }
        }
    }

    // A. Anticipación Mínima y Máxima (solo para no-admin)
    if (!esAdmin) {
        const hoy = new Date();
        hoy.setHours(0,0,0,0);
        const [y, m, d] = fecha.split('-').map(Number);
        const fechaObj = new Date(y, m - 1, d);
        fechaObj.setHours(0,0,0,0);
        const diffDays = Math.round((fechaObj - hoy) / (1000 * 60 * 60 * 24));

        if (reglas.anticipacion_min_dias !== undefined && reglas.anticipacion_min_dias !== null && String(reglas.anticipacion_min_dias).trim() !== '' && parseInt(reglas.anticipacion_min_dias) > 0) {
            const minDias = parseInt(reglas.anticipacion_min_dias);
            if (diffDays < minDias) {
                return { error: `Este recurso requiere al menos ${minDias} día(s) de anticipación para reservar.` };
            }
        }

        if (reglas.anticipacion_max_dias !== undefined && reglas.anticipacion_max_dias !== null && String(reglas.anticipacion_max_dias).trim() !== '' && parseInt(reglas.anticipacion_max_dias) > 0) {
            const maxDias = parseInt(reglas.anticipacion_max_dias);
            if (diffDays > maxDias) {
                return { error: `No se puede reservar con más de ${maxDias} días de anticipación para este recurso.` };
            }
        }
    }

    // B. Bloques Consecutivos (ej. max 4)
    if (reglas.max_bloques_consecutivos && parseInt(reglas.max_bloques_consecutivos) > 0) {
        const maxConsec = parseInt(reglas.max_bloques_consecutivos);
        const nums = bloques.map(Number).sort((a,b)=>a-b);
        let maxStreak = 1;
        let currStreak = 1;
        for (let i = 1; i < nums.length; i++) {
            if (nums[i] === nums[i-1] + 1) {
                currStreak++;
                if (currStreak > maxStreak) maxStreak = currStreak;
            } else {
                currStreak = 1;
            }
        }
        if (nums.length > 0 && maxStreak > maxConsec) {
            return { error: `No puedes reservar más de ${maxConsec} bloques consecutivos en este recurso.` };
        }
    }

    // C. Límite de Bloques por Día (ej. max 2)
    if (reglas.max_bloques_dia && parseInt(reglas.max_bloques_dia) > 0 && !esAdmin) {
        const maxDia = parseInt(reglas.max_bloques_dia);
        const resDia = await new Promise((res, rej) => {
            let sql = "SELECT bloques FROM reservas WHERE fecha = ? AND recurso = ? AND profesor_email = ? AND estado != 'Cancelada' AND estado != 'Rechazada'";
            const params = [fecha, recursoNombre, profesor_email];
            if (idExcluir) { sql += " AND id != ?"; params.push(idExcluir); }
            db.all(sql, params, (err, rows) => { if(err) rej(err); else res(rows); });
        });
        let totalBloquesDia = bloques.length;
        resDia.forEach(r => {
            totalBloquesDia += (r.bloques ? r.bloques.split(',').length : 0);
        });
        if (totalBloquesDia > maxDia) {
            return { error: `Has superado el límite diario para este recurso (máximo ${maxDia} bloques por día). Ya tienes reservas agendadas este día.` };
        }
    }

    // D. Límite de Bloques por Semana y Petición Especial
    let esPeticionEspecial = false;
    let motivoExcepcion = null;
    if (reglas.max_bloques_semana && parseInt(reglas.max_bloques_semana) > 0 && !esAdmin) {
        const maxSemana = parseInt(reglas.max_bloques_semana);
        const [y, m, d] = fecha.split('-').map(Number);
        const fObj = new Date(y, m - 1, d);
        const diaSem = fObj.getDay();
        const diffLun = diaSem === 0 ? -6 : 1 - diaSem;
        const lunes = new Date(fObj);
        lunes.setDate(fObj.getDate() + diffLun);
        const domingo = new Date(lunes);
        domingo.setDate(lunes.getDate() + 6);

        const fechaIni = lunes.toISOString().split('T')[0];
        const fechaFin = domingo.toISOString().split('T')[0];

        const resSem = await new Promise((res, rej) => {
            let sql = "SELECT bloques FROM reservas WHERE fecha >= ? AND fecha <= ? AND recurso = ? AND profesor_email = ? AND estado != 'Cancelada' AND estado != 'Rechazada'";
            const params = [fechaIni, fechaFin, recursoNombre, profesor_email];
            if (idExcluir) { sql += " AND id != ?"; params.push(idExcluir); }
            db.all(sql, params, (err, rows) => { if(err) rej(err); else res(rows); });
        });

        let totalBloquesSemana = bloques.length;
        resSem.forEach(r => {
            totalBloquesSemana += (r.bloques ? r.bloques.split(',').length : 0);
        });

        if (totalBloquesSemana > maxSemana) {
            if (reglas.permitir_excepcion_semanal !== false) {
                esPeticionEspecial = true;
                motivoExcepcion = `Supera el cupo semanal de ${maxSemana} bloques (solicitando ${totalBloquesSemana} bloques en la semana del ${fechaIni}).`;
            } else {
                return { error: `Has alcanzado el límite semanal de ${maxSemana} bloques para este recurso.` };
            }
        }
    }

    // E. Conflicto de horario entre recursos distintos para el mismo profesor
    // Un profesor no puede solicitar más de un recurso en el mismo bloque horario y fecha
    if (profesor_email) {
        const resDocente = await new Promise((res, rej) => {
            let sql = "SELECT id, recurso, bloques FROM reservas WHERE fecha = ? AND LOWER(profesor_email) = LOWER(?) AND estado != 'Cancelada' AND estado != 'Rechazada'";
            const params = [fecha, profesor_email];
            if (idExcluir) { sql += " AND id != ?"; params.push(idExcluir); }
            db.all(sql, params, (err, rows) => { if (err) rej(err); else res(rows || []); });
        });

        const bksNuevos = bloques.map(b => b.toString().trim());
        for (const rDoc of resDocente) {
            if (rDoc.recurso === recursoNombre) continue;
            const bksExistentes = (rDoc.bloques || '').split(',').map(b => b.trim());
            const solapados = bksNuevos.filter(b => bksExistentes.includes(b));
            if (solapados.length > 0) {
                return {
                    error: `Ya tienes reservado el recurso "${rDoc.recurso}" en el bloque ${solapados.join(', ')} para esta fecha. No es posible solicitar más de un recurso en el mismo bloque horario.`
                };
            }
        }
    }

    return { valido: true, esPeticionEspecial, motivoExcepcion, recurso };
}

function enviarCorreoPeticionEspecial(reserva, recurso, token) {
    if (!recurso.responsable) return;
    let baseUrl = process.env.PUBLIC_URL || process.env.BASE_URL || 'http://localhost:9000';
    const approveUrl = `${baseUrl}/api/reservas/aprobar?token=${token}&action=approve`;
    const rejectUrl = `${baseUrl}/api/reservas/aprobar?token=${token}&action=reject`;

    mailer.enviarConPlantilla({
        clave: 'reserva_peticion_especial',
        variables: {
            profesor_email: reserva.profesor_email,
            recurso: recurso.nombre,
            fecha: reserva.fecha,
            bloques: reserva.bloques,
            motivo: reserva.motivo || 'No especificado',
            enlace_aprobar: approveUrl,
            enlace_rechazar: rejectUrl
        },
        destinatario: recurso.responsable,
        modulo: 'Recursos'
    }).catch(err => console.error("Error encolando email de petición especial:", err.message));
}

// --- Reservas ---
app.get('/api/reservas', (req, res) => {
  db.all("SELECT * FROM reservas WHERE estado != 'Cancelada' AND estado != 'Rechazada'", (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

app.get('/api/reservas/aprobar', (req, res) => {
    try {
        const { token, action } = req.query; // approve | reject
        if (!token) return res.status(400).send("<h1>Token inválido</h1>");

        db.get("SELECT * FROM reservas WHERE token_aprobacion = ?", [token], (err, reserva) => {
            if (err || !reserva) return res.send("<div style='text-align:center;font-family:sans-serif;padding:50px;'><h1>Enlace inválido o expirado</h1><p>Esta solicitud ya no existe o ya fue procesada.</p></div>");

            if (reserva.estado !== 'Pendiente') {
                return res.send(`<div style='text-align:center;font-family:sans-serif;padding:50px;'><h1>Solicitud ya procesada</h1><p>Esta reserva ya se encuentra en estado: <b>${reserva.estado}</b>.</p></div>`);
            }

            const nuevoEstado = (action === 'approve') ? 'Aprobada' : 'Rechazada';
            db.run("UPDATE reservas SET estado = ? WHERE id = ?", [nuevoEstado, reserva.id], (errUpd) => {
                if (errUpd) return res.status(500).send("Error del servidor: " + errUpd.message);

                auditoria.registrarAuditoria({
                    usuario: { email: reserva.profesor_email },
                    modulo: 'Recursos',
                    accion: action === 'approve' ? 'Aprobar Petición Especial' : 'Rechazar Petición Especial',
                    nivel: action === 'approve' ? 'success' : 'warning',
                    entidad: 'reservas',
                    entidad_id: reserva.id,
                    descripcion: `Petición especial para recurso "${reserva.recurso}" (${reserva.fecha}) fue ${nuevoEstado.toLowerCase()}`,
                    detalles: { reserva_id: reserva.id, recurso: reserva.recurso, fecha: reserva.fecha, estado: nuevoEstado }
                });

                if (reserva.profesor_email) {
                    const colorEstado = (action === 'approve') ? '#28a745' : '#dc3545';
                    db.get("SELECT nombre FROM usuarios WHERE email = ?", [reserva.profesor_email], (errU, u) => {
                        const nombreProf = (u && u.nombre) ? u.nombre : reserva.profesor_email;
                        mailer.enviarConPlantilla({
                            clave: 'reserva_resultado_especial',
                            variables: {
                                profesor_nombre: nombreProf,
                                profesor_email: reserva.profesor_email,
                                recurso: reserva.recurso,
                                fecha: reserva.fecha,
                                bloques: reserva.bloques,
                                motivo: reserva.motivo || 'No especificado',
                                estado: nuevoEstado,
                                color_estado: colorEstado
                            },
                            destinatario: reserva.profesor_email,
                            modulo: 'Recursos'
                        }).catch(e => console.error("Error encolando resultado petición especial:", e.message));
                    });
                }

                res.send(`
                    <div style="text-align: center; font-family: sans-serif; padding: 60px;">
                        <h1 style="color: ${action === 'approve' ? '#28a745' : '#dc3545'};">${action === 'approve' ? '¡Reserva Aprobada!' : 'Reserva Rechazada'}</h1>
                        <p style="font-size: 1.1em; color: #555;">La reserva de <b>${reserva.profesor_email}</b> para el recurso <b>${reserva.recurso}</b> ha sido ${nuevoEstado.toLowerCase()} con éxito.</p>
                        <p style="color: #888; font-size: 0.9em; margin-top: 30px;">Ya puedes cerrar esta ventana.</p>
                    </div>
                `);
            });
        });
    } catch(e) {
        res.status(500).send("Error: " + e.message);
    }
});

app.post('/api/reservas', async (req, res) => {
    try {
        const { fecha, recurso, motivo } = req.body;
        let { bloques } = req.body;
        if (typeof bloques === 'string') bloques = bloques.split(',');
        if (!Array.isArray(bloques)) bloques = [bloques];
        const userRole = (req.user && req.user.rol) ? req.user.rol.toLowerCase() : '';
        const esAdmin = userRole.includes('admin') || userRole.includes('directiv');
        const profesor_email = (esAdmin && req.body.profesor_email) ? req.body.profesor_email : (req.isAuthenticated() ? req.user.email : 'dev@colegio.edu');

        // 1. Validar Reglas de Agendamiento
        const validacion = await validarReglasReserva(fecha, recurso, bloques, profesor_email, null, esAdmin);
        if (validacion.error) {
            return res.status(400).json({ error: validacion.error });
        }

        // 2. Validar colisiones con otras reservas activas
        db.all("SELECT * FROM reservas WHERE fecha = ? AND recurso = ? AND estado != 'Cancelada' AND estado != 'Rechazada'", [fecha, recurso], (err, rows) => {
            if (err) return res.status(500).json({error: err.message});
            
            for (let row of rows) {
                const dbBloques = row.bloques.split(',').map(b => b.trim());
                for (let b of bloques) {
                    if (dbBloques.includes(b.toString().trim())) {
                        return res.status(400).json({error: `El bloque ${b} ya está reservado por ${row.profesor_email}.`});
                    }
                }
            }
            
            // 3. Validar bloqueos institucionales
            db.all("SELECT * FROM eventos WHERE fecha = ? AND (bloques = 'TODOS' OR bloques IS NOT NULL)", [fecha], (err, evRows) => {
                if (err) return res.status(500).json({error: err.message});
                
                for (let ev of evRows) {
                    if (ev.recurso && ev.recurso !== recurso) continue;

                    if (ev.bloques === 'TODOS' || ev.bloques === '') {
                         return res.status(400).json({error: `Día bloqueado por evento institucional: ${ev.titulo}`});
                    }
                    const evB = ev.bloques.split(',');
                    for (let b of bloques) {
                        if (evB.includes(b.toString())) {
                            return res.status(400).json({error: `El bloque ${b} está bloqueado por el evento: ${ev.titulo}`});
                        }
                    }
                }
                
                const id = Math.random().toString(36).substr(2, 9);
                const estado = validacion.esPeticionEspecial ? 'Pendiente' : 'Aprobada';
                const token = validacion.esPeticionEspecial ? Math.random().toString(36).substr(2, 15) : null;

                  db.run("INSERT INTO reservas (id, fecha, bloques, recurso, motivo, profesor_email, estado, token_aprobacion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", 
                  [id, fecha, bloques.join(','), recurso, motivo, profesor_email, estado, token], function(err) {
                  if (err) return res.status(500).json({error: err.message});
                  
                  if (validacion.esPeticionEspecial) {
                      enviarCorreoPeticionEspecial({ fecha, recurso, bloques: bloques.join(','), motivo, profesor_email }, validacion.recurso, token);
                  }

                  auditoria.registrarAuditoria({
                      req,
                      modulo: 'Recursos',
                      accion: validacion.esPeticionEspecial ? 'Solicitud Petición Especial' : 'Crear Reserva',
                      nivel: validacion.esPeticionEspecial ? 'warning' : 'info',
                      entidad: 'reservas',
                      entidad_id: id,
                      descripcion: validacion.esPeticionEspecial
                          ? `Petición especial enviada para "${recurso}" el ${fecha} (Bloques: ${bloques.join(',')})`
                          : `Reserva agendada en "${recurso}" para el ${fecha} (Bloques: ${bloques.join(',')})`,
                      detalles: { id, recurso, fecha, bloques, motivo, estado }
                  });

                  res.json({ 
                      message: validacion.esPeticionEspecial 
                          ? 'Reserva enviada como petición especial. Queda pendiente de confirmación por el encargado.' 
                          : 'Reserva guardada exitosamente.', 
                      id,
                      estado,
                      esPeticionEspecial: validacion.esPeticionEspecial
                  });
                });
            });
        });
    } catch(e) {
        res.status(500).json({ error: e.message });
    }
});

app.put('/api/reservas/:id', async (req, res) => {
    try {
        const { fecha, recurso, motivo } = req.body;
        let { bloques } = req.body;
        if (typeof bloques === 'string') bloques = bloques.split(',');
        if (!Array.isArray(bloques)) bloques = [bloques];

        const userEmail = req.isAuthenticated() ? req.user.email : 'dev@colegio.edu';
        const userRole = (req.user && req.user.rol) ? req.user.rol.toLowerCase() : '';
        const esAdmin = userRole.includes('admin') || userRole.includes('directiv');

        db.get("SELECT * FROM reservas WHERE id = ?", [req.params.id], async (err, currentRes) => {
            if (err || !currentRes) return res.status(404).json({ error: "Reserva no encontrada" });

            if (!esAdmin && currentRes.profesor_email.toLowerCase() !== userEmail.toLowerCase()) {
                return res.status(403).json({ error: "No tienes permiso para modificar esta reserva" });
            }

            const validacion = await validarReglasReserva(fecha, recurso, bloques, currentRes.profesor_email, req.params.id, esAdmin);
            if (validacion.error) {
                return res.status(400).json({ error: validacion.error });
            }

            db.all("SELECT * FROM reservas WHERE fecha = ? AND recurso = ? AND estado != 'Cancelada' AND estado != 'Rechazada' AND id != ?", 
                [fecha, recurso, req.params.id], (err, rows) => {
                if (err) return res.status(500).json({ error: err.message });
                
                for (let row of rows) {
                    const dbBloques = row.bloques.split(',').map(b => b.trim());
                    for (let b of bloques) {
                        if (dbBloques.includes(b.toString().trim())) {
                            return res.status(400).json({ error: `El bloque ${b} ya está reservado por ${row.profesor_email}.` });
                        }
                    }
                }

                db.all("SELECT * FROM eventos WHERE fecha = ? AND (bloques = 'TODOS' OR bloques IS NOT NULL)", [fecha], (err, evRows) => {
                    if (err) return res.status(500).json({ error: err.message });
                    for (let ev of evRows) {
                        if (ev.recurso && ev.recurso !== recurso) continue;
                        if (ev.bloques === 'TODOS' || ev.bloques === '') {
                            return res.status(400).json({ error: `Día bloqueado por evento institucional: ${ev.titulo}` });
                        }
                        const evB = ev.bloques.split(',');
                        for (let b of bloques) {
                            if (evB.includes(b.toString())) {
                                return res.status(400).json({ error: `El bloque ${b} está bloqueado por el evento: ${ev.titulo}` });
                            }
                        }
                    }

                    let nuevoEstado = currentRes.estado;
                    let token = currentRes.token_aprobacion;
                    if (validacion.esPeticionEspecial) {
                        nuevoEstado = 'Pendiente';
                        token = Math.random().toString(36).substr(2, 15);
                        enviarCorreoPeticionEspecial({ fecha, recurso, bloques: bloques.join(','), motivo, profesor_email: currentRes.profesor_email }, validacion.recurso, token);
                    } else if (currentRes.estado === 'Pendiente') {
                        nuevoEstado = 'Aprobada';
                    }

                    db.run("UPDATE reservas SET fecha = ?, bloques = ?, recurso = ?, motivo = ?, estado = ?, token_aprobacion = ? WHERE id = ?",
                        [fecha, bloques.join(','), recurso, motivo, nuevoEstado, token, req.params.id], function(errUpd) {
                        if (errUpd) return res.status(500).json({ error: errUpd.message });

                        auditoria.registrarAuditoria({
                            req,
                            modulo: 'Recursos',
                            accion: 'Modificar Reserva',
                            nivel: 'info',
                            entidad: 'reservas',
                            entidad_id: req.params.id,
                            descripcion: `Reserva ID ${req.params.id} actualizada para "${recurso}" el ${fecha} (Bloques: ${bloques.join(',')})`,
                            detalles: { id: req.params.id, anterior: currentRes, nuevo: { fecha, recurso, bloques, motivo, estado: nuevoEstado } }
                        });

                        res.json({ 
                            message: validacion.esPeticionEspecial 
                                ? 'Reserva actualizada como petición especial (sujeta a confirmación).' 
                                : 'Reserva actualizada con éxito.', 
                            id: req.params.id, 
                            estado: nuevoEstado, 
                            esPeticionEspecial: validacion.esPeticionEspecial 
                        });
                    });
                });
            });
        });
    } catch(e) {
        res.status(500).json({ error: e.message });
    }
});

app.delete('/api/reservas/:id', (req, res) => {
  const userRole = (req.user && req.user.rol) ? req.user.rol.toLowerCase() : '';
  const userEmail = (req.user && req.user.email) ? req.user.email.toLowerCase() : '';
  const esAdmin = userRole.includes('admin') || userRole.includes('directiv');

  db.get("SELECT * FROM reservas WHERE id = ?", [req.params.id], (err, reserva) => {
    if (err || !reserva) return res.status(500).json({error: "No encontrada"});
    if (!esAdmin && reserva.profesor_email && reserva.profesor_email.toLowerCase() !== userEmail) {
        return res.status(403).json({ error: "No tienes permiso para cancelar esta reserva." });
    }
    
    const hoy = new Date();
    const partes = reserva.fecha.split('-');
    const fechaRes = new Date(partes[0], partes[1]-1, partes[2]);
    const diffTime = fechaRes - hoy;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    
    db.run("UPDATE reservas SET estado = 'Cancelada' WHERE id = ?", [req.params.id], function(err2) {
      if (err2) return res.status(500).json({error: err2.message});
      
      auditoria.registrarAuditoria({
          req,
          modulo: 'Recursos',
          accion: 'Cancelar Reserva',
          nivel: 'warning',
          entidad: 'reservas',
          entidad_id: req.params.id,
          descripcion: `Reserva cancelada para "${reserva.recurso}" el ${reserva.fecha} (${reserva.profesor_email})`,
          detalles: { reserva }
      });

      if (diffDays <= 3) {
          db.get("SELECT responsable FROM recursos_config WHERE nombre = ?", [reserva.recurso], (err3, conf) => {
              const adminEmail = (conf && conf.responsable) ? conf.responsable : (process.env.SMTP_USER || 'admin@colegio.edu');
              const dests = [reserva.profesor_email, adminEmail].filter(Boolean);
              
              dests.forEach(dest => {
                  mailer.enviarConPlantilla({
                      clave: 'reserva_cancelacion_tardia',
                      variables: {
                          recurso: reserva.recurso,
                          fecha: reserva.fecha,
                          bloques: reserva.bloques,
                          profesor_email: reserva.profesor_email,
                          motivo: reserva.motivo || 'Cancelación tardía'
                      },
                      destinatario: dest,
                      modulo: 'Recursos'
                  }).catch(e => console.error("Error encolando email de cancelación tardía:", e.message));
              });
          });
      }
      
      res.json({ message: 'Reserva cancelada' });
    });
  });
});



// --- DASHBOARD API ---
app.get('/api/dashboard/me', (req, res) => {
    const userEmail = req.isAuthenticated() ? req.user.email : 'dev@colegio.edu';
    const userName = req.isAuthenticated() ? (req.user.nombre || '') : 'Administrador';
    const userRol = (req.user && req.user.rol) ? req.user.rol : 'Profesor';
    const rolNorm = userRol.toLowerCase().trim();
    const esAdmin = rolNorm.includes('admin') || rolNorm.includes('directiv');

    const data = {
        evaluaciones: [],
        reservas: [],
        eventos: [],
        avisos: [],
        stats: {
            misEvals: 0,
            misReservas: 0,
            totalAvisos: 0,
            evalsPendientesEnvio: 0,
            colegioEvalsMes: 0,
            colegioReservasSemana: 0
        },
        usuario: {
            nombre: userName,
            email: userEmail,
            rol: userRol,
            rolOriginal: req.user ? (req.user.rolOriginal || userRol) : userRol,
            esAdminBase: req.user ? !!req.user.esAdminBase : esAdmin,
            puedeCambiarRol: req.user ? !!req.user.puedeCambiarRol : esAdmin
        }
    };

    // 1. Avisos ordenados por Alta prioridad primero y luego más recientes
    db.all("SELECT * FROM avisos_muro ORDER BY CASE WHEN importancia = 'Alta' THEN 0 ELSE 1 END, id DESC LIMIT 15", (err, avisos) => {
        if (!err && avisos) {
            data.avisos = avisos;
            data.stats.totalAvisos = avisos.length;
        }
        
        // 2. Reservas del usuario
        db.all("SELECT * FROM reservas WHERE estado != 'Cancelada' AND LOWER(profesor_email) = LOWER(?) AND fecha >= date('now') ORDER BY fecha ASC", [userEmail], (errRes, reservas) => {
            if (!errRes && reservas) {
                data.reservas = reservas;
                data.stats.misReservas = reservas.length;
            }

            // 3. Evaluaciones (buscamos por email o nombre de profesor, excluyendo bloqueos administrativos)
            const queryEvals = `
                SELECT * FROM evaluaciones 
                WHERE (
                    LOWER(profesor_email) = LOWER(?) 
                    OR LOWER(profesor_nombre) = LOWER(?) 
                    OR (profesor_nombre IS NOT NULL AND LOWER(profesor_nombre) LIKE '%' || LOWER(?) || '%') 
                    OR (profesor_email IS NOT NULL AND LOWER(profesor_email) LIKE '%' || LOWER(?) || '%')
                ) 
                AND (tipo NOT LIKE '%BLOQUEO%' AND (asignatura IS NULL OR UPPER(asignatura) != 'ADMIN'))
                AND fecha >= date('now') 
                ORDER BY fecha ASC 
                LIMIT 10
            `;
            db.all(queryEvals, [userEmail, userEmail, userName, userName], (errEv, evals) => {
                if (!errEv && evals) {
                    data.evaluaciones = evals;
                    data.stats.misEvals = evals.length;
                    data.stats.evalsPendientesEnvio = evals.filter(e => e.estado_doc !== 'Enviada').length;
                }

                // 4. Si está en rol Administrador, cargar métricas globales del colegio
                if (esAdmin) {
                    const primerDiaMes = new Date().toISOString().slice(0, 7) + '-01';
                    db.get("SELECT COUNT(*) as total FROM evaluaciones WHERE fecha >= ?", [primerDiaMes], (errCountEv, rowEv) => {
                        if (!errCountEv && rowEv) data.stats.colegioEvalsMes = rowEv.total;
                        db.get("SELECT COUNT(*) as total FROM reservas WHERE fecha >= date('now') AND estado != 'Cancelada'", (errCountRes, rowRes) => {
                            if (!errCountRes && rowRes) data.stats.colegioReservasSemana = rowRes.total;
                            res.json(data);
                        });
                    });
                } else {
                    res.json(data);
                }
            });
        });
    });
});

app.post('/api/avisos', (req, res) => {
    const { titulo, mensaje, importancia } = req.body;
    const autor = req.isAuthenticated() ? (req.user.nombre || req.user.email) : 'Administración';
    db.run("INSERT INTO avisos_muro (titulo, mensaje, autor, importancia) VALUES (?, ?, ?, ?)", [titulo, mensaje, autor, importancia || 'Normal'], function(err) {
        if (err) return res.status(500).json({error: err.message});
        const nuevoId = this.lastID;
        auditoria.registrarAuditoria({
            req,
            modulo: 'Tablón de Avisos',
            accion: 'Publicar Aviso',
            nivel: (importancia === 'Alta') ? 'warning' : 'info',
            entidad: 'avisos_muro',
            entidad_id: String(nuevoId),
            descripcion: `Aviso publicado: "${titulo}" (Prioridad: ${importancia || 'Normal'})`,
            detalles: { id: nuevoId, titulo, importancia }
        });
        res.json({ message: 'Aviso publicado exitosamente', id: nuevoId });
    });
});

app.delete('/api/avisos/:id', (req, res) => {
    // Validar permisos de administrador antes de borrar
    const userRole = (req.user && req.user.rol) ? req.user.rol.toLowerCase() : '';
    const esAdmin = userRole.includes('admin') || userRole.includes('directiv');
    if (!esAdmin && req.isAuthenticated()) {
        return res.status(403).json({ error: 'Solo administradores pueden eliminar avisos.' });
    }
    db.run("DELETE FROM avisos_muro WHERE id = ?", [req.params.id], function(err) {
        if (err) return res.status(500).json({error: err.message});
        auditoria.registrarAuditoria({
            req,
            modulo: 'Tablón de Avisos',
            accion: 'Eliminar Aviso',
            nivel: 'warning',
            entidad: 'avisos_muro',
            entidad_id: String(req.params.id),
            descripcion: `Aviso eliminado del tablón general (ID: ${req.params.id})`
        });
        res.json({ message: 'Aviso borrado' });
    });
});

app.put('/api/perfil/preferencias', (req, res) => {
    const email = req.isAuthenticated() ? req.user.email : 'dev@colegio.edu';
    const { preferencias, pin } = req.body;
    
    db.run("UPDATE usuarios SET preferencias_mail = ? WHERE email = ?", [JSON.stringify(preferencias), email], function(err) {
        if (err) return res.status(500).json({error: err.message});
        
        if (pin !== undefined) {
            db.run("UPDATE usuarios SET pin = ? WHERE email = ?", [pin, email], function(err) {
                if (err) return res.status(500).json({error: err.message});
                res.json({ message: 'Preferencias guardadas' });
            });
        } else {
            res.json({ message: 'Preferencias guardadas' });
        }
    });
});

app.get('/api/perfil/preferencias', (req, res) => {
    const email = req.isAuthenticated() ? req.user.email : 'dev@colegio.edu';
    db.get("SELECT preferencias_mail, pin FROM usuarios WHERE email = ?", [email], (err, row) => {
        if (err || !row || !row.preferencias_mail) return res.json({ nueva_reserva: true, edicion_admin: true, nuevo_aviso: false, recordatorio_eval: true });
        try {
            
            const p = JSON.parse(row.preferencias_mail);
            p.pin_actual = row.pin || '';
            res.json(p);
        } catch(e) {
            res.json({ nueva_reserva: true, edicion_admin: true, nuevo_aviso: false, recordatorio_eval: true });
        }
    });
});


// Importar rutas de evaluaciones
const configRouter = require('./api/config');
app.use('/api/config', configRouter);

const enviosRouter = require('./api/envios');
app.use('/api/envios', enviosRouter);

const evaluacionesRouter = require('./api/evaluaciones');
app.use('/api/evaluaciones', evaluacionesRouter);


// Importar RPC router para polyfill de Google Apps Script
const rpcRouter = require('./api/rpc');
app.use('/api/rpc', rpcRouter);

const smtpRouter = require('./api/smtp');
app.use('/api/config/smtp', smtpRouter);
const actividadesRouter = require('./api/actividades');
app.use('/api/actividades', actividadesRouter);
const libroRouter = require('./api/libro');
app.use('/api/libro', libroRouter);

const correosRouter = require('./api/correos');
app.use('/api/correos', correosRouter);

const auditoriaRouter = require('./api/auditoria');
app.use('/api/auditoria', auditoriaRouter);

const planificacionRouter = require('./api/planificacion');
app.use('/api/planificacion', planificacionRouter);

const annosRouter = require('./api/annos');
app.use('/api/annos', annosRouter);
app.use('/api/anos', annosRouter);

const asistenciaRouter = require('./api/asistencia');
app.use('/api/asistencia', asistenciaRouter);

const pendientesRouter = require('./api/pendientes');
app.use('/api/pendientes', pendientesRouter);

const syncRouter = require('./api/sync');
app.use('/api/sync', syncRouter);

const calendarioRouter = require('./api/calendario');
app.use('/api/calendario', calendarioRouter);

const createLauncherKeysRouter = require('./api/launcher_keys');
app.use('/api/launcher', createLauncherKeysRouter(db));
app.use('/api/horarios-carga', require('./api/horarios_carga'));


// --- Roles Config ---
app.get('/api/roles', isAuthenticated, (req, res) => {
    db.all("SELECT * FROM roles_config", (err, rows) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(rows);
    });
});

app.post('/api/roles', requireGestionUsuarios, (req, res) => {
    const { nombre, permisos } = req.body;
    db.run("INSERT INTO roles_config (nombre, permisos) VALUES (?, ?)", [nombre, JSON.stringify(permisos)], function(err) {
        if (err) return res.status(500).json({error: err.message});
        const nuevoId = this.lastID;
        auditoria.registrarAuditoria({
            req,
            modulo: 'Seguridad',
            accion: 'Crear Rol de Usuario',
            nivel: 'info',
            entidad: 'roles_config',
            entidad_id: String(nuevoId),
            descripcion: `Nuevo perfil de permisos creado: "${nombre}"`,
            detalles: { id: nuevoId, nombre, permisos }
        });
        res.json({ message: 'Rol creado', id: nuevoId });
    });
});

app.put('/api/roles/:id', requireGestionUsuarios, (req, res) => {
    const { nombre, permisos } = req.body;
    db.run("UPDATE roles_config SET nombre = ?, permisos = ? WHERE id = ?", [nombre, JSON.stringify(permisos), req.params.id], function(err) {
        if (err) return res.status(500).json({error: err.message});
        auditoria.registrarAuditoria({
            req,
            modulo: 'Seguridad',
            accion: 'Modificar Permisos de Rol',
            nivel: 'info',
            entidad: 'roles_config',
            entidad_id: String(req.params.id),
            descripcion: `Permisos del rol "${nombre}" (ID: ${req.params.id}) modificados`,
            detalles: { id: req.params.id, nombre, permisos }
        });
        res.json({ message: 'Rol actualizado' });
    });
});

app.delete('/api/roles/:id', requireGestionUsuarios, (req, res) => {
    db.run("DELETE FROM roles_config WHERE id = ?", [req.params.id], function(err) {
        if (err) return res.status(500).json({error: err.message});
        auditoria.registrarAuditoria({
            req,
            modulo: 'Seguridad',
            accion: 'Eliminar Rol de Usuario',
            nivel: 'warning',
            entidad: 'roles_config',
            entidad_id: String(req.params.id),
            descripcion: `Rol de usuario eliminado (ID: ${req.params.id})`
        });
        res.json({ message: 'Rol eliminado' });
    });
});

// Iniciar Servidor
const { initTray } = require('./tray');
const { initTunnel } = require('./tunnel');
  app.listen(PORT, async () => {
    if (process.env.NO_TRAY !== '1') {
      try { initTray(PORT); } catch(e) { console.error('Tray failed', e); }
    }
  console.log(`Servidor Node.js corriendo en http://localhost:${PORT}`);
  try { await initTunnel(PORT); } catch(e) { console.error('Tunnel failed', e); }
});

// --- WORKER DE COLA DE CORREOS Y REINTENTOS (Cada 60 segundos) ---
setInterval(() => {
    mailer.procesarCola().catch(e => console.error('[MAILER WORKER INTERVAL ERROR]', e.message));
}, 60000);

// Disparar procesamiento inicial al arrancar
setTimeout(() => {
    mailer.procesarCola().catch(() => {});
}, 3000);

// --- CRONJOB RECORDATORIOS DE ACTIVIDADES ---
const sqlite3_cron = require('sqlite3').verbose();
const dbCron = new sqlite3_cron.Database(path.join(__dirname, 'db/colegio.db'));
setInterval(() => {
    const ahora = new Date();
    // Ejecutar solo a las 08:00 AM (aprox, revisando cada 1 hora)
    if (ahora.getHours() === 8) {
        // Mañana:
        const manana = new Date(ahora);
        manana.setDate(manana.getDate() + 1);
        const fechaStr = manana.toISOString().split('T')[0];
        
        dbCron.all("SELECT * FROM actividades WHERE fecha = ? AND estado = 'Aprobada'", [fechaStr], (err, acts) => {
            if (err || !acts) return;
            acts.forEach(act => {
                dbCron.all("SELECT * FROM actividades_req WHERE actividad_id = ? AND estado = 'Autorizado'", [act.id], (e2, reqs) => {
                    if (e2 || !reqs) return;
                    reqs.forEach(req => {
                        if (req.responsable_email) {
                            mailer.enviarConPlantilla({
                                clave: 'actividad_recordatorio_cron',
                                variables: {
                                    titulo: act.titulo,
                                    fecha: act.fecha,
                                    bloques: act.bloques
                                },
                                destinatario: req.responsable_email,
                                modulo: 'Actividades'
                            }).catch(e => console.error("Error encolando recordatorio cron:", e.message));
                        }
                    });
                });
            });
        });
    }
}, 1000 * 60 * 60); // Chequear cada 1 hora
// ----------------------------------------------
