const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const nodemailer = require('nodemailer');
const mailer = require('../services/mailer');
const auditoria = require('../services/auditoria');
const calendarioIntegraciones = require('../services/calendario_integraciones');
const {
    CURSOS_CANONICOS,
    FAMILIAS_SEMANTICAS,
    obtenerCicloDeCurso,
    ordenarCursos,
    formatearCursoHumano,
    clasificarFamiliaSemantica,
    inferirAlcanceEvento,
    humanizarEvento,
    obtenerRangoSemanaIso,
    normalizarToken
} = require('../services/calendario_normalizer');
const path = require('path');
const transporter = mailer.crearTransporter();
const dbPath = path.join(__dirname, '../db/colegio.db');

const queryAll = (query, params = []) => new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    db.all(query, params, (err, rows) => {
        db.close();
        if(err) reject(err); else resolve(rows);
    });
});

const run = (query, params = []) => new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    db.run(query, params, function(err) {
        db.close();
        if(err) reject(err); else resolve(this.lastID);
    });
});

function sonMismoProfesor(profesorHorario, user) {
    if (!profesorHorario || !user) return false;
    const norm = (s) => (s || '').toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().replace(/\s+/g, ' ');
    const p1 = norm(profesorHorario);
    const pNombre = norm(user.nombre);
    if (p1 === pNombre) return true;
    
    if (user.email) {
        const uEmailPrefix = norm(user.email.split('@')[0]);
        const parts = p1.split(' ');
        if (parts.length >= 2) {
            const initialPlusLast = parts[0][0] + parts[parts.length - 1];
            if (initialPlusLast === uEmailPrefix) return true;
        }
        if (uEmailPrefix.length >= 4 && p1.includes(uEmailPrefix)) return true;
    }
    
    if (p1.length > 5 && pNombre.length > 5) {
        if (p1.includes(pNombre) || pNombre.includes(p1)) return true;
    }
    return false;
}

