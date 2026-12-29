/**
 * Catálogo Oficial MINEDUC de Objetivos de Aprendizaje de Habilidades (OAH) — CIENCIAS
 * Incluye Ciencias Naturales (1° a 8° Básico), Biología, Física y Química (I° y II° Medio)
 * y Ciencias para la Ciudadanía (III° y IV° Medio).
 * Fuentes: Decretos 439/2012, 614/2013, 369/2015 y 193/2019.
 */

function crearOAH(letra, eje, descripcion) {
  const cod = `OAH ${letra}`;
  return {
    codigo: cod,
    eje_habilidad: eje,
    nombre: `${cod} · ${eje}`,
    descripcion
  };
}

const OAH_CN_1B = [
  crearOAH('a', 'Observar y preguntar', 'Explorar y observar la naturaleza, usando los sentidos apropiadamente durante investigaciones experimentales guiadas.'),
  crearOAH('b', 'Experimentar', 'Explorar y experimentar, en forma guiada, con elementos del entorno, utilizando la observación, la medición con unidades no estandarizadas y la manipulación de materiales simples.'),
  crearOAH('c', 'Experimentar', 'Seguir las instrucciones para utilizar los materiales e instrumentos en forma segura.'),
  crearOAH('d', 'Analizar la evidencia y comunicar', 'Comunicar y comparar con otros sus ideas, observaciones y experiencias de forma oral y escrita, y por medio de juegos de roles y dibujos, entre otros.')
];

const OAH_CN_2B = [
  crearOAH('a', 'Observar y preguntar', 'Explorar, observar y formular inferencias y predicciones, en forma guiada, sobre objetos y eventos del entorno.'),
  crearOAH('b', 'Experimentar', 'Explorar y experimentar, en forma guiada, con elementos del entorno: a partir de preguntas dadas, en forma individual y colaborativa, utilizando la observación, manipulación y clasificación de materiales simples.'),
  crearOAH('c', 'Experimentar', 'Observar, medir y registrar los datos cuidadosamente, utilizando unidades no estandarizadas.'),
  crearOAH('d', 'Experimentar', 'Seguir las instrucciones para utilizar los materiales e instrumentos en forma segura.'),
  crearOAH('e', 'Analizar la evidencia y comunicar', 'Comunicar y comparar con otros sus ideas, observaciones, mediciones y experiencias de forma oral y escrita, y a través de presentaciones, TIC, dibujos, entre otros.')
];

const OAH_CN_3B = [
  crearOAH('a', 'Observar y preguntar', 'Observar, plantear preguntas, formular inferencias y predicciones, en forma guiada, sobre objetos y eventos del entorno.'),
  crearOAH('b', 'Planificar y conducir una investigación', 'Participar en investigaciones experimentales y no experimentales guiadas: obteniendo información para responder a preguntas dadas a partir de diversas fuentes, en forma individual y colaborativa, por medio de la observación, manipulación y clasificación de la evidencia.'),
  crearOAH('c', 'Planificar y conducir una investigación', 'Observar, medir y registrar datos en forma precisa, utilizando instrumentos y unidades estandarizadas, organizándolos en tablas, gráficos y utilizando TIC cuando corresponda.'),
  crearOAH('d', 'Planificar y conducir una investigación', 'Usar materiales e instrumentos en forma segura y autónoma, como reglas, termómetros, entre otros, para hacer observaciones y mediciones.'),
  crearOAH('e', 'Analizar la evidencia y comunicar', 'Resumir las evidencias obtenidas a partir de sus observaciones para responder la pregunta inicial.'),
  crearOAH('f', 'Analizar la evidencia y comunicar', 'Comunicar y comparar con otros sus ideas, observaciones, mediciones y experiencias utilizando diagramas, material concreto, modelos, informes sencillos, presentaciones y TIC, entre otros.')
];

const OAH_CN_4B = [
  crearOAH('a', 'Observar y preguntar', 'Plantear preguntas y formular predicciones, en forma guiada, sobre objetos y eventos del entorno.'),
  crearOAH('b', 'Planificar y conducir una investigación', 'Planificar y conducir una investigación experimental y no experimental en forma guiada: obteniendo información para responder a preguntas dadas a partir de diversas fuentes, sobre la base de una pregunta formulada por ellos u otros, estableciendo un procedimiento previo simple para responderla y trabajando de forma individual o colaborativa.'),
  crearOAH('c', 'Planificar y conducir una investigación', 'Observar, medir, registrar y comparar datos en forma precisa con instrumentos de medición utilizando tablas, gráficos y TIC cuando corresponda.'),
  crearOAH('d', 'Planificar y conducir una investigación', 'Usar materiales e instrumentos en forma segura y autónoma, como reglas, termómetros y vasos graduados, entre otros, para hacer observaciones y mediciones.'),
  crearOAH('e', 'Analizar la evidencia y comunicar', 'Comparar sus predicciones con la pregunta inicial utilizando sus observaciones como evidencia para apoyar ideas.'),
  crearOAH('f', 'Analizar la evidencia y comunicar', 'Comunicar ideas, explicaciones, observaciones y mediciones, utilizando diagramas, modelos físicos, informes y presentaciones usando TIC.')
];

