const LENGUAJE_3_4 = [];

function addUnidad(nivel, asignatura, unidad, nombreUnidad, lista) {
  for (const [codigo, eje, categoria, descripcion, indicadores] of lista) {
    LENGUAJE_3_4.push({
      nivel,
      asignatura,
      unidad,
      nombre_unidad: nombreUnidad,
      eje,
      codigo,
      categoria,
      descripcion,
      indicadores
    });
  }
}

const TXT_3B_04 = 'Profundizar su comprensión de las narraciones leídas: extrayendo información explícita e implícita; reconstruyendo la secuencia de las acciones en la historia; describiendo a los personajes; describiendo el ambiente en que ocurre la acción; expresando opiniones fundamentadas sobre hechos y situaciones del texto; emitiendo una opinión sobre los personajes.';
const TXT_3B_06 = 'Leer independientemente y comprender textos no literarios (cartas, biografías, relatos históricos, instrucciones, libros y artículos informativos, noticias, etc.) para ampliar su conocimiento del mundo y formarse una opinión: extrayendo información explícita e implícita; utilizando los organizadores de textos expositivos (títulos, subtítulos, índice y glosario) para encontrar información específica; comprendiendo la información que aportan las ilustraciones, símbolos y pictogramas a un texto.';
const TXT_3B_18 = 'Escribir, revisar y editar sus textos para satisfacer un propósito y transmitir sus ideas con claridad.';

// ==========================================
// 3° BÁSICO - LENGUAJE Y COMUNICACIÓN (OA 01..31)
// ==========================================
addUnidad('3° BASICO', 'LENGUAJE Y COMUNICACION', 1, 'Unidad 1: Profundización de la comprensión de narraciones, uso de diccionario y escritura creativa', [
  ['OA 01', 'Lectura', 'Complementario', 'Leer en voz alta de manera fluida variados textos apropiados a su edad: pronunciando cada palabra con precisión; respetando la coma, el punto y los signos de exclamación e interrogación; leyendo con velocidad adecuada para el nivel.', ['Leen en voz alta respetando signos de puntuación y con entonación adecuada al sentido del texto.']],
  ['OA 03', 'Lectura', 'Complementario', 'Leer y familiarizarse con un amplio repertorio de literatura para aumentar su conocimiento del mundo y desarrollar su imaginación; por ejemplo: poemas, cuentos folclóricos y de autor, fábulas, leyendas, mitos, novelas, historietas, otros.', ['Relacionan aspectos de un texto literario leído con otros textos del mismo género o autor.']],
  ['OA 04', 'Lectura', 'Basal', TXT_3B_04, ['Describen física y psicológicamente a los personajes y el ambiente del relato.', 'Fundamentan sus opiniones con ejemplos extraídos del texto.']],
  ['OA 06', 'Lectura', 'Basal', TXT_3B_06, ['Explican la información que aportan ilustraciones, diagramas y tablas en textos informativos.', 'Extraen información explícita e implícita de noticias y biografías.']],
  ['OA 08', 'Lectura', 'Complementario', 'Asistir habitualmente a la biblioteca para satisfacer diversos propósitos (encontrar información, elegir libros, estudiar o trabajar), cuidando el material en favor del uso común.', ['Seleccionan textos literarios e informativos en la biblioteca escolar respetando las normas del espacio común.']],
  ['OA 10', 'Lectura', 'Complementario', 'Determinar el significado de palabras desconocidas, usando claves contextuales o el conocimiento de raíces (morfemas de base), prefijos y sufijos.', ['Infieren el significado de palabras nuevas a partir del contexto y del análisis de raíces, prefijos y sufijos.']],
  ['OA 11', 'Lectura', 'Complementario', 'Determinar el significado de palabras desconocidas, usando el orden alfabético para encontrarlas en un diccionario infantil o ilustrado.', ['Ubican palabras desconocidas en el diccionario aplicando el orden alfabético y seleccionan la acepción adecuada.']],
  ['OA 12', 'Escritura', 'Basal', 'Escribir frecuentemente, para desarrollar la creatividad y expresar sus ideas, textos como poemas, diarios de vida, cuentos, anécdotas, cartas, comentarios sobre sus lecturas, etc.', ['Escriben comentarios de lectura y relatos personales de forma regular.']],
  ['OA 16', 'Escritura', 'Complementario', 'Escribir con letra clara para que pueda ser leída por otros con facilidad.', ['Redactan sus textos con letra clara y ordenada asegurando su legibilidad.']],
  ['OA 17', 'Escritura', 'Complementario', 'Planificar la escritura: estableciendo propósito y destinatario; generando ideas a partir de conversaciones, investigaciones, lluvia de ideas u otra estrategia.', ['Definen propósito, destinatario e ideas principales antes de redactar un borrador.']],
  ['OA 18', 'Escritura', 'Basal', TXT_3B_18, ['Planifican, escriben, revisan y reescriben sus textos mejorando su coherencia y ortografía.']],
  ['OA 23', 'Comunicación Oral', 'Complementario', 'Comprender y disfrutar versiones completas de obras de la literatura, narradas o leídas en voz alta en clases, como cuentos folclóricos y de autor, poemas, fábulas, mitos y leyendas.', ['Sintetizan y comentan episodios relevantes de relatos y poemas escuchados en clases.']],
  ['OA 27', 'Comunicación Oral', 'Complementario', 'Interactuar de acuerdo con las convenciones sociales en diferentes situaciones: presentarse a sí mismo y a otros, saludar, preguntar, expresar opiniones, sentimientos e ideas; situaciones que requieren el uso de fórmulas de cortesía como por favor, gracias, perdón, permiso.', ['Adecuan su registro y emplean fórmulas de cortesía en intercambios orales cotidianos.']]
]);

