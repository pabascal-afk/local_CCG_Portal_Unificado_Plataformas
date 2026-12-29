/**
 * Catálogo Oficial MINEDUC de Objetivos de Aprendizaje de Habilidades (OAH) — MATEMÁTICA
 * Fuentes: Bases Curriculares Decreto 439/2012 (1° a 6° Básico),
 * Decretos 614/2013 y 369/2015 (7° Básico a II° Medio) y Decreto 193/2019 (III° y IV° Medio).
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

const OAH_MAT_1B = [
  crearOAH('a', 'Resolver problemas', 'Emplear diversas estrategias para resolver problemas.'),
  crearOAH('b', 'Resolver problemas', 'Comprobar enunciados, usando material concreto y gráfico.'),
  crearOAH('c', 'Resolver problemas', 'Expresar un problema con sus propias palabras.'),
  crearOAH('d', 'Argumentar y comunicar', 'Describir situaciones del entorno con lenguaje matemático.'),
  crearOAH('e', 'Argumentar y comunicar', 'Comunicar el resultado de descubrimientos de relaciones, patrones y reglas, entre otros, empleando expresiones matemáticas.'),
  crearOAH('f', 'Argumentar y comunicar', 'Explicar las soluciones propias y los procedimientos utilizados.'),
  crearOAH('g', 'Modelar', 'Aplicar modelos que involucren sumas, restas y orden de cantidades.'),
  crearOAH('h', 'Modelar', 'Expresar, a partir de representaciones pictóricas y explicaciones dadas, acciones y situaciones cotidianas en lenguaje matemático.'),
  crearOAH('i', 'Representar', 'Elegir y utilizar representaciones concretas, pictóricas y simbólicas para representar enunciados.'),
  crearOAH('j', 'Representar', 'Crear un relato basado en una expresión matemática simple.')
];

const OAH_MAT_2B = [
  crearOAH('a', 'Resolver problemas', 'Emplear diversas estrategias para resolver problemas: por medio de ensayo y error y aplicando conocimientos adquiridos.'),
  crearOAH('b', 'Resolver problemas', 'Comprobar enunciados, usando material concreto y gráfico.'),
  crearOAH('c', 'Resolver problemas', 'Describir situaciones de la realidad con lenguaje matemático.'),
  crearOAH('d', 'Argumentar y comunicar', 'Comunicar el resultado de descubrimientos de relaciones, patrones y reglas, entre otros, empleando expresiones matemáticas.'),
  crearOAH('e', 'Argumentar y comunicar', 'Explicar las soluciones propias y los procedimientos utilizados.'),
  crearOAH('f', 'Modelar', 'Aplicar y seleccionar modelos que involucren sumas, restas y orden de cantidades.'),
  crearOAH('g', 'Modelar', 'Expresar, a partir de representaciones pictóricas y explicaciones dadas, acciones y situaciones cotidianas en lenguaje matemático.'),
  crearOAH('h', 'Representar', 'Elegir y utilizar representaciones concretas, pictóricas y simbólicas para representar enunciados.'),
  crearOAH('i', 'Representar', 'Crear un relato basado en una expresión matemática simple.')
];

const OAH_MAT_3B = [
  crearOAH('a', 'Resolver problemas', 'Resolver problemas dados o creados.'),
  crearOAH('b', 'Resolver problemas', 'Emplear diversas estrategias para resolver problemas y alcanzar respuestas adecuadas, como la estrategia de los 4 pasos: entender, planificar, hacer y comprobar.'),
  crearOAH('c', 'Resolver problemas', 'Transferir los procedimientos utilizados en situaciones ya resueltas a problemas similares.'),
  crearOAH('d', 'Argumentar y comunicar', 'Formular preguntas para profundizar el conocimiento y la comprensión.'),
  crearOAH('e', 'Argumentar y comunicar', 'Descubrir regularidades matemáticas —la estructura de las operaciones inversas, el valor posicional en el sistema decimal, patrones como los múltiplos— y comunicarlas a otros.'),
  crearOAH('f', 'Argumentar y comunicar', 'Hacer deducciones matemáticas de manera concreta.'),
  crearOAH('g', 'Argumentar y comunicar', 'Describir una situación del entorno con una expresión matemática, con una ecuación o con una representación pictórica.'),
  crearOAH('h', 'Argumentar y comunicar', 'Escuchar el razonamiento de otros para enriquecerse y para corregir errores.'),
  crearOAH('i', 'Modelar', 'Aplicar, seleccionar y evaluar modelos que involucren las cuatro operaciones y la ubicación en la recta numérica y en el plano.'),
  crearOAH('j', 'Modelar', 'Expresar, a partir de representaciones pictóricas y explicaciones dadas, acciones y situaciones cotidianas en lenguaje matemático.'),
  crearOAH('k', 'Modelar', 'Identificar regularidades en expresiones numéricas y geométricas.'),
  crearOAH('l', 'Representar', 'Utilizar formas de representación adecuadas, como esquemas y tablas, con un lenguaje técnico específico y con los símbolos matemáticos correctos.'),
  crearOAH('m', 'Representar', 'Crear un problema real a partir de una expresión matemática, una ecuación o una representación.'),
  crearOAH('n', 'Representar', 'Transferir una situación de un nivel de representación a otro (por ejemplo: de lo concreto a lo pictórico y de lo pictórico a lo simbólico, y viceversa).')
];

const OAH_MAT_4B = [
  crearOAH('a', 'Resolver problemas', 'Resolver problemas dados o creados.'),
  crearOAH('b', 'Resolver problemas', 'Emplear diversas estrategias para resolver problemas y alcanzar respuestas adecuadas, como la estrategia de los 4 pasos: entender, planificar, hacer y comprobar.'),
  crearOAH('c', 'Resolver problemas', 'Transferir los procedimientos utilizados en situaciones ya resueltas a problemas similares.'),
  crearOAH('d', 'Argumentar y comunicar', 'Formular preguntas para profundizar el conocimiento y la comprensión.'),
  crearOAH('e', 'Argumentar y comunicar', 'Descubrir regularidades matemáticas —la estructura de las operaciones inversas, el valor posicional en el sistema decimal, patrones como los múltiplos— y comunicarlas a otros.'),
  crearOAH('f', 'Argumentar y comunicar', 'Hacer deducciones matemáticas.'),
  crearOAH('g', 'Argumentar y comunicar', 'Comprobar una solución y fundamentar su razonamiento.'),
  crearOAH('h', 'Argumentar y comunicar', 'Escuchar el razonamiento de otros para enriquecerse y para corregir errores.'),
  crearOAH('i', 'Modelar', 'Aplicar, seleccionar, modificar y evaluar modelos que involucren las cuatro operaciones con números naturales y fracciones, la ubicación en la recta numérica y en el plano, y el análisis de datos.'),
  crearOAH('j', 'Modelar', 'Expresar, a partir de representaciones pictóricas y explicaciones dadas, acciones y situaciones cotidianas en lenguaje matemático.'),
  crearOAH('k', 'Modelar', 'Identificar regularidades en expresiones numéricas y geométricas.'),
  crearOAH('l', 'Representar', 'Utilizar formas de representación adecuadas, como esquemas y tablas, con un lenguaje técnico específico y con los símbolos matemáticos correctos.'),
  crearOAH('m', 'Representar', 'Crear un problema real a partir de una expresión matemática, una ecuación o una representación.'),
  crearOAH('n', 'Representar', 'Transferir una situación de un nivel de representación a otro (por ejemplo: de lo concreto a lo pictórico y de lo pictórico a lo simbólico, y viceversa).')
];

const OAH_MAT_5B = [
  crearOAH('a', 'Resolver problemas', 'Reconocer e identificar los datos esenciales de un problema matemático.'),
  crearOAH('b', 'Resolver problemas', 'Resolver problemas aplicando una variedad de estrategias, como la estrategia de los 4 pasos: entender, planificar, hacer y comprobar.'),
  crearOAH('c', 'Resolver problemas', 'Comprender y evaluar estrategias de resolución de problemas de otros.'),
  crearOAH('d', 'Argumentar y comunicar', 'Formular preguntas y posibles respuestas frente a suposiciones y reglas matemáticas.'),
  crearOAH('e', 'Argumentar y comunicar', 'Comprobar reglas y propiedades.'),
  crearOAH('f', 'Argumentar y comunicar', 'Comunicar de manera escrita y verbal razonamientos matemáticos: describiendo los procedimientos utilizados y usando los términos matemáticos pertinentes.'),
  crearOAH('g', 'Argumentar y comunicar', 'Identificar un error, explicar su causa y corregirlo.'),
  crearOAH('h', 'Argumentar y comunicar', 'Documentar el procedimiento para resolver problemas, registrándolo en forma estructurada y comprensible.'),
  crearOAH('i', 'Modelar', 'Aplicar, seleccionar, modificar y evaluar modelos que involucren las cuatro operaciones con decimales y fracciones, la ubicación en la recta numérica y el plano, el análisis de datos y predicciones de probabilidades sobre la base de experimentos aleatorios.'),
  crearOAH('j', 'Modelar', 'Traducir expresiones en lenguaje cotidiano a lenguaje matemático y viceversa.'),
  crearOAH('k', 'Modelar', 'Modelar matemáticamente situaciones cotidianas: organizando datos, identificando patrones o regularidades y usando simbología matemática para expresarlas.'),
  crearOAH('l', 'Representar', 'Extraer información del entorno y representarla matemáticamente en diagramas, tablas y gráficos, interpretando los datos extraídos.'),
  crearOAH('m', 'Representar', 'Usar representaciones y estrategias para comprender mejor problemas e información matemática.'),
  crearOAH('n', 'Representar', 'Imaginar una situación y expresarla por medio de modelos matemáticos.')
];

const OAH_MAT_6B = [
  crearOAH('a', 'Resolver problemas', 'Reconocer e identificar los datos esenciales de un problema matemático.'),
  crearOAH('b', 'Resolver problemas', 'Resolver problemas aplicando una variedad de estrategias, como la estrategia de los 4 pasos: entender, planificar, hacer y comprobar.'),
  crearOAH('c', 'Argumentar y comunicar', 'Formular preguntas y posibles respuestas frente a suposiciones y reglas matemáticas.'),
  crearOAH('d', 'Argumentar y comunicar', 'Comprobar reglas y propiedades.'),
  crearOAH('e', 'Argumentar y comunicar', 'Comunicar de manera escrita y verbal razonamientos matemáticos: describiendo los procedimientos utilizados y usando los términos matemáticos pertinentes.'),
  crearOAH('f', 'Argumentar y comunicar', 'Comprender y evaluar estrategias de resolución de problemas de otros.'),
  crearOAH('g', 'Argumentar y comunicar', 'Identificar un error, explicar su causa y corregirlo.'),
  crearOAH('h', 'Argumentar y comunicar', 'Documentar el proceso de aprendizaje, registrándolo en forma estructurada y comprensible.'),
  crearOAH('i', 'Modelar', 'Aplicar, seleccionar, modificar y evaluar modelos que involucren las cuatro operaciones, la ubicación en la recta numérica y el plano, el análisis de datos, predicciones acerca de la probabilidad de ocurrencia de eventos, y reglas con lenguaje algebraico.'),
  crearOAH('j', 'Modelar', 'Traducir expresiones en lenguaje cotidiano a lenguaje matemático y viceversa.'),
  crearOAH('k', 'Modelar', 'Modelar matemáticamente situaciones cotidianas: organizando datos, identificando patrones o regularidades y usando simbología matemática para expresarlas.'),
  crearOAH('l', 'Representar', 'Extraer información del entorno y representarla matemáticamente en diagramas, tablas y gráficos, interpretando los datos extraídos.'),
  crearOAH('m', 'Representar', 'Usar representaciones y estrategias para comprender mejor problemas e información matemática.'),
  crearOAH('n', 'Representar', 'Imaginar una situación y expresarla por medio de modelos matemáticos.')
];

const OAH_MAT_7_8B = [
  crearOAH('a', 'Resolver problemas', 'Resolver problemas utilizando estrategias tales como: destacar la información dada, usar un proceso de ensayo y error sistemático, aplicar procesos reversibles, descartar información irrelevante y usar problemas similares.'),
  crearOAH('b', 'Resolver problemas', 'Evaluar procedimientos y comprobar resultados propios y de otros, de un problema matemático.'),
  crearOAH('c', 'Resolver problemas', 'Utilizar sus propias palabras, gráficos y símbolos matemáticos para presentar sus ideas o soluciones.'),
  crearOAH('d', 'Argumentar y comunicar', 'Describir relaciones y situaciones matemáticas de manera verbal y usando símbolos.'),
  crearOAH('e', 'Argumentar y comunicar', 'Explicar y fundamentar: soluciones propias y los procedimientos utilizados; resultados mediante definiciones, axiomas, propiedades y teoremas.'),
  crearOAH('f', 'Argumentar y comunicar', 'Fundamentar conjeturas dando ejemplos y contraejemplos.'),
  crearOAH('g', 'Argumentar y comunicar', 'Evaluar la argumentación de otros dando razones.'),
  crearOAH('h', 'Modelar', 'Usar modelos, realizando cálculos, estimaciones y simulaciones, tanto manualmente como con ayuda de instrumentos, para resolver problemas de otras asignaturas y de la vida diaria.'),
  crearOAH('i', 'Modelar', 'Seleccionar y ajustar modelos para resolver problemas asociados a ecuaciones e inecuaciones de la forma ax + b >,<,= c (a, b, c en Q), comparando dependencias lineales.'),
  crearOAH('j', 'Modelar', 'Evaluar la pertinencia de modelos: en relación con el problema presentado y considerando sus limitaciones.'),
  crearOAH('k', 'Representar', 'Elegir y utilizar representaciones concretas, pictóricas y simbólicas para enunciados y situaciones en contextos diversos (tablas, gráficos, recta numérica, entre otros).'),
  crearOAH('l', 'Representar', 'Relacionar y contrastar información entre distintos niveles de representación.'),
  crearOAH('m', 'Representar', 'Representar y ejemplificar utilizando analogías, metáforas y situaciones familiares para resolver problemas.')
];

const OAH_MAT_1_2M = [
  crearOAH('a', 'Resolver problemas', 'Resolver problemas utilizando estrategias como las siguientes: simplificar el problema y estimar el resultado, descomponer el problema en subproblemas más sencillos, buscar patrones y usar herramientas computacionales.'),
  crearOAH('b', 'Resolver problemas', 'Evaluar el proceso y comprobar resultados y soluciones dadas de un problema matemático.'),
  crearOAH('c', 'Resolver problemas', 'Utilizar lenguaje matemático para identificar sus propias ideas o respuestas.'),
  crearOAH('d', 'Argumentar y comunicar', 'Describir relaciones y situaciones matemáticas usando lenguaje matemático, esquemas y gráficos.'),
  crearOAH('e', 'Argumentar y comunicar', 'Explicar: soluciones propias y los procedimientos utilizados; demostraciones de resultados mediante definiciones, axiomas, propiedades y teoremas.'),
  crearOAH('f', 'Argumentar y comunicar', 'Fundamentar conjeturas usando lenguaje algebraico para comprobar o descartar la validez de los enunciados.'),
  crearOAH('g', 'Argumentar y comunicar', 'Realizar demostraciones simples de resultados e identificar en una demostración si hay saltos o errores.'),
  crearOAH('h', 'Modelar', 'Usar modelos, utilizando un lenguaje funcional para resolver problemas cotidianos y para representar patrones y fenómenos de la ciencia y la realidad.'),
  crearOAH('i', 'Modelar', 'Seleccionar modelos e identificar cuándo dos variables dependen lineal o cuadráticamente, o en forma inversamente proporcional, en un intervalo de valores.'),
  crearOAH('j', 'Modelar', 'Ajustar modelos, eligiendo los parámetros adecuados para que se acerquen más a la realidad.'),
  crearOAH('k', 'Modelar', 'Evaluar modelos, comparándolos entre sí y con la realidad y determinando sus limitaciones.'),
  crearOAH('l', 'Representar', 'Elegir o elaborar representaciones de acuerdo a las necesidades de la actividad, identificando sus limitaciones y validez de estas.'),
  crearOAH('m', 'Representar', 'Transitar entre los distintos niveles de representación de funciones.'),
  crearOAH('n', 'Representar', 'Organizar, analizar y hacer inferencias acerca de información representada en tablas y gráficos.'),
  crearOAH('o', 'Representar', 'Representar y ejemplificar utilizando analogías, metáforas y situaciones familiares para resolver problemas.')
];

const OAH_MAT_3_4M = [
  crearOAH('a', 'Resolver problemas', 'Construir y evaluar estrategias de manera colaborativa al resolver problemas no rutinarios.'),
  crearOAH('b', 'Resolver problemas', 'Resolver problemas que impliquen variar algunos parámetros en el modelo utilizado y observar cómo eso influye en los resultados obtenidos.'),
  crearOAH('c', 'Argumentar y comunicar', 'Tomar decisiones fundamentadas en evidencia estadística y/o en la evaluación de resultados obtenidos a partir de un modelo probabilístico.'),
  crearOAH('d', 'Argumentar y comunicar', 'Argumentar, utilizando lenguaje simbólico y diferentes representaciones, para justificar la veracidad o falsedad de una conjetura, y evaluar el alcance y los límites de los argumentos utilizados.'),
  crearOAH('e', 'Modelar', 'Construir modelos realizando conexiones entre variables para predecir posibles escenarios de solución a un problema, y tomar decisiones fundamentadas.'),
  crearOAH('f', 'Modelar', 'Evaluar modelos para estudiar un fenómeno, analizando críticamente las simplificaciones requeridas y considerando las limitaciones de aquellos.'),
  crearOAH('g', 'Representar', 'Elaborar representaciones, tanto en forma manual como digital, y justificar cómo una misma información puede ser utilizada según el tipo de representación.'),
  crearOAH('h', 'Representar', 'Evaluar diferentes representaciones, de acuerdo a su pertinencia con el problema a solucionar.'),
  crearOAH('i', 'Habilidades digitales', 'Buscar, seleccionar, manejar y producir información matemática/cuantitativa confiable a través de la web.'),
  crearOAH('j', 'Habilidades digitales', 'Desarrollar un trabajo colaborativo en línea para discusión y resolución de tareas matemáticas, usando herramientas electrónicas de productividad, entornos virtuales y redes sociales.'),
  crearOAH('k', 'Habilidades digitales', 'Analizar y evaluar el impacto de las tecnologías digitales en contextos sociales, económicos y culturales.'),
  crearOAH('l', 'Habilidades digitales', 'Conocer tanto los derechos propios como los de los otros, y aplicar estrategias de protección de la información en ambientes digitales.')
];

const HABILIDADES_MATEMATICA_POR_NIVEL = {
  '1° Básico': OAH_MAT_1B,
  '2° Básico': OAH_MAT_2B,
  '3° Básico': OAH_MAT_3B,
  '4° Básico': OAH_MAT_4B,
  '5° Básico': OAH_MAT_5B,
  '6° Básico': OAH_MAT_6B,
  '7° Básico': OAH_MAT_7_8B,
  '8° Básico': OAH_MAT_7_8B,
  'I° Medio': OAH_MAT_1_2M,
  'II° Medio': OAH_MAT_1_2M,
  'III° Medio': OAH_MAT_3_4M,
  'IV° Medio': OAH_MAT_3_4M
};

module.exports = {
  HABILIDADES_MATEMATICA_POR_NIVEL
};
