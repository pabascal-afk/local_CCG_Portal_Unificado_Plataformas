/**
 * Servicio de Semilla y Gestión de Planes y Programas MINEDUC
 * Bases Curriculares y Programas de Estudio Oficiales MINEDUC
 * Incluye distribución por Unidades Oficiales (1 a 4 con nombre oficial),
 * todos los OAs (Basales y Complementarios), Habilidades e Indicadores de Evaluación.
 */

const path = require('path');
const xlsx = require('xlsx');

const CURRICULO_SEED_VERSION = '2026.20-PLAN-PROPIO-KINDER-SEMESTRAL';

const {
  obtenerHabilidadesOficiales: obtenerHabilidadesMapper,
  vincularHabilidadesPlanYOAs
} = require('./curriculo_data/habilidades_mapper');

function extraerArregloCurriculo(mod, propName) {
  if (Array.isArray(mod)) return mod;
  if (mod && Array.isArray(mod[propName])) return mod[propName];
  return [];
}

// Importación de catálogos curriculares oficiales por área (Formación General + Diferenciada HC)
const LENGUAJE_CURRICULO = extraerArregloCurriculo(require('./curriculo_data/lenguaje'), 'LENGUAJE_CURRICULO');
const MATEMATICA_CURRICULO = extraerArregloCurriculo(require('./curriculo_data/matematica'), 'MATEMATICA_CURRICULO');
const CIENCIAS_CURRICULO = extraerArregloCurriculo(require('./curriculo_data/ciencias'), 'CIENCIAS_CURRICULO');
const HISTORIA_CURRICULO = extraerArregloCurriculo(require('./curriculo_data/historia'), 'HISTORIA_CURRICULO');
const INGLES_CURRICULO = extraerArregloCurriculo(require('./curriculo_data/ingles'), 'INGLES_CURRICULO');
const ESPECIALIDADES_CURRICULO = extraerArregloCurriculo(require('./curriculo_data/especialidades'), 'ESPECIALIDADES_CURRICULO');
const DIFERENCIADOS_MAT_CIEN = extraerArregloCurriculo(require('./curriculo_data/diferenciados_mat_cien'), 'DIFERENCIADOS_MAT_CIEN');
const DIFERENCIADOS_HUM_ARTES = extraerArregloCurriculo(require('./curriculo_data/diferenciados_hum_artes'), 'DIFERENCIADOS_HUM_ARTES');
const parvulariaMod = require('./curriculo_data/educacion_parvularia');
const EDUCACION_PARVULARIA_CURRICULO = extraerArregloCurriculo(parvulariaMod, 'EDUCACION_PARVULARIA_CURRICULO');
const OATS_TRANSVERSALES_BCEP_KINDER = Array.isArray(parvulariaMod.OATS_TRANSVERSALES_BCEP_KINDER) ? parvulariaMod.OATS_TRANSVERSALES_BCEP_KINDER : [];
const PLANES_PROPIOS_INSTITUCIONALES = extraerArregloCurriculo(require('./curriculo_data/planes_propios_institucionales'), 'PLANES_PROPIOS_INSTITUCIONALES');

// -------------------------------------------------------------
// HABILIDADES OFICIALES MINEDUC POR ASIGNATURA, NIVEL Y OA
// Catálogo completo modular en ./curriculo_data/habilidades_*.js
// -------------------------------------------------------------
function obtenerHabilidadesOficiales(asignatura, nivel = '') {
  const nivNorm = nivel ? normalizarNivel(nivel) : '';
  const asigNorm = normalizarNombreAsignatura(asignatura, nivNorm);
  return obtenerHabilidadesMapper(asigNorm, nivNorm);
}

const HABILIDADES_POR_ASIGNATURA = {
  'LENGUAJE Y COMUNICACION': obtenerHabilidadesMapper('LENGUAJE Y COMUNICACION', '4° Básico'),
  'LENGUA Y LITERATURA': obtenerHabilidadesMapper('LENGUA Y LITERATURA', '8° Básico'),
  'LECTURA Y ESCRITURA ESPECIALIZADA': obtenerHabilidadesMapper('LECTURA Y ESCRITURA ESPECIALIZADA', 'III° Medio'),
  'TALLER DE LITERATURA': obtenerHabilidadesMapper('TALLER DE LITERATURA', 'III° Medio'),
  'MATEMATICA': obtenerHabilidadesMapper('MATEMATICA', '6° Básico'),
  'LIMITES, DERIVADAS E INTEGRALES': obtenerHabilidadesMapper('LIMITES, DERIVADAS E INTEGRALES', 'III° Medio'),
  'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL': obtenerHabilidadesMapper('PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL', 'III° Medio'),
  'CIENCIAS NATURALES': obtenerHabilidadesMapper('CIENCIAS NATURALES', '4° Básico'),
  'BIOLOGIA': obtenerHabilidadesMapper('BIOLOGIA', 'I° Medio'),
  'FISICA': obtenerHabilidadesMapper('FISICA', 'I° Medio'),
  'QUIMICA': obtenerHabilidadesMapper('QUIMICA', 'I° Medio'),
  'CIENCIAS PARA LA CIUDADANIA': obtenerHabilidadesMapper('CIENCIAS PARA LA CIUDADANIA', 'III° Medio'),
  'FISICA DIFERENCIADO': obtenerHabilidadesMapper('FISICA DIFERENCIADO', 'III° Medio'),
  'QUIMICA DIFERENCIADO': obtenerHabilidadesMapper('QUIMICA DIFERENCIADO', 'III° Medio'),
  'BIOLOGIA CELULAR Y MOLECULAR': obtenerHabilidadesMapper('BIOLOGIA CELULAR Y MOLECULAR', 'III° Medio'),
  'BIOLOGIA DE LOS ECOSISTEMAS': obtenerHabilidadesMapper('BIOLOGIA DE LOS ECOSISTEMAS', 'III° Medio'),
  'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES': obtenerHabilidadesMapper('HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES', '8° Básico'),
  'HISTORIA Y GEOGRAFIA': obtenerHabilidadesMapper('HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES', '8° Básico'),
  'EDUCACION CIUDADANA': obtenerHabilidadesMapper('EDUCACION CIUDADANA', 'III° Medio'),
  'COMPRENSION HISTORICA DEL PRESENTE': obtenerHabilidadesMapper('COMPRENSION HISTORICA DEL PRESENTE', 'III° Medio'),
  'ECONOMIA Y SOCIEDAD': obtenerHabilidadesMapper('ECONOMIA Y SOCIEDAD', 'III° Medio'),
  'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES': obtenerHabilidadesMapper('GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES', 'III° Medio'),
  'INGLES': obtenerHabilidadesMapper('INGLES', '6° Básico'),
  'FILOSOFIA': obtenerHabilidadesMapper('FILOSOFIA', 'III° Medio'),
  'FILOSOFIA POLITICA': obtenerHabilidadesMapper('FILOSOFIA POLITICA', 'III° Medio'),
  'ARTES VISUALES': obtenerHabilidadesMapper('ARTES VISUALES', '7° Básico'),
  'MUSICA': obtenerHabilidadesMapper('MUSICA', '7° Básico'),
  'EDUCACION FISICA Y SALUD': obtenerHabilidadesMapper('EDUCACION FISICA Y SALUD', '7° Básico'),
  'EDUCACION FISICA': obtenerHabilidadesMapper('EDUCACION FISICA Y SALUD', '7° Básico'),
  'TECNOLOGIA': obtenerHabilidadesMapper('TECNOLOGIA', '7° Básico'),
  'ORIENTACION': obtenerHabilidadesMapper('ORIENTACION', '7° Básico'),
  'DESARROLLO PERSONAL Y SOCIAL': obtenerHabilidadesMapper('DESARROLLO PERSONAL Y SOCIAL', 'Kinder'),
  'IDENTIDAD Y AUTONOMIA': obtenerHabilidadesMapper('IDENTIDAD Y AUTONOMIA', 'Kinder'),
  'CONVIVENCIA Y CIUDADANIA': obtenerHabilidadesMapper('CONVIVENCIA Y CIUDADANIA', 'Kinder'),
  'CORPORALIDAD Y MOVIMIENTO': obtenerHabilidadesMapper('CORPORALIDAD Y MOVIMIENTO', 'Kinder'),
  'LENGUAJE VERBAL': obtenerHabilidadesMapper('LENGUAJE VERBAL', 'Kinder'),
  'LENGUAJES ARTISTICOS': obtenerHabilidadesMapper('LENGUAJES ARTISTICOS', 'Kinder'),
  'EXPLORACION DEL ENTORNO NATURAL': obtenerHabilidadesMapper('EXPLORACION DEL ENTORNO NATURAL', 'Kinder'),
  'COMPRENSION DEL ENTORNO SOCIOCULTURAL': obtenerHabilidadesMapper('COMPRENSION DEL ENTORNO SOCIOCULTURAL', 'Kinder'),
  'EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL': obtenerHabilidadesMapper('EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL', 'Kinder'),
  'PENSAMIENTO MATEMATICO': obtenerHabilidadesMapper('PENSAMIENTO MATEMATICO', 'Kinder')
};