addUnidad('3° BASICO', 'LENGUAJE Y COMUNICACION', 2, 'Unidad 2: Textos informativos, poemas, estrategias de comprensión y escritura de artículos informativos', [
  ['OA 02', 'Lectura', 'Basal', 'Comprender textos aplicando estrategias de comprensión lectora; por ejemplo: relacionar la información del texto con sus experiencias y conocimientos; releer lo que no fue comprendido; visualizar lo que describe el texto; recapitular; formular preguntas sobre lo leído y responderlas; subrayar información relevante en un texto.', ['Subrayan ideas importantes y recapitulan párrafos para asegurar su comprensión.']],
  ['OA 05', 'Lectura', 'Complementario', 'Comprender poemas adecuados al nivel e interpretar el lenguaje figurado presente en ellos.', ['Explican el significado de expresiones en lenguaje figurado dentro de poemas.']],
  ['OA 06', 'Lectura', 'Basal', TXT_3B_06, ['Comparan información de dos textos que tratan un mismo tema.']],
  ['OA 09', 'Lectura', 'Complementario', 'Buscar y clasificar información sobre un tema en internet, libros, diarios, revistas, enciclopedias, atlas, etc., para llevar a cabo una investigación.', ['Buscan y seleccionan información en diversas fuentes impresas y digitales para investigar un tema.']],
  ['OA 14', 'Escritura', 'Basal', 'Escribir artículos informativos para comunicar información sobre un tema: organizando las ideas en párrafos; desarrollando las ideas mediante información que explica el tema.', ['Escriben artículos informativos estructurados en introducción, desarrollo por párrafos y cierre.']],
  ['OA 19', 'Escritura', 'Complementario', 'Incorporar de manera pertinente en la escritura el vocabulario nuevo extraído de textos escuchados o leídos.', ['Integran términos precisos aprendidos en sus lecturas al redactar artículos y narraciones.']],
  ['OA 20', 'Escritura', 'Complementario', 'Comprender la función de los artículos, sustantivos y adjetivos en textos orales y escritos, y reemplazarlos o combinarlos de diversas maneras para enriquecer o precisar sus producciones.', ['Emplean adjetivos y sustantivos precisos para describir objetos, lugares y procesos.']],
  ['OA 24', 'Comunicación Oral', 'Basal', 'Comprender textos orales (explicaciones, instrucciones, noticias, documentales, películas, relatos, anécdotas, etc.) para obtener información y desarrollar su curiosidad por el mundo.', ['Sintetizan las ideas principales de un documental o noticia escuchada.']],
  ['OA 31', 'Comunicación Oral', 'Complementario', 'Recitar poemas con entonación y expresión para fortalecer la confianza en sí mismos, aumentar el vocabulario y desarrollar su capacidad expresiva.', ['Recitan poemas frente al curso utilizando pausas, ritmo y entonación acordes al sentido del texto.']]
]);

