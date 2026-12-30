/**
 * Motor Oficial de Resolución y Asignación de Habilidades MINEDUC (OAH) por Plan y por OA
 * Articula los catálogos exactos de Matemática, Ciencias, Humanidades y Asignaturas Disciplinares
 * y vincula cada OA (OA 01..N) con las habilidades/OAH pertinentes según su eje y foco curricular.
 */

const { HABILIDADES_MATEMATICA_POR_NIVEL } = require('./habilidades_matematica');
const { HABILIDADES_CIENCIAS_NATURALES_POR_NIVEL, OAH_CN_7B_2M, OAH_CPC_3_4M } = require('./habilidades_ciencias');
const { HABILIDADES_HISTORIA_POR_NIVEL, OAH_EDUCACION_CIUDADANA_3_4M, OAH_FILOSOFIA_3_4M } = require('./habilidades_humanidades');
const { HABILIDADES_DISCIPLINARES_POR_CICLO } = require('./habilidades_ejes_oa');

function normTxt(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function parseNivelInfo(nivel) {
  const n = String(nivel || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (!n) return { esMedia: false, esParvularia: false, num: 0, claveNivel: '' };
  if (n.includes('PRE-KINDER') || n.includes('PREKINDER') || n === 'PK' || n.includes('NT1')) {
    return { esMedia: false, esParvularia: true, num: 0, claveNivel: 'Pre-Kinder' };
  }
  if (n.includes('KINDER') || n === 'KND' || n.includes('NT2') || n.includes('TRANSICION') || n.includes('PARVUL')) {
    return { esMedia: false, esParvularia: true, num: 0, claveNivel: 'Kinder' };
  }
  const esMedia = n.includes('MEDIO') || n.includes('MEDIA');
  let num = 0;
  if (/\bIV\b|4/.test(n) && esMedia) num = 4;
  else if (/\bIII\b|3/.test(n) && esMedia) num = 3;
  else if (/\bII\b|2/.test(n) && esMedia) num = 2;
  else if (/\bI\b|1/.test(n) && esMedia) num = 1;
  else {
    const m = n.match(/([1-8])/);
    if (m) num = parseInt(m[1], 10);
  }
  const romanos = { 1: 'I° Medio', 2: 'II° Medio', 3: 'III° Medio', 4: 'IV° Medio' };
  const claveNivel = esMedia
    ? (romanos[num] || 'I° Medio')
    : `${num || 1}° Básico`;
  return { esMedia, esParvularia: false, num, claveNivel };
}

function obtenerCicloDisciplinar(asig, esMedia, num, esParvularia = false) {
  if (esParvularia) return 'KINDER';
  if (asig === 'LENGUAJE Y COMUNICACION') return (num >= 1 && num <= 2) ? '1_2B' : '3_6B';
  if (asig === 'LENGUA Y LITERATURA') return (esMedia && num >= 3) ? '3M_4M' : '7B_2M';
  if (asig === 'LECTURA Y ESCRITURA ESPECIALIZADA' || asig === 'TALLER DE LITERATURA') return '3M_4M';
  if (asig === 'INGLES') {
    if (esMedia) return '1M_4M';
    return (num >= 1 && num <= 4) ? '1_4B' : '5_8B';
  }
  if (asig === 'EDUCACION FISICA Y SALUD') {
    if (!esMedia && num >= 1 && num <= 6) return '1_6B';
    return '7B_4M';
  }
  if (asig === 'MUSICA') {
    if (esMedia && num >= 3) return '3M_4M';
    if (!esMedia && num >= 1 && num <= 6) return '1_6B';
    return '7B_2M';
  }
  if (['ARTES VISUALES', 'TECNOLOGIA', 'ORIENTACION'].includes(asig)) {
    if (!esMedia && num >= 1 && num <= 6) return '1_6B';
    return '7B_2M';
  }
  return 'DEFAULT';
}

const ASIGNATURAS_CIENCIAS_FDHC = [
  'CIENCIAS PARA LA CIUDADANIA',
  'FISICA DIFERENCIADO',
  'QUIMICA DIFERENCIADO',
  'BIOLOGIA CELULAR Y MOLECULAR',
  'BIOLOGIA DE LOS ECOSISTEMAS'
];

const ASIGNATURAS_HISTORIA_FDHC = [
  'EDUCACION CIUDADANA',
  'COMPRENSION HISTORICA DEL PRESENTE',
  'ECONOMIA Y SOCIEDAD',
  'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES'
];

const ASIGNATURAS_FILOSOFIA_3_4M = [
  'FILOSOFIA',
  'FILOSOFIA POLITICA'
];

/**
 * Obtiene el listado base de habilidades oficiales MINEDUC (con metadatos internos si existen)
 */
function obtenerHabilidadesBaseInternas(asignaturaNorm, nivelNorm) {
  const asig = String(asignaturaNorm || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const { esMedia, esParvularia, num, claveNivel } = parseNivelInfo(nivelNorm);

  if (esParvularia) {
    const mapaParv = HABILIDADES_DISCIPLINARES_POR_CICLO[asig];
    if (mapaParv && mapaParv.KINDER) return mapaParv.KINDER;
  }

  if (asig === 'MATEMATICA') {
    return HABILIDADES_MATEMATICA_POR_NIVEL[claveNivel] || HABILIDADES_MATEMATICA_POR_NIVEL['1° Básico'];
  }
  if (asig === 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL') {
    return HABILIDADES_MATEMATICA_POR_NIVEL['III° Medio'];
  }
  if (asig === 'LIMITES, DERIVADAS E INTEGRALES') {
    return (HABILIDADES_MATEMATICA_POR_NIVEL['III° Medio'] || []).filter(h => !['OAH c', 'OAH k', 'OAH l'].includes(h.codigo));
  }
  if (asig === 'CIENCIAS NATURALES') {
    return HABILIDADES_CIENCIAS_NATURALES_POR_NIVEL[claveNivel] || HABILIDADES_CIENCIAS_NATURALES_POR_NIVEL['7° Básico'];
  }
  if (asig === 'BIOLOGIA' || asig === 'FISICA' || asig === 'QUIMICA') {
    return (esMedia && num >= 3) ? OAH_CPC_3_4M : OAH_CN_7B_2M;
  }
  if (ASIGNATURAS_CIENCIAS_FDHC.includes(asig)) {
    return OAH_CPC_3_4M;
  }
  if (asig === 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES') {
    return HABILIDADES_HISTORIA_POR_NIVEL[claveNivel] || HABILIDADES_HISTORIA_POR_NIVEL['7° Básico'];
  }
  if (ASIGNATURAS_HISTORIA_FDHC.includes(asig)) {
    return OAH_EDUCACION_CIUDADANA_3_4M;
  }
  if (ASIGNATURAS_FILOSOFIA_3_4M.includes(asig)) {
    return OAH_FILOSOFIA_3_4M;
  }

  const mapaCiclos = HABILIDADES_DISCIPLINARES_POR_CICLO[asig];
  if (mapaCiclos) {
    const ciclo = obtenerCicloDisciplinar(asig, esMedia, num, esParvularia);
    return mapaCiclos[ciclo] || Object.values(mapaCiclos)[0] || [];
  }

  return [
    { codigo: 'HAB 1', eje_habilidad: 'Comprensión y análisis', nombre: 'Análisis e interpretación de información', descripcion: 'Comprender, relacionar e interpretar conceptos, fuentes y fenómenos propios de la asignatura.' },
    { codigo: 'HAB 2', eje_habilidad: 'Aplicación y resolución', nombre: 'Aplicación y resolución de problemas', descripcion: 'Transferir conocimientos y procedimientos disciplinares a situaciones prácticas y desafíos contextualizados.' },
    { codigo: 'HAB 3', eje_habilidad: 'Comunicación y reflexión', nombre: 'Argumentación y comunicación efectiva', descripcion: 'Expresar ideas, procesos y conclusiones con claridad, respaldo y vocabulario técnico pertinente.' }
  ];
}

function limpiarHabilidadPublica(h) {
  const out = {
    codigo: h.codigo,
    eje_habilidad: h.eje_habilidad || '',
    nombre: h.nombre,
    descripcion: h.descripcion
  };
  if (Array.isArray(h.unidades_asociadas)) out.unidades_asociadas = h.unidades_asociadas;
  if (Array.isArray(h.oas_asociados)) out.oas_asociados = h.oas_asociados;
  return out;
}

/**
 * API pública: devuelve el listado oficial de habilidades MINEDUC para (asignatura, nivel)
 */
function obtenerHabilidadesOficiales(asignatura, nivel = '') {
  return obtenerHabilidadesBaseInternas(asignatura, nivel).map(limpiarHabilidadPublica);
}

// -------------------------------------------------------------
// REGLAS DE ASIGNACIÓN EXACTA DE HABILIDADES A CADA OA
// -------------------------------------------------------------

function asignarDisciplinaresPorEjeYFoco(oa, baseHabs) {
  const ejeOA = normTxt(oa.eje || oa.eje_unidad || '');
  const textoOA = normTxt(`${oa.descripcion || ''} ${(oa.indicadores || []).join(' ')}`);

  // 1. Filtrar estrictamente al eje del OA
  let candidatas = baseHabs.filter(h => {
    if (!Array.isArray(h._ejesOA) || h._ejesOA.length === 0) return true;
    return h._ejesOA.some(e => {
      const en = normTxt(e);
      return en === ejeOA || ejeOA.includes(en) || en.includes(ejeOA);
    });
  });
  if (candidatas.length === 0) candidatas = baseHabs;

  // 2. Puntuar sub-habilidades dentro del eje según palabras clave del OA
  const puntuadas = candidatas.map((h, idx) => {
    let score = 0;
    const kws = Array.isArray(h._keywords) ? h._keywords : [];
    for (const kw of kws) {
      if (textoOA.includes(normTxt(kw))) score += 3;
    }
    const tokensNombre = normTxt(h.nombre).split(/\s+/).filter(t => t.length >= 5);
    for (const t of tokensNombre) {
      if (textoOA.includes(t.slice(0, 5))) score += 1;
    }
    return { h, score, idx };
  });

  puntuadas.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  const conScore = puntuadas.filter(x => x.score > 0).slice(0, 3).map(x => x.h);
  if (conScore.length >= 1) {
    // Si solo coincidió 1 y hay más sub-habilidades en el mismo eje, añadir la segunda más afín del mismo eje si tiene relación
    if (conScore.length === 1 && candidatas.length > 1) {
      const extra = puntuadas.find(x => x.h.codigo !== conScore[0].codigo);
      if (extra) conScore.push(extra.h);
    }
    return conScore;
  }
  return candidatas.slice(0, Math.min(2, candidatas.length));
}

function asignarMatematicaAOA(oa, baseHabs) {
  const eje = normTxt(oa.eje || oa.eje_unidad || '');
  const desc = normTxt(oa.descripcion || '');
  const esDatos = eje.includes('datos') || eje.includes('probabilidad') || eje.includes('estadistica') || eje.includes('inferencia') || eje.includes('muestreo') || eje.includes('distribucion') || eje.includes('dispers');
  const esCalculo = eje.includes('funcion') || eje.includes('limite') || eje.includes('derivad') || eje.includes('integral') || eje.includes('calculo');
  const esAlgebra = eje.includes('algebra') || eje.includes('patron') || esCalculo;
  const esGeom = eje.includes('geometr');
  const esMedicion = eje.includes('medicion');
  const esNumeros = eje.includes('numero');

  const puntuadas = baseHabs.map((h, idx) => {
    const hd = normTxt(h.descripcion);
    const he = normTxt(h.eje_habilidad);
    let score = 0;

    // Coherencia estricta por eje matemático
    if (hd.includes('estadistica') || hd.includes('modelo probabilistico') || hd.includes('tablas y graficos') || hd.includes('diagramas, tablas y graficos')) {
      if (esDatos || desc.includes('grafico') || desc.includes('tabla') || desc.includes('probabilidad') || desc.includes('datos') || desc.includes('distribucion') || desc.includes('muestra') || desc.includes('hipotesis')) score += 6;
      else score -= 4;
    }
    if (hd.includes('niveles de representacion de funciones') || hd.includes('lineal o cuadraticamente') || hd.includes('lenguaje funcional')) {
      if (esAlgebra || desc.includes('funcion') || desc.includes('ecuacion') || desc.includes('sistema') || desc.includes('limite') || desc.includes('derivada') || desc.includes('integral')) score += 6;
      else score -= 3;
    }
    if (hd.includes('ecuaciones e inecuaciones') || hd.includes('lenguaje algebraico')) {
      if (esAlgebra || desc.includes('ecuacion') || desc.includes('inecuacion') || desc.includes('algebraic') || desc.includes('expresion')) score += 5;
      else if (esDatos) score -= 2;
    }
    if (hd.includes('regularidades') || hd.includes('patrones')) {
      if (esAlgebra || desc.includes('patron') || desc.includes('secuencia') || desc.includes('regularidad') || desc.includes('valor posicional') || desc.includes('multiplo') || desc.includes('sucesion') || desc.includes('convergencia')) score += 5;
    }

    // Coincidencias por acción cognitiva del OA
    if (he.includes('resolver problemas')) {
      if (desc.includes('problema') || desc.includes('resolver') || desc.includes('calcular') || desc.includes('estimar') || desc.includes('decision') || desc.includes('aplicar') || desc.includes('concavidad') || desc.includes('extremos')) score += 4;
      else if (esNumeros || esMedicion) score += 2;
      if (hd.includes('parametros') && (desc.includes('funcion') || desc.includes('modelo') || desc.includes('interes') || desc.includes('variacion') || desc.includes('rapidez') || desc.includes('distribucion') || desc.includes('intervalo'))) score += 3;
      if (hd.includes('datos esenciales') && desc.includes('problema')) score += 2;
    }
    if (he.includes('argumentar')) {
      if (desc.includes('demostrar') || desc.includes('explicar') || desc.includes('describir') || desc.includes('comprobar') || desc.includes('comparar') || desc.includes('fundamentar') || desc.includes('decision') || desc.includes('argumentar') || desc.includes('hipotesis')) score += 4;
      if ((hd.includes('teorema') || hd.includes('propiedades') || hd.includes('demostraciones') || hd.includes('conjetura')) && (esGeom || esCalculo || desc.includes('propiedad') || desc.includes('teorema') || desc.includes('mostrar que') || desc.includes('existencia') || desc.includes('continuidad'))) score += 4;
      if (hd.includes('conjetura') && (esGeom || esAlgebra || desc.includes('patron') || desc.includes('relaciones'))) score += 2;
    }
    if (he.includes('modelar')) {
      if (desc.includes('model') || desc.includes('situaciones') || desc.includes('cotidian') || desc.includes('fenomeno') || desc.includes('ecuacion') || desc.includes('funcion') || desc.includes('interes') || desc.includes('rapidez') || desc.includes('integral') || desc.includes('distribucion')) score += 4;
      if ((hd.includes('sumas, restas') || hd.includes('cuatro operaciones')) && esNumeros) score += 4;
      if (hd.includes('recta numerica y en el plano') && (esGeom || esNumeros || desc.includes('recta') || desc.includes('plano') || desc.includes('coordenada'))) score += 3;
    }
    if (he.includes('representar')) {
      if (desc.includes('represent') || desc.includes('concret') || desc.includes('pictoric') || desc.includes('simbolic') || desc.includes('grafico') || desc.includes('tabla') || desc.includes('recta') || desc.includes('diagrama') || desc.includes('construir') || desc.includes('curva') || desc.includes('composicion') || desc.includes('inversa')) score += 4;
      if (esGeom && (hd.includes('esquemas') || hd.includes('representaciones'))) score += 3;
      if (hd.includes('digital') && (desc.includes('digital') || desc.includes('software') || desc.includes('tecnolog') || esCalculo)) score += 4;
    }
    if (he.includes('digitales')) {
      if (desc.includes('digital') || desc.includes('software') || desc.includes('tecnolog') || esDatos || esCalculo || desc.includes('financie') || desc.includes('credito')) score += 3;
      else score -= 3;
    }

    return { h, score, idx };
  });

  puntuadas.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  const seleccion = [];
  const ejesUsados = new Set();

  // Seleccionar primero las mejores habilidades de distintos ejes pertinentes (score > 0)
  for (const item of puntuadas) {
    if (item.score <= 0) continue;
    if (!ejesUsados.has(item.h.eje_habilidad) && seleccion.length < 3) {
      seleccion.push(item.h);
      ejesUsados.add(item.h.eje_habilidad);
    }
  }
  // Completar hasta 3-4 con las siguientes de mayor puntaje positivo
  for (const item of puntuadas) {
    if (seleccion.length >= 4) break;
    if (item.score >= 3 && !seleccion.some(s => s.codigo === item.h.codigo)) {
      seleccion.push(item.h);
    }
  }
  if (seleccion.length < 2) {
    for (const item of puntuadas) {
      if (seleccion.length >= 2) break;
      if (!seleccion.some(s => s.codigo === item.h.codigo)) seleccion.push(item.h);
    }
  }
  return seleccion.sort((a, b) => a.codigo.localeCompare(b.codigo));
}

function asignarCienciasAOA(oa, baseHabs) {
  const eje = normTxt(oa.eje || oa.eje_unidad || '');
  const desc = normTxt(oa.descripcion || '');

  const puntuadas = baseHabs.map((h, idx) => {
    const hd = normTxt(h.descripcion);
    const he = normTxt(h.eje_habilidad);
    let score = 1;

    const esExp = desc.includes('experimental') || desc.includes('experiment') || desc.includes('medir') || desc.includes('pruebas') || desc.includes('evidencia experimental') || desc.includes('demostrar') || desc.includes('investigar experimentalmente');
    const esDoc = desc.includes('diversas fuentes') || desc.includes('investigar en') || desc.includes('controversia') || desc.includes('teoria') || desc.includes('evolucion') || desc.includes('histor');
    const esMod = desc.includes('modelo') || desc.includes('representar') || desc.includes('esquema') || desc.includes('sistema') || desc.includes('ciclo') || desc.includes('estructura') || desc.includes('relaciones');
    const esSaludAmb = desc.includes('salud') || desc.includes('autocuidado') || desc.includes('prevencion') || desc.includes('impacto') || desc.includes('sustentab') || desc.includes('ambiental') || desc.includes('riesgo') || desc.includes('medidas') || desc.includes('proyecto') || desc.includes('tecnolog') || eje.includes('salud') || eje.includes('seguridad') || eje.includes('ambiente') || eje.includes('tecnologia');

    if (he.includes('observar') || hd.includes('formular preguntas') || hd.includes('explorar y observar')) {
      if (desc.includes('observar') || desc.includes('describir') || desc.includes('identificar') || desc.includes('reconocer') || desc.includes('clasificar') || desc.includes('explorar') || esExp) score += 4;
    }
    if (hd.includes('investigacion experimental') || hd.includes('experimentales') || hd.includes('instrumentos') || hd.includes('medir y registrar')) {
      if (esExp || desc.includes('propiedades') || desc.includes('fuerza') || desc.includes('temperatura') || desc.includes('mezcla') || desc.includes('disolucion') || desc.includes('reaccion')) score += 5;
      else if (esDoc && !esExp) score -= 1;
    }
    if (hd.includes('no experimental') || hd.includes('documental') || hd.includes('diversas fuentes')) {
      if (esDoc || esSaludAmb || desc.includes('explicar')) score += 5;
    }
    if (hd.includes('modelo') || hd.includes('tablas, graficos') || hd.includes('partes de un sistema') || hd.includes('patrones, tendencias')) {
      if (esMod || desc.includes('analizar') || desc.includes('comparar') || desc.includes('explicar')) score += 5;
    }
    if (he.includes('evaluar') || hd.includes('implicancias') || hd.includes('fortalezas') || hd.includes('mejoras') || hd.includes('proyectos') || hd.includes('soluciones')) {
      if (esSaludAmb || desc.includes('evaluar') || desc.includes('proponer') || desc.includes('disenar')) score += 6;
    }
    if (he.includes('comunicar') || hd.includes('comunicar') || hd.includes('argumentos cientificos') || hd.includes('discutir')) {
      if (desc.includes('explicar') || desc.includes('comunicar') || desc.includes('argumentar') || desc.includes('proponer') || desc.includes('describir')) score += 3;
    }

    return { h, score, idx };
  });

  puntuadas.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  const maxItems = baseHabs.length <= 6 ? 3 : 4;
  const seleccion = [];
  const ejesUsados = new Set();

  for (const item of puntuadas) {
    if (seleccion.length >= maxItems) break;
    if (!ejesUsados.has(item.h.eje_habilidad)) {
      seleccion.push(item.h);
      ejesUsados.add(item.h.eje_habilidad);
    }
  }
  for (const item of puntuadas) {
    if (seleccion.length >= Math.min(3, baseHabs.length)) break;
    if (!seleccion.some(s => s.codigo === item.h.codigo)) seleccion.push(item.h);
  }
  return seleccion.sort((a, b) => a.codigo.localeCompare(b.codigo));
}

function asignarHistoriaAOA(oa, baseHabs) {
  const eje = normTxt(oa.eje || oa.eje_unidad || '');
  const desc = normTxt(oa.descripcion || '');
  const esGeografia = eje.includes('geograf');
  const esCiudadana = eje.includes('ciudadan');
  const esHistoria = !esGeografia && !esCiudadana;

  const tieneMapaEspacio = desc.includes('mapa') || desc.includes('ubic') || desc.includes('espacio') || desc.includes('territori') || desc.includes('geograf') || desc.includes('region') || desc.includes('paisaje') || desc.includes('ambiente') || desc.includes('ruta');
  const tieneTiempo = desc.includes('tiempo') || desc.includes('secuenci') || desc.includes('periodo') || desc.includes('siglo') || desc.includes('proceso') || desc.includes('cambio') || desc.includes('continuidad') || desc.includes('crisis') || desc.includes('guerra') || desc.includes('revolucion') || desc.includes('civilizacion') || desc.includes('colonia');

  const puntuadas = baseHabs.map((h, idx) => {
    const hd = normTxt(h.descripcion);
    const he = normTxt(h.eje_habilidad);
    let score = 0;

    const esHabTemporal = hd.includes('cronologic') || hd.includes('tiempo') || hd.includes('periodizaciones') || hd.includes('continuidad y cambio') || hd.includes('continuidad y de cambio') || hd.includes('continuidades y cambios') || hd.includes('duraciones');
    const esHabEspacial = hd.includes('mapamundis') || hd.includes('orientarse en el espacio') || hd.includes('geografic') || hd.includes('planos, mapas') || hd.includes('distribucion espacial');
    const esHabMulticausal = hd.includes('multicausal') || hd.includes('historiografic');

    if (esGeografia) {
      if (esHabTemporal || hd.includes('historiografic')) return { h, score: -10, idx };
      if (esHabEspacial) score += 8;
    } else if (esCiudadana) {
      if (esHabTemporal && !tieneTiempo) return { h, score: -10, idx };
      if (esHabEspacial && !tieneMapaEspacio) return { h, score: -10, idx };
      if (he.includes('critico') || he.includes('comunicacion')) score += 6;
      if (hd.includes('soluciones') || hd.includes('puntos de vista') || hd.includes('opiniones') || hd.includes('conversaciones') || hd.includes('debates')) score += 4;
    } else if (esHistoria) {
      if (esHabEspacial && !tieneMapaEspacio) return { h, score: -5, idx };
      if (esHabTemporal) score += 6;
      if (esHabEspacial && tieneMapaEspacio) score += 5;
      if (esHabMulticausal) score += 5;
    }

    if (he.includes('fuentes')) {
      score += 4;
      if (hd.includes('investigar') && (desc.includes('investigar') || desc.includes('indagar') || desc.includes('proyecto'))) score += 3;
      if (hd.includes('contrastar') || hd.includes('comparar')) {
        if (desc.includes('comparar') || desc.includes('contrastar') || desc.includes('analizar') || desc.includes('visiones')) score += 3;
      }
    }
    if (he.includes('critico')) {
      score += 3;
      if (desc.includes('evaluar') || desc.includes('analizar') || desc.includes('explicar') || desc.includes('opinion') || desc.includes('derecho') || desc.includes('importancia')) score += 2;
    }
    if (he.includes('comunicacion')) {
      score += 2;
      if (desc.includes('explicar') || desc.includes('argumentar') || desc.includes('describir') || desc.includes('exponer') || desc.includes('participar') || desc.includes('dialog')) score += 2;
    }

    return { h, score, idx };
  });

  puntuadas.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  const validas = puntuadas.filter(x => x.score > 0);
  const seleccion = [];
  const ejesUsados = new Set();

  for (const item of validas) {
    if (seleccion.length >= 4) break;
    if (!ejesUsados.has(item.h.eje_habilidad)) {
      seleccion.push(item.h);
      ejesUsados.add(item.h.eje_habilidad);
    }
  }
  for (const item of validas) {
    if (seleccion.length >= 4) break;
    if (item.score >= 6 && !seleccion.some(s => s.codigo === item.h.codigo)) {
      seleccion.push(item.h);
    }
  }
  return (seleccion.length > 0 ? seleccion : baseHabs.slice(0, 3)).sort((a, b) => a.codigo.localeCompare(b.codigo));
}

function asignarEdCiudadanaOFilosofiaAOA(oa, baseHabs, asig) {
  const desc = normTxt(`${oa.eje || ''} ${oa.descripcion || ''}`);
  if (ASIGNATURAS_FILOSOFIA_3_4M.includes(asig)) {
    const sel = [];
    if (desc.includes('pregunt') || desc.includes('filosof') || desc.includes('sentido') || desc.includes('existencia') || desc.includes('realidad') || desc.includes('verdad') || desc.includes('conocimiento') || desc.includes('poder') || desc.includes('naturaleza') || desc.includes('origen')) sel.push(baseHabs[0]);
    if (desc.includes('analizar') || desc.includes('fundamentar') || desc.includes('texto') || desc.includes('metodo') || desc.includes('supuesto') || desc.includes('concepto') || desc.includes('teoria') || desc.includes('ciencia') || desc.includes('tradicion') || desc.includes('legitimidad') || desc.includes('soberania') || desc.includes('estado')) sel.push(baseHabs[1]);
    if (desc.includes('dialog') || desc.includes('debat') || desc.includes('argument') || desc.includes('diversidad') || desc.includes('controversi') || desc.includes('politica') || desc.includes('etica') || desc.includes('moral') || desc.includes('justicia') || desc.includes('libertad') || desc.includes('igualdad') || desc.includes('ciudadan')) sel.push(baseHabs[2]);
    if (desc.includes('evaluar') || desc.includes('formular') || desc.includes('personal') || desc.includes('perspectiva') || desc.includes('impacto') || desc.includes('contemporane') || desc.includes('posicion') || desc.includes('proponer') || desc.includes('institucion') || desc.includes('desigualdad')) sel.push(baseHabs[3]);
    if (sel.length < 2) {
      for (const h of baseHabs) {
        if (sel.length >= 2) break;
        if (!sel.includes(h)) sel.push(h);
      }
    }
    return sel.slice(0, 3);
  }

  // EDUCACION CIUDADANA Y ELECTIVOS HISTORIA/CS. SOCIALES 3°-4°M (OAH a..g)
  const puntuadas = baseHabs.map((h, idx) => {
    const hd = normTxt(h.descripcion);
    let score = 1;
    if (h.codigo === 'OAH a' && (desc.includes('investigar') || desc.includes('indagar') || desc.includes('proyecto') || desc.includes('territorio') || desc.includes('datos') || desc.includes('levantamiento') || desc.includes('cartograf') || desc.includes('indicadores') || desc.includes('reciente'))) score += 5;
    if (h.codigo === 'OAH b' && (desc.includes('relacion') || desc.includes('territorio') || desc.includes('econom') || desc.includes('global') || desc.includes('ambiental') || desc.includes('multidimensional') || desc.includes('estado') || desc.includes('mercado') || desc.includes('macroeconom') || desc.includes('cambio') || desc.includes('continuidad') || desc.includes('espacial') || desc.includes('escala') || desc.includes('paisaje'))) score += 5;
    if (h.codigo === 'OAH c' && (desc.includes('argument') || desc.includes('fundament') || desc.includes('proponer') || desc.includes('fuentes') || desc.includes('evaluar') || desc.includes('explicar') || desc.includes('politicas') || desc.includes('decision'))) score += 4;
    if (h.codigo === 'OAH d' && (desc.includes('medios') || desc.includes('perspectiva') || desc.includes('pluralismo') || desc.includes('informacion') || desc.includes('discurso') || desc.includes('analisis') || desc.includes('historiograf') || desc.includes('interpretacion') || desc.includes('memoria') || desc.includes('visiones') || desc.includes('modelo'))) score += 5;
    if (h.codigo === 'OAH e' && (desc.includes('participa') || desc.includes('dialog') || desc.includes('democrac') || desc.includes('acuerdo') || desc.includes('convivencia') || desc.includes('sujeto') || desc.includes('actor') || desc.includes('debat') || desc.includes('controversia'))) score += 4;
    if (h.codigo === 'OAH f' && (desc.includes('derechos') || desc.includes('justicia') || desc.includes('etica') || desc.includes('corrupcion') || desc.includes('igualdad') || desc.includes('inclusion') || desc.includes('bien comun') || desc.includes('socioambiental') || desc.includes('sustentab') || desc.includes('desigualdad') || desc.includes('riesgo') || desc.includes('impacto'))) score += 6;
    if (h.codigo === 'OAH g' && (desc.includes('proponer') || desc.includes('comunicar') || desc.includes('explicar') || desc.includes('disenar') || desc.includes('campana') || desc.includes('participacion') || desc.includes('planificacion') || desc.includes('mitigacion') || desc.includes('solucion'))) score += 4;
    if (hd && score === 1) score += 0;
    return { h, score, idx };
  });

  puntuadas.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  return puntuadas.slice(0, 3).map(x => x.h).sort((a, b) => a.codigo.localeCompare(b.codigo));
}

function asignarHabilidadesBaseAOA(oa, baseHabs, asigNorm) {
  const asig = String(asigNorm || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (['MATEMATICA', 'LIMITES, DERIVADAS E INTEGRALES', 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL'].includes(asig)) {
    return asignarMatematicaAOA(oa, baseHabs);
  }
  if (['CIENCIAS NATURALES', 'BIOLOGIA', 'FISICA', 'QUIMICA', ...ASIGNATURAS_CIENCIAS_FDHC].includes(asig)) {
    return asignarCienciasAOA(oa, baseHabs);
  }
  if (asig === 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES') return asignarHistoriaAOA(oa, baseHabs);
  if (ASIGNATURAS_HISTORIA_FDHC.includes(asig) || ASIGNATURAS_FILOSOFIA_3_4M.includes(asig)) {
    return asignarEdCiudadanaOFilosofiaAOA(oa, baseHabs, asig);
  }
  return asignarDisciplinaresPorEjeYFoco(oa, baseHabs);
}

/**
 * Vincula bidireccionalmente todas las habilidades oficiales de un plan (nivel, asignatura)
 * con cada uno de sus OAs, garantizando:
 * 1) Que cada OA tenga asignadas únicamente sus habilidades/OAH pertinentes (2 a 5 por OA).
 * 2) Que el 100% de las habilidades oficiales del curso estén vinculadas al menos a los OAs más pertinentes de su eje.
 * 3) Que el listado del plan incluya `unidades_asociadas` y `oas_asociados` calculados desde los OAs reales.
 */
function vincularHabilidadesPlanYOAs(asignaturaNorm, nivelNorm, objetivos = []) {
  const baseHabs = obtenerHabilidadesBaseInternas(asignaturaNorm, nivelNorm);
  const asig = String(asignaturaNorm || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  // Mapa por código OA para que un mismo OA repetido en 2 unidades mantenga exactamente las mismas habilidades
  const habsPorCodigoOA = new Map();
  for (const oa of objetivos) {
    if (!habsPorCodigoOA.has(oa.codigo)) {
      const mLetra = String(oa.codigo || '').trim().match(/^OAH?\s+([a-z])$/i);
      if (mLetra) {
        const codExacto = `OAH ${mLetra[1].toLowerCase()}`;
        const matchExacto = baseHabs.find(h => h.codigo.toLowerCase() === codExacto.toLowerCase());
        if (matchExacto) {
          habsPorCodigoOA.set(oa.codigo, [matchExacto.codigo]);
          continue;
        }
      }
      const asignadas = asignarHabilidadesBaseAOA(oa, baseHabs, asig);
      habsPorCodigoOA.set(oa.codigo, asignadas.map(h => h.codigo));
    }
  }

  // Verificar que ninguna habilidad oficial del curso quede huérfana (0 OAs asignados)
  const usoPorHab = new Map(baseHabs.map(h => [h.codigo, 0]));
  for (const cods of habsPorCodigoOA.values()) {
    for (const c of cods) usoPorHab.set(c, (usoPorHab.get(c) || 0) + 1);
  }

  const oasUnicos = [];
  const vistosOA = new Set();
  for (const oa of objetivos) {
    if (!vistosOA.has(oa.codigo)) {
      vistosOA.add(oa.codigo);
      oasUnicos.push(oa);
    }
  }

  for (const h of baseHabs) {
    if ((usoPorHab.get(h.codigo) || 0) > 0 || oasUnicos.length === 0) continue;

    // Buscar los OAs más compatibles por eje y descripción para vincular esta habilidad del curso
    const candidatos = oasUnicos.map((oa, idx) => {
      let afinidad = 0;
      const ejeOA = normTxt(oa.eje || oa.eje_unidad || '');
      const descOA = normTxt(oa.descripcion || '');
      const hd = normTxt(h.descripcion);
      const he = normTxt(h.eje_habilidad);

      if (Array.isArray(h._ejesOA) && h._ejesOA.length > 0) {
        if (h._ejesOA.some(e => ejeOA.includes(normTxt(e)) || normTxt(e).includes(ejeOA))) afinidad += 10;
        else afinidad -= 10;
      }
      if (asig === 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES') {
        const esEsp = hd.includes('geografic') || hd.includes('espacio') || hd.includes('mapas');
        const esTemp = hd.includes('cronologic') || hd.includes('tiempo') || hd.includes('continuidad') || hd.includes('multicausal') || hd.includes('historiografic');
        if (esEsp && ejeOA.includes('geograf')) afinidad += 8;
        if (esEsp && !ejeOA.includes('geograf')) afinidad -= 6;
        if (esTemp && ejeOA.includes('historia')) afinidad += 8;
        if (esTemp && !ejeOA.includes('historia')) afinidad -= 6;
      }
      if (asig === 'MATEMATICA') {
        if ((hd.includes('tablas y graficos') || hd.includes('estadistica') || hd.includes('probabil')) && (ejeOA.includes('datos') || ejeOA.includes('probabil') || ejeOA.includes('estadistica'))) afinidad += 8;
        if (he.includes('digitales') && (ejeOA.includes('datos') || ejeOA.includes('estadistica') || descOA.includes('modelo') || descOA.includes('decision'))) afinidad += 5;
      }
      const palabras = hd.split(/[^a-z0-9]+/).filter(w => w.length >= 6);
      for (const w of palabras) {
        if (descOA.includes(w.slice(0, 6))) afinidad += 2;
      }
      // Preferir OAs con menos habilidades cargadas para mantener equilibrio (1 a 6 máx por OA)
      const actuales = (habsPorCodigoOA.get(oa.codigo) || []).length;
      afinidad -= actuales * 3.5;
      return { oa, afinidad, idx };
    });

    candidatos.sort((a, b) => (b.afinidad - a.afinidad) || (a.idx - b.idx));
    const cantVincular = oasUnicos.length <= 8 ? 1 : 2;
    const elegidos = candidatos.filter(c => c.afinidad > -20).slice(0, Math.min(cantVincular, candidatos.length));
    for (const el of (elegidos.length ? elegidos : [candidatos[0]])) {
      const lista = habsPorCodigoOA.get(el.oa.codigo) || [];
      if (!lista.includes(h.codigo)) {
        lista.push(h.codigo);
        habsPorCodigoOA.set(el.oa.codigo, lista);
      }
    }
  }

  const mapaBase = new Map(baseHabs.map(h => [h.codigo, h]));
  const oasPorHab = new Map(baseHabs.map(h => [h.codigo, new Set()]));
  const unidadesPorHab = new Map(baseHabs.map(h => [h.codigo, new Set()]));

  const objetivosEnriquecidos = objetivos.map(oa => {
    const rawU = oa.unidad !== undefined && oa.unidad !== null ? String(oa.unidad).trim() : String(oa.unidad_sugerida || '1');
    const mNum = rawU.match(/(\d+)/);
    const uNorm = `Unidad ${mNum ? parseInt(mNum[1], 10) : 1}`;
    const codigosHab = (habsPorCodigoOA.get(oa.codigo) || []).slice().sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const habsOA = codigosHab
      .map(c => mapaBase.get(c))
      .filter(Boolean)
      .map(h => limpiarHabilidadPublica(h));

    for (const c of codigosHab) {
      if (oasPorHab.has(c)) oasPorHab.get(c).add(oa.codigo);
      if (unidadesPorHab.has(c)) unidadesPorHab.get(c).add(uNorm);
    }

    return {
      ...oa,
      habilidades: habsOA
    };
  });

  const habilidadesPlan = baseHabs.map(h => ({
    ...limpiarHabilidadPublica(h),
    unidades_asociadas: Array.from(unidadesPorHab.get(h.codigo) || []).sort(),
    oas_asociados: Array.from(oasPorHab.get(h.codigo) || []).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  }));

  return {
    habilidadesPlan,
    objetivosEnriquecidos
  };
}

module.exports = {
  obtenerHabilidadesOficiales,
  vincularHabilidadesPlanYOAs
};