const OAH_CN_5B = [
  crearOAH('a', 'Observar y preguntar', 'Seleccionar preguntas significativas que se puedan investigar.'),
  crearOAH('b', 'Observar y preguntar', 'Formular predicciones de resultados de una investigación, de forma autónoma, fundamentándolas.'),
  crearOAH('c', 'Planificar y conducir una investigación', 'Planificar y llevar a cabo investigaciones guiadas experimentales y no experimentales: sobre la base de una pregunta formulada por ellos u otros, considerando el cambio de una sola variable, trabajando de forma individual o colaborativa y obteniendo información sobre el tema en estudio a partir de diversas fuentes.'),
  crearOAH('d', 'Planificar y conducir una investigación', 'Medir y registrar datos en forma precisa con instrumentos de medición, especificando las unidades de medida y comparándolos utilizando tablas, gráficos y TIC cuando corresponda.'),
  crearOAH('e', 'Planificar y conducir una investigación', 'Seleccionar materiales e instrumentos, usándolos de manera segura y adecuada e identificando los riesgos potenciales.'),
  crearOAH('f', 'Analizar la evidencia y comunicar', 'Formular explicaciones razonables y conclusiones a partir de la comparación entre los resultados obtenidos y sus predicciones.'),
  crearOAH('g', 'Analizar la evidencia y comunicar', 'Comunicar evidencias y conclusiones de una investigación, utilizando modelos, presentaciones, TIC e informes, entre otros.'),
  crearOAH('h', 'Analizar la evidencia y comunicar', 'Reflexionar y comunicar fortalezas y debilidades en la planificación y desarrollo de sus investigaciones en forma oral y escrita.')
];

const OAH_CN_6B = [
  crearOAH('a', 'Observar y preguntar', 'Identificar preguntas simples de carácter científico, que permitan realizar una investigación y formular una predicción de los resultados de ésta, fundamentándolos.'),
  crearOAH('b', 'Planificar y conducir una investigación', 'Planificar y llevar a cabo investigaciones experimentales y no experimentales de manera independiente: sobre la base de una pregunta formulada por ellos u otros, identificando variables que se mantienen, que se cambian y que dan resultado en una investigación experimental, trabajando de forma individual o colaborativa y obteniendo información sobre el tema en estudio a partir de diversas fuentes.'),
  crearOAH('c', 'Planificar y conducir una investigación', 'Medir y registrar datos en forma precisa con instrumentos de medición, especificando las unidades de medida, identificando patrones simples y usando las TIC cuando corresponda.'),
  crearOAH('d', 'Planificar y conducir una investigación', 'Seleccionar materiales e instrumentos, usándolos de manera segura y adecuada e identificando los riesgos potenciales.'),
  crearOAH('e', 'Analizar la evidencia y comunicar', 'Formular explicaciones razonables y conclusiones a partir de la comparación entre los resultados obtenidos en la experimentación y sus predicciones.'),
  crearOAH('f', 'Analizar la evidencia y comunicar', 'Comunicar y representar evidencias y conclusiones de una investigación, utilizando modelos, presentaciones, TIC e informes, entre otros.'),
  crearOAH('g', 'Analizar la evidencia y comunicar', 'Reflexionar, comunicar y proponer mejoras en sus investigaciones, identificando errores y aspectos a mejorar en sus procedimientos.')
];