addUnidad('3° BASICO', 'LENGUAJE Y COMUNICACION', 3, 'Unidad 3: Fábulas, leyendas, escritura narrativa, pronombres y exposiciones orales', [
  ['OA 04', 'Lectura', 'Basal', TXT_3B_04, ['Comparan personajes y explican las consecuencias de sus acciones en fábulas y leyendas.']],
  ['OA 07', 'Lectura', 'Basal', 'Desarrollar el gusto por la lectura, leyendo habitualmente diversos textos.', ['Leen libros completos de su elección y recomiendan lecturas a sus pares.']],
  ['OA 13', 'Escritura', 'Complementario', 'Escribir creativamente narraciones (experiencias personales, relatos de hechos, cuentos, etc.) que incluyan: una secuencia lógica de eventos; inicio, desarrollo y desenlace; conectores adecuados.', ['Escriben cuentos utilizando conectores temporales y descripciones de personajes y ambientes.']],
  ['OA 18', 'Escritura', 'Basal', TXT_3B_18, ['Utilizan pautas de revisión para mejorar la cohesión y puntuación de sus narraciones.']],
  ['OA 21', 'Escritura', 'Complementario', 'Comprender la función de los pronombres en textos orales y escritos, y usarlos para reemplazar sustantivos y evitar la repetición.', ['Reemplazan sustantivos por pronombres personales para evitar repeticiones en sus textos.']],
  ['OA 28', 'Comunicación Oral', 'Basal', 'Expresarse de manera coherente y articulada sobre temas de su interés: organizando las ideas en introducción y desarrollo; incorporando descripciones y ejemplos que ilustren las ideas.', ['Realizan exposiciones orales organizadas en introducción, desarrollo y conclusión.']],
  ['OA 29', 'Comunicación Oral', 'Complementario', 'Incorporar de manera pertinente en sus intervenciones orales el vocabulario nuevo extraído de textos escuchados o leídos.', ['Emplean vocabulario nuevo y variado durante sus presentaciones orales.']]
]);

addUnidad('3° BASICO', 'LENGUAJE Y COMUNICACION', 4, 'Unidad 4: Cartas, textos instructivos, ortografía acentual y puntual, y apreciación teatral', [
  ['OA 04', 'Lectura', 'Basal', TXT_3B_04, ['Emiten juicios fundamentados sobre el actuar de los personajes y el desenlace de las obras.']],
  ['OA 06', 'Lectura', 'Basal', TXT_3B_06, ['Siguen instrucciones complejas y comprenden el propósito de cartas y afiches.']],
  ['OA 15', 'Escritura', 'Complementario', 'Escribir cartas, instrucciones, afiches, reportes de una experiencia, entre otros, para lograr diferentes propósitos: usando un formato adecuado; transmitiendo el mensaje con claridad.', ['Escriben cartas y afiches respetando la estructura propia de cada género.']],
  ['OA 22', 'Escritura', 'Complementario', 'Escribir correctamente para facilitar la comprensión por parte del lector, aplicando lo aprendido en años anteriores y usando de manera apropiada: mayúsculas al iniciar una oración y al escribir sustantivos propios; punto al finalizar una oración y punto aparte al finalizar un párrafo; plurales de palabras terminadas en z; palabras con ge-gi, je-ji; palabras terminadas en cito-cita; coma en enumeración.', ['Usan coma en enumeraciones, plurales de palabras terminadas en -z y punto seguido y aparte.']],
  ['OA 25', 'Comunicación Oral', 'Complementario', 'Disfrutar de la experiencia de asistir a obras de teatro o representaciones para ampliar sus posibilidades de expresión, desarrollar su creatividad y familiarizarse con el género.', ['Comentan el conflicto, los personajes y los recursos escénicos de obras teatrales presenciadas.']],
  ['OA 26', 'Comunicación Oral', 'Basal', 'Participar activamente en conversaciones grupales sobre textos leídos o escuchados en clases o temas de su interés.', ['Aportan información y opiniones pertinentes manteniendo el foco de la discusión.']],
  ['OA 30', 'Comunicación Oral', 'Complementario', 'Caracterizar distintos personajes para desarrollar su lenguaje y autoestima, y aprender a trabajar en equipo.', ['Dramatizan escenas adaptando la voz y gestualidad al personaje representado.']]
]);