const HABILIDADES_POR_CICLO = HABILIDADES_POR_ASIGNATURA;

// -------------------------------------------------------------
// ACTITUDES TRANSVERSALES MINEDUC (OATs)
// -------------------------------------------------------------
const ACTITUDES_GENERALES_MINEDUC = [
  "Demostrar curiosidad, interés y rigor intelectual en el trabajo escolar.",
  "Manifestar disposición al trabajo colaborativo, respetando las opiniones y aportes ajenos.",
  "Valorar la perseverancia y el esfuerzo personal en la superación de desafíos pedagógicos.",
  "Demostrar empatía, solidaridad y compromiso con el bienestar de la comunidad escolar y el cuidado del entorno.",
  "Actuar con honestidad y rigurosidad en el uso de la información y en la presentación de resultados.",
  "Reconocer y valorar la diversidad humana, cultural y social como fuente de enriquecimiento personal y colectivo."
];

function obtenerCatalogoMineducCompleto() {
  delete require.cache[require.resolve('./curriculo_data/lenguaje')];
  delete require.cache[require.resolve('./curriculo_data/matematica')];
  delete require.cache[require.resolve('./curriculo_data/ciencias')];
  delete require.cache[require.resolve('./curriculo_data/historia')];
  delete require.cache[require.resolve('./curriculo_data/ingles')];
  delete require.cache[require.resolve('./curriculo_data/especialidades')];
  delete require.cache[require.resolve('./curriculo_data/diferenciados_mat_cien')];
  delete require.cache[require.resolve('./curriculo_data/diferenciados_hum_artes')];
  delete require.cache[require.resolve('./curriculo_data/educacion_parvularia')];
  delete require.cache[require.resolve('./curriculo_data/planes_propios_institucionales')];

  const L = extraerArregloCurriculo(require('./curriculo_data/lenguaje'), 'LENGUAJE_CURRICULO');
  const M = extraerArregloCurriculo(require('./curriculo_data/matematica'), 'MATEMATICA_CURRICULO');
  const C = extraerArregloCurriculo(require('./curriculo_data/ciencias'), 'CIENCIAS_CURRICULO');
  const H = extraerArregloCurriculo(require('./curriculo_data/historia'), 'HISTORIA_CURRICULO');
  const I = extraerArregloCurriculo(require('./curriculo_data/ingles'), 'INGLES_CURRICULO');
  const E = extraerArregloCurriculo(require('./curriculo_data/especialidades'), 'ESPECIALIDADES_CURRICULO');
  const DMC = extraerArregloCurriculo(require('./curriculo_data/diferenciados_mat_cien'), 'DIFERENCIADOS_MAT_CIEN');
  const DHA = extraerArregloCurriculo(require('./curriculo_data/diferenciados_hum_artes'), 'DIFERENCIADOS_HUM_ARTES');
  const EP = extraerArregloCurriculo(require('./curriculo_data/educacion_parvularia'), 'EDUCACION_PARVULARIA_CURRICULO');
  const PPI = extraerArregloCurriculo(require('./curriculo_data/planes_propios_institucionales'), 'PLANES_PROPIOS_INSTITUCIONALES');

  return [...EP, ...L, ...M, ...C, ...H, ...I, ...E, ...DMC, ...DHA, ...PPI];
}

// Catálogo inicial exportado
const CATALOGO_MINEDUC_COMPLETO = [
  ...EDUCACION_PARVULARIA_CURRICULO,
  ...LENGUAJE_CURRICULO,
  ...MATEMATICA_CURRICULO,
  ...CIENCIAS_CURRICULO,
  ...HISTORIA_CURRICULO,
  ...INGLES_CURRICULO,
  ...ESPECIALIDADES_CURRICULO,
  ...DIFERENCIADOS_MAT_CIEN,
  ...DIFERENCIADOS_HUM_ARTES,
  ...PLANES_PROPIOS_INSTITUCIONALES
];

function esNivelParvularia(nivelOCurso) {
  if (!nivelOCurso) return false;
  const c = String(nivelOCurso).trim().toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, ' ');
  return c.includes('KINDER') || c === 'PK' || c === 'KND' || /\bNT\s*[12]\b/.test(c) || c.includes('PARVUL') || c.includes('TRANSICION');
}

/**
 * Normaliza niveles educativos al formato canónico de la plataforma (ej: 'KINDER A' -> 'Kinder', '6° BASICO' -> '6° Básico', '2° medio' -> 'II° Medio')
 */