router.post('/:functionName', async (req, res) => {
    const { functionName } = req.params;
    const args = req.body.args || [];
    const user = req.user || { email: 'pabascal@colegiocerrogrande.cl', nombre: 'PEDRO ABASCAL', rol: 'Administrador' };
    
    try {
        if (functionName === 'getConfigFrontend') {
            
              const rolesList = await queryAll("SELECT * FROM roles_config WHERE nombre = ?", [user.rol]);
              let permisos = { esAdminGeneral: false, puedeAgendarSinRestricciones: false };
              if (rolesList.length > 0) {
                  try { 
                        permisos = JSON.parse(rolesList[0].permisos); 
                        if (permisos.ignorarMalla || permisos.esAdminGeneral) {
                            permisos.puedeAgendarSinRestricciones = true;
                        }
                    } catch(e){}
              } else {
                  // Fallback
                  const r = user.rol.toLowerCase();
                  permisos = {
                      esAdminGeneral: r.includes('admin') || r.includes('directivo'),
                      puedeAgendarSinRestricciones: r.includes('admin') || r.includes('directivo') || r.includes('convivencia') || r.includes('coordinaci')
                  };
              }
              const isAdmin = permisos.esAdminGeneral || permisos.puedeAgendarSinRestricciones; // Basic legacy map for Calendario

            
            // Extract from DB
            const allHorarios = await queryAll("SELECT * FROM horarios");
            const cursosSet = new Set();
            const misCursosSet = new Set();
            const asigSet = new Set();
            const profSet = new Set();
            
            const asigDict = {};
            const misAsignaturasPorCurso = {};
            const misDiasPorCurso = {};
            const diasPorCursoAsig = {};
            const todasAsigPorCurso = {};

            const diasOrden = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];
            const diaNombreMap = {
                'LUNES': 'Lunes',
                'MARTES': 'Martes',
                'MIERCOLES': 'Miércoles',
                'JUEVES': 'Jueves',
                'VIERNES': 'Viernes',
                'SABADO': 'Sábado',
                'DOMINGO': 'Domingo'
            };
            
            allHorarios.forEach(h => {
                if(h.curso) cursosSet.add(h.curso.trim());
                if(h.asignatura) asigSet.add(h.asignatura.trim());
                if(h.profesor) profSet.add(h.profesor.trim());
                
                const c = h.curso ? h.curso.trim() : '';
                const a = h.asignatura ? h.asignatura.trim() : '';
                const d = h.dia ? h.dia.trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : '';
                
                if (!c || !a) return;

                if (!asigDict[c]) asigDict[c] = {};
                if (!todasAsigPorCurso[c]) todasAsigPorCurso[c] = new Set();
                todasAsigPorCurso[c].add(a);

                if (!diasPorCursoAsig[c]) diasPorCursoAsig[c] = {};
                if (!diasPorCursoAsig[c][a]) diasPorCursoAsig[c][a] = new Set();
                if (d) diasPorCursoAsig[c][a].add(d);
                
                const esMiClase = sonMismoProfesor(h.profesor, user);
                if (esMiClase) {
                    misCursosSet.add(c);
                    if (!misAsignaturasPorCurso[c]) misAsignaturasPorCurso[c] = new Set();
                    misAsignaturasPorCurso[c].add(a);
                    if (!misDiasPorCurso[c]) misDiasPorCurso[c] = new Set();
                    if (d) misDiasPorCurso[c].add(d);
                }
                
                if (isAdmin) {
                    // Admin: guardamos la asignatura en el día real en que tiene clases en ese curso
                    if (d) {
                        if (!asigDict[c][d]) asigDict[c][d] = new Set();
                        asigDict[c][d].add(a);
                    }
                } else {
                    // Solo los del profe actual en el día real
                    if (esMiClase && d) {
                        if (!asigDict[c][d]) asigDict[c][d] = new Set();
                        asigDict[c][d].add(a);
                    }
                }
            });

            // Convert Sets to Arrays and enrich with metadata
            const finalDict = {};
            for (let cur in asigDict) {
                finalDict[cur] = {};
                for (let dia in asigDict[cur]) {
                    finalDict[cur][dia] = Array.from(asigDict[cur][dia]).sort();
                }

                if (isAdmin) {
                    finalDict[cur]['_todas'] = Array.from(todasAsigPorCurso[cur] || []).sort();
                    
                    const diasMap = {};
                    const curAsigs = todasAsigPorCurso[cur] || new Set();
                    curAsigs.forEach(asigNombre => {
                        const dSet = (diasPorCursoAsig[cur] && diasPorCursoAsig[cur][asigNombre]) ? diasPorCursoAsig[cur][asigNombre] : new Set();
                        diasMap[asigNombre] = diasOrden.filter(diaKey => dSet.has(diaKey)).map(diaKey => diaNombreMap[diaKey] || diaKey);
                    });
                    finalDict[cur]['_diasAsig'] = diasMap;
                } else {
                    if (misAsignaturasPorCurso[cur]) {
                        finalDict[cur]['_todas'] = Array.from(misAsignaturasPorCurso[cur]).sort();
                    }
                    if (misDiasPorCurso[cur]) {
                        finalDict[cur]['_dias'] = Array.from(misDiasPorCurso[cur]).sort();
                    }
                }
            }

            // Asegurar que todos los cursos tengan entrada en finalDict
            cursosSet.forEach(cur => {
                if (!finalDict[cur]) {
                    finalDict[cur] = {};
                    if (isAdmin) {
                        finalDict[cur]['_todas'] = [];
                        finalDict[cur]['_diasAsig'] = {};
                    }
                }
            });

            const cursosFinales = (!isAdmin && misCursosSet.size > 0)
                ? Array.from(misCursosSet).sort()
                : Array.from(cursosSet).sort();

            const result = {
                usuario: { 
                    nombre: user.nombre, 
                    rol: user.rol, 
                    email: user.email,
                    permisos: permisos,
                    esAdmin: isAdmin
                },
                sistemaAbierto: true,
                profesoresBloqueados: [],
                cursos: cursosFinales,
                misCursos: Array.from(misCursosSet).sort(),
                asignaturasDict: finalDict,
                filtrosGlobales: {
                    cursos: Array.from(cursosSet).sort(),
                    asignaturas: Array.from(asigSet).sort(),
                    profesores: Array.from(profSet).sort()
                }
            };
            return res.json({ result });
        }
        
        if (functionName === 'getEventosCalendario') {
            const evaluaciones = await queryAll("SELECT * FROM evaluaciones");
            const eventos = evaluaciones.map(e => {
                const esBloqueo = !!(e.tipo && e.tipo.includes('BLOQUEO') || (e.asignatura && e.asignatura.toUpperCase() === 'ADMIN'));
                return {
                    id: e.id,
                    title: `${e.asignatura} - ${e.curso} (${e.tipo})`,
                    start: e.fecha,
                    extendedProps: {
                        curso: e.curso,
                        asignatura: e.asignatura,
                        tipo: e.tipo,
                        recurso: e.recurso,
                        detalles: e.detalles,
                        temario: e.temario || e.detalles || '',
                        profesor: esBloqueo ? 'Administración' : (e.profesor_nombre || e.profesor_email),
                        email: esBloqueo ? 'admin@colegio.edu' : e.profesor_email,
                        esBloqueo: esBloqueo
                    },
                    color: (() => {
                        if (esBloqueo) return '#dc3545';
                        if (!e.asignatura) return '#3788d8';
                        let hash = 0;
                        const nombre = e.asignatura.toUpperCase();
                        for (let i = 0; i < nombre.length; i++) {
                            hash = nombre.charCodeAt(i) + ((hash << 5) - hash);
                        }
                        const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
                        return '#' + '00000'.substring(0, 6 - c.length) + c;
                    })()
                };
            });

            // Cargar Bloqueos desde Calendario Anual (Eventos)
            const eventosInst = await queryAll("SELECT * FROM eventos WHERE bloques IS NOT NULL AND TRIM(bloques) != ''");
            eventosInst.forEach(ev => {
                const esTotal = ev.bloques === 'TODOS';
                const cursos = ev.cursos || 'TODOS';
                let tituloBase = esTotal ? '[BLOQUEADO] ' + ev.titulo : '[ATENCIÓN] ' + ev.titulo + ' (Bloques ' + ev.bloques + ')';
                let color = esTotal ? '#dc3545' : '#fd7e14';
                const f = String(ev.fecha || '').split(' ')[0];

                // Format fecha to YYYY-MM-DD if legacy slash format remains
                let fechaFormateada = f;
                if (f.includes('/')) {
                    const parts = f.split('/').map(Number);
                    const y = parts[2];
                    const mo = (ev.fecha.includes('12:00:00') || parts[1] > 12) ? parts[0] : parts[1];
                    const d = (ev.fecha.includes('12:00:00') || parts[1] > 12) ? parts[1] : parts[0];
                    fechaFormateada = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                }

                if (cursos === 'TODOS' || cursos.trim() === '') {
                    eventos.push({
                        id: 'bloqueo_' + ev.id,
                        title: tituloBase,
                        start: fechaFormateada,
                        allDay: true,
                        backgroundColor: color,
                        borderColor: color,
                        extendedProps: { esBloqueo: true, curso: 'TODOS' }
                    });
                } else {
                    const listaCursos = cursos.split(',').map(c => c.trim());
                    listaCursos.forEach((c, idx) => {
                        eventos.push({
                            id: 'bloqueo_' + ev.id + '_' + idx,
                            title: tituloBase + ' - ' + c,
                            start: fechaFormateada,
                            allDay: true,
                            backgroundColor: color,
                            borderColor: color,
                            extendedProps: { esBloqueo: true, curso: c }
                        });
                    });
                }
            });

            return res.json({ result: eventos });
        }
        
        if (functionName === 'agendarEvaluacion') {
            const datos = args[0];
            const rolNorm = user.rol.toLowerCase();

            // Usar rolesListAg para obtener permisos
            const rListAg2 = await queryAll("SELECT * FROM roles_config WHERE nombre = ?", [user.rol]);
            let tienePermisosEspeciales = false;
            if (rListAg2.length > 0) {
                try { 
                    const p2 = JSON.parse(rListAg2[0].permisos); 
                    tienePermisosEspeciales = p2.esAdminGeneral || p2.puedeAgendarSinRestricciones || p2.ignorarMalla;
                } catch(e){}
            } else {
                const rn = user.rol.toLowerCase();
                tienePermisosEspeciales = rn.includes('admin') || rn.includes('directivo') || rn.includes('convivencia') || rn.includes('coordinaci');
            }

            // 1. Deteccion de Electivos (Expansion de cursos afectados)
            const esElectivo = datos.asignatura.toUpperCase().includes('(ELECTIVO') || datos.asignatura.toUpperCase().includes('ELECTIVO');
            let cursosAfectados = [datos.curso.trim().toUpperCase()];
            if (esElectivo) {
                cursosAfectados = ['III° MEDIO A', 'III° MEDIO B', 'IV° MEDIO A', 'IV° MEDIO B'];
            }

            // 1.1 Si es profesor sin permisos de admin, validar que tenga ESE ramo ESE día según el horario
            if (!tienePermisosEspeciales) {
                const partesF = (datos.fecha || '').split('-');
                if (partesF.length === 3) {
                    const fDate = new Date(parseInt(partesF[0], 10), parseInt(partesF[1], 10) - 1, parseInt(partesF[2], 10));
                    const diasSem = ['DOMINGO', 'LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO'];
                    const diaSem = diasSem[fDate.getDay()];
                    const diaSemNorm = diaSem.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

                    const hClases = await queryAll("SELECT * FROM horarios");
                    const tieneClase = hClases.some(h => {
                        if (!sonMismoProfesor(h.profesor, user)) return false;
                        const hDiaNorm = (h.dia || '').toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                        if (hDiaNorm !== diaSemNorm) return false;
                        const hAsig = (h.asignatura || '').trim().toUpperCase();
                        const dAsig = (datos.asignatura || '').trim().toUpperCase();
                        const hCurso = (h.curso || '').trim().toUpperCase();
                        const dCurso = (datos.curso || '').trim().toUpperCase();
                        return hAsig === dAsig && (hCurso === dCurso || esElectivo);
                    });

                    if (!tieneClase) {
                        throw new Error(`No tienes clases de la asignatura "${datos.asignatura}" en tu horario el día ${diaSem}. Solo puedes agendar evaluaciones en los días en que tienes clases.`);
                    }
                }
            }

            // 2. Validar Topes y Bloqueos Institucionales
              const eventosInstX = await queryAll("SELECT * FROM eventos WHERE fecha LIKE ? AND bloques IS NOT NULL", ["%" + datos.fecha + "%"]);
              const evaluacionesGuardadas = await queryAll("SELECT * FROM evaluaciones WHERE fecha LIKE ?", ["%" + datos.fecha + "%"]);
              
              const tiposDbList = await queryAll("SELECT * FROM config_tipos_evaluacion");
              const esPruebaTipo = (t) => {
                  const txt = (t || '').trim();
                  const found = tiposDbList.find(dbT => dbT.nombre.toLowerCase().trim() === txt.toLowerCase());
                  if (found) return found.es_prueba === 1;
                  const tUpper = txt.toUpperCase();
                  return tUpper.includes('PRUEBA') || tUpper.includes('SUMA') || tUpper.includes('EXAMEN') || tUpper.includes('ENSAYO');
              };

              if (esPruebaTipo(datos.tipo)) {
                  const temarioTxt = (datos.temario || '').trim();
                  if (!temarioTxt) {
                      throw new Error("El temario es obligatorio para las evaluaciones con categoría de prueba.");
                  }
              }

              const sumarParaTope = (t) => {
                  const txt = (t || '').trim();
                  const found = tiposDbList.find(dbT => dbT.nombre.trim() === txt);
                  if (found) return found.es_prueba === 1;
                  // Fallback to legacy string matching if type not in DB
                  const tUpper = txt.toUpperCase();
                  return tUpper.includes('PRUEBA') || tUpper.includes('EXPOSICI') || tUpper === 'ESCRITA';
              };

              const calcularCarga = (listaAsignaturas) => {
                  let grupos = new Set();
                  let cargaNormal = 0;
                  listaAsignaturas.forEach(a => {
                      let match = a.match(/\((ELECTIVO\s*\d+)\)/i);
                      if (match) {
                          grupos.add(match[1].toUpperCase());
                      } else {
                          cargaNormal++;
                      }
                  });
                  return cargaNormal + grupos.size;
              };

              for (let c of cursosAfectados) {
                  // Bloqueos institucionales
                  for (let ev of eventosInstX) {
                      const cAfectadosInst = ev.cursos || 'TODOS';
                      if (cAfectadosInst === 'TODOS' || cAfectadosInst.split(',').map(x => x.trim().toUpperCase()).includes(c)) {
                          throw new Error("El día " + datos.fecha + " está bloqueado por la actividad institucional: " + ev.titulo + " (Afecta al curso " + c + ").");
                      }
                  }

                  // Topes diarios
                  if (sumarParaTope(datos.tipo)) {
                      const topes = await queryAll("SELECT * FROM config_topes WHERE UPPER(curso) = ?", [c]);
                      let maxDiaEscritas = 2; // Default para Media
                      if (topes.length > 0) {
                          maxDiaEscritas = parseInt(topes[0].max_dia_escritas) || 2;
                      } else if (c.includes('BASICO') && (parseInt(c.charAt(0)) <= 6)) {
                          maxDiaEscritas = 1; // Fallback para Basica
                      }
                      
                      let evalDia = [];
                      for (let evG of evaluacionesGuardadas) {
                          if (evG.curso.toUpperCase() === c && sumarParaTope(evG.tipo)) {
                              evalDia.push(evG.asignatura);
                          }
                      }
                      evalDia.push(datos.asignatura);

                      if (calcularCarga(evalDia) > maxDiaEscritas) {
                          throw new Error("Límite diario superado (" + maxDiaEscritas + " pruebas/exposiciones) para el curso " + c + ".");
                      }
                  }
              }

            
            
            

            if (datos.recurso && datos.recurso !== "Ninguno" && datos.recurso !== "") {
                const rolesListAg = await queryAll("SELECT * FROM roles_config WHERE nombre = ?", [user.rol]);
                  let pedirLabs = false;
                  if (rolesListAg.length > 0) {
                      try { pedirLabs = JSON.parse(rolesListAg[0].permisos).pedirLaboratorios; } catch(e){}
                  } else {
                      const r = user.rol.toLowerCase();
                      pedirLabs = r.includes('admin') || r.includes('directivo') || r.includes('coordinaci');
                  }
                  
                  if (!pedirLabs) {
                      throw new Error("Acceso denegado: Tu rol no tiene permisos para solicitar laboratorios u otros recursos físicos al agendar.");
                  }
                const bloqueadas = await queryAll("SELECT * FROM reservas WHERE fecha = ? AND recurso = ? AND estado != 'Cancelada'", [datos.fecha, datos.recurso]);
                if (bloqueadas.length > 0) {
                     throw new Error(`El recurso ${datos.recurso} ya está ocupado ese día.`);
                }
            }

            const nuevoId = Math.random().toString(36).substr(2, 9);
              
              // Buscar el verdadero profesor de la asignatura (Para cuando un admin agenda por otro)
              let profeNombre = user.nombre;
              let profeEmail = user.email;
              
              
                if (tienePermisosEspeciales) {
                  const hResult = await queryAll("SELECT profesor FROM horarios WHERE curso = ? AND asignatura = ? LIMIT 1", [datos.curso, datos.asignatura]);
                  if (hResult.length > 0 && hResult[0].profesor) {
                      profeNombre = hResult[0].profesor;
                      const uResult = await queryAll("SELECT email FROM usuarios WHERE nombre = ? LIMIT 1", [profeNombre]);
                      if (uResult.length > 0 && uResult[0].email) {
                          profeEmail = uResult[0].email;
                      } else {
                          profeEmail = ''; // Desconocido
                      }
                  }
              }

              for (let c of cursosAfectados) {
                  const nId = Math.random().toString(36).substr(2, 9);
                  await run(
                      "INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                      [nId, datos.fecha, c, datos.asignatura, datos.tipo, datos.recurso, profeEmail, profeNombre, datos.detalles || '', datos.temario || datos.detalles || '']
                  );
              }

            if (datos.recurso && datos.recurso !== "Ninguno" && datos.recurso !== "") {
                const resId = Math.random().toString(36).substr(2, 9);
                await run(
                    "INSERT INTO reservas (id, id_evaluacion, fecha, bloques, recurso, curso, motivo, profesor_email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                    [resId, nuevoId, datos.fecha, "1,2", datos.recurso, datos.curso, `Prueba de ${datos.asignatura}`, user.email]
                );
            }

            auditoria.registrarAuditoria({
                req,
                usuario: user,
                modulo: 'Evaluaciones',
                accion: 'Agendar Evaluación',
                nivel: 'info',
                entidad: 'evaluaciones',
                entidad_id: nuevoId,
                descripcion: `Evaluación agendada: ${datos.tipo} de ${datos.asignatura} para el curso ${datos.curso} (${datos.fecha})${profeNombre ? ` - Docente: ${profeNombre}` : ''}`,
                detalles: { id: nuevoId, fecha: datos.fecha, curso: datos.curso, asignatura: datos.asignatura, tipo: datos.tipo, recurso: datos.recurso, profesor: profeNombre, temario: datos.temario }
            });

            return res.json({ result: "Evaluación agendada exitosamente." });
        }

        if (functionName === 'editarEvaluacion') {
            const idEditar = (typeof args[0] === 'object' && args[0]) ? (args[0].id || args[0].idEditar) : args[0];
            const datosNuevos = args[1];
            
            let oldRows = [];
            if (idEditar) {
                oldRows = await queryAll("SELECT * FROM evaluaciones WHERE id = ?", [idEditar]);
            }
            if (oldRows.length === 0 && typeof args[0] === 'object' && args[0]) {
                oldRows = await queryAll("SELECT * FROM evaluaciones WHERE fecha = ? AND curso = ? AND asignatura = ?", [args[0].fechaStr || args[0].fecha, args[0].curso, args[0].asignatura]);
            }
            if (oldRows.length === 0) throw new Error("Evaluación no encontrada");
            const oldEval = oldRows[0];
            const isElective = oldEval.asignatura.toUpperCase().includes('(ELECTIVO');
            
            // Re-use agendarEvaluacion logic! But first, delete the old ones so they don't count towards topes.
            if (isElective) {
                await run("DELETE FROM evaluaciones WHERE fecha = ? AND asignatura = ? AND tipo = ?", [oldEval.fecha, oldEval.asignatura, oldEval.tipo]);
            } else {
                await run("DELETE FROM evaluaciones WHERE id = ?", [oldEval.id]);
            }
            
            // Now run the agendarEvaluacion logic manually!
            const datos = datosNuevos;
            const tiposDbListEdit = await queryAll("SELECT * FROM config_tipos_evaluacion");
            const esPruebaTipoEdit = (t) => {
                const txt = (t || '').trim();
                const found = tiposDbListEdit.find(dbT => dbT.nombre.toLowerCase().trim() === txt.toLowerCase());
                if (found) return found.es_prueba === 1;
                const tUpper = txt.toUpperCase();
                return tUpper.includes('PRUEBA') || tUpper.includes('SUMA') || tUpper.includes('EXAMEN') || tUpper.includes('ENSAYO');
            };

            if (esPruebaTipoEdit(datos.tipo)) {
                const temarioTxt = (datos.temario || '').trim();
                if (!temarioTxt) {
                    throw new Error("El temario es obligatorio para las evaluaciones con categoría de prueba.");
                }
            }

            const esElectivo = datos.asignatura.toUpperCase().includes('(ELECTIVO') || datos.asignatura.toUpperCase().includes('ELECTIVO');
            let cursosAfectados = [datos.curso.trim().toUpperCase()];
            if (esElectivo) {
                cursosAfectados = ['III° MEDIO A', 'III° MEDIO B', 'IV° MEDIO A', 'IV° MEDIO B'];
            }

            // Validar que el profesor tenga clases ese día según su horario
            const rListAgEdit = await queryAll("SELECT * FROM roles_config WHERE nombre = ?", [user.rol]);
            let tienePermisosEspecialesEdit = false;
            if (rListAgEdit.length > 0) {
                try { 
                    const pEdit = JSON.parse(rListAgEdit[0].permisos); 
                    tienePermisosEspecialesEdit = pEdit.esAdminGeneral || pEdit.puedeAgendarSinRestricciones || pEdit.ignorarMalla;
                } catch(e){}
            } else {
                const rn = user.rol.toLowerCase();
                tienePermisosEspecialesEdit = rn.includes('admin') || rn.includes('directivo') || rn.includes('convivencia') || rn.includes('coordinaci');
            }

            if (!tienePermisosEspecialesEdit) {
                const partesF = (datos.fecha || '').split('-');
                if (partesF.length === 3) {
                    const fDate = new Date(parseInt(partesF[0], 10), parseInt(partesF[1], 10) - 1, parseInt(partesF[2], 10));
                    const diasSem = ['DOMINGO', 'LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO'];
                    const diaSem = diasSem[fDate.getDay()];
                    const diaSemNorm = diaSem.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

                    const hClases = await queryAll("SELECT * FROM horarios");
                    const tieneClase = hClases.some(h => {
                        if (!sonMismoProfesor(h.profesor, user)) return false;
                        const hDiaNorm = (h.dia || '').toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                        if (hDiaNorm !== diaSemNorm) return false;
                        const hAsig = (h.asignatura || '').trim().toUpperCase();
                        const dAsig = (datos.asignatura || '').trim().toUpperCase();
                        const hCurso = (h.curso || '').trim().toUpperCase();
                        const dCurso = (datos.curso || '').trim().toUpperCase();
                        return hAsig === dAsig && (hCurso === dCurso || esElectivo);
                    });

                    if (!tieneClase) {
                        if (isElective) { cursosAfectados.forEach(cO => run("INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?,?,?,?,?,?,?,?,?,?)", [Math.random().toString(36).substr(2, 9), oldEval.fecha, cO, oldEval.asignatura, oldEval.tipo, oldEval.recurso, oldEval.profesor_email, oldEval.profesor_nombre, oldEval.detalles, oldEval.temario])) } else { run("INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?,?,?,?,?,?,?,?,?,?)", [oldEval.id, oldEval.fecha, oldEval.curso, oldEval.asignatura, oldEval.tipo, oldEval.recurso, oldEval.profesor_email, oldEval.profesor_nombre, oldEval.detalles, oldEval.temario]) }
                        throw new Error(`No tienes clases de la asignatura "${datos.asignatura}" en tu horario el día ${diaSem}. Solo puedes agendar evaluaciones en los días en que tienes clases.`);
                    }
                }
            }

            const eventosInstX = await queryAll("SELECT * FROM eventos WHERE fecha LIKE ? AND bloques IS NOT NULL", ["%" + datos.fecha + "%"]);
            const evaluacionesGuardadas = await queryAll("SELECT * FROM evaluaciones WHERE fecha LIKE ?", ["%" + datos.fecha + "%"]);
            
            const sumarParaTope = (t) => {
                const txt = (t || '').toUpperCase();
                return txt.includes('PRUEBA') || txt.includes('EXPOSICI') || txt === 'ESCRITA';
            };

            const calcularCarga = (listaAsignaturas) => {
                let grupos = new Set();
                let cargaNormal = 0;
                listaAsignaturas.forEach(a => {
                    let match = a.match(/\((ELECTIVO\s*\d+)\)/i);
                    if (match) {
                        grupos.add(match[1].toUpperCase());
                    } else {
                        cargaNormal++;
                    }
                });
                return cargaNormal + grupos.size;
            };

            for (let c of cursosAfectados) {
                for (let ev of eventosInstX) {
                    const cAfectadosInst = ev.cursos || 'TODOS';
                    if (cAfectadosInst === 'TODOS' || cAfectadosInst.split(',').map(x => x.trim().toUpperCase()).includes(c)) {
                        // Restore old eval!
                        if (isElective) { cursosAfectados.forEach(cO => run("INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?,?,?,?,?,?,?,?,?,?)", [Math.random().toString(36).substr(2, 9), oldEval.fecha, cO, oldEval.asignatura, oldEval.tipo, oldEval.recurso, oldEval.profesor_email, oldEval.profesor_nombre, oldEval.detalles, oldEval.temario])) } else { run("INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?,?,?,?,?,?,?,?,?,?)", [oldEval.id, oldEval.fecha, oldEval.curso, oldEval.asignatura, oldEval.tipo, oldEval.recurso, oldEval.profesor_email, oldEval.profesor_nombre, oldEval.detalles, oldEval.temario]) }
                        throw new Error("El día " + datos.fecha + " está bloqueado por la actividad institucional: " + ev.titulo + " (Afecta al curso " + c + ").");
                    }
                }

                if (sumarParaTope(datos.tipo)) {
                    const topes = await queryAll("SELECT * FROM config_topes WHERE UPPER(curso) = ?", [c]);
                    let maxDiaEscritas = 2;
                    if (topes.length > 0) { maxDiaEscritas = parseInt(topes[0].max_dia_escritas) || 2; } 
                    else if (c.includes('BASICO') && (parseInt(c.charAt(0)) <= 6)) { maxDiaEscritas = 1; }
                    
                    let evalDia = [];
                    for (let evG of evaluacionesGuardadas) {
                        if (evG.curso.toUpperCase() === c && sumarParaTope(evG.tipo)) { evalDia.push(evG.asignatura); }
                    }
                    evalDia.push(datos.asignatura);

                    if (calcularCarga(evalDia) > maxDiaEscritas) {
                        // Restore old
                        if (isElective) { cursosAfectados.forEach(cO => run("INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?,?,?,?,?,?,?,?,?,?)", [Math.random().toString(36).substr(2, 9), oldEval.fecha, cO, oldEval.asignatura, oldEval.tipo, oldEval.recurso, oldEval.profesor_email, oldEval.profesor_nombre, oldEval.detalles, oldEval.temario])) } else { run("INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?,?,?,?,?,?,?,?,?,?)", [oldEval.id, oldEval.fecha, oldEval.curso, oldEval.asignatura, oldEval.tipo, oldEval.recurso, oldEval.profesor_email, oldEval.profesor_nombre, oldEval.detalles, oldEval.temario]) }
                        throw new Error("Límite diario superado (" + maxDiaEscritas + " pruebas/exposiciones) para el curso " + c + ".");
                    }
                }
            }

            // Insert new rows
            let profeNombre = user.nombre; let profeEmail = user.email;
            for (let c of cursosAfectados) {
                const nId = Math.random().toString(36).substr(2, 9);
                await run(
                    "INSERT INTO evaluaciones (id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    [nId, datos.fecha, c, datos.asignatura, datos.tipo, datos.recurso, profeEmail, profeNombre, datos.detalles || '', datos.temario || datos.detalles || '']
                );
            }

            auditoria.registrarAuditoria({
                req,
                usuario: user,
                modulo: 'Evaluaciones',
                accion: 'Editar Evaluación',
                nivel: 'info',
                entidad: 'evaluaciones',
                entidad_id: idEditar || oldEval.id,
                descripcion: `Evaluación modificada: ${datos.tipo} de ${datos.asignatura} en ${datos.curso} (${datos.fecha})`,
                detalles: { id: idEditar || oldEval.id, anterior: oldEval, nuevo: datos }
            });

            return res.json({ result: "Evaluación editada exitosamente." });
        }

        if (functionName === 'eliminarEvaluacion' || functionName === 'eliminarEvaluacionBackend') {
             const { id, fechaStr } = args[0];
             const oldRows = await queryAll("SELECT * FROM evaluaciones WHERE id = ?", [id]);
             let infoEval = null;
             if (oldRows.length > 0) {
                 const oldEval = oldRows[0];
                 infoEval = oldEval;
                 const isElective = oldEval.asignatura.toUpperCase().includes('(ELECTIVO');
                 if (isElective) {
                     await run("DELETE FROM evaluaciones WHERE fecha = ? AND asignatura = ? AND tipo = ?", [oldEval.fecha, oldEval.asignatura, oldEval.tipo]);
                 } else {
                     await run("DELETE FROM evaluaciones WHERE id = ?", [id]);
                 }
             } else {
                 await run("DELETE FROM evaluaciones WHERE id = ?", [id]);
             }
             await run("DELETE FROM reservas WHERE id_evaluacion = ?", [id]); // This might leave orphaned resource bookings for electives, but it's fine for now or we ignore it

             auditoria.registrarAuditoria({
                 req,
                 usuario: user,
                 modulo: 'Evaluaciones',
                 accion: 'Eliminar Evaluación',
                 nivel: 'warning',
                 entidad: 'evaluaciones',
                 entidad_id: id,
                 descripcion: infoEval 
                     ? `Evaluación eliminada: ${infoEval.tipo} de ${infoEval.asignatura} en ${infoEval.curso} (${infoEval.fecha})`
                     : `Evaluación eliminada (ID: ${id})`,
                 detalles: { id, evaluacion: infoEval }
             });

             return res.json({ result: "Evaluación eliminada correctamente." });
        }

        // ================= CALENDARIO ONLINE =================
        const parseFechaLocalCal = (rawFecha) => {
            const s = String(rawFecha || '').trim().split(/[ T]/)[0];
            if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
                const [y, m, d] = s.split('-').map(Number);
                return { anio: y, mes: m - 1, dia: d, iso: s };
            }
            if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)) {
                const p = s.split('/').map(Number);
                const esUS = String(rawFecha).includes('12:00:00') || p[1] > 12;
                const mo = esUS ? p[0] : p[1];
                const d = esUS ? p[1] : p[0];
                const iso = `${p[2]}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                return { anio: p[2], mes: mo - 1, dia: d, iso };
            }
            const dt = new Date(rawFecha);
            const y = dt.getFullYear(), mo = dt.getMonth() + 1, d = dt.getDate();
            return { anio: y, mes: mo - 1, dia: d, iso: `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
        };

        const normalizarCatPerm = (s) => String(s || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();

        const puedeGestionarCategoriaEvento = (permisos, categoria) => {
            if (!permisos) return false;
            if (permisos.esAdminGeneral || permisos.categorias === '*') return true;
            const raw = String(permisos.categorias || '').trim();
            if (!raw) return false;
            const catTarget = normalizarCatPerm(categoria);
            if (!catTarget) return false;
            const permitidas = raw.split(',').map(normalizarCatPerm).filter(Boolean);
            return permitidas.includes(catTarget);
        };

        const obtenerPermisosCalendarioRpc = async () => {
            const rolesList = await queryAll("SELECT * FROM roles_config WHERE nombre = ?", [user.rol]);
            let permisos = { esAdminGeneral: false, puedeAgendarSinRestricciones: false };
            const r = String(user.rol || '').toLowerCase();
            if (rolesList.length > 0) {
                try {
                    const p = JSON.parse(rolesList[0].permisos);
                    permisos = { ...permisos, ...p };
                    if (permisos.ignorarMalla || permisos.esAdminGeneral) {
                        permisos.puedeAgendarSinRestricciones = true;
                    }
                    if (permisos.categorias === undefined) {
                        if (permisos.esAdminGeneral || r.includes('admin') || r.includes('directiv') || r.includes('coordinaci')) {
                            permisos.categorias = '*';
                        } else if (r.includes('convivencia')) {
                            permisos.categorias = 'Convivencia Escolar, ACTIVIDAD, ACTO';
                        } else {
                            permisos.categorias = '';
                        }
                    }
                } catch (_) {}
            } else {
                permisos = {
                    esAdminGeneral: r.includes('admin') || r.includes('directiv'),
                    puedeAgendarSinRestricciones: r.includes('admin') || r.includes('directiv') || r.includes('convivencia') || r.includes('coordinaci'),
                    categorias: (r.includes('admin') || r.includes('directiv') || r.includes('coordinaci')) ? '*' : (r.includes('convivencia') ? 'Convivencia Escolar, ACTIVIDAD, ACTO' : '')
                };
            }
            const isAdmin = !!(permisos.esAdminGeneral || permisos.categorias === '*');
            const esEditorCalendario = !!(isAdmin || (permisos.categorias && String(permisos.categorias).trim() !== ''));
            return { permisos, isAdmin, esEditorCalendario };
        };

        if (functionName === 'obtenerDatosCompletos') {
             const [data, catsDb, allHorarios, evalsDb, tiposDb, topesDb, estadoIntegraciones] = await Promise.all([
                 queryAll("SELECT * FROM eventos"),
                 queryAll("SELECT categoria, color FROM eventos_categorias").catch(() => []),
                 queryAll("SELECT curso, asignatura, profesor, anno FROM horarios WHERE (anno = 2026 OR anno IS NULL)").catch(() => []),
                 queryAll("SELECT id, fecha, curso, asignatura, tipo, recurso, profesor_email, profesor_nombre, detalles, temario, link_doc FROM evaluaciones WHERE tipo NOT LIKE '%BLOQUEO%'").catch(() => []),
                 queryAll("SELECT nombre, es_prueba FROM config_tipos_evaluacion").catch(() => []),
                 queryAll("SELECT * FROM config_topes").catch(() => []),
                 calendarioIntegraciones.obtenerEstadoIntegracionesEventos().catch(() => ({}))
             ]);

             const { permisos, isAdmin, esEditorCalendario } = await obtenerPermisosCalendarioRpc();

             // Build course list & teacher profile
             const cursosSet = new Set(CURSOS_CANONICOS);
             const misCursosSet = new Set();
             const misAsignaturasSet = new Set();
             const misJefaturasSet = new Set();

             allHorarios.forEach(h => {
                 const c = h.curso ? normalizarToken(h.curso) : '';
                 const a = h.asignatura ? normalizarToken(h.asignatura) : '';
                 if (c) cursosSet.add(c);
                 if (c && sonMismoProfesor(h.profesor, user)) {
                     misCursosSet.add(c);
                     if (a) misAsignaturasSet.add(a);
                     if (
                         a === 'ORIENTACION' ||
                         a.includes('DECISION VOCACIONAL') ||
                         a.includes('DESICION VOCACIONAL') ||
                         (c.startsWith('KINDER') && (a === 'IDENTIDAD Y AUTONOMIA' || a === 'CONVIVENCIA Y CIUDADANIA' || a === 'LENGUAJE VERBAL' || a === 'KDPYS' || a === 'LV'))
                     ) {
                         misJefaturasSet.add(c);
                     }
                 }
             });

             const todosCursos = ordenarCursos(Array.from(cursosSet));
             const misCursos = ordenarCursos(Array.from(misCursosSet));
             const misJefaturas = ordenarCursos(Array.from(misJefaturasSet));
             const misAsignaturas = Array.from(misAsignaturasSet).sort();
             const misCiclos = Array.from(new Set([...misCursos, ...misJefaturas].map(obtenerCicloDeCurso)));

             const rLower = String(user.rol || '').toLowerCase();
             const esInstitucionalPorRol = !!(
                 permisos.esAdminGeneral ||
                 rLower.includes('admin') ||
                 rLower.includes('directiv') ||
                 rLower.includes('coordinaci')
             );

             const perfilUsuario = {
                 nombre: user.nombre || user.email,
                 email: user.email,
                 rol: user.rol || 'Profesor',
                 esAdmin: isAdmin,
                 esEditorCalendario,
                 vistaInicial: esInstitucionalPorRol ? 'institucional' : 'mi_agenda',
                 misCursos,
                 misCursosHumanos: misCursos.map(formatearCursoHumano),
                 misJefaturas,
                 misJefaturasHumanos: misJefaturas.map(formatearCursoHumano),
                 misAsignaturas,
                 misCiclos
             };

             // Always map colors strictly to the 4 semantic families
             const coloresUnicos = {};
             catsDb.forEach(c => {
                 if (c.categoria) coloresUnicos[c.categoria] = clasificarFamiliaSemantica(c.categoria).color;
             });
             data.forEach(e => {
                 if (e.categoria && !coloresUnicos[e.categoria]) {
                     coloresUnicos[e.categoria] = clasificarFamiliaSemantica(e.categoria, e.titulo).color;
                 }
             });

             const eventos = data.map(e => {
                 const pf = parseFechaLocalCal(e.fecha);
                 const tieneBloqueo = e.bloques && String(e.bloques).trim() !== '';
                 const sem = clasificarFamiliaSemantica(e.categoria, e.titulo);
                 const alcance = inferirAlcanceEvento(e.titulo, e.categoria, e.cursos || 'TODOS', todosCursos);
                 const humano = humanizarEvento(e.titulo, e.categoria, alcance, {
                     ubicacion: e.ubicacion || '',
                     observaciones: e.observaciones || ''
                 });
                 const bloquesDb = tieneBloqueo ? String(e.bloques).trim() : '';
                 return {
                     id: e.id,
                     fechaIso: pf.iso,
                     dia: pf.dia,
                     mes: pf.mes,
                     anio: pf.anio,
                     texto: e.titulo,
                     tituloHumano: humano.tituloHumano,
                     rangoDias: humano.rangoDias,
                     tipo: e.categoria,
                     familia: sem.familia,
                     etiquetaFamilia: sem.etiquetaFamilia,
                     etiquetaCorta: sem.etiquetaCorta,
                     icono: sem.icono,
                     esPlazoFatal: sem.esPlazoFatal,
                     esEvaluacionConTope: sem.esEvaluacionConTope,
                     color: sem.color,
                     bgColor: sem.bgColor,
                     textColor: sem.textColor,
                     borderColor: sem.borderColor,
                     claveAgrupacion: humano.claveAgrupacion,
                     bloquea: tieneBloqueo ? 'si' : '',
                     bloques: bloquesDb,
                     bloquesEfectivos: bloquesDb || humano.bloquesExtraidos || '',
                     cursos: alcance.esGeneral ? 'TODOS' : alcance.cursos.join(', '),
                     listaCursos: alcance.cursos,
                     listaCursosHumanos: alcance.listaCursosHumanos,
                     esGeneral: alcance.esGeneral,
                     cursoBadge: alcance.cursoBadge,
                     ciclos: alcance.ciclos,
                     asignaturasDetectadas: alcance.asignaturasDetectadas,
                     inferidoDesdeTexto: alcance.inferidoDesdeTexto,
                     ubicacion: humano.ubicacionFinal || '',
                     responsable: e.responsable || '',
                     observaciones: e.observaciones || '',
                     observacionesEfectivas: humano.observacionesEfectivas || '',
                     link_pauta: e.link_pauta || '',
                     externos: e.externos || '[]',
                     recurso: e.recurso || '',
                     creador_email: e.creador_email || '',
                     puedeEditar: puedeGestionarCategoriaEvento(permisos, e.categoria),
                     integraciones: estadoIntegraciones[e.id] || null
                 };
             });

             // Map evaluation types to know which are formal tests
             const pruebaSet = new Set();
             tiposDb.forEach(t => {
                 if (t.es_prueba) pruebaSet.add(normalizarToken(t.nombre));
             });
             const uEmailLower = String(user.email || '').toLowerCase();
             const evaluacionesAsignatura = evalsDb.map(ev => {
                 const pf = parseFechaLocalCal(ev.fecha);
                 const cursoNorm = normalizarToken(ev.curso || '');
                 const tipoNorm = normalizarToken(ev.tipo || '');
                 const esPruebaEscrita = pruebaSet.has(tipoNorm) || /prueba|exposici|simce|paes|institucional|dia\b/i.test(tipoNorm);
                 const esMio =
                     (ev.profesor_email && String(ev.profesor_email).toLowerCase() === uEmailLower) ||
                     sonMismoProfesor(ev.profesor_nombre, user);
                 const semEval = FAMILIAS_SEMANTICAS.evaluacion;
                 return {
                     id: `eval-${ev.id}`,
                     evalId: ev.id,
                     origen: 'evaluacion',
                     fechaIso: pf.iso,
                     dia: pf.dia,
                     mes: pf.mes,
                     anio: pf.anio,
                     curso: cursoNorm,
                     cursoHumano: formatearCursoHumano(cursoNorm),
                     ciclo: obtenerCicloDeCurso(cursoNorm),
                     asignatura: ev.asignatura || '',
                     tipo: String(ev.tipo || 'Evaluación').replace(/^[^\wÁÉÍÓÚáéíóúÑñ]+/, '').trim() || 'Evaluación',
                     esPruebaEscrita,
                     profesor_email: ev.profesor_email || '',
                     profesor_nombre: ev.profesor_nombre || '',
                     detalles: ev.detalles || '',
                     temario: ev.temario || '',
                     link_doc: ev.link_doc || '',
                     recurso: ev.recurso || '',
                     esMio,
                     familia: 'evaluacion',
                     etiquetaFamilia: semEval.etiquetaFamilia,
                     color: semEval.color,
                     bgColor: semEval.bgColor,
                     textColor: semEval.textColor,
                     borderColor: semEval.borderColor,
                     icono: 'bi-journal-check'
                 };
             });

             return res.json({
                 result: {
                     eventos,
                     evaluacionesAsignatura,
                     todosCursos,
                     perfilUsuario,
                     esAdmin: isAdmin,
                     esEditorCalendario,
                     categoriasPermitidas: (permisos.esAdminGeneral || permisos.categorias === '*')
                         ? '*'
                         : String(permisos.categorias || '').split(',').map(x => x.trim()).filter(Boolean),
                     colores: coloresUnicos,
                     familias: FAMILIAS_SEMANTICAS,
                     usuario: user.email,
                     topes: topesDb
                 }
             });
        }

        if (functionName === 'procesarEvento') {
             const datos = args[0] || {};
             const { permisos } = await obtenerPermisosCalendarioRpc();

             if (datos.tipo === 'otra' && datos.tipoNuevo && String(datos.tipoNuevo).trim() !== '') {
                 if (!permisos.esAdminGeneral && permisos.categorias !== '*') {
                     throw new Error("Solo Administración o Coordinación pueden crear nuevas categorías.");
                 }
                 datos.tipo = String(datos.tipoNuevo).trim();
                 const semColor = clasificarFamiliaSemantica(datos.tipo, datos.texto).color;
                 await run(
                     `INSERT INTO eventos_categorias (categoria, color, actualizado_en)
                      VALUES (?, ?, CURRENT_TIMESTAMP)
                      ON CONFLICT(categoria) DO UPDATE SET color = excluded.color, actualizado_en = CURRENT_TIMESTAMP`,
                     [datos.tipo, semColor]
                 );
             }

             if (!puedeGestionarCategoriaEvento(permisos, datos.tipo)) {
                 throw new Error("Sin permisos para crear o guardar eventos en la categoría: " + (datos.tipo || 'Sin categoría'));
             }
             if (datos.idEditar) {
                 const prevRows = await queryAll("SELECT id, categoria FROM eventos WHERE id = ?", [datos.idEditar]);
                 if (prevRows.length === 0) throw new Error("Evento no encontrado.");
                 if (!puedeGestionarCategoriaEvento(permisos, prevRows[0].categoria)) {
                     throw new Error("Sin permisos para modificar eventos del área: " + prevRows[0].categoria);
                 }
             }

             const fechaRaw = String(datos.fecha || '').trim();
             const fecha = /^\d{4}-\d{2}-\d{2}$/.test(fechaRaw)
                 ? fechaRaw
                 : new Date(fechaRaw + "T12:00:00").toISOString().split('T')[0];
             const externosStr = datos.externos ? JSON.stringify(datos.externos) : '[]';
             const rec = datos.recurso || null;
             const cursosVal = String(datos.cursos || '').trim() || 'TODOS';
             const ubicacionVal = String(datos.ubicacion || '').trim() || null;
             const responsableVal = String(datos.responsable || '').trim() || null;
             const observacionesVal = String(datos.observaciones || '').trim() || null;
             const linkPautaVal = String(datos.link_pauta || '').trim() || null;
             const bloquesVal = datos.bloquea ? (datos.bloques || 'TODOS') : null;

             let eventoIdTarget = datos.idEditar ? Number(datos.idEditar) : null;
             if (datos.idEditar) {
                 await run(
                     `UPDATE eventos SET fecha = ?, titulo = ?, categoria = ?, bloques = ?, cursos = ?, externos = ?, recurso = ?, ubicacion = ?, responsable = ?, observaciones = ?, link_pauta = ? WHERE id = ?`,
                     [fecha, datos.texto, datos.tipo, bloquesVal, cursosVal, externosStr, rec, ubicacionVal, responsableVal, observacionesVal, linkPautaVal, datos.idEditar]
                 );
             } else {
                 eventoIdTarget = await run(
                     `INSERT INTO eventos (fecha, titulo, categoria, bloques, creador_email, cursos, externos, recurso, ubicacion, responsable, observaciones, link_pauta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                     [fecha, datos.texto, datos.tipo, bloquesVal, user.email, cursosVal, externosStr, rec, ubicacionVal, responsableVal, observacionesVal, linkPautaVal]
                 );
             }

             if (String(datos.tipo || '').toUpperCase().trim() === 'FERIADO' && datos.autoExcluirFeriado !== false && eventoIdTarget) {
                 calendarioIntegraciones.sincronizarDiaSinClases(eventoIdTarget, { excluirAsistencia: true, excluirLibro: true }, user).catch(() => {});
             }

             if (datos.externos && datos.externos.length > 0) {
                 const confRows = await queryAll("SELECT valor FROM config_global WHERE clave = 'emails_activados'");
                 const emailsActivados = confRows.length > 0 ? confRows[0].valor === 'true' : true;

                 if (emailsActivados) {
                     const htmlList = datos.externos.map(ex => `<li><b>Nombre:</b> ${ex.nombre} | <b>RUT:</b> ${ex.rut} | <b>Motivo:</b> ${ex.motivo}</li>`).join('');
                     const listaHtml = `<ul style="margin: 0; padding-left: 20px;">${htmlList}</ul>`;
                     const directorEmail = process.env.DIRECTOR_EMAIL || 'direccion@colegio.edu';

                     mailer.enviarConPlantilla({
                         clave: 'evento_visitas_externas',
                         variables: {
                             usuario_email: user.email,
                             evento_texto: datos.texto,
                             fecha: fecha,
                             lista_externos_html: listaHtml
                         },
                         destinatario: directorEmail,
                         modulo: 'Calendario'
                     }).catch(e => console.error("Error encolando mail visación externas:", e.message));
                 }
             }

             auditoria.registrarAuditoria({
                 req,
                 usuario: user,
                 modulo: 'Calendario',
                 accion: datos.idEditar ? 'Modificar Evento' : 'Crear Evento Institucional',
                 nivel: datos.bloquea ? 'warning' : 'info',
                 entidad: 'eventos',
                 entidad_id: datos.idEditar ? String(datos.idEditar) : null,
                 descripcion: `Evento de calendario ${datos.idEditar ? 'modificado' : 'creado'}: "${datos.texto}" (${fecha}) - Categoría: ${datos.tipo}${datos.bloquea ? ' [BLOQUEO ACTIVO]' : ''}`,
                 detalles: { id: datos.idEditar, fecha, titulo: datos.texto, categoria: datos.tipo, bloquea: !!datos.bloquea, cursos: cursosVal, ubicacion: ubicacionVal, responsable: responsableVal, recurso: datos.recurso }
             });

             return res.json({ result: datos.idEditar ? "Evento editado exitosamente." : "Evento guardado exitosamente." });
        }

        if (functionName === 'moverFechaEvento') {
             const { id, nuevaFecha, propagarIntegraciones = true } = args[0] || {};
             const { permisos } = await obtenerPermisosCalendarioRpc();
             if (!permisos.categorias) throw new Error("Sin permisos para reprogramar eventos.");

             const fechaIso = String(nuevaFecha || '').trim();
             if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaIso)) {
                 throw new Error("Formato de fecha inválido (se requiere YYYY-MM-DD).");
             }
             const rows = await queryAll("SELECT id, fecha, titulo, categoria FROM eventos WHERE id = ?", [id]);
             if (rows.length === 0) throw new Error("Evento no encontrado.");
             const evActual = rows[0];

             if (!puedeGestionarCategoriaEvento(permisos, evActual.categoria)) {
                 throw new Error("Sin permisos para mover eventos del área: " + evActual.categoria);
             }

             const fechaAnterior = parseFechaLocalCal(evActual.fecha).iso;
             await run("UPDATE eventos SET fecha = ? WHERE id = ?", [fechaIso, id]);

             let propagados = [];
             if (propagarIntegraciones) {
                 const propRes = await calendarioIntegraciones.propagarCambioFechaIntegraciones(id, fechaAnterior, fechaIso, user).catch(() => ({ actualizados: [] }));
                 propagados = propRes.actualizados || [];
             }

             auditoria.registrarAuditoria({
                 req,
                 usuario: user,
                 modulo: 'Calendario',
                 accion: 'Mover Fecha Evento',
                 nivel: 'info',
                 entidad: 'eventos',
                 entidad_id: String(id),
                 descripcion: `Evento "${evActual.titulo}" movido de ${fechaAnterior} a ${fechaIso}`,
                 detalles: { id, fechaAnterior, nuevaFecha: fechaIso, propagados }
             });

             return res.json({ result: { ok: true, id, fechaAnterior, nuevaFecha: fechaIso, propagados } });
        }

        if (functionName === 'evaluarConflictosCalendario') {
             const payload = args[0] || {};
             const fechaIso = String(payload.fecha || '').trim();
             if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaIso)) {
                 return res.json({ result: { alertas: [], diasSugeridos: [] } });
             }
             const semRango = obtenerRangoSemanaIso(fechaIso);
             const excludeId = payload.excludeId ? Number(payload.excludeId) : null;
             const categoria = String(payload.categoria || '').trim();
             const titulo = String(payload.titulo || '').trim();
             const semNuevo = clasificarFamiliaSemantica(categoria, titulo);
             const alcanceNuevo = inferirAlcanceEvento(titulo, categoria, payload.cursos || 'TODOS');

             const [todosEventos, todasEvals, topesDb] = await Promise.all([
                 queryAll("SELECT id, fecha, titulo, categoria, bloques, cursos FROM eventos"),
                 queryAll("SELECT id, fecha, curso, asignatura, tipo FROM evaluaciones WHERE tipo NOT LIKE '%BLOQUEO%'").catch(() => []),
                 queryAll("SELECT * FROM config_topes").catch(() => [])
             ]);

             const topesMap = {};
             topesDb.forEach(t => { topesMap[normalizarToken(t.curso)] = t; });

             const alertas = [];
             const feriadosFechas = new Set();

             // Check same-day holidays and blocking events
             todosEventos.forEach(ev => {
                 if (excludeId && Number(ev.id) === excludeId) return;
                 const pf = parseFechaLocalCal(ev.fecha).iso;
                 const semEv = clasificarFamiliaSemantica(ev.categoria, ev.titulo);
                 if (semEv.familia === 'feriado') feriadosFechas.add(pf);
                 if (pf !== fechaIso) return;

                 if (semEv.familia === 'feriado') {
                     alertas.push({
                         nivel: 'high',
                         tipo: 'feriado',
                         mensaje: `Ese día es feriado o sin clases: «${humanizarEvento(ev.titulo, ev.categoria).tituloHumano}».`
                     });
                 } else if (ev.bloques && String(ev.bloques).trim() !== '' && payload.bloques) {
                     const alcEv = inferirAlcanceEvento(ev.titulo, ev.categoria, ev.cursos || 'TODOS');
                     const hayCruce = alcEv.esGeneral || alcanceNuevo.esGeneral ||
                         alcEv.cursos.some(c => alcanceNuevo.cursos.includes(c));
                     if (hayCruce) {
                         alertas.push({
                             nivel: 'warning',
                             tipo: 'bloqueo',
                             mensaje: `Ya existe un bloqueo horario ese día: «${humanizarEvento(ev.titulo, ev.categoria, alcEv).tituloHumano}» (Bloques: ${ev.bloques}).`
                         });
                     }
                 }
             });

             // Weekly & daily evaluation overload check (friendly, non-blocking)
             const diasSugeridos = [];
             if (semNuevo.esEvaluacionConTope && !alcanceNuevo.esGeneral && alcanceNuevo.cursos.length > 0 && semRango) {
                 const evalsPorCursoDia = {}; // `${curso}|${fecha}` -> [{label}]
                 const evalsPorCursoSem = {}; // `${curso}` -> [{fecha, label}]

                 const addItem = (cursoNorm, fIso, label) => {
                     const kd = `${cursoNorm}|${fIso}`;
                     if (!evalsPorCursoDia[kd]) evalsPorCursoDia[kd] = [];
                     evalsPorCursoDia[kd].push(label);
                     if (fIso >= semRango.inicio && fIso <= semRango.finViernes) {
                         if (!evalsPorCursoSem[cursoNorm]) evalsPorCursoSem[cursoNorm] = [];
                         evalsPorCursoSem[cursoNorm].push({ fecha: fIso, label });
                     }
                 };

                 todasEvals.forEach(ev => {
                     const cNorm = normalizarToken(ev.curso || '');
                     if (!alcanceNuevo.cursos.includes(cNorm)) return;
                     const fIso = parseFechaLocalCal(ev.fecha).iso;
                     addItem(cNorm, fIso, ev.asignatura || ev.tipo || 'Evaluación');
                 });

                 todosEventos.forEach(ev => {
                     if (excludeId && Number(ev.id) === excludeId) return;
                     const semEv = clasificarFamiliaSemantica(ev.categoria, ev.titulo);
                     if (!semEv.esEvaluacionConTope) return;
                     const alcEv = inferirAlcanceEvento(ev.titulo, ev.categoria, ev.cursos || 'TODOS');
                     if (alcEv.esGeneral) return;
                     const fIso = parseFechaLocalCal(ev.fecha).iso;
                     const hEv = humanizarEvento(ev.titulo, ev.categoria, alcEv);
                     alcEv.cursos.forEach(cNorm => {
                         if (alcanceNuevo.cursos.includes(cNorm)) {
                             addItem(cNorm, fIso, hEv.tituloHumano);
                         }
                     });
                 });

                 const diaNombreCorto = (iso) => {
                     const [y, m, d] = iso.split('-').map(Number);
                     const dt = new Date(Date.UTC(y, m - 1, d));
                     return dt.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', timeZone: 'UTC' }).replace('.', '');
                 };

                 const cursosConAlerta = [];
                 for (const cNorm of alcanceNuevo.cursos) {
                     const delDia = evalsPorCursoDia[`${cNorm}|${fechaIso}`] || [];
                     const deSem = evalsPorCursoSem[cNorm] || [];
                     const topeCurso = topesMap[cNorm];
                     const maxDia = topeCurso ? (parseInt(topeCurso.max_dia_escritas, 10) || 2) : ((cNorm.includes('BASICO') && parseInt(cNorm, 10) <= 6) ? 1 : 2);

                     if (delDia.length >= maxDia) {
                         cursosConAlerta.push({ curso: cNorm, nivel: 'high', countSem: deSem.length, countDia: delDia.length, items: delDia, motivo: 'dia' });
                     } else if (deSem.length >= 2) {
                         cursosConAlerta.push({ curso: cNorm, nivel: deSem.length >= 3 ? 'high' : 'warning', countSem: deSem.length, countDia: delDia.length, items: deSem, motivo: 'semana' });
                     }
                 }

                 cursosConAlerta.slice(0, 4).forEach(al => {
                     const nombreC = formatearCursoHumano(al.curso);
                     if (al.motivo === 'dia') {
                         alertas.push({
                             nivel: 'high',
                             tipo: 'tope_diario',
                             mensaje: `Ojo: ${nombreC} ya tiene ${al.countDia} ${al.countDia === 1 ? 'evaluación' : 'evaluaciones'} ese mismo día (${al.items.slice(0, 2).join(', ')}).`
                         });
                     } else {
                         const detalle = al.items.slice(0, 3).map(x => `${x.label} (${diaNombreCorto(x.fecha)})`).join(', ');
                         alertas.push({
                             nivel: al.nivel,
                             tipo: 'carga_semanal',
                             mensaje: `Ojo: el ${nombreC} ya tiene ${al.countSem} evaluaciones esta semana (${detalle}).`
                         });
                     }
                 });

                 // Suggest up to 3 lighter weekdays within ±7 days
                 const [yy, mm, dd] = fechaIso.split('-').map(Number);
                 const baseDt = new Date(Date.UTC(yy, mm - 1, dd));
                 const candidates = [];
                 for (let offset = -4; offset <= 10; offset++) {
                     if (offset === 0) continue;
                     const cd = new Date(baseDt);
                     cd.setUTCDate(baseDt.getUTCDate() + offset);
                     const wd = cd.getUTCDay();
                     if (wd === 0 || wd === 6) continue;
                     const cIso = `${cd.getUTCFullYear()}-${String(cd.getUTCMonth() + 1).padStart(2, '0')}-${String(cd.getUTCDate()).padStart(2, '0')}`;
                     if (feriadosFechas.has(cIso)) continue;
                     let cargaTotal = 0;
                     alcanceNuevo.cursos.forEach(cn => {
                         cargaTotal += (evalsPorCursoDia[`${cn}|${cIso}`] || []).length;
                     });
                     candidates.push({ fecha: cIso, carga: cargaTotal, dist: Math.abs(offset), label: diaNombreCorto(cIso) });
                 }
                 candidates.sort((a, b) => (a.carga - b.carga) || (a.dist - b.dist));
                 candidates.slice(0, 3).forEach(c => diasSugeridos.push(c));
             }

             return res.json({ result: { alertas, diasSugeridos } });
        }

        if (functionName === 'unificarEventos') {
             const idsArray = Array.isArray(args[0]) ? args[0] : [];
             const { permisos } = await obtenerPermisosCalendarioRpc();
             if (!permisos.categorias) throw new Error("Sin permisos para editar eventos.");
             if (idsArray.length < 2) throw new Error("Selecciona al menos 2 eventos.");

             const placeholders = idsArray.map(() => '?').join(',');
             const refRows = await queryAll(`SELECT id, titulo, categoria FROM eventos WHERE id IN (${placeholders})`, idsArray);
             if (refRows.length === 0) throw new Error("Evento de referencia no encontrado.");
             for (const r of refRows) {
                 if (!puedeGestionarCategoriaEvento(permisos, r.categoria)) {
                     throw new Error("Sin permisos para unificar eventos del área: " + r.categoria);
                 }
             }
             const firstRow = refRows.find(r => String(r.id) === String(idsArray[0])) || refRows[0];
             const tituloBase = firstRow.titulo;
             for (let i = 1; i < idsArray.length; i++) {
                 await run("UPDATE eventos SET titulo = ? WHERE id = ?", [tituloBase, idsArray[i]]);
             }
             auditoria.registrarAuditoria({
                 req,
                 usuario: user,
                 modulo: 'Calendario',
                 accion: 'Unificar Texto Eventos',
                 nivel: 'info',
                 descripcion: `Texto unificado a "${tituloBase}" en ${idsArray.length} eventos (IDs: ${idsArray.join(', ')})`
             });
             return res.json({ result: "Eventos unificados." });
        }

        if (functionName === 'borrarEvento') {
             const id = args[0];
             const { permisos } = await obtenerPermisosCalendarioRpc();
             const evRows = await queryAll("SELECT id, titulo, categoria FROM eventos WHERE id = ?", [id]);
             if (evRows.length === 0) throw new Error("Evento no encontrado.");
             const ev = evRows[0];
             if (!puedeGestionarCategoriaEvento(permisos, ev.categoria)) {
                 throw new Error("Sin permisos para eliminar eventos del área: " + ev.categoria);
             }
             await run("DELETE FROM eventos WHERE id = ?", [id]);

             auditoria.registrarAuditoria({
                 req,
                 usuario: user,
                 modulo: 'Calendario',
                 accion: 'Eliminar Evento Institucional',
                 nivel: 'warning',
                 entidad: 'eventos',
                 entidad_id: String(id),
                 descripcion: `Evento institucional eliminado del calendario: "${ev.titulo}" (ID: ${id}, Área: ${ev.categoria})`
             });

             return res.json({ result: "Evento eliminado." });
        }

        // ================= VISOR Y GESTIÓN DE HORARIOS =================
        if (functionName === 'getHorariosData') {
             const r = (user.rol || '').toLowerCase().trim();
             const esAdminOCoord = r.includes('admin') || r.includes('directiv') || r.includes('coordinaci');
             if (!esAdminOCoord) {
                 return res.status(403).json({ error: "Acceso denegado: El Visor de Horarios es exclusivo para Administración y Coordinación." });
             }
             const annoFiltro = (args && args[0]) ? parseInt(args[0]) : 2026;
             const data = await queryAll("SELECT * FROM horarios WHERE (anno = ? OR (anno IS NULL AND ? = 2026))", [annoFiltro, annoFiltro]);
             if (data.length === 0) {
                 return res.json({ result: [] });
             }
             const horarios = data.map(h => ({
                 'Día': h.dia,
                 'Curso': h.curso,
                 'Bloque': h.bloque ? h.bloque.toString() : '',
                 'Asignatura': h.asignatura,
                 'Profesor': h.profesor,
                 'Año': h.anno || 2026
             }));
             return res.json({ result: horarios });
        }

        if (functionName === 'actualizarRegistroMasivo') {
             const r = (user.rol || '').toLowerCase().trim();
             const esAdminOCoord = r.includes('admin') || r.includes('directiv') || r.includes('coordinaci');
             if (!esAdminOCoord) {
                 return res.status(403).json({ error: "Acceso denegado: La gestión de horarios es exclusiva para Administración y Coordinación." });
             }
             const [columna, valorActual, nuevoValor, annoParam] = args;
             const anno = annoParam ? parseInt(annoParam) : 2026;
             const colMap = { 'Profesor': 'profesor', 'Asignatura': 'asignatura', 'Curso': 'curso' };
             const colDb = colMap[columna];
             if (colDb) {
                 await run(`UPDATE horarios SET ${colDb} = ? WHERE ${colDb} = ? AND (anno = ? OR (anno IS NULL AND ? = 2026))`, [nuevoValor, valorActual, anno, anno]);
                 auditoria.registrarAuditoria({
                     req,
                     usuario: user,
                     modulo: 'Horarios',
                     accion: 'Actualización Masiva',
                     nivel: 'info',
                     descripcion: `Actualización masiva en horarios [${columna}] (${anno}): "${valorActual}" -> "${nuevoValor}"`
                 });
             }
             return res.json({ result: "Actualizado masivamente" });
        }

        if (functionName === 'actualizarRegistroUnico') {
             const r = (user.rol || '').toLowerCase().trim();
             const esAdminOCoord = r.includes('admin') || r.includes('directiv') || r.includes('coordinaci');
             if (!esAdminOCoord) {
                 return res.status(403).json({ error: "Acceso denegado: La gestión de horarios es exclusiva para Administración y Coordinación." });
             }
             const [curso, dia, bloque, columna, nuevoValor, annoParam] = args;
             const anno = annoParam ? parseInt(annoParam) : 2026;
             const colMap = { 'Profesor': 'profesor', 'Asignatura': 'asignatura', 'Curso': 'curso' };
             const colDb = colMap[columna];
             if (colDb) {
                 await run(`UPDATE horarios SET ${colDb} = ? WHERE curso = ? AND dia = ? AND bloque = ? AND (anno = ? OR (anno IS NULL AND ? = 2026))`, [nuevoValor, curso, dia, bloque, anno, anno]);
                 auditoria.registrarAuditoria({
                     req,
                     usuario: user,
                     modulo: 'Horarios',
                     accion: 'Actualización Registro Único',
                     nivel: 'info',
                     descripcion: `Modificación en horario de ${curso} (${dia}, Bloque ${bloque}, Año ${anno}): ${columna} cambiado a "${nuevoValor}"`
                 });
             }
             return res.json({ result: "Actualizado registro único" });
        }

        throw new Error(`Función no implementada: ${functionName}`);
    } catch (e) {
          console.error('[RPC ERROR]', e);
        return res.status(500).json({ error: e.message });
    }
});

module.exports = router;