const TXT_4B_04 = 'Profundizar su comprensión de las narraciones leídas: extrayendo información explícita e implícita; determinando las consecuencias de hechos o acciones; describiendo y comparando a los personajes; describiendo los diferentes ambientes que aparecen en un texto; reconociendo el problema y la solución en una narración; expresando opiniones fundamentadas sobre actitudes y acciones de los personajes; comparando diferentes textos escritos por un mismo autor.';
const TXT_4B_06 = 'Leer independientemente y comprender textos no literarios (cartas, biografías, relatos históricos, instrucciones, libros y artículos informativos, noticias, etc.) para ampliar su conocimiento del mundo y formarse una opinión: extrayendo información explícita e implícita; utilizando los organizadores de textos expositivos (títulos, subtítulos, índice y glosario) para encontrar información específica; comprendiendo la información entregada por textos discontinuos, como imágenes, gráficos, tablas, mapas o diagramas.';
const TXT_4B_17 = 'Escribir, revisar y editar sus textos para satisfacer un propósito y transmitir sus ideas con claridad.';

// ==========================================
// 4° BÁSICO - LENGUAJE Y COMUNICACIÓN (OA 01..30)
// ==========================================
addUnidad('4° BASICO', 'LENGUAJE Y COMUNICACION', 1, 'Unidad 1: Comprensión de cuentos y mitos, estrategias lectoras y escritura de narraciones', [
  ['OA 01', 'Lectura', 'Complementario', 'Leer en voz alta de manera fluida variados textos apropiados a su edad: pronunciando las palabras con precisión; respetando los signos de puntuación; leyendo con entonación adecuada; leyendo con velocidad adecuada para el nivel.', ['Leen en voz alta con fluidez, ritmo y entonación expresiva.']],
  ['OA 02', 'Lectura', 'Basal', 'Comprender textos aplicando estrategias de comprensión lectora; por ejemplo: relacionar la información del texto con sus experiencias y conocimientos; releer lo que no fue comprendido; visualizar lo que describe el texto; recapitular; formular preguntas sobre lo leído y responderlas; subrayar información relevante en un texto.', ['Sintetizan la idea principal de cada párrafo y subrayan información clave.']],
  ['OA 03', 'Lectura', 'Complementario', 'Leer y familiarizarse con un amplio repertorio de literatura para aumentar su conocimiento del mundo y desarrollar su imaginación; por ejemplo: poemas, cuentos folclóricos y de autor, fábulas, leyendas, mitos, novelas, historietas, otros.', ['Relacionan mitos, leyendas y cuentos leídos con expresiones culturales de diversas tradiciones.']],
  ['OA 04', 'Lectura', 'Basal', TXT_4B_04, ['Explican las causas y consecuencias de las acciones de los personajes.', 'Fundamentan sus opiniones citando ejemplos del texto.']],
  ['OA 08', 'Lectura', 'Complementario', 'Asistir habitualmente a la biblioteca para satisfacer diversos propósitos (encontrar información, elegir libros, estudiar, trabajar o investigar), cuidando el material en favor del uso común.', ['Utilizan autónomamente el catálogo o estanterías de la biblioteca para seleccionar lecturas y fuentes.']],
  ['OA 11', 'Escritura', 'Basal', 'Escribir frecuentemente, para desarrollar la creatividad y expresar sus ideas, textos como poemas, diarios de vida, cuentos, anécdotas, cartas, comentarios sobre sus lecturas, noticias, etc.', ['Escriben relatos y comentarios literarios expresando puntos de vista personales.']],
  ['OA 12', 'Escritura', 'Complementario', 'Escribir creativamente narraciones (experiencias personales, relatos de hechos, cuentos, etc.) que incluyan: una secuencia lógica de eventos; inicio, desarrollo y desenlace; conectores adecuados; descripciones; un lenguaje expresivo para desarrollar la acción.', ['Escriben cuentos incorporando diálogos, descripciones de ambientes y conectores variados.']],
  ['OA 15', 'Escritura', 'Complementario', 'Escribir con letra clara para que pueda ser leída por otros con facilidad.', ['Presentan manuscritos legibles y ordenados en sus tareas y producciones escritas.']],
  ['OA 16', 'Escritura', 'Complementario', 'Planificar la escritura: estableciendo propósito y destinatario; generando ideas a partir de conversaciones, investigaciones, lluvia de ideas u otra estrategia.', ['Elaboran esquemas previos definiendo propósito, destinatario y secuencia de ideas.']],
  ['OA 17', 'Escritura', 'Basal', TXT_4B_17, ['Reescriben sus textos corrigiendo problemas de coherencia, repeticiones y ortografía.']],
  ['OA 22', 'Comunicación Oral', 'Complementario', 'Comprender y disfrutar versiones completas de obras de la literatura, narradas o leídas en voz alta en clases, como cuentos folclóricos y de autor, poemas, mitos y leyendas, y capítulos de novelas.', ['Comentan tramas y motivaciones de personajes en capítulos de novelas y mitos escuchados.']],
  ['OA 26', 'Comunicación Oral', 'Complementario', 'Interactuar de acuerdo con las convenciones sociales en diferentes situaciones: presentarse a sí mismo y a otros, saludar, preguntar, expresar opiniones, sentimientos e ideas; situaciones que requieren el uso de fórmulas de cortesía como por favor, gracias, perdón, permiso.', ['Mantienen un trato dialogante y cortés en trabajos colaborativos y discusiones de aula.']]
]);