function normalizarNivel(nivel) {
  if (!nivel) return '';
  const clean = String(nivel).trim().toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, ' ');
  if (clean.includes('PRE-KINDER') || clean.includes('PREKINDER') || clean.includes('PRE KINDER') || clean === 'PK' || /\bNT\s*1\b/.test(clean) || clean.includes('PRIMER NIVEL DE TRANSICION')) {
    return 'Pre-Kinder';
  }
  if (clean.includes('KINDER') || clean === 'KND' || /\bNT\s*2\b/.test(clean) || clean.includes('SEGUNDO NIVEL DE TRANSICION') || clean.includes('NIVEL TRANSICION')) {
    return 'Kinder';
  }
  if (/^GRUPO\s*\d+/.test(clean) || clean.includes('DIFERENCIADO') || clean.includes('ELECTIVO')) {
    return 'III° Medio';
  }
  const mBas = clean.match(/^([1-8])\s*(?:°|º|RO|DO|TO|MO|VO|ERO|NDO)?\s*BASICO(?:\s+[A-F])?$/);
  if (mBas) return `${mBas[1]}° Básico`;

  const mMedRom = clean.match(/^(I|II|III|IV)\s*(?:°|º)?\s*MEDIO(?:\s+[A-F])?$/);
  if (mMedRom) return `${mMedRom[1]}° Medio`;

  const mMedNum = clean.match(/^([1-4])\s*(?:°|º|RO|DO|TO|ERO|NDO)?\s*MEDIO(?:\s+[A-F])?$/);
  if (mMedNum) {
    const mapRom = { '1': 'I', '2': 'II', '3': 'III', '4': 'IV' };
    return `${mapRom[mMedNum[1]]}° Medio`;
  }
  if (clean.includes('PRIMERO MEDIO')) return 'I° Medio';
  if (clean.includes('SEGUNDO MEDIO')) return 'II° Medio';
  if (clean.includes('TERCERO MEDIO')) return 'III° Medio';
  if (clean.includes('CUARTO MEDIO')) return 'IV° Medio';

  return String(nivel).trim();
}

/**
 * Expande cadenas multinivel de electivos (ej: '3°-4° Medio', '3° y 4°', 'III y IV Medio') a sus niveles canónicos
 */
function expandirNivelesImportacion(nivelRaw) {
  if (!nivelRaw) return [];
  const clean = String(nivelRaw).trim().toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, ' ');

  if ((/\b(3|III)\s*(?:°|º)?\s*(?:-|\/|Y|A|AL)\s*(4|IV)\b/.test(clean)) || /^GRUPO\s*\d+/.test(clean)) {
    return ['III° Medio', 'IV° Medio'];
  }
  if (/\b(1|I)\s*(?:°|º)?\s*(?:-|\/|Y|A|AL)\s*(2|II)\b/.test(clean) && clean.includes('MED')) {
    return ['I° Medio', 'II° Medio'];
  }
  if (clean.includes(',') && clean.includes('MED')) {
    const partes = clean.split(',').map(p => normalizarNivel(p.includes('MED') ? p : `${p} MEDIO`)).filter(Boolean);
    if (partes.length > 0) return Array.from(new Set(partes));
  }
  return [normalizarNivel(nivelRaw)];
}

/**
 * Normaliza nombres de asignaturas (Formación General, Electivos FDHC y alias institucionales)
 */
