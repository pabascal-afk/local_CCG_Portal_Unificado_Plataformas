/**
 * Catálogo Oficial MINEDUC de Objetivos de Aprendizaje de Habilidades (OAH) — HUMANIDADES
 * Incluye Historia, Geografía y Ciencias Sociales (1° Básico a II° Medio),
 * Educación Ciudadana (III° y IV° Medio) y Filosofía (III° y IV° Medio).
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

const OAH_HIST_1B = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Secuenciar cronológicamente eventos de su familia.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Aplicar conceptos relacionados con el tiempo (días, semanas, meses, años, antes, después).'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Localizar a Chile en mapamundis o globos terráqueos y distinguir diferentes representaciones de la Tierra.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Orientarse en el espacio, utilizando categorías de ubicación relativa (derecha, izquierda, lejos, cerca, delante, detrás, arriba, abajo, adentro, afuera).'),
  crearOAH('e', 'Análisis y trabajo con fuentes', 'Obtener información explícita sobre su entorno a partir de fuentes orales y gráficas dadas (narraciones, fotografías, medios audiovisuales), mediante preguntas dirigidas.'),
  crearOAH('f', 'Pensamiento crítico', 'Formular opiniones sobre situaciones del presente y del pasado, propias de su entorno familiar, escolar o local, y sobre otros temas de su interés.'),
  crearOAH('g', 'Comunicación', 'Comunicar oralmente temas de su interés, experiencias personales o información sobre sí mismos, de manera clara y coherente.')
];

const OAH_HIST_2B = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Secuenciar cronológicamente eventos significativos ocurridos en la escuela o en la comunidad durante el año y leer líneas de tiempo simples.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Aplicar conceptos relacionados con el tiempo (pasado, presente, futuro, días, semanas, meses, años, antiguamente, este año, el año pasado, el año próximo).'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Identificar elementos de continuidad y cambio entre modos de vida del pasado y del presente.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Leer y comunicar información geográfica por medio de distintas herramientas (planos, mapas, globos terráqueos y diagramas).'),
  crearOAH('e', 'Pensamiento temporal y espacial', 'Orientarse en el espacio, utilizando categorías de ubicación relativa (derecha, izquierda, lejos, cerca) y asociando referentes locales (cordillera, cerro, mar u otros) a los puntos cardinales.'),
  crearOAH('f', 'Análisis y trabajo con fuentes', 'Obtener información explícita sobre el pasado y el presente a partir de imágenes y de fuentes escritas y orales dadas (narraciones, relatos históricos, leyendas, imágenes, mapas y preguntas a adultos cercanos), mediante preguntas dirigidas.'),
  crearOAH('g', 'Pensamiento crítico', 'Formular opiniones justificadas sobre temas de su interés.'),
  crearOAH('h', 'Comunicación', 'Participar en conversaciones grupales, respetando turnos y otros puntos de vista.'),
  crearOAH('i', 'Comunicación', 'Presentar temas dados en forma oral, visual o escrita, incorporando material de apoyo.')
];

const OAH_HIST_3B = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Leer y representar secuencias cronológicas y acontecimientos del pasado mediante líneas de tiempo.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Aplicar conceptos relacionados con el tiempo (pasado, presente, futuro, años, décadas, siglos, antiguo, moderno, a.C., d.C.).'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Comparar distintos aspectos (objetos, juegos, costumbres y actividades) entre sociedades y civilizaciones del pasado y del presente para identificar continuidades y cambios.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Leer y comunicar información geográfica por medio de distintas herramientas (planos, mapas, globos terráqueos y diagramas).'),
  crearOAH('e', 'Pensamiento temporal y espacial', 'Orientarse en el espacio, utilizando referencias, categorías de ubicación relativa y puntos cardinales.'),
  crearOAH('f', 'Análisis y trabajo con fuentes', 'Obtener información sobre el pasado y el presente a partir de diversas fuentes dadas (como entrevistas, narraciones, medios audiovisuales, mapas, textos, imágenes, gráficos, tablas y pictogramas, entre otros), mediante preguntas dirigidas.'),
  crearOAH('g', 'Pensamiento crítico', 'Formular opiniones fundamentadas sobre un tema de su interés o estudiado en el nivel.'),
  crearOAH('h', 'Comunicación', 'Participar en conversaciones grupales, intercambiando opiniones y respetando turnos y otros puntos de vista.'),
  crearOAH('i', 'Comunicación', 'Presentar, en forma oral, visual o escrita, temas de su interés o estudiados en el nivel, organizando la exposición e incorporando el material de apoyo pertinente.')
];

const OAH_HIST_4B = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Leer y representar secuencias cronológicas y acontecimientos del pasado mediante líneas de tiempo.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Aplicar conceptos relacionados con el tiempo (pasado, presente, futuro, décadas, antiguo, moderno, siglos, períodos, hitos).'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Comparar aspectos sociales, económicos, culturales y políticos entre sociedades y civilizaciones del pasado y del presente para identificar continuidades y cambios.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Usar herramientas geográficas para ubicar y caracterizar elementos del espacio geográfico, como paisajes, población y recursos naturales.'),
  crearOAH('e', 'Pensamiento temporal y espacial', 'Orientarse en el espacio, utilizando categorías de ubicación absoluta (coordenadas geográficas) y relativa.'),
  crearOAH('f', 'Análisis y trabajo con fuentes', 'Obtener información sobre el pasado y el presente a partir de diversas fuentes dadas (como entrevistas, narraciones, textos, medios audiovisuales, mapas, imágenes, gráficos, tablas y pictogramas, entre otros) y aplicar estrategias para registrar las ideas más relevantes.'),
  crearOAH('g', 'Análisis y trabajo con fuentes', 'Formular y responder preguntas con relación al pasado, al presente o al entorno geográfico, para profundizar sobre temas de su interés en textos y fuentes diversas.'),
  crearOAH('h', 'Pensamiento crítico', 'Formular opiniones fundamentadas sobre temas de su interés, apoyándose en datos y evidencia.'),
  crearOAH('i', 'Comunicación', 'Participar en conversaciones grupales, intercambiando opiniones sobre temas estudiados y respetando turnos y otros puntos de vista.'),
  crearOAH('j', 'Comunicación', 'Presentar, en forma oral, visual o escrita, temas de su interés o estudiados en el nivel, seleccionando información, organizando la exposición con una estructura adecuada e incorporando el material de apoyo pertinente.')
];

const OAH_HIST_5B = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Representar e interpretar secuencias cronológicas y acontecimientos del pasado mediante líneas de tiempo, distinguiendo períodos.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Aplicar conceptos relacionados con el tiempo (años, décadas, siglos, períodos, hitos) en relación con la historia de Chile.'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Analizar elementos de continuidad y de cambio en procesos de la historia de Chile y entre un período histórico y otro, considerando aspectos sociales, políticos, culturales y económicos.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Usar herramientas geográficas para ubicar, caracterizar y relacionar elementos del espacio geográfico, como regiones, climas, paisajes, población, recursos y riesgos naturales.'),
  crearOAH('e', 'Pensamiento temporal y espacial', 'Orientarse en el espacio, utilizando categorías de ubicación absoluta (coordenadas geográficas) y relativa.'),
  crearOAH('f', 'Análisis y trabajo con fuentes', 'Obtener información sobre el pasado y el presente a partir de diversas fuentes primarias y secundarias.'),
  crearOAH('g', 'Análisis y trabajo con fuentes', 'Investigar sobre temas del nivel y aplicar distintas estrategias para registrar y organizar la información obtenida de una fuente sobre un tema (como organizadores gráficos, tablas, lista de ideas principales y esquemas, entre otros).'),
  crearOAH('h', 'Pensamiento crítico', 'Formular y responder preguntas para profundizar sobre temas de su interés, en relación con el pasado, el presente o el entorno geográfico.'),
  crearOAH('i', 'Pensamiento crítico', 'Fundamentar opiniones respecto de temas estudiados en el nivel, utilizando fuentes, datos y evidencia.'),
  crearOAH('j', 'Pensamiento crítico', 'Comparar distintos puntos de vista respecto de un mismo tema.'),
  crearOAH('k', 'Pensamiento crítico', 'Identificar las causas de los procesos históricos estudiados y dar ejemplos que reflejen su carácter multicausal.'),
  crearOAH('l', 'Comunicación', 'Participar en conversaciones grupales, expresando opiniones fundamentadas, respetando puntos de vista y formulando preguntas relacionadas con el tema.'),
  crearOAH('m', 'Comunicación', 'Presentar, en forma oral, visual o escrita, temas estudiados en el nivel, organizando la exposición o el informe con una estructura adecuada e incorporando el material de apoyo pertinente.')
];

const OAH_HIST_6B = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Representar e interpretar secuencias cronológicas mediante líneas de tiempo simples y paralelas, e identificar períodos y acontecimientos simultáneos.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Aplicar conceptos relacionados con el tiempo (años, décadas, siglos, períodos, hitos) y utilizarlos en relación con la historia de Chile.'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Analizar elementos de continuidad y de cambio en procesos, entre períodos históricos y en relación con la actualidad, considerando aspectos sociales, políticos, culturales y económicos.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Usar herramientas geográficas para ubicar, caracterizar y relacionar elementos del espacio geográfico, como regiones, climas, paisajes, población, recursos y riesgos naturales.'),
  crearOAH('e', 'Análisis y trabajo con fuentes', 'Obtener información sobre el pasado y el presente a partir de diversas fuentes primarias y secundarias, identificando el contexto histórico e infiriendo la intención o la función original de estas fuentes.'),
  crearOAH('f', 'Análisis y trabajo con fuentes', 'Investigar sobre temas del nivel y aplicar distintas estrategias para registrar y organizar la información obtenida de dos o más fuentes sobre un tema (como organizadores gráficos, tablas, lista de ideas principales y esquemas, entre otros).'),
  crearOAH('g', 'Análisis y trabajo con fuentes', 'Contrastar información a partir de dos fuentes históricas y/o geográficas distintas, por medio de preguntas dirigidas, y extraer conclusiones.'),
  crearOAH('h', 'Pensamiento crítico', 'Formular y responder preguntas para profundizar sobre temas de su interés, con relación al pasado, al presente o al entorno geográfico.'),
  crearOAH('i', 'Pensamiento crítico', 'Fundamentar opiniones respecto de temas estudiados en el nivel, utilizando fuentes, datos y evidencia.'),
  crearOAH('j', 'Pensamiento crítico', 'Comparar distintos puntos de vista respecto de un mismo tema.'),
  crearOAH('k', 'Pensamiento crítico', 'Evaluar posibles soluciones frente a un problema o proyecto y justificar su elección.'),
  crearOAH('l', 'Pensamiento crítico', 'Explicar las causas de un proceso histórico, reconociendo su carácter multicausal.'),
  crearOAH('m', 'Comunicación', 'Participar en conversaciones grupales, expresando opiniones fundamentadas, respetando puntos de vista y formulando preguntas relacionadas con el tema.'),
  crearOAH('n', 'Comunicación', 'Presentar, en forma oral, visual o escrita, temas estudiados en el nivel, organizando la exposición o el informe con una estructura adecuada, incorporando el material de apoyo pertinente y respondiendo preguntas de la audiencia.')
];

const OAH_HIST_7_8B = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Interpretar periodizaciones históricas mediante líneas de tiempo, reconociendo la duración, la sucesión y la simultaneidad de acontecimientos o procesos históricos vistos en el nivel.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Analizar elementos de continuidad y cambio entre períodos y procesos abordados en el nivel.'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Representar la ubicación y características de los lugares, y los diferentes tipos de información geográfica, por medio de la construcción de mapas a diferentes escalas y de la utilización de herramientas geográficas y tecnológicas.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Interpretar datos e información geográfica, utilizando tecnología apropiada para identificar distribuciones espaciales y patrones, y explicar las relaciones entre estos.'),
  crearOAH('e', 'Análisis y trabajo con fuentes', 'Seleccionar fuentes de información, considerando la confiabilidad de la fuente (autor, origen o contexto, intención), la relevancia y valor de la información y el uso de diversas fuentes para obtener información que permita enriquecer y profundizar el análisis.'),
  crearOAH('f', 'Análisis y trabajo con fuentes', 'Analizar y comparar la información obtenida de diversas fuentes para utilizarla como evidencia para elaborar y responder preguntas sobre temas del nivel.'),
  crearOAH('g', 'Análisis y trabajo con fuentes', 'Investigar sobre temas del nivel, considerando la definición de un problema y/o pregunta de investigación, la planificación, la búsqueda y selección de fuentes, el registro y análisis de información y la elaboración de conclusiones.'),
  crearOAH('h', 'Pensamiento crítico', 'Aplicar habilidades de pensamiento crítico tales como: formular preguntas significativas, hacer inferencias fundadas, fundamentar opiniones en base a evidencia, comparar puntos de vista, evaluar alternativas de solución, establecer relaciones de multicausalidad y evaluar información cuantitativa.'),
  crearOAH('i', 'Comunicación', 'Participar en conversaciones grupales y debates, expresando opiniones fundamentadas mediante fuentes, respetando puntos de vista y formulando preguntas relacionadas con el tema.'),
  crearOAH('j', 'Comunicación', 'Comunicar los resultados de sus investigaciones de forma oral, escrita y por otros medios, utilizando una estructura lógica y efectiva y argumentos basados en evidencia pertinente.')
];

const OAH_HIST_1_2M = [
  crearOAH('a', 'Pensamiento temporal y espacial', 'Establecer y fundamentar periodizaciones históricas mediante líneas de tiempo, reconociendo la sucesión y la simultaneidad de acontecimientos o procesos históricos vistos en el nivel.'),
  crearOAH('b', 'Pensamiento temporal y espacial', 'Analizar elementos de continuidad y cambio entre períodos y procesos abordados en el nivel.'),
  crearOAH('c', 'Pensamiento temporal y espacial', 'Distinguir las distintas duraciones (tiempo corto, medio y largo) y los diferentes ritmos o velocidades con que suceden los fenómenos históricos.'),
  crearOAH('d', 'Pensamiento temporal y espacial', 'Representar la distribución espacial de diferentes fenómenos geográficos e históricos, por medio de la construcción de mapas a diferentes escalas y de la utilización de herramientas geográficas y tecnológicas.'),
  crearOAH('e', 'Pensamiento temporal y espacial', 'Analizar datos e información geográfica, utilizando TIC u otras herramientas geográficas para elaborar inferencias, proponer tendencias, relaciones y explicaciones de los patrones, y plantear predicciones respecto a los contenidos del nivel.'),
  crearOAH('f', 'Análisis y trabajo con fuentes', 'Seleccionar fuentes de información, considerando la confiabilidad de la fuente (autor, origen o contexto, intención, validez de los datos), la relevancia y valor de la información, y el uso de diversas fuentes para enriquecer y profundizar el análisis.'),
  crearOAH('g', 'Análisis y trabajo con fuentes', 'Analizar y evaluar críticamente la información de diversas fuentes para utilizarla como evidencia en argumentaciones sobre temas del nivel.'),
  crearOAH('h', 'Análisis y trabajo con fuentes', 'Comparar distintas interpretaciones historiográficas y geográficas sobre los temas estudiados en el nivel.'),
  crearOAH('i', 'Análisis y trabajo con fuentes', 'Investigar sobre temas del nivel, considerando la definición de un problema y/o pregunta de investigación, la elaboración y fundamentación de hipótesis, la planificación de la investigación, el marco teórico, la citación con normas estandarizadas, el análisis de resultados y conclusiones.'),
  crearOAH('j', 'Pensamiento crítico', 'Aplicar habilidades de pensamiento crítico tales como: formular preguntas significativas, inferir y elaborar conclusiones, cuestionar simplificaciones y prejuicios, argumentar en base a evidencia, analizar puntos de vista e identificar sesgos, comparar y contrastar procesos y analizar la multicausalidad.'),
  crearOAH('k', 'Comunicación', 'Participar activamente en conversaciones grupales y debates, argumentando opiniones, posturas y propuestas para llegar a acuerdos, y profundizando en el intercambio de ideas.'),
  crearOAH('l', 'Comunicación', 'Comunicar los resultados de sus investigaciones por diversos medios, utilizando una estructura lógica y efectiva, y argumentos basados en evidencia pertinente.'),
  crearOAH('m', 'Comunicación', 'Desarrollar una argumentación escrita utilizando términos y conceptos históricos y geográficos, que incluya ideas, análisis y evidencia pertinente.')
];

const OAH_EDUCACION_CIUDADANA_3_4M = [
  crearOAH('a', 'Investigación', 'Investigar sobre la realidad considerando: formulación de preguntas o problemas de investigación a partir de la observación de fenómenos; levantamiento de información a partir de métodos y técnicas propias de las ciencias sociales; análisis crítico de las evidencias y evaluación de su validez, considerando su uso ético para respaldar opiniones; definición del marco teórico y conceptos disciplinares; y análisis de las propias conclusiones en relación con los supuestos iniciales.'),
  crearOAH('b', 'Pensamiento crítico', 'Hacer conexiones entre fenómenos, acontecimientos y/o procesos de la realidad considerando conceptos como multidimensionalidad, multicausalidad y multiescalaridad, temporalidad, y variables y patrones.'),
  crearOAH('c', 'Pensamiento crítico', 'Elaborar interpretaciones y argumentos, basados en fuentes variadas y pertinentes, haciendo uso ético de la información.'),
  crearOAH('d', 'Pensamiento crítico', 'Analizar interpretaciones y perspectivas de diversas fuentes, considerando propósito, intencionalidad, enfoque y contexto del autor, y las preguntas que intenta responder.'),
  crearOAH('e', 'Pensamiento crítico', 'Evaluar la validez de las propias interpretaciones sobre acontecimientos, fenómenos y procesos estudiados, a través del diálogo y el uso de fuentes.'),
  crearOAH('f', 'Pensamiento crítico', 'Elaborar juicios éticos de manera rigurosa y basados en conocimiento disciplinar sobre hitos, procesos, políticas públicas o problemas socioambientales y ciudadanos.'),
  crearOAH('g', 'Comunicación', 'Comunicar explicaciones, conclusiones u opiniones fundamentadas haciendo uso de lenguaje, las normas y convenciones de la disciplina, y evaluando su impacto en la audiencia.')
];

const OAH_FILOSOFIA_3_4M = [
  crearOAH('a', 'Formular preguntas', 'Formular preguntas significativas para su vida a partir del análisis de conceptos y teorías filosóficas, poniendo en duda aquello que aparece como cierto o dado y proyectando diversas respuestas posibles.'),
  crearOAH('b', 'Analizar problemas filosóficos', 'Analizar y fundamentar problemas presentes en textos filosóficos, considerando sus supuestos, conceptos, métodos de razonamiento e implicancias en la vida cotidiana.'),
  crearOAH('c', 'Participar en diálogos', 'Participar en diálogos sobre grandes problemas de la filosofía pertinentes para sus contextos, sostenidos a partir de argumentos de los distintos participantes, utilizando métodos de razonamiento filosófico y valorando la controversia y la diversidad como factores fundamentales para el desarrollo del pensamiento.'),
  crearOAH('d', 'Elaborar visiones personales', 'Elaborar visiones personales respecto de problemas filosóficos a partir de las perspectivas de diversos filósofos, siendo capaces tanto de reconstruir sus fundamentos como de cuestionarlos y plantear nuevos puntos de vista.')
];

const HABILIDADES_HISTORIA_POR_NIVEL = {
  '1° Básico': OAH_HIST_1B,
  '2° Básico': OAH_HIST_2B,
  '3° Básico': OAH_HIST_3B,
  '4° Básico': OAH_HIST_4B,
  '5° Básico': OAH_HIST_5B,
  '6° Básico': OAH_HIST_6B,
  '7° Básico': OAH_HIST_7_8B,
  '8° Básico': OAH_HIST_7_8B,
  'I° Medio': OAH_HIST_1_2M,
  'II° Medio': OAH_HIST_1_2M
};

module.exports = {
  HABILIDADES_HISTORIA_POR_NIVEL,
  OAH_EDUCACION_CIUDADANA_3_4M,
  OAH_FILOSOFIA_3_4M
};