addUnidad('4° BASICO', 'LENGUAJE Y COMUNICACION', 2, 'Unidad 2: Comprensión de poemas y textos no literarios, investigación y escritura de artículos informativos', [
  ['OA 05', 'Lectura', 'Complementario', 'Comprender poemas adecuados al nivel e interpretar el lenguaje figurado presente en ellos.', ['Interpretan metáforas, comparaciones y personificaciones en poemas leídos.']],
  ['OA 06', 'Lectura', 'Basal', TXT_4B_06, ['Extraen las ideas principales de noticias y artículos informativos y formulan una opinión sobre ellos.']],
  ['OA 09', 'Lectura', 'Complementario', 'Buscar y clasificar información sobre un tema en internet, libros, diarios, revistas, enciclopedias, atlas, etc., para llevar a cabo una investigación.', ['Seleccionan información relevante de al menos dos fuentes distintas para investigar un tema.']],
  ['OA 10', 'Lectura', 'Complementario', 'Aplicar estrategias para determinar el significado de palabras nuevas: claves del texto; raíces y afijos; preguntar a otro; diccionarios, enciclopedias e internet.', ['Determinan el significado preciso de palabras desconocidas mediante el contexto y el diccionario.']],
  ['OA 13', 'Escritura', 'Basal', 'Escribir artículos informativos para comunicar información sobre un tema: presentando el tema en una oración; desarrollando una idea central por párrafo; utilizando sus propias palabras.', ['Escriben artículos informativos organizando subtemas en párrafos con vocabulario técnico adecuado.']],
  ['OA 18', 'Escritura', 'Complementario', 'Incorporar de manera pertinente en la escritura el vocabulario nuevo extraído de textos escuchados o leídos.', ['Emplean vocabulario preciso aprendido en las lecturas al redactar artículos informativos.']],
  ['OA 19', 'Escritura', 'Complementario', 'Comprender la función de los adverbios en textos orales y escritos, y reemplazarlos o combinarlos para enriquecer o precisar sus producciones.', ['Utilizan adverbios de tiempo, lugar, modo y cantidad para precisar las acciones en sus escritos.']],
  ['OA 23', 'Comunicación Oral', 'Basal', 'Comprender textos orales (explicaciones, instrucciones, noticias, documentales, películas, testimonios, relatos, etc.) para obtener información y desarrollar su curiosidad por el mundo.', ['Comparan información proveniente de un texto oral con la de un texto escrito sobre el mismo tema.']],
  ['OA 30', 'Comunicación Oral', 'Complementario', 'Recitar poemas con entonación y expresión para fortalecer la confianza en sí mismos, aumentar el vocabulario y desarrollar su capacidad expresiva.', ['Declaman poemas cuidando la expresividad vocal, el ritmo y la postura frente a la audiencia.']]
]);