function normalizarNombreAsignatura(asig, nivel = '') {
  if (!asig) return '';
  const clean = String(asig).trim().toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\(\s*\d{3,6}\s*\)/g, ' ')
    .replace(/\(\s*PB\s*\)/g, ' ')
    .replace(/^ELECTIVO\s*\d*\s*[-–:]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
  const nivClean = String(nivel || '').trim().toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, ' ');

  const esCiclo3y4M = /\b(III|IV|3|4)\s*(?:°|º)?\s*MED/.test(nivClean) || /^GRUPO\s*\d+/.test(nivClean) || /\b3\s*(?:°|º)?\s*(?:-|\/|Y)\s*4\b/.test(nivClean);
  const esParv = esNivelParvularia(nivClean);
  const sinPrefijo = clean
    .replace(/^(?:DIF\.|DIF|DIFERENCIADO DE|DIFERENCIADO|ELECTIVO DE|ELECTIVO)\s*\d*\s*[-–:]?\s*/, '')
    .trim();

  // Educación Parvularia (BCEP 2018 — Horario 2026, códigos SIGE y nombres oficiales de Ámbitos/Núcleos)
  if (clean === 'KDPYS' || (esParv && clean === 'DPYS') || clean === 'DESARROLLO PERSONAL Y SOCIAL') {
    return 'DESARROLLO PERSONAL Y SOCIAL';
  }
  if (clean === 'IDENTIDAD Y AUTONOMIA' || clean === 'KIA') return 'IDENTIDAD Y AUTONOMIA';
  if (clean === 'CONVIVENCIA Y CIUDADANIA' || clean === 'KCC') return 'CONVIVENCIA Y CIUDADANIA';
  if (clean === 'CORPORALIDAD Y MOVIMIENTO' || clean === 'KCM') return 'CORPORALIDAD Y MOVIMIENTO';
  if (clean === 'LV' || clean === 'KLV' || clean === 'KLENG' || clean === 'LENGUAJE VERBAL' || (esParv && (clean === 'LENGUAJE' || clean === 'LENGUAJE Y COMUNICACION'))) {
    return 'LENGUAJE VERBAL';
  }
  if (clean === 'KLA' || clean === 'LENGUAJES ARTISTICOS' || clean === 'LENGUAJE ARTISTICO' || (esParv && (clean === 'ARTES' || clean === 'ARTES VISUALES' || clean === 'MUSICA'))) {
    return 'LENGUAJES ARTISTICOS';
  }
  if (clean === 'KPM' || clean === 'PENSAMIENTO MATEMATICO' || (esParv && (clean === 'MATEMATICA' || clean === 'MATEMATICAS'))) {
    return 'PENSAMIENTO MATEMATICO';
  }
  if (clean === 'KEDEN' || clean === 'EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL' || clean === 'ENTORNO NATURAL Y SOCIOCULTURAL') {
    return 'EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL';
  }
  if (clean === 'EXPLORACION DEL ENTORNO NATURAL' || clean === 'COMPRENSION DEL ENTORNO NATURAL' || clean === 'ENTORNO NATURAL') {
    return 'EXPLORACION DEL ENTORNO NATURAL';
  }
  if (clean === 'COMPRENSION DEL ENTORNO SOCIOCULTURAL' || clean === 'KCESC' || clean === 'ENTORNO SOCIOCULTURAL') {
    return 'COMPRENSION DEL ENTORNO SOCIOCULTURAL';

  }

  // Lenguaje / Lengua y Literatura / Electivos de Lengua
  if (clean === 'LENGUA CASTELLANA Y COMUNICACION') return 'LENGUA Y LITERATURA';
  if (clean === 'LENGUAJE' || clean === 'LENGUAJE Y COMUNICACION') {
    if (nivClean.includes('MED') || /\b(7|8)\s*(?:°|º)?\s*BAS/.test(nivClean)) return 'LENGUA Y LITERATURA';
    return 'LENGUAJE Y COMUNICACION';
  }
  if (clean === 'LENGUA Y LITERATURA') return 'LENGUA Y LITERATURA';
  if (clean === 'LECTURA Y ESCRITURA ESPECIALIZADA' || clean === 'LECTURA Y ESCRITURA ESPECIALIZADAS' ||
      sinPrefijo === 'LECTURA Y ESCRITURA ESPECIALIZADA' || sinPrefijo === 'LECTURA Y ESCRITURA ESPECIALIZADAS') {
    return 'LECTURA Y ESCRITURA ESPECIALIZADA';
  }
  if (clean === 'TALLER DE LITERATURA' || clean === 'TALLER LITERATURA' || sinPrefijo === 'TALLER DE LITERATURA') {
    return 'TALLER DE LITERATURA';
  }

  // Matemática y Electivos FDHC Matemática
  if (clean === 'MATEMATICAS' || clean === 'MATEMATICA') return 'MATEMATICA';
  if (clean === 'LIMITES, DERIVADAS E INTEGRALES' || clean === 'LIMITES DERIVADAS E INTEGRALES' ||
      sinPrefijo === 'LIMITES, DERIVADAS E INTEGRALES' || sinPrefijo === 'LIMITES DERIVADAS E INTEGRALES') {
    return 'LIMITES, DERIVADAS E INTEGRALES';
  }
  if (clean === 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL' ||
      clean === 'ESTADISTICA Y PROBABILIDAD' || clean === 'ESTADISTICA Y PROBABILIDADES' ||
      clean === 'PROBABILIDADES Y ESTADISTICA' || clean === 'PROBABILIDAD Y ESTADISTICA' ||
      sinPrefijo === 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL' ||
      sinPrefijo === 'PROBABILIDADES Y ESTADISTICA' ||
      sinPrefijo === 'ESTADISTICA Y PROBABILIDAD') {
    return 'PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL';
  }

  // Ciencias Naturales, I°-II° Medio y Electivos FDHC Ciencias
  if (clean === 'BIOLOGIA CELULAR Y MOLECULAR' || clean === 'BIOLOGIA CELULAR Y NOLECULAR' || clean === 'BIOLOGIA CELULAR' ||
      sinPrefijo === 'BIOLOGIA CELULAR Y MOLECULAR' || sinPrefijo === 'BIOLOGIA CELULAR Y NOLECULAR' || sinPrefijo === 'BIOLOGIA CELULAR') {
    return 'BIOLOGIA CELULAR Y MOLECULAR';
  }
  if (clean === 'BIOLOGIA DE LOS ECOSISTEMAS' || clean === 'BIOLOGIA DE ECOSISTEMAS' || clean === 'ECOSISTEMAS' ||
      sinPrefijo === 'BIOLOGIA DE LOS ECOSISTEMAS' || sinPrefijo === 'BIOLOGIA DE ECOSISTEMAS' || sinPrefijo === 'ECOSISTEMAS') {
    return 'BIOLOGIA DE LOS ECOSISTEMAS';
  }
  if (clean === 'FISICA DIFERENCIADO' || clean === 'FISICA DIFERENCIADA' || clean === 'FISICA DIF' || clean === 'FISICA DIF.' || clean === 'DIFERENCIADO FISICA' || clean === 'ELECTIVO FISICA' || sinPrefijo === 'FISICA DIF') {
    return 'FISICA DIFERENCIADO';
  }
  if (clean === 'QUIMICA DIFERENCIADO' || clean === 'QUIMICA DIFERENCIADA' || clean === 'QUIMICA DIF' || clean === 'QUIMICA DIF.' || clean === 'DIFERENCIADO QUIMICA' || clean === 'ELECTIVO QUIMICA' || sinPrefijo === 'QUIMICA DIF') {
    return 'QUIMICA DIFERENCIADO';
  }
  if (/^CIENCIAS\s*NATURALES\s*[-–/]\s*BIOLOGIA$/.test(clean) || clean === 'CIENCIAS NATURALES BIOLOGIA') {
    return nivClean.includes('BAS') ? 'CIENCIAS NATURALES' : 'BIOLOGIA';
  }
  if (/^CIENCIAS\s*NATURALES\s*[-–/]\s*FISICA$/.test(clean) || clean === 'CIENCIAS NATURALES FISICA') {
    if (nivClean.includes('BAS')) return 'CIENCIAS NATURALES';
    return esCiclo3y4M ? 'FISICA DIFERENCIADO' : 'FISICA';
  }
  if (/^CIENCIAS\s*NATURALES\s*[-–/]\s*QUIMICA$/.test(clean) || clean === 'CIENCIAS NATURALES QUIMICA') {
    if (nivClean.includes('BAS')) return 'CIENCIAS NATURALES';
    return esCiclo3y4M ? 'QUIMICA DIFERENCIADO' : 'QUIMICA';
  }
  if (clean === 'FISICA') return esCiclo3y4M ? 'FISICA DIFERENCIADO' : 'FISICA';
  if (clean === 'QUIMICA') return esCiclo3y4M ? 'QUIMICA DIFERENCIADO' : 'QUIMICA';

  // Historia, Educación Ciudadana, Filosofía y Electivos FDHC Humanidades
  if (clean === 'HISTORIA Y GEOGRAFIA' || clean === 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES') {
    return 'HISTORIA, GEOGRAFIA Y CIENCIAS SOCIALES';
  }
  if (clean === 'COMPRENSION HISTORICA DEL PRESENTE' || clean === 'COMPRENSION HISTORICA' ||
      sinPrefijo === 'COMPRENSION HISTORICA DEL PRESENTE' || sinPrefijo === 'COMPRENSION HISTORICA') {
    return 'COMPRENSION HISTORICA DEL PRESENTE';
  }
  if (clean === 'ECONOMIA Y SOCIEDAD' || sinPrefijo === 'ECONOMIA Y SOCIEDAD') {
    return 'ECONOMIA Y SOCIEDAD';
  }
  if (clean === 'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES' ||
      clean === 'GEOGRAFIA TERRITORIO Y DESAFIOS SOCIOAMBIENTALES' ||
      clean === 'GEOGRAFI, TERRITORIO Y DESAFIOS SA' ||
      clean === 'GEOGRAFIA, TERRITORIO Y DESAFIOS SA' ||
      clean === 'GEOGRAFIA Y TERRITORIO' ||
      sinPrefijo === 'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES' ||
      sinPrefijo === 'GEOGRAFI, TERRITORIO Y DESAFIOS SA' ||
      sinPrefijo === 'GEOGRAFIA, TERRITORIO Y DESAFIOS SA' ||
      sinPrefijo === 'GEOGRAFIA Y TERRITORIO') {
    return 'GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES';
  }
  if (clean === 'FILOSOFIA POLITICA' || sinPrefijo === 'FILOSOFIA POLITICA') {
    return 'FILOSOFIA POLITICA';
  }

  // Artes, Música, Educación Física
  if (clean === 'ARTES MUSICALES' || clean === 'EDUCACION MUSICAL' || clean === 'MUSICA') return 'MUSICA';
  if (clean === 'ARTES' || clean === 'ARTES PLASTICAS' || clean === 'ARTES VISUALES') return 'ARTES VISUALES';
  if (clean === 'EDUCACION FISICA' || clean === 'EDUCACION FISICA Y SALUD' ||
      clean === 'ED. FISICA' || clean === 'ED FISICA' ||
      clean === 'ED. FISICA Y SALUD' || clean === 'ED FISICA Y SALUD') {
    return 'EDUCACION FISICA Y SALUD';
  }

  return clean;
}

/**
 * Construye el arreglo de unidades oficiales de un plan a partir de sus objetivos
 */