// 7° Básico a II° Medio (Ciencias Naturales, Biología, Física y Química — 13 OAH oficiales a..m)
const OAH_CN_7B_2M = [
  crearOAH('a', 'Observar y plantear preguntas', 'Observar y describir objetos, procesos y fenómenos del mundo natural y tecnológico, usando los sentidos.'),
  crearOAH('b', 'Observar y plantear preguntas', 'Identificar preguntas y/o problemas que puedan ser resueltos mediante una investigación científica.'),
  crearOAH('c', 'Observar y plantear preguntas', 'Formular y fundamentar predicciones basadas en conocimiento científico.'),
  crearOAH('d', 'Planificar y conducir una investigación', 'Planificar una investigación experimental sobre la base de una pregunta y/o problema y diversas fuentes de información científica, considerando la selección de instrumentos y materiales, y el control de variables.'),
  crearOAH('e', 'Planificar y conducir una investigación', 'Planificar una investigación no experimental y/o documental a partir de una pregunta científica y de diversas fuentes de información, e identificar las ideas centrales de un documento.'),
  crearOAH('f', 'Planificar y conducir una investigación', 'Conducir investigaciones experimentales y/o no experimentales de manera segura y rigurosa, registrando evidencias y manejando materiales e instrumentos con precisión.'),
  crearOAH('g', 'Planificar y conducir una investigación', 'Organizar el trabajo colaborativo, asignando responsabilidades, comunicándose en forma efectiva y siguiendo normas de seguridad.'),
  crearOAH('h', 'Procesar y analizar la evidencia', 'Organizar y presentar datos cuantitativos y/o cualitativos en tablas, gráficos, modelos u otras representaciones, con la ayuda de las TIC.'),
  crearOAH('i', 'Procesar y analizar la evidencia', 'Crear, seleccionar, usar y ajustar modelos para describir mecanismos y para predecir y apoyar explicaciones sobre las relaciones entre las partes de un sistema.'),
  crearOAH('j', 'Procesar y analizar la evidencia', 'Examinar los resultados de una investigación científica para plantear inferencias y conclusiones, proponiendo tendencias, patrones o relaciones basadas en la evidencia.'),
  crearOAH('k', 'Evaluar', 'Evaluar la investigación científica con el fin de perfeccionarla, considerando la validez y confiabilidad de los resultados, la replicabilidad de los procedimientos, las posibles fuentes de error y las limitaciones tecnológicas.'),
  crearOAH('l', 'Comunicar', 'Comunicar y explicar conocimientos provenientes de investigaciones científicas, en forma oral y escrita, incluyendo tablas, gráficos, modelos y TIC.'),
  crearOAH('m', 'Comunicar', 'Discutir, en forma oral y escrita, las ideas para diseñar una investigación científica, las posibles aplicaciones y soluciones a problemas tecnológicos, las teorías, las predicciones y las conclusiones.')
];

// Ciencias para la Ciudadanía III° y IV° Medio (Decreto 193/2019 — 9 OAH oficiales a..i)
const OAH_CPC_3_4M = [
  crearOAH('a', 'Planificar y conducir una investigación', 'Formular preguntas y problemas sobre tópicos científicos de interés, a partir de la observación de fenómenos y/o la exploración de diversas fuentes.'),
  crearOAH('b', 'Planificar y conducir una investigación', 'Planificar y desarrollar investigaciones que permitan recoger evidencias y contrastar hipótesis, con apoyo de herramientas tecnológicas y matemáticas.'),
  crearOAH('c', 'Analizar e interpretar datos', 'Describir patrones, tendencias y relaciones entre datos, información y variables.'),
  crearOAH('d', 'Analizar e interpretar datos', 'Analizar las relaciones entre las partes de un sistema en fenómenos y problemas de interés, a partir de tablas, gráficos, diagramas y modelos.'),
  crearOAH('e', 'Construir explicaciones y diseñar soluciones', 'Construir, usar y comunicar argumentos científicos.'),
  crearOAH('f', 'Construir explicaciones y diseñar soluciones', 'Desarrollar y usar modelos basados en evidencia, para predecir y explicar mecanismos y fenómenos naturales.'),
  crearOAH('g', 'Construir explicaciones y diseñar soluciones', 'Diseñar proyectos para encontrar soluciones a problemas, usando la imaginación y la creatividad.'),
  crearOAH('h', 'Evaluar', 'Evaluar la validez de información proveniente de diversas fuentes, distinguiendo entre evidencia científica e interpretación, y analizar sus alcances y limitaciones.'),
  crearOAH('i', 'Evaluar', 'Analizar críticamente implicancias sociales, económicas, éticas y ambientales de problemas relacionados con controversias públicas que involucran ciencia y tecnología.')
];

const HABILIDADES_CIENCIAS_NATURALES_POR_NIVEL = {
  '1° Básico': OAH_CN_1B,
  '2° Básico': OAH_CN_2B,
  '3° Básico': OAH_CN_3B,
  '4° Básico': OAH_CN_4B,
  '5° Básico': OAH_CN_5B,
  '6° Básico': OAH_CN_6B,
  '7° Básico': OAH_CN_7B_2M,
  '8° Básico': OAH_CN_7B_2M
};

module.exports = {
  HABILIDADES_CIENCIAS_NATURALES_POR_NIVEL,
  OAH_CN_7B_2M,
  OAH_CPC_3_4M
};