addUnidad('4° BASICO', 'LENGUAJE Y COMUNICACION', 3, 'Unidad 3: Relatos históricos, biografías, verbos, conjugación y exposiciones orales', [
  ['OA 04', 'Lectura', 'Basal', TXT_4B_04, ['Comparan textos narrativos de diferentes autores que abordan un tema similar.']],
  ['OA 06', 'Lectura', 'Basal', TXT_4B_06, ['Reconstruyen secuencias cronológicas en biografías y relatos históricos.']],
  ['OA 07', 'Lectura', 'Basal', 'Desarrollar el gusto por la lectura, leyendo habitualmente diversos textos.', ['Comentan sus lecturas personales argumentando por qué recomiendan una obra.']],
  ['OA 14', 'Escritura', 'Complementario', 'Escribir cartas, instrucciones, afiches, reportes de una experiencia o noticias, entre otros, para lograr diferentes propósitos.', ['Redactan noticias respondiendo a las preguntas clave (qué, quién, cuándo, dónde, cómo, por qué).']],
  ['OA 20', 'Escritura', 'Complementario', 'Comprender la función de los verbos en textos orales y escritos, y usarlos manteniendo la concordancia con el sujeto.', ['Conjugan correctamente verbos regulares en pasado, presente y futuro manteniendo concordancia con el sujeto.']],
  ['OA 27', 'Comunicación Oral', 'Basal', 'Expresarse de manera coherente y articulada sobre temas de su interés: organizando las ideas en introducción, desarrollo y cierre; incorporando descripciones y ejemplos que ilustren las ideas; utilizando un vocabulario variado.', ['Realizan presentaciones orales claras, estructuradas y apoyadas en recursos visuales.']],
  ['OA 28', 'Comunicación Oral', 'Complementario', 'Incorporar de manera pertinente en sus intervenciones orales el vocabulario nuevo extraído de textos escuchados o leídos.', ['Incorporan términos específicos del tema investigado en sus exposiciones orales.']]
]);

addUnidad('4° BASICO', 'LENGUAJE Y COMUNICACION', 4, 'Unidad 4: Novelas breves, ortografía acentual (agudas, graves, esdrújulas), discusión grupal y teatro', [
  ['OA 04', 'Lectura', 'Basal', TXT_4B_04, ['Analizan la evolución de los personajes a lo largo de una novela breve o relato extenso.']],
  ['OA 17', 'Escritura', 'Basal', TXT_4B_17, ['Editan sus textos aplicando conectores, sinónimos y corrección ortográfica.']],
  ['OA 21', 'Escritura', 'Complementario', 'Escribir correctamente para facilitar la comprensión por parte del lector, aplicando todas las reglas de ortografía literal y puntual aprendidas en años anteriores, además de: palabras con b-v; palabras con h de uso frecuente; acentuación de palabras agudas, graves, esdrújulas y sobreesdrújulas.', ['Aplican las reglas generales de acentuación en palabras agudas, graves y esdrújulas y el uso de b, v y h.']],
  ['OA 24', 'Comunicación Oral', 'Complementario', 'Disfrutar de la experiencia de asistir a obras de teatro o representaciones para ampliar sus posibilidades de expresión, desarrollar su creatividad y familiarizarse con el género.', ['Evalúan aspectos de actuación, iluminación y vestuario en representaciones dramáticas.']],
  ['OA 25', 'Comunicación Oral', 'Basal', 'Participar activamente en conversaciones grupales sobre textos leídos o escuchados en clases o temas de su interés: manteniendo el foco de la conversación; expresando sus ideas u opiniones y fundamentándolas.', ['Debaten respetuosamente fundamentando sus posturas con ejemplos de los textos leídos.']],
  ['OA 29', 'Comunicación Oral', 'Complementario', 'Caracterizar distintos personajes para desarrollar su lenguaje y autoestima, y aprender a trabajar en equipo.', ['Montan y representan una escena teatral breve trabajando colaborativamente.']]
]);

module.exports = { LENGUAJE_3_4 };