function construirUnidadesOficialesPlan(objetivos) {
  const mapUnidades = new Map();
  for (const obj of (objetivos || [])) {
    const rawU = obj.unidad !== undefined && obj.unidad !== null ? String(obj.unidad).trim() : 'Unidad 1';
    const matchNum = rawU.match(/(\d+)/);
    if (!matchNum && rawU && rawU.toLowerCase() !== 'unidad') {
      continue;
    }
    const num = matchNum ? parseInt(matchNum[1], 10) : (mapUnidades.size + 1);
    const uKey = `Unidad ${num}`;
    const nombreOficial = String(obj.nombre_unidad || obj.nombre_unidad_oficial || uKey).trim();
    const nombreFinal = (nombreOficial.startsWith('Unidad') || nombreOficial.startsWith('Unit'))
      ? nombreOficial
      : `${uKey}: ${nombreOficial}`;
    if (!mapUnidades.has(num)) {
      const semExplicito = (obj.semestre === 1 || obj.semestre === 2)
        ? obj.semestre
        : (/segundo\s+semestre/i.test(nombreFinal) ? 2 : (num <= 2 ? 1 : 2));
      mapUnidades.set(num, {
        numero: num,
        unidad: uKey,
        nombre: nombreFinal,
        nombre_unidad: nombreFinal,
        semestre: semExplicito,
        horas_sugeridas: 38
      });
    } else if (nombreOficial && nombreOficial !== uKey && mapUnidades.get(num).nombre === uKey) {
      mapUnidades.get(num).nombre = nombreFinal;
      mapUnidades.get(num).nombre_unidad = nombreFinal;
    }
  }
  const lista = Array.from(mapUnidades.values()).sort((a, b) => a.numero - b.numero);
  if (lista.length === 2 && lista[0].numero === 1 && lista[1].numero === 2) {
    lista[0].semestre = 1;
    lista[0].horas_sugeridas = 76;
    lista[1].semestre = 2;
    lista[1].horas_sugeridas = 76;
  }
  return lista;
}

/**
 * Inicializa las tablas del currículo y siembra el catálogo oficial MINEDUC enriquecido
 * con Unidades Oficiales (nombres y OAs reales Basales y Complementarios), Habilidades e Indicadores.
 * Preserva los IDs de planes y las ediciones manuales en reinicios normales del servidor.
 */
