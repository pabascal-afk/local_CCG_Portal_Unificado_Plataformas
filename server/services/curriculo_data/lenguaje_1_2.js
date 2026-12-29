const LENGUAJE_1_2 = [];

function addUnidad(nivel, asignatura, unidad, nombreUnidad, lista) {
  for (const [codigo, eje, categoria, descripcion, indicadores] of lista) {
    LENGUAJE_1_2.push({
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

const TXT_1B_03 = 'Identificar los sonidos que componen las palabras (conciencia fonológica), reconociendo, separando y combinando sus fonemas y sílabas.';
const TXT_1B_04 = 'Leer palabras aisladas y en contexto, aplicando su conocimiento de la correspondencia letra-sonido en diferentes combinaciones: sílaba directa, indirecta o compleja.';
const TXT_1B_05 = 'Leer textos breves en voz alta para adquirir fluidez: pronunciando cada palabra con precisión, aunque se autocorrijan en algunas ocasiones; leyendo palabra a palabra y respetando el punto seguido y el punto aparte.';
const TXT_1B_08 = 'Demostrar comprensión de narraciones que aborden temas que les sean familiares: extrayendo información explícita e implícita; respondiendo preguntas simples, oralmente o por escrito, sobre los textos; estableciendo relaciones entre el texto y sus propias experiencias; emitiendo una opinión sobre un aspecto de la lectura.';
const TXT_1B_10 = 'Leer independientemente y comprender textos no literarios escritos con oraciones simples (cartas, notas, instrucciones y artículos informativos) para entretenerse y ampliar su conocimiento del mundo.';
const TXT_1B_13 = 'Experimentar con la escritura para comunicar hechos, ideas y sentimientos, entre otros.';
const TXT_1B_14 = 'Escribir oraciones completas para transmitir mensajes.';
const TXT_1B_18 = 'Comprender textos orales (explicaciones, instrucciones, relatos, anécdotas, etc.) para obtener información y desarrollar su curiosidad por el mundo.';
const TXT_1B_23 = 'Expresarse de manera coherente y articulada sobre temas de su interés: presentando información o narrando un evento relacionado con el tema; incorporando frases descriptivas que ilustren lo dicho; utilizando un vocabulario variado.';

// ==========================================
// 1° BÁSICO - LENGUAJE Y COMUNICACIÓN (OA 01..26)
// ==========================================
addUnidad('1° BASICO', 'LENGUAJE Y COMUNICACION', 1, 'Unidad 1: Conciencia fonológica, correspondencia fonema-grafema y comprensión de textos breves', [
  ['OA 01', 'Lectura', 'Complementario', 'Reconocer que los textos escritos transmiten mensajes y que son escritos por alguien para cumplir un propósito.', ['Distinguen entre imagen y texto escrito.', 'Indican dónde comienza y termina una oración o texto.']],
  ['OA 02', 'Lectura', 'Complementario', 'Reconocer que las palabras son unidades de significado separadas por espacios en el texto escrito.', ['Cuentan las palabras que componen una oración escrita.']],
  ['OA 03', 'Lectura', 'Basal', TXT_1B_03, ['Identifican sonidos iniciales y finales de las palabras.', 'Descomponen palabras en las sílabas y fonemas que las forman.']],
  ['OA 04', 'Lectura', 'Complementario', TXT_1B_04, ['Nombran las letras estudiadas y reproducen su sonido.', 'Leen palabras que contienen vocales y consonantes en estudio.']],
  ['OA 08', 'Lectura', 'Basal', TXT_1B_08, ['Contestan preguntas que aluden a información explícita del texto.', 'Identifican personajes y acontecimientos principales de un cuento.']],
  ['OA 11', 'Lectura', 'Complementario', 'Desarrollar el gusto por la lectura, explorando libros y sus ilustraciones.', ['Exploran libros de diversos géneros comentando portadas e ilustraciones.']],
  ['OA 12', 'Lectura', 'Complementario', 'Asistir habitualmente a la biblioteca para elegir, escuchar, leer y explorar textos de su interés.', ['Seleccionan libros de su interés en la biblioteca escolar cuidando los materiales.']],
  ['OA 13', 'Escritura', 'Basal', TXT_1B_13, ['Escriben palabras y oraciones breves copiando o al dictado con las letras aprendidas.']],
  ['OA 17', 'Comunicación Oral', 'Complementario', 'Comprender y disfrutar versiones completas de obras de la literatura, narradas o leídas en voz alta en clases, como cuentos folclóricos y de autor, poemas, fábulas y leyendas.', ['Comentan episodios y personajes de cuentos, poemas y fábulas escuchados en clases.']],
  ['OA 18', 'Comunicación Oral', 'Basal', TXT_1B_18, ['Relacionan lo que han aprendido en otras asignaturas con un texto escuchado en clases.']],
  ['OA 22', 'Comunicación Oral', 'Complementario', 'Interactuar de acuerdo con las convenciones sociales en diferentes situaciones: presentarse a sí mismo y a otros, saludar, preguntar, expresar opiniones, sentimientos e ideas; situaciones que requieren el uso de fórmulas de cortesía como por favor, gracias, perdón, permiso.', ['Utilizan fórmulas de saludo y cortesía en intercambios cotidianos en la sala de clases.']],
  ['OA 23', 'Comunicación Oral', 'Basal', TXT_1B_23, ['Relatan experiencias personales siguiendo una secuencia coherente.']]
]);

addUnidad('1° BASICO', 'LENGUAJE Y COMUNICACION', 2, 'Unidad 2: Lectura de palabras y oraciones simples, narraciones, poemas y escritura inicial', [
  ['OA 03', 'Lectura', 'Basal', TXT_1B_03, ['Forman palabras uniendo fonemas escuchados oralmente.']],
  ['OA 04', 'Lectura', 'Complementario', TXT_1B_04, ['Leen palabras con sílabas directas e indirectas de forma progresiva.']],
  ['OA 05', 'Lectura', 'Basal', TXT_1B_05, ['Leen en voz alta oraciones y textos breves comprensibles.']],
  ['OA 06', 'Lectura', 'Complementario', 'Comprender textos aplicando estrategias de comprensión lectora; por ejemplo: relacionar la información del texto con sus experiencias y conocimientos; visualizar lo que describe el texto.', ['Relacionan episodios de un texto con sus propias experiencias.']],
  ['OA 08', 'Lectura', 'Basal', TXT_1B_08, ['Reconstruyen la secuencia de acciones de una historia mediante dibujos o comentarios.']],
  ['OA 10', 'Lectura', 'Basal', TXT_1B_10, ['Extraen información explícita de notas e instrucciones breves.']],
  ['OA 14', 'Escritura', 'Complementario', TXT_1B_14, ['Escriben mensajes breves y oraciones con sentido completo.']],
  ['OA 19', 'Comunicación Oral', 'Complementario', 'Desarrollar la curiosidad por las palabras o expresiones que desconocen y adquirir el hábito de averiguar su significado.', ['Preguntan por el significado de palabras nuevas encontradas en sus lecturas.']],
  ['OA 21', 'Comunicación Oral', 'Complementario', 'Participar activamente en conversaciones grupales sobre textos leídos o escuchados en clases o temas de su interés.', ['Esperan su turno para hablar y aportan comentarios pertinentes al tema.']]
]);

addUnidad('1° BASICO', 'LENGUAJE Y COMUNICACION', 3, 'Unidad 3: Fluidez lectora, comprensión de cuentos, poemas y textos informativos, y escritura de oraciones', [
  ['OA 05', 'Lectura', 'Basal', TXT_1B_05, ['Leen con precisión palabras con todas las consonantes estudiadas y respetan pausas de puntuación.']],
  ['OA 07', 'Lectura', 'Complementario', 'Leer independientemente y familiarizarse con un amplio repertorio de literatura para aumentar su conocimiento del mundo y desarrollar su imaginación; por ejemplo: poemas, historias breves y textos con una estructura predecible.', ['Leen textos literarios breves reconociendo rimas, repeticiones y secuencias narrativas.']],
  ['OA 08', 'Lectura', 'Basal', TXT_1B_08, ['Emiten una opinión sobre la actitud de un personaje fundamentando con el texto.']],
  ['OA 10', 'Lectura', 'Basal', TXT_1B_10, ['Explican con sus palabras lo aprendido en un artículo informativo breve.']],
  ['OA 13', 'Escritura', 'Basal', TXT_1B_13, ['Escriben descripciones breves, listas y tarjetas.']],
  ['OA 15', 'Escritura', 'Complementario', 'Escribir con letra clara, separando las palabras con un espacio para que puedan ser leídas por otros con facilidad.', ['Escriben con letra legible respetando la separación entre palabras.']],
  ['OA 18', 'Comunicación Oral', 'Basal', TXT_1B_18, ['Formulan preguntas para aclarar dudas sobre lo escuchado.']],
  ['OA 24', 'Comunicación Oral', 'Complementario', 'Incorporar de manera pertinente en sus intervenciones orales el vocabulario nuevo extraído de textos escuchados o leídos.', ['Emplean palabras aprendidas en las lecturas durante sus comentarios orales.']]
]);

addUnidad('1° BASICO', 'LENGUAJE Y COMUNICACION', 4, 'Unidad 4: Consolidación de la lectura y escritura autónoma, textos literarios y representación teatral', [
  ['OA 05', 'Lectura', 'Basal', TXT_1B_05, ['Leen textos breves de manera autónoma y comprensiva.']],
  ['OA 08', 'Lectura', 'Basal', TXT_1B_08, ['Describen los lugares donde ocurre la acción y comparan personajes.']],
  ['OA 09', 'Lectura', 'Complementario', 'Leer habitualmente y disfrutar los mejores poemas de autor y de la tradición oral adecuados a su edad.', ['Identifican versos, rimas y el sentido figurado simple en poemas.']],
  ['OA 10', 'Lectura', 'Basal', TXT_1B_10, ['Localizan información específica apoyándose en títulos e ilustraciones.']],
  ['OA 14', 'Escritura', 'Complementario', TXT_1B_14, ['Escriben relatos breves o mensajes de varias oraciones conectadas.']],
  ['OA 16', 'Escritura', 'Complementario', 'Incorporar de manera pertinente en la escritura el vocabulario nuevo extraído de textos escuchados o leídos.', ['Usan palabras nuevas aprendidas en sus producciones escritas.']],
  ['OA 20', 'Comunicación Oral', 'Complementario', 'Disfrutar de la experiencia de asistir a obras de teatro o representaciones para ampliar sus posibilidades de expresión, desarrollar su creatividad y familiarizarse con el género.', ['Comentan los personajes, la historia y la escenografía de representaciones teatrales vistas.']],
  ['OA 23', 'Comunicación Oral', 'Basal', TXT_1B_23, ['Exponen oralmente un tema breve utilizando vocabulario variado.']],
  ['OA 25', 'Comunicación Oral', 'Complementario', 'Desempeñar diferentes roles para desarrollar su lenguaje y autoestima, y aprender a trabajar en equipo.', ['Representan partes de cuentos o diálogos grupales.']],
  ['OA 26', 'Comunicación Oral', 'Complementario', 'Recitar con entonación y expresión poemas, rimas, canciones, trabalenguas y adivinanzas para fortalecer la confianza en sí mismos, aumentar el vocabulario y desarrollar su capacidad expresiva.', ['Recitan poemas, rimas y trabalenguas con dicción clara y entonación expresiva.']]
]);

const TXT_2B_02 = 'Leer en voz alta para adquirir fluidez: pronunciando cada palabra con precisión, aunque se autocorrijan en contadas ocasiones; respetando el punto seguido y el punto aparte; sin detenerse en cada palabra; leyendo con velocidad adecuada para el nivel.';
const TXT_2B_05 = 'Demostrar comprensión de las narraciones leídas: extrayendo información explícita e implícita; reconstruyendo la secuencia de las acciones en la historia; identificando y describiendo las características físicas y sentimientos de los distintos personajes; recreando, a través de distintas expresiones, el ambiente en el que ocurre la acción; estableciendo relaciones entre el texto y sus propias experiencias; emitiendo una opinión sobre un aspecto de la lectura.';
const TXT_2B_07 = 'Leer independientemente y comprender textos no literarios (cartas, notas, instrucciones y artículos informativos) para entretenerse y ampliar su conocimiento del mundo: extrayendo información explícita e implícita; comprendiendo la información que aportan las ilustraciones y los símbolos a un texto; formulando una opinión sobre algún aspecto de la lectura.';
const TXT_2B_12 = 'Escribir frecuentemente, para desarrollar la creatividad y expresar sus ideas, textos como poemas, diarios de vida, anécdotas, cartas, recados, etc.';
const TXT_2B_17 = 'Escribir, revisar y editar sus textos para satisfacer un propósito y transmitir sus ideas con claridad.';
const TXT_2B_27 = 'Expresarse de manera coherente y articulada sobre temas de su interés: presentando información o narrando un evento relacionado con el tema; incorporando frases descriptivas que ilustren lo dicho; utilizando un vocabulario variado.';

// ==========================================
// 2° BÁSICO - LENGUAJE Y COMUNICACIÓN (OA 01..30)
// ==========================================
addUnidad('2° BASICO', 'LENGUAJE Y COMUNICACION', 1, 'Unidad 1: Lectura de cuentos y poemas, comprensión de textos no literarios y escritura de párrafos breves', [
  ['OA 01', 'Lectura', 'Basal', 'Leer textos significativos que incluyan palabras con hiatos y diptongos, con grupos consonánticos y con combinación ce-ci, que-qui, ge-gi, gue-gui, güe-güi.', ['Leen en voz alta palabras con grupos consonánticos y sílabas ce-ci, que-qui, ge-gi.']],
  ['OA 02', 'Lectura', 'Complementario', TXT_2B_02, ['Leen en voz alta respetando los signos de puntuación y con entonación adecuada.']],
  ['OA 04', 'Lectura', 'Complementario', 'Leer independientemente y familiarizarse con un amplio repertorio de literatura para aumentar su conocimiento del mundo y desarrollar su imaginación; por ejemplo: poemas, cuentos folclóricos y de autor, fábulas, leyendas y otros.', ['Relacionan cuentos, fábulas y leyendas leídas con otros textos conocidos.']],
  ['OA 05', 'Lectura', 'Basal', TXT_2B_05, ['Describen a los personajes física y psicológicamente.', 'Ordenan cronológicamente los hechos de un cuento.']],
  ['OA 07', 'Lectura', 'Basal', TXT_2B_07, ['Extraen información explícita e implícita de artículos informativos e instrucciones.']],
  ['OA 09', 'Lectura', 'Complementario', 'Asistir habitualmente a la biblioteca para encontrar información y elegir libros, cuidando el material en favor del uso común.', ['Exploran y eligen libros en la biblioteca respetando normas de cuidado del material.']],
  ['OA 12', 'Escritura', 'Basal', TXT_2B_12, ['Escriben anécdotas, cartas y relatos breves expresando sus ideas con claridad.']],
  ['OA 15', 'Escritura', 'Complementario', 'Escribir con letra clara, separando las palabras con un espacio para que puedan ser leídas por otros con facilidad.', ['Escriben textos breves con caligrafía legible y espaciado regular entre palabras.']],
  ['OA 17', 'Escritura', 'Basal', TXT_2B_17, ['Revisan y corrigen mayúsculas, puntos y concordancia en sus borradores.']],
  ['OA 22', 'Comunicación Oral', 'Complementario', 'Comprender y disfrutar versiones completas de obras de la literatura, narradas o leídas en voz alta en clases, como cuentos folclóricos y de autor, poemas, fábulas y leyendas.', ['Comentan el tema, las acciones y los personajes de obras literarias escuchadas.']],
  ['OA 26', 'Comunicación Oral', 'Complementario', 'Interactuar de acuerdo con las convenciones sociales en diferentes situaciones: presentarse a sí mismo y a otros; saludar; preguntar; expresar opiniones, sentimientos e ideas; situaciones que requieren el uso de fórmulas de cortesía como por favor, gracias, perdón, permiso.', ['Mantienen intercambios orales respetuosos aplicando normas de cortesía escolar.']],
  ['OA 27', 'Comunicación Oral', 'Basal', TXT_2B_27, ['Exponen oralmente un tema utilizando material de apoyo visual.']]
]);

addUnidad('2° BASICO', 'LENGUAJE Y COMUNICACION', 2, 'Unidad 2: Estrategias de comprensión lectora, artículos informativos, leyendas y uso de sustantivos y adjetivos', [
  ['OA 03', 'Lectura', 'Complementario', 'Comprender textos aplicando estrategias de comprensión lectora; por ejemplo: relacionar la información del texto con sus experiencias y conocimientos; visualizar lo que describe el texto; hacer preguntas mientras se lee.', ['Formulan preguntas sobre lo leído y visualizan descripciones.']],
  ['OA 05', 'Lectura', 'Basal', TXT_2B_05, ['Establecen relaciones entre los problemas de los personajes y situaciones cotidianas.']],
  ['OA 06', 'Lectura', 'Complementario', 'Leer habitualmente y disfrutar los mejores poemas de autor y de la tradición oral adecuados a su edad.', ['Explican con sus palabras el tema y las imágenes poéticas de un poema.']],
  ['OA 07', 'Lectura', 'Basal', TXT_2B_07, ['Comprenden la información que aportan las ilustraciones, símbolos y pictogramas en un texto.']],
  ['OA 10', 'Lectura', 'Complementario', 'Buscar información sobre un tema en una fuente dada por el docente (página de internet, sección del diario, capítulo de un libro, etc.), para llevar a cabo una investigación.', ['Localizan datos específicos en fuentes impresas o digitales seleccionadas para investigar un tema.']],
  ['OA 11', 'Lectura', 'Complementario', 'Desarrollar la curiosidad por las palabras o expresiones que desconocen y adquirir el hábito de averiguar su significado.', ['Consultan y registran el significado de palabras desconocidas encontradas en la lectura.']],
  ['OA 14', 'Escritura', 'Complementario', 'Escribir artículos informativos para comunicar información sobre un tema.', ['Escriben un artículo informativo breve organizando las ideas en oraciones claras.']],
  ['OA 16', 'Escritura', 'Complementario', 'Planificar la escritura, generando ideas a partir de: observación de imágenes; conversaciones con sus pares o el docente sobre experiencias personales y otros temas.', ['Organizan ideas previas mediante dibujos o listados antes de redactar un texto.']],
  ['OA 19', 'Escritura', 'Complementario', 'Comprender la función de los artículos, sustantivos y adjetivos en textos orales y escritos, y reemplazarlos o combinarlos de diversas maneras para enriquecer o precisar sus producciones.', ['Usan sustantivos propios, comunes y adjetivos calificativos para enriquecer sus escritos.']],
  ['OA 23', 'Comunicación Oral', 'Basal', 'Comprender textos orales (explicaciones, instrucciones, relatos, anécdotas, etc.) para obtener información y desarrollar su curiosidad por el mundo.', ['Responden preguntas sobre información explícita e implícita de textos escuchados.']]
]);

addUnidad('2° BASICO', 'LENGUAJE Y COMUNICACION', 3, 'Unidad 3: Fábulas, cuentos folclóricos, concordancia gramatical y conversación colaborativa', [
  ['OA 02', 'Lectura', 'Complementario', TXT_2B_02, ['Leen textos adecuados a su edad con ritmo y fluidez.']],
  ['OA 05', 'Lectura', 'Basal', TXT_2B_05, ['Identifican la enseñanza o moraleja en fábulas y cuentos folclóricos.']],
  ['OA 08', 'Lectura', 'Basal', 'Desarrollar el gusto por la lectura, leyendo habitualmente diversos textos.', ['Seleccionan libros de la biblioteca de aula y comentan sus lecturas.']],
  ['OA 13', 'Escritura', 'Complementario', 'Escribir creativamente narraciones (experiencias personales, relatos de hechos, cuentos, etc.) que tengan inicio, desarrollo y desenlace.', ['Escriben cuentos o relatos personales estructurados en inicio, desarrollo y desenlace.']],
  ['OA 17', 'Escritura', 'Basal', TXT_2B_17, ['Mejoran la claridad de sus textos agregando detalles y conectores.']],
  ['OA 18', 'Escritura', 'Complementario', 'Incorporar de manera pertinente en la escritura el vocabulario nuevo extraído de textos escuchados o leídos.', ['Emplean vocabulario variado aprendido en lecturas de la unidad al redactar sus textos.']],
  ['OA 20', 'Escritura', 'Complementario', 'Identificar el género y número de las palabras para asegurar la concordancia en sus escritos.', ['Mantienen la concordancia de género y número entre artículos, sustantivos y adjetivos.']],
  ['OA 25', 'Comunicación Oral', 'Complementario', 'Participar activamente en conversaciones grupales sobre textos leídos o escuchados en clases o temas de su interés.', ['Formulan opiniones fundamentadas y respetan los turnos de habla.']],
  ['OA 28', 'Comunicación Oral', 'Complementario', 'Incorporar de manera pertinente en sus intervenciones orales el vocabulario nuevo extraído de textos escuchados o leídos.', ['Usan palabras nuevas con precisión al exponer o comentar lecturas en clases.']]
]);

addUnidad('2° BASICO', 'LENGUAJE Y COMUNICACION', 4, 'Unidad 4: Relatos, poemas, ortografía puntual y expresión oral y dramática', [
  ['OA 05', 'Lectura', 'Basal', TXT_2B_05, ['Comparan personajes de distintos cuentos leídos en el año.']],
  ['OA 07', 'Lectura', 'Basal', TXT_2B_07, ['Sintetizan la información principal de un texto instructivo o informativo.']],
  ['OA 12', 'Escritura', 'Basal', TXT_2B_12, ['Escriben cartas y poemas breves expresando sentimientos e ideas.']],
  ['OA 21', 'Escritura', 'Complementario', 'Escribir correctamente para facilitar la comprensión por parte del lector, usando de manera apropiada: combinaciones ce-ci, que-qui, ge-gi, gue-gui, güe-güi; r-rr-nr; mayúsculas al iniciar una oración y al escribir sustantivos propios; punto al finalizar una oración; signos de interrogación y exclamación al inicio y final de preguntas y exclamaciones.', ['Aplican reglas ortográficas de uso de mayúsculas, punto final y signos de interrogación y exclamación.']],
  ['OA 24', 'Comunicación Oral', 'Complementario', 'Disfrutar de la experiencia de asistir a obras de teatro o representaciones para ampliar sus posibilidades de expresión, desarrollar su creatividad y familiarizarse con el género.', ['Comentan aspectos de la puesta en escena y las acciones de los personajes en obras dramáticas.']],
  ['OA 27', 'Comunicación Oral', 'Basal', TXT_2B_27, ['Narran hechos o presentan temas manteniendo el foco y un vocabulario variado.']],
  ['OA 29', 'Comunicación Oral', 'Complementario', 'Desempeñar diferentes roles para desarrollar su lenguaje y autoestima, y aprender a trabajar en equipo.', ['Dramatizan diálogos breves colaborando con su grupo de trabajo.']],
  ['OA 30', 'Comunicación Oral', 'Complementario', 'Recitar con entonación y expresión poemas, rimas, canciones, trabalenguas y adivinanzas para fortalecer la confianza en sí mismos, aumentar el vocabulario y desarrollar su capacidad expresiva.', ['Recitan poemas con entonación y expresividad frente al curso.']]
]);

module.exports = { LENGUAJE_1_2 };