function inicializarCurriculo(db, callback, { forzarActualizacion = false, ignorarEdicionesManuales = false } = {}) {
  const anioActual = 2026;
  const catalogoActual = obtenerCatalogoMineducCompleto();

  db.serialize(() => {
    // 1. Asegurar columnas en las tablas
    db.run("ALTER TABLE curriculo_planes ADD COLUMN habilidades_sugeridas TEXT DEFAULT '[]'", () => {});
    db.run("ALTER TABLE curriculo_planes ADD COLUMN unidades_oficiales TEXT DEFAULT '[]'", () => {});
    db.run("ALTER TABLE curriculo_planes ADD COLUMN excluir_oas_mineduc INTEGER DEFAULT 0", () => {});
    db.run("ALTER TABLE curriculo_objetivos ADD COLUMN unidad_sugerida TEXT DEFAULT 'Unidad 1'", () => {});
    db.run("ALTER TABLE curriculo_objetivos ADD COLUMN nombre_unidad_oficial TEXT DEFAULT ''", () => {});
    db.run("ALTER TABLE curriculo_objetivos ADD COLUMN habilidades_sugeridas TEXT DEFAULT '[]'", () => {});
    db.run("ALTER TABLE curriculo_objetivos ADD COLUMN editado_manual INTEGER DEFAULT 0", () => {});
    db.run("DELETE FROM curriculo_objetivos WHERE plan_id NOT IN (SELECT id FROM curriculo_planes)", () => {});

    // 2. Verificar versión de semilla y estado de la base de datos
    db.get("SELECT valor FROM config_global WHERE clave = 'curriculo_seed_version'", [], (errVer, verRow) => {
      const versionGuardada = verRow ? verRow.valor : '';

      db.get("SELECT COUNT(*) as total, SUM(CASE WHEN nombre_unidad_oficial IS NOT NULL AND nombre_unidad_oficial != '' THEN 1 ELSE 0 END) as con_nombre_unidad, SUM(CASE WHEN habilidades_sugeridas IS NOT NULL AND habilidades_sugeridas != '' AND habilidades_sugeridas != '[]' THEN 1 ELSE 0 END) as con_habs_oa FROM curriculo_objetivos", [], (err, row) => {
        if (err) {
          console.error("[CURRICULO] Error verificando estado:", err);
          if (callback) callback(err);
          return;
        }

        const totalOAs = (row && row.total) || 0;
        const conNombreUnidad = (row && row.con_nombre_unidad) || 0;
        const conHabsOA = (row && row.con_habs_oa) || 0;

        // Si ya está en la versión vigente con nombres de unidades oficiales y habilidades por OA, conservar intacto
        if (!forzarActualizacion && versionGuardada === CURRICULO_SEED_VERSION && totalOAs >= catalogoActual.length && conNombreUnidad > 0 && conHabsOA >= catalogoActual.length) {
          console.log(`[CURRICULO] Catálogo oficial MINEDUC v${CURRICULO_SEED_VERSION} activo (${totalOAs} OAs). Ediciones manuales preservadas.`);
          if (callback) callback(null);
          return;
        }

        console.log(`[CURRICULO] Actualizando catálogo oficial MINEDUC ${anioActual} (v${CURRICULO_SEED_VERSION}, ${catalogoActual.length} OAs)...`);

        // Agrupar catálogo por (nivel, asignatura, tipo) normalizados
        const planesAgrupados = {};
        for (const item of catalogoActual) {
          const nivNorm = normalizarNivel(item.nivel);
          const asigNorm = normalizarNombreAsignatura(item.asignatura, nivNorm);
          const tipoPlanItem = item.tipo_plan === 'PROPIO' ? 'PROPIO' : 'MINEDUC';
          const key = `${nivNorm}___${asigNorm}___${tipoPlanItem}`;
          if (!planesAgrupados[key]) {
            planesAgrupados[key] = {
              nivel: nivNorm,
              asignatura: asigNorm,
              tipo: tipoPlanItem,
              excluir_oas_mineduc: item.excluir_oas_mineduc ? 1 : 0,
              descripcion_plan: item.descripcion_plan || '',
              habilidades: [],
              objetivos: []
            };
          } else if (item.excluir_oas_mineduc) {
            planesAgrupados[key].excluir_oas_mineduc = 1;
          }
          planesAgrupados[key].objetivos.push(item);
        }

        // Vincular bidireccionalmente OAH oficiales y OAs por cada plan
        for (const pData of Object.values(planesAgrupados)) {
          const { habilidadesPlan, objetivosEnriquecidos } = vincularHabilidadesPlanYOAs(pData.asignatura, pData.nivel, pData.objetivos);
          pData.habilidades = habilidadesPlan;
          pData.objetivos = objetivosEnriquecidos;
        }

        const keys = Object.keys(planesAgrupados);
        let planesProcesados = 0;
        let oasProcesados = 0;

        function procesarSiguientePlan(idx) {
          if (idx >= keys.length) {
            db.run("INSERT OR REPLACE INTO config_global (clave, valor) VALUES ('curriculo_seed_version', ?)", [CURRICULO_SEED_VERSION], () => {
              console.log(`[CURRICULO] Sincronización completada: ${planesProcesados} planes y ${oasProcesados} OAs oficiales/propios con nombres de Unidad, Habilidades e Indicadores.`);
              if (callback) callback(null);
            });
            return;
          }

          const planData = planesAgrupados[keys[idx]];
          const tipoPlan = planData.tipo || 'MINEDUC';
          const excluyeVal = planData.excluir_oas_mineduc ? 1 : 0;
          const habsJson = JSON.stringify(planData.habilidades || []);
          const unidadesOficialesArr = construirUnidadesOficialesPlan(planData.objetivos);
          const unidadesJson = JSON.stringify(unidadesOficialesArr);
          const desc = planData.descripcion_plan || (tipoPlan === 'PROPIO'
            ? `Plan Propio ${planData.asignatura} - ${planData.nivel}`
            : `Programa de Estudio Oficial MINEDUC ${planData.asignatura} - ${planData.nivel}`);

          // Buscar si el plan ya existe (incluyendo variantes sin tilde) para preservar su ID
          const nivSinTilde = planData.nivel.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
          db.all(
            `SELECT id, nivel FROM curriculo_planes WHERE anio = ? AND tipo = ? AND (nivel = ? OR nivel = ?) AND asignatura = ? ORDER BY id ASC`,
            [anioActual, tipoPlan, planData.nivel, nivSinTilde, planData.asignatura],
            (errFind, existingPlans) => {
              if (errFind) {
                console.error("[CURRICULO] Error buscando plan:", errFind);
                procesarSiguientePlan(idx + 1);
                return;
              }

              if (existingPlans && existingPlans.length > 0) {
                const planId = existingPlans[0].id;
                // Si había planes duplicados por tilde, limpiar los sobrantes no editados
                if (existingPlans.length > 1) {
                  const extraIds = existingPlans.slice(1).map(p => p.id);
                  extraIds.forEach(eid => {
                    db.run(`DELETE FROM curriculo_objetivos WHERE plan_id = ? AND (editado_manual IS NULL OR editado_manual = 0)`, [eid]);
                    db.run(`DELETE FROM curriculo_planes WHERE id = ?`, [eid]);
                  });
                }
                db.run(
                  `UPDATE curriculo_planes SET nivel = ?, asignatura = ?, descripcion = ?, habilidades_sugeridas = ?, unidades_oficiales = ?, excluir_oas_mineduc = ?, activo = 1, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`,
                  [planData.nivel, planData.asignatura, desc, habsJson, unidadesJson, excluyeVal, planId],
                  () => {
                    planesProcesados++;
                    sincronizarObjetivosPlan(planId, planData.objetivos, () => procesarSiguientePlan(idx + 1));
                  }
                );
              } else {
                db.run(
                  `INSERT INTO curriculo_planes (anio, tipo, nivel, asignatura, descripcion, habilidades_sugeridas, unidades_oficiales, excluir_oas_mineduc, activo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
                  [anioActual, tipoPlan, planData.nivel, planData.asignatura, desc, habsJson, unidadesJson, excluyeVal],
                  function (errIns) {
                    if (errIns) {
                      console.error("[CURRICULO] Error insertando plan:", errIns);
                      procesarSiguientePlan(idx + 1);
                      return;
                    }
                    planesProcesados++;
                    sincronizarObjetivosPlan(this.lastID, planData.objetivos, () => procesarSiguientePlan(idx + 1));
                  }
                );
              }
            }
          );
        }

        function sincronizarObjetivosPlan(planId, objetivos, onDone) {
          if (!objetivos || objetivos.length === 0) {
            onDone();
            return;
          }

          // Eliminar OAs no editados manualmente de este plan antes de reinsertar el catálogo oficial limpio
          const sqlDelete = ignorarEdicionesManuales
            ? `DELETE FROM curriculo_objetivos WHERE plan_id = ?`
            : `DELETE FROM curriculo_objetivos WHERE plan_id = ? AND (editado_manual IS NULL OR editado_manual = 0)`;

          db.run(sqlDelete, [planId], () => {
            db.all(`SELECT id, codigo, unidad_sugerida, habilidades_sugeridas FROM curriculo_objetivos WHERE plan_id = ? AND editado_manual = 1`, [planId], (errMan, manualRows) => {
              const manualMap = new Map((manualRows || []).map(r => [`${r.codigo}___${r.unidad_sugerida}`, r]));
              let count = 0;

              objetivos.forEach((obj, orderIdx) => {
                const rawU = obj.unidad !== undefined && obj.unidad !== null ? String(obj.unidad).trim() : '1';
                const mNum = rawU.match(/(\d+)/);
                const esSinUnidadNumerica = !mNum && rawU !== '';
                const numU = mNum ? parseInt(mNum[1], 10) : 1;
                const uSug = esSinUnidadNumerica ? rawU : `Unidad ${numU}`;
                const mKey = `${obj.codigo}___${uSug}`;
                const habsOAJson = JSON.stringify(obj.habilidades || []);

                if (!ignorarEdicionesManuales && manualMap.has(mKey)) {
                  const mRow = manualMap.get(mKey);
                  if (!mRow.habilidades_sugeridas || mRow.habilidades_sugeridas === '[]') {
                    db.run(`UPDATE curriculo_objetivos SET habilidades_sugeridas = ? WHERE id = ?`, [habsOAJson, mRow.id]);
                  }
                  count++;
                  if (count === objetivos.length) onDone();
                  return;
                }

                const indicsJson = JSON.stringify(obj.indicadores || []);
                const nomUniOficial = String(obj.nombre_unidad || obj.nombre_unidad_oficial || (esSinUnidadNumerica ? '' : uSug)).trim();
                const nomFinal = esSinUnidadNumerica
                  ? nomUniOficial
                  : ((nomUniOficial.startsWith('Unidad') || nomUniOficial.startsWith('Unit'))
                    ? nomUniOficial
                    : `${uSug}: ${nomUniOficial}`);
                const catNormalizada = (obj.categoria === 'Complementario') ? 'Complementario' : 'Basal';

                db.run(
                  `INSERT INTO curriculo_objetivos (plan_id, tipo_objetivo, eje_unidad, unidad_sugerida, nombre_unidad_oficial, codigo, descripcion, categoria, indicadores_sugeridos, habilidades_sugeridas, orden, editado_manual, activo)
                   VALUES (?, 'OA', ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 1)`,
                  [
                    planId,
                    obj.eje || 'General',
                    uSug,
                    nomFinal,
                    obj.codigo,
                    obj.descripcion,
                    catNormalizada,
                    indicsJson,
                    habsOAJson,
                    orderIdx + 1
                  ],
                  (errObj) => {
                    if (!errObj) oasProcesados++;
                    count++;
                    if (count === objetivos.length) onDone();
                  }
                );
              });
            });
          });
        }

        procesarSiguientePlan(0);
      });
    });
  });
}

function normalizarClaveColumnaExcel(k) {
  return String(k || '')
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, '');
}

function obtenerValorColumnaExcel(row, ...candidatos) {
  if (!row || typeof row !== 'object') return '';
  const mapa = {};
  for (const [k, v] of Object.entries(row)) {
    mapa[normalizarClaveColumnaExcel(k)] = v;
  }
  for (const cand of candidatos) {
    const kNorm = normalizarClaveColumnaExcel(cand);
    if (Object.prototype.hasOwnProperty.call(mapa, kNorm)) {
      const val = mapa[kNorm];
      if (val !== undefined && val !== null && String(val).trim() !== '') {
        return String(val).trim();
      }
    }
  }
  return '';
}

function expandirCodigosOAImportacion(codigoRaw) {
  const txt = String(codigoRaw || '').replace(/\b0A\b/gi, 'OA').trim();
  if (!txt) return [];
  // Caso estándar numérico o combinado (incluye "O1", "OA1", "OA 6", "OA3,4", "OA 1, 5", "1")
  if (/^(?:OA?\s*)?\d+(?:\s*(?:,|;|\/|y|e|-)\s*(?:OA?\s*)?\d+)*$/i.test(txt)) {
    const nums = txt.match(/\d+/g) || [];
    return Array.from(new Set(nums.map(n => `OA ${String(parseInt(n, 10)).padStart(2, '0')}`)));
  }
  // Códigos de habilidades (ej: "OAA", "OAB", "OA a", "OAH a") o personalizados
  return txt.split(/[;|,]+/).map(c => {
    const s = c.trim();
    const mHab = s.match(/^OAH?\s*([a-z])$/i);
    if (mHab) return `OA ${mHab[1].toLowerCase()}`;
    return s;
  }).filter(Boolean);
}

function parsearIndicadoresImportacion(indicadoresRaw) {
  const txt = String(indicadoresRaw || '').trim();
  if (!txt) return [];
  let partes = [];
  if (/[|;\r\n]/.test(txt)) {
    partes = txt.split(/[|;\r\n]+/);
  } else if (/(?:^|\s)[•·]\s+/.test(txt)) {
    partes = txt.split(/(?:^|\s)[•·]\s+/);
  } else if (/\s+[-–]\s+/.test(txt)) {
    partes = txt.split(/\s+[-–]\s+/);
  } else {
    partes = [txt];
  }
  return partes
    .map(p => p.replace(/^[•·\-–*]+\s*/, '').trim())
    .filter(Boolean);
}

/**
 * Procesa un archivo Excel/CSV cargado por UTP para actualizar o crear planes curriculares.
 * Soporta celdas combinadas/en blanco por arrastre (fill-down), niveles combinados ("3°-4° Medio", "3° y 4°"),
 * códigos OA múltiples ("OA3,4", "OA1") y separadores flexibles de indicadores (|, ;, saltos de línea o viñetas).
 */
function importarCurriculoExcel(db, buffer, anio, tipo = 'MINEDUC', opciones = {}) {
  return new Promise((resolve, reject) => {
    try {
      const workbook = xlsx.read(buffer, { type: 'buffer' });
      const targetSheetName = workbook.SheetNames.find(n => normalizarClaveColumnaExcel(n).includes('curriculo') || normalizarClaveColumnaExcel(n).includes('oas')) || workbook.SheetNames[0];
      const sheet = workbook.Sheets[targetSheetName];
      const rows = xlsx.utils.sheet_to_json(sheet, { defval: '' });

      if (!rows || rows.length === 0) {
        return reject(new Error("La planilla no contiene filas de datos."));
      }

      const anioNum = parseInt(anio, 10) || 2026;
      const tipoParamNorm = String(tipo || 'MINEDUC').trim().toUpperCase() === 'PROPIO' ? 'PROPIO' : 'MINEDUC';
      let planesCreados = 0;
      let objetivosCreados = 0;

      const planesMap = {};
      let lastNivel = '';
      let lastAsignatura = '';
      let lastUnidad = 'Unidad 1';
      let lastNombreUnidad = 'Unidad 1';
      let lastEje = 'General';
      let lastTipoFila = '';
      let lastSuplantar = '';

      for (const r of rows) {
        const codigoRaw = obtenerValorColumnaExcel(r, 'Codigo_OA', 'Codigo', 'OA', 'CodigoOA');
        const descripcionRaw = obtenerValorColumnaExcel(r, 'Descripcion_OA', 'Descripcion', 'Objetivo', 'DescripcionOA');
        const nivelCelda = obtenerValorColumnaExcel(r, 'Nivel', 'Curso', 'Grado');
        const asigCelda = obtenerValorColumnaExcel(r, 'Asignatura', 'Materia', 'Subsector');
        const unidadCelda = obtenerValorColumnaExcel(r, 'Unidad', 'Numero_Unidad', 'N_Unidad');
        const nombreUnidadCelda = obtenerValorColumnaExcel(r, 'Nombre_Unidad', 'Titulo_Unidad', 'Unidad_Nombre');
        const ejeCelda = obtenerValorColumnaExcel(r, 'Eje', 'Eje_Tematico', 'Eje_Unidad');
        const categoriaRaw = obtenerValorColumnaExcel(r, 'Categoria', 'Basal_Complementario', 'Priorizacion', 'Tipo_OA') || 'Basal';
        const indicadoresRaw = obtenerValorColumnaExcel(r, 'Indicadores', 'Indicadores_Evaluacion', 'Indicadores_Sugeridos');
        const tipoFilaCelda = obtenerValorColumnaExcel(r, 'Tipo_Plan', 'TipoPlan');
        const suplantarCelda = obtenerValorColumnaExcel(r, 'Suplantar_MINEDUC', 'Excluir_MINEDUC');

        if (nivelCelda) lastNivel = nivelCelda;
        if (asigCelda) lastAsignatura = asigCelda;
        if (unidadCelda) {
          const mNum = unidadCelda.match(/(\d+)/);
          const uNorm = mNum ? `Unidad ${parseInt(mNum[1], 10)}` : unidadCelda;
          if (uNorm !== lastUnidad && !nombreUnidadCelda) {
            lastNombreUnidad = uNorm;
          }
          lastUnidad = uNorm;
        }
        if (nombreUnidadCelda) lastNombreUnidad = nombreUnidadCelda;
        if (ejeCelda) lastEje = ejeCelda;
        if (tipoFilaCelda) lastTipoFila = tipoFilaCelda.toUpperCase();
        if (suplantarCelda) lastSuplantar = suplantarCelda.toUpperCase();

        if (!codigoRaw || !descripcionRaw || !lastNivel || !lastAsignatura) continue;

        const nivelesDestino = expandirNivelesImportacion(lastNivel);
        const codigosDestino = expandirCodigosOAImportacion(codigoRaw);
        if (nivelesDestino.length === 0 || codigosDestino.length === 0) continue;

        const descripcionLimpia = descripcionRaw.replace(/^OA\s*\d+\s*[.:\-–]\s*/i, '').trim() || descripcionRaw;
        const categoria = categoriaRaw.toLowerCase().includes('comp') ? 'Complementario' : 'Basal';
        const indicadoresArr = parsearIndicadoresImportacion(indicadoresRaw);
        const suplantarColumna = (lastSuplantar === 'SI' || lastSuplantar === 'S' || lastSuplantar === '1' || lastSuplantar === 'TRUE');
        const tipoEfectivo = (tipoParamNorm === 'PROPIO' || lastTipoFila === 'PROPIO') ? 'PROPIO' : 'MINEDUC';
        const nombreUnidadFinal = (lastNombreUnidad.startsWith('Unidad') || lastNombreUnidad.startsWith('Unit'))
          ? lastNombreUnidad
          : `${lastUnidad}: ${lastNombreUnidad}`;

        for (const nivNorm of nivelesDestino) {
          const asigNorm = normalizarNombreAsignatura(lastAsignatura, nivNorm);
          if (!nivNorm || !asigNorm) continue;

          const key = `${nivNorm}___${asigNorm}___${tipoEfectivo}`;
          if (!planesMap[key]) {
            const habs = obtenerHabilidadesOficiales(asigNorm, nivNorm);
            const excluirMineduc = suplantarColumna || (tipoEfectivo === 'PROPIO' && opciones.excluir_oas_mineduc);
            planesMap[key] = {
              nivel: nivNorm,
              asignatura: asigNorm,
              tipo: tipoEfectivo,
              habilidades: habs,
              excluir_oas_mineduc: excluirMineduc ? 1 : 0,
              objetivos: []
            };
          } else if (suplantarColumna) {
            planesMap[key].excluir_oas_mineduc = 1;
          }

          for (const codNorm of codigosDestino) {
            const yaExisteEnPlan = planesMap[key].objetivos.some(
              o => o.codigo === codNorm && o.unidad === lastUnidad
            );
            if (!yaExisteEnPlan) {
              planesMap[key].objetivos.push({
                codigo: codNorm,
                descripcion: descripcionLimpia,
                eje: lastEje || 'General',
                unidad: lastUnidad,
                nombre_unidad: nombreUnidadFinal,
                categoria,
                indicadores: indicadoresArr
              });
            }
          }
        }
      }

      const keys = Object.keys(planesMap);
      if (keys.length === 0) {
        return reject(new Error("No se encontraron registros válidos con las columnas requeridas (Nivel, Asignatura, Codigo/Codigo_OA, Descripcion/Descripcion_OA)."));
      }

      for (const pItem of Object.values(planesMap)) {
        const { habilidadesPlan, objetivosEnriquecidos } = vincularHabilidadesPlanYOAs(pItem.asignatura, pItem.nivel, pItem.objetivos);
        pItem.habilidades = habilidadesPlan;
        pItem.objetivos = objetivosEnriquecidos;
      }

      db.serialize(() => {
        db.run("BEGIN TRANSACTION");

        function procesarPlan(index) {
          if (index >= keys.length) {
            db.run("COMMIT", (errCommit) => {
              if (errCommit) return reject(errCommit);
              resolve({
                mensaje: `Importación curricular completada: ${planesCreados} planes nuevos (${keys.length} procesados) y ${objetivosCreados} OAs sincronizados para el año ${anioNum}.`,
                planesCreados,
                planesProcesados: keys.length,
                objetivosCreados
              });
            });
            return;
          }

          const item = planesMap[keys[index]];
          const tipoPlan = item.tipo || tipoParamNorm;
          const habsJson = JSON.stringify(item.habilidades || []);
          const unidadesJson = JSON.stringify(construirUnidadesOficialesPlan(item.objetivos));
          const excluyeVal = item.excluir_oas_mineduc ? 1 : 0;
          db.get(`SELECT id FROM curriculo_planes WHERE anio = ? AND nivel = ? AND asignatura = ? AND tipo = ?`,
            [anioNum, item.nivel, item.asignatura, tipoPlan], (errFind, planRow) => {
              if (errFind) {
                db.run("ROLLBACK");
                return reject(errFind);
              }

              if (planRow) {
                const planId = planRow.id;
                db.run(`UPDATE curriculo_planes SET habilidades_sugeridas = ?, unidades_oficiales = ?, excluir_oas_mineduc = ?, activo = 1, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?`,
                  [habsJson, unidadesJson, excluyeVal, planId]);
                upsertOAs(planId, item.objetivos, () => procesarPlan(index + 1));
              } else {
                db.run(`INSERT INTO curriculo_planes (anio, tipo, nivel, asignatura, descripcion, habilidades_sugeridas, unidades_oficiales, excluir_oas_mineduc, activo)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
                  [anioNum, tipoPlan, item.nivel, item.asignatura, `Plan ${tipoPlan} ${item.asignatura} - ${item.nivel}`, habsJson, unidadesJson, excluyeVal],
                  function (errIns) {
                    if (errIns) {
                      db.run("ROLLBACK");
                      return reject(errIns);
                    }
                    planesCreados++;
                    const planId = this.lastID;
                    upsertOAs(planId, item.objetivos, () => procesarPlan(index + 1));
                  });
              }
            });
        }

        function upsertOAs(planId, objs, onDone) {
          let count = 0;
          objs.forEach((obj, idx) => {
            db.get(
              `SELECT id FROM curriculo_objetivos WHERE plan_id = ? AND UPPER(TRIM(codigo)) = UPPER(TRIM(?)) AND UPPER(TRIM(unidad_sugerida)) = UPPER(TRIM(?))`,
              [planId, obj.codigo, obj.unidad],
              (errExist, existingOa) => {
                if (existingOa) {
                  db.run(
                    `UPDATE curriculo_objetivos SET eje_unidad = ?, nombre_unidad_oficial = ?, descripcion = ?, categoria = ?, indicadores_sugeridos = ?, habilidades_sugeridas = ?, editado_manual = 1, activo = 1 WHERE id = ?`,
                    [obj.eje, obj.nombre_unidad, obj.descripcion, obj.categoria, JSON.stringify(obj.indicadores || []), JSON.stringify(obj.habilidades || []), existingOa.id],
                    (errUpd) => {
                      if (!errUpd) objetivosCreados++;
                      count++;
                      if (count === objs.length) onDone();
                    }
                  );
                } else {
                  db.run(
                    `INSERT INTO curriculo_objetivos (plan_id, tipo_objetivo, eje_unidad, unidad_sugerida, nombre_unidad_oficial, codigo, descripcion, categoria, indicadores_sugeridos, habilidades_sugeridas, orden, editado_manual, activo)
                     VALUES (?, 'OA', ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`,
                    [planId, obj.eje, obj.unidad, obj.nombre_unidad, obj.codigo, obj.descripcion, obj.categoria, JSON.stringify(obj.indicadores || []), JSON.stringify(obj.habilidades || []), idx + 1],
                    (errObj) => {
                      if (!errObj) objetivosCreados++;
                      count++;
                      if (count === objs.length) onDone();
                    }
                  );
                }
              }
            );
          });
        }

        procesarPlan(0);
      });
    } catch (e) {
      reject(e);
    }
  });
}

module.exports = {
  CURRICULO_SEED_VERSION,
  CATALOGO_MINEDUC_COMPLETO,
  HABILIDADES_POR_ASIGNATURA,
  HABILIDADES_POR_CICLO,
  obtenerHabilidadesOficiales,
  vincularHabilidadesPlanYOAs,
  ACTITUDES_GENERALES_MINEDUC,
  OATS_TRANSVERSALES_BCEP_KINDER,
  esNivelParvularia,
  obtenerCatalogoMineducCompleto,
  construirUnidadesOficialesPlan,
  inicializarCurriculo,
  importarCurriculoExcel,
  normalizarNivel,
  expandirNivelesImportacion,
  normalizarNombreAsignatura
};
