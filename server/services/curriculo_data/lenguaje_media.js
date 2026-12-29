const LENGUAJE_MEDIA = [];

function addUnidad(nivel, asignatura, unidad, nombreUnidad, lista) {
  for (const [codigo, eje, categoria, descripcion, indicadores] of lista) {
    LENGUAJE_MEDIA.push({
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

const TXT_7B_03 = 'Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente: el o los conflictos de la historia; el papel que juega cada personaje en el conflicto y cómo sus acciones afectan a otros personajes; el efecto de ciertas acciones en el desarrollo de la historia; cuándo habla el narrador y cuándo hablan los personajes; la disposición temporal de los hechos.';
const TXT_7B_06 = 'Leer y comprender relatos mitológicos, considerando sus características y el contexto en el que se enmarcan.';
const TXT_7B_07 = 'Formular una interpretación de los textos literarios, considerando su experiencia personal y sus conocimientos, un dilema presentado en el texto y su postura personal acerca del mismo.';
const TXT_7B_08 = 'Analizar y evaluar textos con finalidad argumentativa como columnas de opinión, cartas y discursos, considerando: la postura del autor y los argumentos e información que la sostienen; la diferencia entre hecho y opinión.';
const TXT_7B_09 = 'Analizar y evaluar textos de los medios de comunicación, como noticias, reportajes, cartas al director, textos publicitarios o de las redes sociales, considerando: los propósitos explícitos e implícitos del texto; una distinción entre los hechos y las opiniones expresados; presencia de estereotipos y prejuicios.';
const TXT_7B_14 = 'Escribir, con el propósito de persuadir, textos breves de diversos géneros (por ejemplo, cartas al director, editoriales, críticas literarias, etc.), caracterizados por: la presentación de una afirmación referida a temas contingentes o literarios; la presencia de evidencias e información pertinente; la mantención de la coherencia temática.';
const TXT_7B_15 = 'Planificar, escribir, revisar, reescribir y editar sus textos en función del contexto, el destinatario y el propósito.';

// ==========================================
// 7° BÁSICO - LENGUA Y LITERATURA (OA 01..25)
// ==========================================
addUnidad('7° BASICO', 'LENGUA Y LITERATURA', 1, 'Unidad 1: El héroe en distintas épocas: mitos, epopeyas, relatos y escritura narrativa y expositiva', [
  ['OA 01', 'Lectura', 'Complementario', 'Leer habitualmente para aprender y recrearse, y seleccionar textos de acuerdo con sus preferencias y propósitos.', ['Seleccionan autónomamente lecturas literarias y no literarias justificando sus criterios de elección.']],
  ['OA 02', 'Lectura', 'Complementario', 'Reflexionar sobre las diferentes dimensiones de la experiencia humana, propia y ajena, a partir de la lectura de obras literarias y otros textos que forman parte de nuestras herencias culturales.', ['Interpretan cómo la figura del héroe refleja los valores e ideales de distintas épocas y culturas.']],
  ['OA 03', 'Lectura', 'Basal', TXT_7B_03, ['Analizan el conflicto central, las motivaciones de los personajes y la distinción entre la voz del narrador y la de los personajes.']],
  ['OA 06', 'Lectura', 'Complementario', TXT_7B_06, ['Explican las características de los mitos y su función explicativa y cultural en las sociedades antiguas.']],
  ['OA 07', 'Lectura', 'Basal', TXT_7B_07, ['Formulan una interpretación coherente sobre un dilema ético o humano presente en las obras leídas.']],
  ['OA 08', 'Lectura', 'Basal', TXT_7B_08, ['Distinguen hechos de opiniones e identifican la tesis y los argumentos en columnas de opinión y cartas al director.']],
  ['OA 11', 'Lectura', 'Complementario', 'Aplicar estrategias de comprensión de acuerdo con sus propósitos de lectura: resumir, formular preguntas, analizar los distintos tipos de relaciones que establecen las imágenes o el sonido con el texto escrito (en textos multimodales) e identificar los elementos del texto que dificultan la comprensión para buscar soluciones.', ['Aplican estrategias de síntesis, interrogación del texto y resolución de dificultades léxicas o referenciales.']],
  ['OA 12', 'Escritura', 'Complementario', 'Expresarse en forma creativa por medio de la escritura de textos de diversos géneros (por ejemplo, cuentos, crónicas, diarios de vida, cartas, poemas, etc.), escogiendo libremente el tema y el destinatario.', ['Escriben relatos heroicos o crónicas creativas desarrollando una voz narrativa propia.']],
  ['OA 15', 'Escritura', 'Basal', TXT_7B_15, ['Aplican las etapas del proceso de escritura mejorando la estructura, coherencia y cohesión de sus textos.']],
  ['OA 16', 'Escritura', 'Complementario', 'Aplicar los conceptos de oración, sujeto y predicado con el fin de revisar y mejorar sus textos: produciendo consistentemente oraciones completas; conservando la concordancia entre sujeto y predicado; ubicando el sujeto para determinar de qué o quién se habla.', ['Revisan sus borradores asegurando oraciones completas y concordancia gramatical entre sujeto y predicado.']],
  ['OA 18', 'Escritura', 'Complementario', 'Utilizar adecuadamente, al narrar, los tiempos verbales del modo indicativo, manteniendo una adecuada secuencia de tiempos verbales.', ['Mantienen consistencia temporal en el uso de pretéritos y presentes del indicativo en sus narraciones.']]
]);

addUnidad('7° BASICO', 'LENGUA Y LITERATURA', 2, 'Unidad 2: La solidaridad y la amistad: expresión poética, textos argumentativos y discusión grupal', [
  ['OA 03', 'Lectura', 'Basal', TXT_7B_03, ['Identifican saltos temporales (flashback, raconto) y el grado de conocimiento del narrador.']],
  ['OA 04', 'Lectura', 'Complementario', 'Analizar los poemas leídos para enriquecer su comprensión, considerando, cuando sea pertinente: cómo el lenguaje poético que emplea el autor apela a los sentidos, sugiere estados de ánimo y crea imágenes; el significado o el efecto que produce el uso de lenguaje figurado en el poema; el efecto que produce el ritmo y la sonoridad del poema.', ['Interpretan el hablante lírico, las figuras literarias y el aporte del ritmo y la sonoridad al sentido del poema.']],
  ['OA 07', 'Lectura', 'Basal', TXT_7B_07, ['Elaboran interpretaciones literarias relacionando la obra con su visión de mundo.']],
  ['OA 08', 'Lectura', 'Basal', TXT_7B_08, ['Evalúan la solidez de los argumentos empleados por el autor para defender su postura.']],
  ['OA 14', 'Escritura', 'Basal', TXT_7B_14, ['Redactan textos argumentativos estructurando una tesis clara respaldada con argumentos y evidencias pertinentes.']],
  ['OA 17', 'Escritura', 'Complementario', 'Usar en sus textos recursos de correferencia léxica: empleando adecuadamente la sustitución léxica, la sinonimia y la hiperonimia; reflexionando sobre las relaciones de sinonimia e hiperonimia y su papel en la redacción de textos cohesivos y coherentes.', ['Evitan repeticiones léxicas en sus textos utilizando sinónimos, hiperónimos y sustituciones léxicas.']],
  ['OA 21', 'Comunicación Oral', 'Basal', 'Dialogar constructivamente para debatir o explorar ideas: manteniendo el foco; demostrando comprensión de lo dicho por el interlocutor; fundamentando su postura de manera pertinente.', ['Participan en coloquios y debates contraargumentando con respeto y evidencia.']]
]);

addUnidad('7° BASICO', 'LENGUA Y LITERATURA', 3, 'Unidad 3: Mitología y creación, análisis crítico de medios de comunicación e investigación', [
  ['OA 06', 'Lectura', 'Complementario', TXT_7B_06, ['Comparan mitos de diversas culturas (clásica, precolombina, nórdica, oriental) identificando arquetipos comunes.']],
  ['OA 09', 'Lectura', 'Basal', TXT_7B_09, ['Evalúan críticamente noticias, reportajes y anuncios identificando estereotipos, prejuicios y propósitos implícitos.']],
  ['OA 10', 'Lectura', 'Complementario', 'Leer y comprender textos no literarios para contextualizar y complementar las lecturas literarias realizadas en clases.', ['Vinculan textos históricos y de divulgación con las obras literarias estudiadas.']],
  ['OA 13', 'Escritura', 'Complementario', 'Escribir, con el propósito de explicar un tema, textos de diversos géneros (por ejemplo, artículos, informes, reportajes, etc.), caracterizados por: una presentación clara del tema; la presencia de información de distintas fuentes; la inclusión de hechos, descripciones, ejemplos o explicaciones que desarrollen el tema.', ['Escriben informes o reportajes integrando información de diversas fuentes verificadas.']],
  ['OA 15', 'Escritura', 'Basal', TXT_7B_15, ['Revisan y corrigen el uso de conectores, correferencia y puntuación en sus textos explicativos.']],
  ['OA 20', 'Comunicación Oral', 'Complementario', 'Comprender, comparar y evaluar textos orales y audiovisuales tales como exposiciones, discursos, documentales, noticias, reportajes, etc., considerando: su postura personal frente a lo escuchado y argumentos que la sustenten; los temas, conceptos o hechos principales; una distinción entre los hechos y las opiniones expresados.', ['Evalúan reportajes y documentales audiovisuales distinguiendo hechos, opiniones y recursos multimodales.']],
  ['OA 24', 'Investigación', 'Complementario', 'Realizar investigaciones sobre diversos temas para complementar sus lecturas o responder interrogantes relacionadas con el lenguaje y la literatura.', ['Seleccionan fuentes confiables, toman apuntes y citan adecuadamente la información investigada.']],
  ['OA 25', 'Investigación', 'Complementario', 'Sintetizar, registrar y ordenar las ideas principales de textos escuchados o leídos para satisfacer propósitos como estudiar, hacer una investigación, recordar detalles, etc.', ['Elaboran resúmenes, fichas y mapas conceptuales jerarquizando las ideas centrales de sus fuentes de estudio.']]
]);

addUnidad('7° BASICO', 'LENGUA Y LITERATURA', 4, 'Unidad 4: La identidad: quién soy, cómo me ven los demás, el romance y la lira popular, y exposición oral', [
  ['OA 03', 'Lectura', 'Basal', TXT_7B_03, ['Analizan cómo los prejuicios y estereotipos sociales influyen en los conflictos de los personajes.']],
  ['OA 05', 'Lectura', 'Complementario', 'Leer y comprender romances y obras de la poesía popular, considerando sus características y el contexto en el que se enmarcan.', ['Reconocen la métrica (octosílabo, décima), los temas y el valor cultural del romance y la lira popular chilena.']],
  ['OA 07', 'Lectura', 'Basal', TXT_7B_07, ['Defienden interpretaciones literarias en ensayos o comentarios fundamentados con citas del texto.']],
  ['OA 09', 'Lectura', 'Basal', TXT_7B_09, ['Comparan la cobertura de un mismo hecho noticioso en distintos medios de comunicación.']],
  ['OA 14', 'Escritura', 'Basal', TXT_7B_14, ['Redactan críticas literarias o columnas de opinión cuidando el registro formal y la fuerza argumentativa.']],
  ['OA 19', 'Escritura', 'Complementario', 'Escribir correctamente para facilitar la comprensión al lector: aplicando todas las reglas de ortografía literal y acentual; verificando la escritura de las palabras cuya ortografía no está sujeta a reglas; usando correctamente punto, coma, raya y dos puntos.', ['Aplican con precisión las normas de ortografía literal, acentual y puntual en la versión final de sus escritos.']],
  ['OA 22', 'Comunicación Oral', 'Complementario', 'Expresarse frente a una audiencia de manera clara y adecuada a la situación, para comunicar temas de su interés.', ['Realizan exposiciones orales formales apoyadas en recursos gráficos y dominio escénico.']],
  ['OA 23', 'Comunicación Oral', 'Complementario', 'Usar conscientemente los elementos que influyen y configuran los textos orales: comparando textos orales y escritos; demostrando dominio de los distintos registros de habla; utilizando estrategias que permiten cuidar la relación con el otro, especialmente al mostrar desacuerdo; utilizando un volumen, una velocidad y una dicción adecuados.', ['Adecuan registro de habla, volumen, velocidad, dicción y estrategias de cortesía en exposiciones y debates.']]
]);

const TXT_8B_03 = 'Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente: el o los conflictos de la historia; los personajes, su evolución en el relato y su relación con otros personajes; la relación de un fragmento de la obra con el total; el narrador, distinguiéndolo del autor; personajes tipo (por ejemplo, el pícaro, el avaro, el mentor, entre otros arquetipos literarios), símbolos y tópicos literarios presentes en el texto; la disposición temporal de los hechos.';
const TXT_8B_08 = 'Formular una interpretación de los textos literarios leídos o vistos, que sea coherente con su análisis, considerando: su experiencia personal y sus conocimientos; un dilema presentado en el texto y su postura personal acerca del mismo; la relación de la obra con la visión de mundo y el contexto histórico en el que se ambienta y/o en el que fue creada.';
const TXT_8B_09 = 'Analizar y evaluar textos con finalidad argumentativa como columnas de opinión, cartas y discursos, considerando: la postura del autor y los argumentos e información que la sostienen; la diferencia entre hecho y opinión; con qué intención el autor usa diversos modos verbales.';
const TXT_8B_10 = 'Analizar y evaluar textos de los medios de comunicación, como noticias, reportajes, cartas al director, textos publicitarios o de las redes sociales, considerando: los propósitos explícitos e implícitos del texto; una distinción entre los hechos y las opiniones expresados; presencia de estereotipos y prejuicios; la suficiencia de información entregada.';
const TXT_8B_15 = 'Escribir, con el propósito de persuadir, textos breves de diversos géneros (por ejemplo, cartas al director, editoriales, críticas literarias, etc.), caracterizados por: la presentación de una afirmación referida a temas contingentes o literarios; la presencia de evidencias e información pertinente; la mantención de la coherencia temática.';
const TXT_8B_16 = 'Planificar, escribir, revisar, reescribir y editar sus textos en función del contexto, el destinatario y el propósito.';

// ==========================================
// 8° BÁSICO - LENGUA Y LITERATURA (OA 01..26)
// ==========================================
addUnidad('8° BASICO', 'LENGUA Y LITERATURA', 1, 'Unidad 1: Epopeya, relatos de aventuras y viajes: análisis narrativo y escritura de textos diversos', [
  ['OA 01', 'Lectura', 'Complementario', 'Leer habitualmente para aprender y recrearse, y seleccionar textos de acuerdo con sus preferencias y propósitos.', ['Mantienen una trayectoria personal de lectura comentando obras seleccionadas según sus intereses.']],
  ['OA 02', 'Lectura', 'Complementario', 'Reflexionar sobre las diferentes dimensiones de la experiencia humana, propia y ajena, a partir de la lectura de obras literarias y otros textos que forman parte de nuestras herencias culturales.', ['Reflexionan sobre las visiones de mundo, el honor y el destino presentes en epopeyas y relatos clásicos.']],
  ['OA 03', 'Lectura', 'Basal', TXT_8B_03, ['Distinguen al narrador del autor, identifican personajes tipo y tópicos literarios, y analizan la evolución de los personajes.']],
  ['OA 06', 'Lectura', 'Complementario', 'Leer y comprender fragmentos de epopeya, considerando sus características y el contexto en el que se enmarcan.', ['Caracterizan la epopeya identificando la figura del héroe épico y los valores de su pueblo.']],
  ['OA 08', 'Lectura', 'Basal', TXT_8B_08, ['Formulan interpretaciones que vinculan la obra literaria con su contexto histórico de producción y recepción.']],
  ['OA 12', 'Lectura', 'Complementario', 'Aplicar estrategias de comprensión de acuerdo con sus propósitos de lectura: resumir; formular preguntas; analizar los distintos tipos de relaciones que establecen las imágenes o el sonido con el texto escrito (en textos multimodales); identificar los elementos del texto que dificultan la comprensión y buscar soluciones.', ['Monitorean su comprensión lectora resolviendo ambigüedades referenciales y analizando relaciones multimodales.']],
  ['OA 13', 'Escritura', 'Complementario', 'Expresarse en forma creativa por medio de la escritura de textos de diversos géneros (por ejemplo, cuentos, crónicas, diarios de vida, cartas, poemas, etc.), escogiendo libremente el tema, el género y el destinatario.', ['Escriben cuentos o crónicas aplicando recursos narrativos estudiados en la unidad.']],
  ['OA 16', 'Escritura', 'Basal', TXT_8B_16, ['Planifican y editan sus textos asegurando coherencia global, precisión léxica y corrección gramatical.']],
  ['OA 17', 'Escritura', 'Complementario', 'Usar adecuadamente oraciones complejas: manteniendo un referente claro; conservando la coherencia temporal; ubicando el sujeto, para determinar de qué o quién se habla.', ['Construyen oraciones subordinadas y coordinadas manteniendo claridad referencial y coherencia temporal.']]
]);

addUnidad('8° BASICO', 'LENGUA Y LITERATURA', 2, 'Unidad 2: Experiencias del amor y la naturaleza: lírica, comedia teatral y argumentación escrita', [
  ['OA 04', 'Lectura', 'Complementario', 'Analizar los poemas leídos para enriquecer su comprensión, considerando, cuando sea pertinente: cómo el lenguaje poético que emplea el autor apela a los sentidos, sugiere estados de ánimo y crea imágenes; el significado o el efecto que produce el uso de lenguaje figurado en el poema; el efecto que tiene el uso de repeticiones (de estructuras, sonidos, palabras o ideas) en el poema; elementos en común con otros textos leídos en el año.', ['Analizan el motivo lírico, las figuras retóricas y los recursos de repetición en poemas sobre el amor y la naturaleza.']],
  ['OA 05', 'Lectura', 'Complementario', 'Analizar los textos dramáticos leídos o vistos, para enriquecer su comprensión, considerando, cuando sea pertinente: el conflicto y sus semejanzas con situaciones cotidianas; los personajes principales y cómo sus acciones y dichos conducen al desenlace; personajes tipo, símbolos y tópicos literarios.', ['Analizan el conflicto dramático, los vicios sociales satirizados y los personajes tipo en comedias teatrales.']],
  ['OA 07', 'Lectura', 'Complementario', 'Leer y comprender comedias teatrales, considerando sus características y el contexto en el que se enmarcan.', ['Explican los recursos cómicos y la crítica de costumbres presentes en la comedia teatral.']],
  ['OA 08', 'Lectura', 'Basal', TXT_8B_08, ['Comparan el tratamiento del tema del amor en poemas, relatos y obras dramáticas de distintas épocas.']],
  ['OA 09', 'Lectura', 'Basal', TXT_8B_09, ['Evalúan la postura del autor, los argumentos y el uso intencionado de modos verbales en textos argumentativos.']],
  ['OA 15', 'Escritura', 'Basal', TXT_8B_15, ['Redactan ensayos breves o columnas de opinión sosteniendo una tesis con respaldos y evidencias.']],
  ['OA 19', 'Escritura', 'Complementario', 'Utilizar los modos verbales (indicativo, subjuntivo e imperativo) de manera coherente con el propósito comunicativo del texto y el efecto que se busca producir en el lector.', ['Emplean deliberadamente los modos indicativo, subjuntivo e imperativo para expresar certeza, duda o apelación en textos argumentativos.']]
]);

addUnidad('8° BASICO', 'LENGUA Y LITERATURA', 3, 'Unidad 3: Relatos de misterio y policiales, análisis crítico de medios e investigación', [
  ['OA 03', 'Lectura', 'Basal', TXT_8B_03, ['Analizan la estructura del relato policial, el rol del detective, las pistas y el manejo del suspenso.']],
  ['OA 08', 'Lectura', 'Basal', TXT_8B_08, ['Elaboran interpretaciones sobre el enigma y la resolución racional en cuentos policiales.']],
  ['OA 10', 'Lectura', 'Basal', TXT_8B_10, ['Evalúan la veracidad, suficiencia de fuentes y posibles sesgos o estereotipos en reportajes y redes sociales.']],
  ['OA 11', 'Lectura', 'Complementario', 'Leer y comprender textos no literarios para contextualizar y complementar las lecturas literarias realizadas en clases.', ['Relacionan artículos de divulgación científica o histórica con la ambientación de los relatos policiales.']],
  ['OA 14', 'Escritura', 'Complementario', 'Escribir, con el propósito de explicar un tema, textos de diversos géneros (por ejemplo, artículos, informes, reportajes, etc.), caracterizados por: una presentación clara del tema en que se esbozan los aspectos que se abordarán; la presencia de información de distintas fuentes; la inclusión de hechos, descripciones, ejemplos o explicaciones que desarrollen el tema.', ['Escriben artículos de divulgación o informes de investigación integrando citas y organizadores gráficos.']],
  ['OA 18', 'Escritura', 'Complementario', 'Construir textos con referencias claras: usando recursos de correferencia como deícticos, nominalización, sustitución pronominal y elipsis; analizando si estos recursos evitan o contribuyen a la pérdida del referente, cambios de sentido o problemas de estilo.', ['Utilizan nominalizaciones, pronombres y elipsis manteniendo la cohesión referencial en textos extensos.']],
  ['OA 25', 'Investigación', 'Complementario', 'Realizar investigaciones sobre diversos temas para complementar sus lecturas o responder interrogantes relacionadas con el lenguaje y la literatura.', ['Evalúan la confiabilidad de sitios web y fuentes impresas y registran referencias bibliográficas.']],
  ['OA 26', 'Investigación', 'Complementario', 'Sintetizar, registrar y ordenar las ideas principales de textos escuchados o leídos para satisfacer propósitos como estudiar, hacer una investigación, recordar detalles, etc.', ['Sistematizan información de múltiples fuentes en fichas temáticas, resúmenes y esquemas comparativos.']]
]);

addUnidad('8° BASICO', 'LENGUA Y LITERATURA', 4, 'Unidad 4: Naturaleza, medios de comunicación, debate argumentado y exposición oral', [
  ['OA 09', 'Lectura', 'Basal', TXT_8B_09, ['Contrastan dos textos argumentativos con posturas opuestas sobre una misma controversia pública.']],
  ['OA 10', 'Lectura', 'Basal', TXT_8B_10, ['Analizan el impacto de los elementos gráficos, audiovisuales y verbales en campañas publicitarias y propagandísticas.']],
  ['OA 15', 'Escritura', 'Basal', TXT_8B_15, ['Escriben editoriales o cartas al director refutando contraargumentos con evidencias verificables.']],
  ['OA 16', 'Escritura', 'Basal', TXT_8B_16, ['Perfeccionan la cohesión gramatical, el uso de conectores argumentativos y la puntuación de sus textos.']],
  ['OA 20', 'Escritura', 'Complementario', 'Escribir correctamente para facilitar la comprensión al lector: aplicando todas las reglas de ortografía literal y acentual; verificando la escritura de las palabras cuya ortografía no está sujeta a reglas; usando correctamente punto, coma, raya y dos puntos.', ['Revisan y corrigen la ortografía literal, acentual y puntual garantizando la claridad comunicativa del texto.']],
  ['OA 21', 'Comunicación Oral', 'Complementario', 'Comprender, comparar y evaluar textos orales y audiovisuales tales como exposiciones, discursos, documentales, noticias, reportajes, etc., considerando la postura personal, los temas principales, el contexto, prejuicios expresados y la distinción entre hechos y opiniones.', ['Comparan reportajes y discursos audiovisuales evaluando argumentos, sesgos y recursos persuasivos.']],
  ['OA 22', 'Comunicación Oral', 'Basal', 'Dialogar constructivamente para debatir o explorar ideas: manteniendo el foco; demostrando comprensión de lo dicho por el interlocutor; fundamentando su postura de manera pertinente; formulando preguntas o comentarios que estimulen o hagan avanzar la discusión.', ['Participan en debates formales haciendo avanzar la discusión mediante preguntas y contraargumentos pertinentes.']],
  ['OA 23', 'Comunicación Oral', 'Complementario', 'Expresarse frente a una audiencia de manera clara y adecuada a la situación para comunicar temas de su interés.', ['Exponen oralmente los resultados de una investigación utilizando un registro formal y recursos multimodales.']],
  ['OA 24', 'Comunicación Oral', 'Complementario', 'Usar conscientemente los elementos que influyen y configuran los textos orales: comparando textos orales y escritos; demostrando dominio de los distintos registros de habla; utilizando estrategias que permiten cuidar la relación con el otro, especialmente al mostrar desacuerdo; utilizando un volumen, una velocidad y una dicción adecuados.', ['Emplean registro formal, recursos paraverbales efectivos y cortesía argumentativa en debates y exposiciones.']]
]);

const TXT_1M_03 = 'Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente: el o los conflictos de la historia; un análisis de los personajes que considere su relación con otros personajes, qué dicen, qué se dice de ellos, sus acciones y motivaciones, sus convicciones y los dilemas que enfrentan; la relación de un fragmento de la obra con el total; cómo influye en el relato la narración en primera o tercera persona.';
const TXT_1M_08 = 'Formular una interpretación de los textos literarios leídos o vistos, que sea coherente con su análisis, considerando: una hipótesis sobre el sentido de la obra, que muestre un punto de vista personal, histórico, social o universal; una crítica de la obra sustentada en citas o ejemplos.';
const TXT_1M_10 = 'Analizar y evaluar textos de los medios de comunicación, como noticias, reportajes, cartas al director, propaganda o crónicas, considerando: los propósitos explícitos e implícitos del texto; las estrategias de persuasión utilizadas en el texto (uso del humor, presencia de estereotipos, apelación a los sentimientos, etc.) y evaluándolas; la veracidad y consistencia de la información; los efectos causados por recursos no lingüísticos presentes en el texto.';
const TXT_1M_12 = 'Aplicar flexiblemente y creativamente las habilidades de escritura adquiridas en clases como medio de expresión personal y cuando se enfrentan a nuevos géneros.';
const TXT_1M_14 = 'Escribir, con el propósito de persuadir, textos de diversos géneros, en particular ensayos sobre los temas o lecturas propuestos para el nivel.';
const TXT_1M_15 = 'Planificar, escribir, revisar, reescribir y editar sus textos en función del contexto, el destinatario y el propósito.';

// ==========================================
// I° MEDIO - LENGUA Y LITERATURA (OA 01..24)
// ==========================================
addUnidad('I° MEDIO', 'LENGUA Y LITERATURA', 1, 'Unidad 1: La libertad como tema literario: narrativa y lírica del Romanticismo y escritura de ensayo', [
  ['OA 01', 'Lectura', 'Complementario', 'Leer habitualmente para aprender y recrearse, y seleccionar textos de acuerdo con sus preferencias y propósitos.', ['Desarrollan hábitos de lectura autónoma seleccionando obras literarias y ensayísticas según criterios propios.']],
  ['OA 02', 'Lectura', 'Complementario', 'Reflexionar sobre las diferentes dimensiones de la experiencia humana, propia y ajena, a partir de la lectura de obras literarias y otros textos que forman parte de nuestras herencias culturales.', ['Reflexionan sobre el ideal de libertad, rebeldía y subjetividad en obras literarias de distintas épocas.']],
  ['OA 03', 'Lectura', 'Basal', TXT_1M_03, ['Analizan la complejidad psicológica de los personajes, sus dilemas morales y el efecto de la focalización del narrador.']],
  ['OA 04', 'Lectura', 'Complementario', 'Analizar los poemas leídos para enriquecer su comprensión, considerando, cuando sea pertinente: los símbolos presentes en el texto y su relación con la totalidad del poema; la actitud del hablante hacia el tema que aborda; el significado o el efecto que produce el uso de lenguaje figurado en el poema.', ['Interpretan símbolos poéticos, la actitud lírica del hablante y las figuras retóricas en poemas románticos y modernos.']],
  ['OA 07', 'Lectura', 'Complementario', 'Comprender la relevancia de las obras del Romanticismo, considerando sus características y el contexto en el que se enmarcan.', ['Relacionan temas y motivos del Romanticismo (libertad, naturaleza tempestuosa, idealismo, misterio) con su contexto histórico.']],
  ['OA 08', 'Lectura', 'Basal', TXT_1M_08, ['Formulan hipótesis de lectura e interpretaciones literarias sustentadas con citas textuales.']],
  ['OA 12', 'Escritura', 'Basal', TXT_1M_12, ['Escriben ensayos literarios o textos creativos adecuando el estilo y registro a la situación comunicativa.']],
  ['OA 14', 'Escritura', 'Complementario', TXT_1M_14, ['Escriben ensayos literarios estructurando una tesis interpretativa, argumentos y citas de respaldo.']],
  ['OA 17', 'Escritura', 'Complementario', 'Usar en sus textos recursos de correferencia léxica compleja, empleando adecuadamente la metáfora y la metonimia para este fin.', ['Enriquecen la cohesión y expresividad de sus ensayos empleando correferencia léxica, metáforas y metonimias.']]
]);

addUnidad('I° MEDIO', 'LENGUA Y LITERATURA', 2, 'Unidad 2: Ciudadanos y opinión: argumentación pública, falacias, medios de comunicación y debate', [
  ['OA 09', 'Lectura', 'Basal', 'Analizar y evaluar textos con finalidad argumentativa, como columnas de opinión, cartas, discursos y ensayos, considerando: la tesis, ya sea explícita o implícita, y los argumentos e información que la sostienen; la diferencia entre hecho y opinión; si la información del texto es suficiente y pertinente para sustentar la tesis del autor; la manera en que el autor organiza el texto; con qué intención el autor usa diversos modos verbales; las expresiones y recursos léxicos que usa el autor para dirigir la atención del lector o generar determinados efectos.', ['Identifican tesis explícitas e implícitas, evalúan la suficiencia de las evidencias y reconocen recursos léxicos valorativos y modalizadores.']],
  ['OA 10', 'Lectura', 'Basal', TXT_1M_10, ['Analizan estrategias de persuasión, apelación emocional, estereotipos y recursos multimodales en propaganda y prensa.']],
  ['OA 14', 'Escritura', 'Complementario', TXT_1M_14, ['Redactan columnas de opinión o ensayos sobre temas ciudadanos empleando conectores argumentativos y contraargumentación.']],
  ['OA 15', 'Escritura', 'Basal', TXT_1M_15, ['Revisan y editan sus textos corrigiendo problemas de cohesión, correferencia y adecuación al registro formal.']],
  ['OA 16', 'Escritura', 'Complementario', 'Usar consistentemente el estilo directo y el indirecto en textos escritos y orales: empleando adecuadamente los tiempos verbales en el estilo indirecto; reflexionando sobre el contraste en aspectos formales y de significado entre estilo directo e indirecto, especialmente en textos del ámbito académico.', ['Integran citas en estilo directo e indirecto manteniendo correlación verbal adecuada en ensayos y artículos.']],
  ['OA 19', 'Comunicación Oral', 'Complementario', 'Comprender, comparar y evaluar textos orales y audiovisuales tales como exposiciones, discursos, documentales, noticias, reportajes, etc.', ['Evalúan discursos públicos y debates audiovisuales identificando falacias y estrategias retóricas.']],
  ['OA 21', 'Comunicación Oral', 'Basal', 'Dialogar constructivamente para debatir o explorar ideas: manteniendo el foco; demostrando comprensión de lo dicho por el interlocutor; fundamentando su postura de manera pertinente y usando información que permita cumplir los propósitos establecidos; distinguiendo afirmaciones basadas en evidencias de aquellas que no lo están.', ['Debaten temas de interés público distinguiendo afirmaciones basadas en evidencia de opiniones sin respaldo.']]
]);

addUnidad('I° MEDIO', 'LENGUA Y LITERATURA', 3, 'Unidad 3: Relaciones humanas en el teatro y la literatura: tragedia griega y teatro contemporáneo', [
  ['OA 05', 'Lectura', 'Complementario', 'Analizar los textos dramáticos leídos o vistos, para enriquecer su comprensión, considerando, cuando sea pertinente: el conflicto y qué problema humano se expresa a través de él; un análisis de los personajes principales que considere su evolución, su relación con otros personajes, qué dicen, qué se dice de ellos, lo que hacen, cómo reaccionan, qué piensan y cuáles son sus motivaciones; personajes tipo, símbolos y tópicos literarios; las creencias, prejuicios y estereotipos presentes en el relato, a la luz de la visión de mundo de la época en que fue escrito y su conexión con el mundo actual; la atmósfera de la obra y cómo se construye a través de los diálogos, los monólogos, las acciones y las acotaciones.', ['Analizan el conflicto trágico o dramático, las motivaciones de los personajes y la construcción de la atmósfera teatral.']],
  ['OA 06', 'Lectura', 'Complementario', 'Comprender la visión de mundo que se expresa a través de las tragedias leídas, considerando sus características y el contexto en el que se enmarcan.', ['Explican los elementos de la tragedia clásica (destino, hybris, anagnórisis, catarsis, coro) y su vigencia humana.']],
  ['OA 08', 'Lectura', 'Basal', TXT_1M_08, ['Elaboran interpretaciones críticas que conectan el dilema trágico con problemáticas contemporáneas.']],
  ['OA 11', 'Lectura', 'Complementario', 'Leer y comprender textos no literarios para contextualizar y complementar las lecturas literarias realizadas en clases.', ['Utilizan textos históricos y filosóficos para contextualizar las obras dramáticas estudiadas.']],
  ['OA 12', 'Escritura', 'Basal', TXT_1M_12, ['Escriben críticas teatrales, escenas dramáticas o ensayos interpretativos sobre las obras leídas.']],
  ['OA 20', 'Comunicación Oral', 'Complementario', 'Evaluar el punto de vista de un emisor, explicando sus argumentos y la validez de la evidencia que usa.', ['Evalúan críticamente reseñas y paneles de discusión sobre obras artísticas y literarias.']],
  ['OA 23', 'Comunicación Oral', 'Complementario', 'Analizar los posibles efectos de los elementos lingüísticos, paralingüísticos y no lingüísticos que usa un hablante en una situación determinada.', ['Analizan cómo la entonación, pausas, gestualidad y proxémica inciden en el sentido de intervenciones orales y puestas en escena.']]
]);

addUnidad('I° MEDIO', 'LENGUA Y LITERATURA', 4, 'Unidad 4: Comunicación y sociedad: medios masivos, investigación y expresión oral multimodal', [
  ['OA 03', 'Lectura', 'Basal', TXT_1M_03, ['Analizan relatos contemporáneos considerando intertextualidad, símbolos y visión de mundo.']],
  ['OA 10', 'Lectura', 'Basal', TXT_1M_10, ['Comparan líneas editoriales y tratamiento informativo de distintos medios frente a un hecho relevante.']],
  ['OA 13', 'Escritura', 'Complementario', 'Escribir, con el propósito de explicar un tema, textos de diversos géneros (por ejemplo, artículos, informes, reportajes, etc.).', ['Redactan reportajes o artículos de investigación integrando recursos gráficos e información de fuentes confiables.']],
  ['OA 15', 'Escritura', 'Basal', TXT_1M_15, ['Aplican normas de citación, conectores discursivos y edición estilística en sus textos finales.']],
  ['OA 18', 'Escritura', 'Complementario', 'Escribir correctamente para facilitar la comprensión al lector: aplicando todas las reglas de ortografía literal y acentual; verificando la escritura de las palabras cuya ortografía no está sujeta a reglas; usando correctamente punto, coma, raya, dos puntos, paréntesis, puntos suspensivos y comillas.', ['Utilizan con precisión comillas, paréntesis, dos puntos, puntos suspensivos y normas acentuales en sus escritos académicos.']],
  ['OA 22', 'Comunicación Oral', 'Complementario', 'Expresarse frente a una audiencia de manera clara y adecuada a la situación para comunicar temas de su interés.', ['Presentan oralmente investigaciones literarias o mediáticas utilizando apoyos multimodales efectivos.']],
  ['OA 24', 'Investigación', 'Complementario', 'Realizar investigaciones sobre diversos temas para complementar sus lecturas o responder interrogantes relacionadas con el lenguaje y la literatura.', ['Desarrollan proyectos de investigación formulando preguntas, contrastando fuentes y sintetizando hallazgos.']]
]);

const TXT_2M_03 = 'Analizar las narraciones leídas para enriquecer su comprensión, considerando, cuando sea pertinente: el o los conflictos de la historia; un análisis de los personajes que considere su relación con otros personajes, qué dicen, qué se dice de ellos, sus acciones y motivaciones, sus convicciones y los dilemas que enfrentan; la relación de un fragmento de la obra con el total; cómo el relato está influido por la visión del narrador; personajes tipo, símbolos y tópicos literarios; las creencias, prejuicios y estereotipos presentes en el relato.';
const TXT_2M_04 = 'Analizar los poemas leídos para enriquecer su comprensión, considerando, cuando sea pertinente: los símbolos presentes en el texto y su relación con la totalidad del poema; la actitud del hablante hacia el tema que aborda; el significado o el efecto que produce el uso de lenguaje figurado en el poema.';
const TXT_2M_08 = 'Formular una interpretación de los textos literarios leídos o vistos, que sea coherente con su análisis, considerando: una hipótesis sobre el sentido de la obra, que muestre un punto de vista personal, histórico, social o universal; una crítica de la obra sustentada en citas o ejemplos; los antecedentes culturales que influyen en la visión que refleja la obra.';
const TXT_2M_10 = 'Analizar y evaluar textos de los medios de comunicación, como noticias, reportajes, cartas al director, propaganda o crónicas, considerando: los propósitos explícitos e implícitos del texto; las estrategias de persuasión utilizadas en el texto y evaluándolas; los efectos causados por recursos no lingüísticos (como diseño, imágenes, disposición gráfica y efectos de audio) y lingüísticos (uso de imperativo, figuras literarias, expresiones populares, palabras en otros idiomas, intertextualidad, modalizaciones, etc.) presentes en el texto.';
const TXT_2M_14 = 'Escribir, con el propósito de persuadir, textos de diversos géneros, en particular ensayos sobre los temas o lecturas propuestos para el nivel, caracterizados por: la presentación de una hipótesis o afirmación referida a temas contingentes o literarios; la presencia de evidencias e información pertinente; la mantención de la coherencia temática; una conclusión coherente con los argumentos presentados.';

// ==========================================
// II° MEDIO - LENGUA Y LITERATURA (OA 01..24)
// ==========================================
addUnidad('II° MEDIO', 'LENGUA Y LITERATURA', 1, 'Unidad 1: Sobre la ausencia: exilio, migración e identidad en la narrativa y la lírica', [
  ['OA 01', 'Lectura', 'Complementario', 'Leer habitualmente para aprender y recrearse, y seleccionar textos de acuerdo con sus preferencias y propósitos.', ['Sostienen hábitos de lectura autónoma elaborando bitácoras o recomendaciones críticas sobre obras diversas.']],
  ['OA 02', 'Lectura', 'Complementario', 'Reflexionar sobre las diferentes dimensiones de la experiencia humana, propia y ajena, a partir de la lectura de obras literarias y otros textos que forman parte de nuestras herencias culturales.', ['Reflexionan sobre el desarraigo, la migración y la búsqueda de identidad a través de textos literarios y testimoniales.']],
  ['OA 03', 'Lectura', 'Basal', TXT_2M_03, ['Analizan la perspectiva del narrador, los símbolos, tópicos y los prejuicios sociales representados en el relato.']],
  ['OA 04', 'Lectura', 'Complementario', TXT_2M_04, ['Interpretan el sentido global, los símbolos y las figuras retóricas en poemas sobre la memoria, la ausencia y la identidad.']],
  ['OA 08', 'Lectura', 'Basal', TXT_2M_08, ['Formulan interpretaciones críticas sustentadas en evidencias textuales y en el contexto sociocultural de la obra.']],
  ['OA 12', 'Escritura', 'Basal', 'Aplicar flexiblemente y creativamente las habilidades de escritura adquiridas en clases como medio de expresión personal y cuando se enfrentan a nuevos géneros.', ['Escriben crónicas, relatos o ensayos explorando recursos estilísticos y expresivos.']],
  ['OA 15', 'Escritura', 'Basal', 'Planificar, escribir, revisar, reescribir y editar sus textos en función del contexto, el destinatario y el propósito.', ['Revisan y reescriben sus textos perfeccionando la progresión temática, la precisión léxica y la sintaxis.']],
  ['OA 17', 'Escritura', 'Complementario', 'Emplear frases nominales complejas como recurso para compactar la información y establecer correferencia en textos con finalidad expositiva y argumentativa.', ['Compactan información mediante frases nominales complejas manteniendo claridad y cohesión en sus escritos.']]
]);

addUnidad('II° MEDIO', 'LENGUA Y LITERATURA', 2, 'Unidad 2: Ciudadanía y trabajo: argumentación, discurso público, medios de comunicación y debate', [
  ['OA 09', 'Lectura', 'Basal', 'Analizar y evaluar textos con finalidad argumentativa, como columnas de opinión, cartas al director, discursos y ensayos, considerando: la tesis, ya sea explícita o implícita, y los argumentos e información que la sostienen; los recursos emocionales que usa el autor para persuadir o convencer al lector, y evaluándolos; fallas evidentes en la argumentación, por ejemplo, exageración, estereotipos, generalizaciones, descalificaciones personales, entre otras; el efecto que produce el uso de modalizadores en el grado de certeza con que se presenta la información.', ['Evalúan el rigor argumentativo identificando falacias (generalización apresurada, ad hominem, falsa causa) y el uso de modalizadores discursivos.']],
  ['OA 10', 'Lectura', 'Basal', TXT_2M_10, ['Deconstruyen mensajes mediáticos y propagandísticos analizando sus recursos verbales y no verbales de persuasión.']],
  ['OA 14', 'Escritura', 'Complementario', TXT_2M_14, ['Escriben ensayos y textos argumentativos sólidos con introducción, tesis, argumentos respaldados, contraargumentación y conclusión.']],
  ['OA 16', 'Escritura', 'Complementario', 'Usar consistentemente el estilo directo y el indirecto en textos escritos y orales: empleando adecuadamente los tiempos verbales en el estilo indirecto; reflexionando sobre el contraste en aspectos formales y de significado entre estilo directo e indirecto, especialmente en textos del ámbito académico.', ['Incorporan voces y fuentes mediante estilo directo e indirecto respetando correlación verbal y matices de sentido.']],
  ['OA 19', 'Comunicación Oral', 'Complementario', 'Comprender, comparar y evaluar textos orales y audiovisuales tales como exposiciones, discursos, documentales, noticias, reportajes, etc.', ['Analizan discursos públicos y documentales evaluando la postura del emisor, el tono y la validez de las fuentes.']],
  ['OA 20', 'Comunicación Oral', 'Complementario', 'Evaluar el punto de vista de un emisor, su razonamiento y uso de recursos retóricos (vocabulario, organización de las ideas, desarrollo y progresión de los argumentos, etc.).', ['Evalúan la progresión argumentativa y la eficacia de los recursos retóricos en discursos orales.']],
  ['OA 21', 'Comunicación Oral', 'Basal', 'Dialogar constructivamente para debatir o explorar ideas: manteniendo el foco; demostrando comprensión de lo dicho por el interlocutor; fundamentando su postura de manera pertinente y usando información que permita cumplir los propósitos establecidos; negociando acuerdos con los interlocutores.', ['Participan en debates y foros ciudadanos argumentando con rigor y negociando puntos de acuerdo.']]
]);

addUnidad('II° MEDIO', 'LENGUA Y LITERATURA', 3, 'Unidad 3: Lo divino y lo humano: literatura del Siglo de Oro, teatro y poesía barroca y renacentista', [
  ['OA 04', 'Lectura', 'Complementario', TXT_2M_04, ['Analizan sonetos y poemas del Siglo de Oro identificando tópicos clásicos (carpe diem, tempus fugit, beatus ille, locus amoenus) y recursos conceptistas y culteranos.']],
  ['OA 05', 'Lectura', 'Complementario', 'Analizar los textos dramáticos leídos o vistos, para enriquecer su comprensión, considerando el conflicto, los personajes, los símbolos y la visión de mundo.', ['Analizan obras dramáticas del Siglo de Oro y contemporáneas examinando el honor, el libre albedrío y el poder.']],
  ['OA 06', 'Lectura', 'Complementario', 'Comprender la relevancia de las obras del Siglo de Oro, considerando sus características y el contexto en el que se enmarcan.', ['Relacionan la literatura del Renacimiento y el Barroco (novela picaresca, el Quijote, lírica y teatro) con la mentalidad de su época.']],
  ['OA 08', 'Lectura', 'Basal', TXT_2M_08, ['Elaboran ensayos interpretativos sobre las tensiones entre lo ideal y lo material en las obras del Siglo de Oro.']],
  ['OA 11', 'Lectura', 'Complementario', 'Leer y comprender textos no literarios para contextualizar y complementar las lecturas literarias realizadas en clases.', ['Integran fuentes históricas y críticas para enriquecer la lectura de clásicos literarios.']],
  ['OA 14', 'Escritura', 'Complementario', TXT_2M_14, ['Escriben ensayos literarios comparando obras clásicas y contemporáneas.']],
  ['OA 23', 'Comunicación Oral', 'Complementario', 'Analizar los posibles efectos de los elementos lingüísticos, paralingüísticos y no lingüísticos que usa un hablante en una situación determinada.', ['Evalúan el efecto expresivo y persuasivo de recursos prosódicos, kinésicos y léxicos en representaciones y discursos.']]
]);

addUnidad('II° MEDIO', 'LENGUA Y LITERATURA', 4, 'Unidad 4: Poder y ambición: narrativa latinoamericana, medios masivos e investigación', [
  ['OA 03', 'Lectura', 'Basal', TXT_2M_03, ['Analizan novelas y cuentos del Boom latinoamericano y narrativa contemporánea considerando técnicas narrativas, símbolos y contexto político-social.']],
  ['OA 07', 'Lectura', 'Complementario', 'Leer y comprender cuentos y novelas del Boom latinoamericano, considerando sus características y el contexto en el que se enmarcan.', ['Explican rasgos como el realismo mágico, la multiplicidad de voces y la experimentación temporal en la narrativa latinoamericana.']],
  ['OA 08', 'Lectura', 'Basal', TXT_2M_08, ['Sustentan interpretaciones complejas sobre la representación del poder y la ambición en la literatura y el cine.']],
  ['OA 10', 'Lectura', 'Basal', TXT_2M_10, ['Evalúan críticamente el rol de los medios y las plataformas digitales en la formación de la opinión pública.']],
  ['OA 13', 'Escritura', 'Complementario', 'Escribir, con el propósito de explicar un tema, textos de diversos géneros (artículos, informes, reportajes).', ['Redactan artículos académicos o reportajes en profundidad empleando citas y referencias bibliográficas.']],
  ['OA 18', 'Escritura', 'Complementario', 'Escribir correctamente para facilitar la comprensión al lector: aplicando todas las reglas de ortografía literal y acentual; verificando la escritura de las palabras cuya ortografía no está sujeta a reglas; usando correctamente punto, coma, raya, dos puntos, paréntesis, puntos suspensivos, comillas y punto y coma.', ['Aplican punto y coma, comillas, paréntesis y normativa ortográfica completa en textos académicos.']],
  ['OA 22', 'Comunicación Oral', 'Complementario', 'Expresarse frente a una audiencia de manera clara y adecuada a la situación para comunicar temas de su interés.', ['Exponen oralmente análisis críticos o investigaciones utilizando recursos retóricos y audiovisuales pertinentes.']],
  ['OA 24', 'Investigación', 'Complementario', 'Realizar investigaciones sobre diversos temas para complementar sus lecturas o responder interrogantes relacionadas con el lenguaje y la literatura: delimitando el tema de investigación; seleccionando páginas y fuentes según la profundidad y la cobertura de la información que buscan; evaluando la validez y confiabilidad de las fuentes; jerarquizando la información y elaborando un texto oral o escrito bien estructurado que comunique sus hallazgos.', ['Ejecutan investigaciones literarias o sociolingüísticas evaluando cobertura y confiabilidad de fuentes y comunicando hallazgos estructurados.']]
]);

const TXT_3M_01 = 'Formular interpretaciones surgidas de sus análisis literarios, considerando: la contribución de los recursos literarios (narrador, personajes, tópicos literarios, características del lenguaje, figuras literarias, etc.) en la construcción del sentido de la obra; las relaciones intertextuales que se establecen con otras obras leídas y con otros referentes de la cultura y del arte.';
const TXT_3M_03 = 'Analizar críticamente textos de diversos géneros discursivos no literarios orales, escritos y audiovisuales, considerando: la influencia de los contextos socioculturales de enunciador y audiencia; las características del género discursivo al que pertenece el texto; las relaciones establecidas entre las ideas para construir razonamientos; la selección y la veracidad de la información.';
const TXT_3M_05 = 'Evaluar los recursos lingüísticos y no lingüísticos (visuales, sonoros y gestuales) al comprender textos, considerando su incidencia en el posicionamiento frente al tema, en los roles y actitudes asumidos ante la audiencia, y la forma en que dichos recursos se combinan para construir el sentido del discurso.';
const TXT_3M_06 = 'Producir textos (orales, escritos o audiovisuales) coherentes y cohesionados, para comunicar sus análisis e interpretaciones de textos, desarrollar posturas sobre temas, explorar creativamente con el lenguaje, entre otros propósitos: aplicando un proceso de escritura según sus propósitos, el género discursivo seleccionado, el tema y la audiencia; adecuando el texto a las convenciones del género y a las características de la audiencia.';
const TXT_3M_07 = 'Usar los recursos lingüísticos y no lingüísticos (visuales, sonoros y gestuales) al producir textos, considerando su incidencia en el posicionamiento frente al tema, en los roles y actitudes asumidos ante la audiencia, y la forma en que dichos recursos se combinan para construir el sentido del discurso.';
const TXT_3M_08 = 'Dialogar argumentativamente, evitando descalificaciones o prejuicios, para construir y ampliar ideas en torno a interpretaciones literarias y análisis crítico de textos: explicando sus criterios de análisis o interpretación, razonamientos y conclusiones; usando evidencia disponible para fundamentar posturas y reflexiones; evaluando el razonamiento de otros; incorporando las posiciones de sus pares para ampliarlas o refutarlas.';
const TXT_3M_09 = 'Investigar sobre diversos temas para enriquecer sus lecturas y análisis, o para responder interrogantes propias de la asignatura: seleccionando fuentes e información según criterios de validez y confiabilidad; procesando la información mediante herramientas digitales o impresas; comunicando sus hallazgos por medio de géneros (escritos, orales o audiovisuales) del ámbito educativo; haciendo uso ético de la información investigada por medio de recursos de citación y referencia.';

// ==========================================
// III° MEDIO - LENGUA Y LITERATURA (OA 01..09)
// ==========================================
addUnidad('III° MEDIO', 'LENGUA Y LITERATURA', 1, 'Unidad 1: Diálogo: literatura y efecto estético', [
  ['OA 01', 'Comprensión', 'Basal', TXT_3M_01, ['Formulan interpretaciones literarias explicando cómo los recursos formales y las relaciones intertextuales construyen el sentido y el efecto estético de la obra.']],
  ['OA 02', 'Comprensión', 'Complementario', 'Reflexionar sobre el efecto estético de las obras leídas, evaluando: cómo la obra dialoga con las experiencias personales del lector y sus puntos de vista sobre diversas problemáticas del ser humano; cómo los recursos y técnicas literarias de la obra inciden en el efecto estético producido.', ['Justifican su valoración estética de las obras literarias analizando el impacto de las decisiones estilísticas y estructurales del autor.']],
  ['OA 06', 'Producción', 'Basal', TXT_3M_06, ['Producen ensayos, críticas culturales o textos multimodales que articulan su interpretación literaria y reflexión estética.']],
  ['OA 08', 'Producción', 'Basal', TXT_3M_08, ['Participan en seminarios y discusiones literarias contrastando interpretaciones con base en evidencias textuales.']]
]);

addUnidad('III° MEDIO', 'LENGUA Y LITERATURA', 2, 'Unidad 2: Elaborar y comunicar interpretaciones literarias', [
  ['OA 01', 'Comprensión', 'Basal', TXT_3M_01, ['Establecen vínculos intertextuales entre obras de distintas épocas y disciplinas artísticas (cine, pintura, música) para sostener una hipótesis interpretativa.']],
  ['OA 05', 'Comprensión', 'Complementario', TXT_3M_05, ['Evalúan cómo se articulan recursos verbales, visuales y sonoros en adaptaciones literarias y discursos culturales.']],
  ['OA 06', 'Producción', 'Basal', TXT_3M_06, ['Escriben ensayos de interpretación literaria rigurosos, cohesionados y adecuados al registro académico.']],
  ['OA 07', 'Producción', 'Complementario', TXT_3M_07, ['Exponen interpretaciones literarias en formatos orales o multimodales (podcast, videoensayo, ponencia) empleando recursos expresivos deliberados.']],
  ['OA 09', 'Investigación', 'Complementario', TXT_3M_09, ['Realizan investigaciones literarias y culturales utilizando fuentes académicas confiables y citación formal.']]
]);

addUnidad('III° MEDIO', 'LENGUA Y LITERATURA', 3, 'Unidad 3: Análisis crítico de géneros discursivos en comunidades digitales', [
  ['OA 03', 'Comprensión', 'Basal', TXT_3M_03, ['Analizan críticamente discursos públicos, columnas y reportajes identificando posicionamiento ideológico y estrategias de legitimación.']],
  ['OA 04', 'Comprensión', 'Complementario', 'Analizar críticamente los géneros discursivos surgidos en diversas comunidades digitales (publicaciones, videos, comentarios en foros, memes, etc.), considerando: influencia del contexto sociocultural; intereses, motivaciones, características y temas compartidos por los participantes de la comunidad; posicionamiento de los enunciadores frente a los temas y el rol que asumen ante la audiencia; modos de razonamiento y calidad de la evidencia para sostener opiniones; desafíos éticos asociados a la participación digital responsable, el respeto y la no discriminación.', ['Evalúan discursos en redes sociales y comunidades digitales analizando cámaras de eco, veracidad informativa, recursos multimodales y calidad argumentativa.']],
  ['OA 05', 'Comprensión', 'Complementario', TXT_3M_05, ['Deconstruyen la combinación de recursos lingüísticos, visuales y sonoros en discursos digitales y mediáticos.']],
  ['OA 08', 'Producción', 'Basal', TXT_3M_08, ['Debaten sobre problemáticas sociodiscursivas contemporáneas manteniendo el rigor argumentativo y la ética comunicativa.']]
]);

addUnidad('III° MEDIO', 'LENGUA Y LITERATURA', 4, 'Unidad 4: Producir textos complejos y multimodales para participar en la vida social', [
  ['OA 03', 'Comprensión', 'Basal', TXT_3M_03, ['Contrastan diversas perspectivas discursivas frente a un problema social o cultural complejo.']],
  ['OA 06', 'Producción', 'Basal', TXT_3M_06, ['Redactan ensayos argumentativos o artículos de análisis crítico dirigidos a una audiencia definida.']],
  ['OA 07', 'Producción', 'Complementario', TXT_3M_07, ['Diseñan y presentan producciones multimodales integrando armónicamente recursos verbales, visuales y sonoros.']],
  ['OA 09', 'Investigación', 'Complementario', TXT_3M_09, ['Sistematizan información de fuentes diversas con uso ético de citas para fundamentar un proyecto de producción discursiva.']]
]);

const TXT_4M_01 = 'Formular interpretaciones de obras que aborden un mismo tema o problema, comparando: la relación de cada obra con sus contextos de producción y de recepción (historia, valores, creencias, ideologías, etc.); el tratamiento del tema o problema y la perspectiva adoptada sobre estos; el efecto estético producido por los textos.';
const TXT_4M_03 = 'Evaluar críticamente textos de diversos géneros no literarios (orales, escritos y audiovisuales), analizando cuando corresponda: intenciones explícitas e implícitas del texto; tratamiento de temas y veracidad de la información; presentación de ideologías, creencias y puntos de vista; posicionamiento del enunciador frente al tema y el rol que busca representar ante la audiencia.';
const TXT_4M_05 = 'Producir textos (orales, escritos o audiovisuales) coherentes y cohesionados para comunicar sus análisis e interpretaciones de textos, desarrollar posturas sobre temas, explorar creativamente con el lenguaje, entre otros propósitos: aplicando un proceso de escritura según sus propósitos, el género discursivo seleccionado, el tema y la audiencia; adecuando el texto a las convenciones del género y a las características de la audiencia.';
const TXT_4M_06 = 'Usar los recursos lingüísticos y no lingüísticos (visuales, sonoros y gestuales) al producir textos, considerando su incidencia en el posicionamiento frente al tema, en los roles y actitudes asumidos ante la audiencia, y la forma en que dichos recursos se combinan para construir el sentido del discurso.';
const TXT_4M_07 = 'Dialogar argumentativamente, evitando descalificaciones o prejuicios, para construir y ampliar ideas en torno a interpretaciones literarias y análisis crítico de textos: explicando sus criterios de análisis o interpretación, razonamientos y conclusiones; usando evidencia disponible para fundamentar posturas y reflexiones; evaluando el razonamiento de otros; incorporando las posiciones de sus pares para ampliarlas o refutarlas.';

// ==========================================
// IV° MEDIO - LENGUA Y LITERATURA (OA 01..08)
// ==========================================
addUnidad('IV° MEDIO', 'LENGUA Y LITERATURA', 1, 'Unidad 1: Comparación de obras literarias: interpretaciones e intertextualidad', [
  ['OA 01', 'Comprensión', 'Basal', TXT_4M_01, ['Formulan interpretaciones comparadas de dos o más obras literarias analizando cómo sus contextos de producción y recursos estéticos configuran distintas visiones sobre un mismo problema humano.']],
  ['OA 05', 'Producción', 'Basal', TXT_4M_05, ['Escriben ensayos comparativos estructurando hipótesis de lectura, criterios de comparación y respaldo textual.']],
  ['OA 07', 'Producción', 'Basal', TXT_4M_07, ['Discuten y defienden sus lecturas comparadas en coloquios literarios fundamentando con rigor.']]
]);

addUnidad('IV° MEDIO', 'LENGUA Y LITERATURA', 2, 'Unidad 2: Lectura crítica de discursos y estrategias de persuasión sociocultural', [
  ['OA 02', 'Comprensión', 'Complementario', 'Proponer distintas interpretaciones para una obra literaria, a partir de un criterio de análisis literario (por ejemplo: perspectiva de personajes, creencias, valores, contextos, etc.), fundamentándolas con evidencia del texto coherente con el criterio adoptado.', ['Construyen múltiples lecturas de una misma obra aplicando distintos enfoques críticos (histórico-social, psicológico, cultural, estético).']],
  ['OA 03', 'Comprensión', 'Basal', TXT_4M_03, ['Evalúan críticamente discursos públicos, políticos, periodísticos y publicitarios desmontando presupuestos ideológicos, sesgos y estrategias de persuasión.']],
  ['OA 06', 'Producción', 'Complementario', TXT_4M_06, ['Producen columnas críticas o análisis discursivos utilizando recursos retóricos y léxico valorativo deliberado.']],
  ['OA 07', 'Producción', 'Basal', TXT_4M_07, ['Participan en paneles de análisis crítico contrastando posturas con evidencia verificable.']]
]);

addUnidad('IV° MEDIO', 'LENGUA Y LITERATURA', 3, 'Unidad 3: Investigación, transformación creativa y producción de textos contemporáneos', [
  ['OA 01', 'Comprensión', 'Basal', TXT_4M_01, ['Analizan comparativamente obras clásicas y contemporáneas identificando continuidades y rupturas estéticas.']],
  ['OA 04', 'Comprensión', 'Complementario', 'Evaluar los recursos lingüísticos y no lingüísticos (visuales, sonoros y gestuales) al comprender textos, considerando su incidencia en el posicionamiento frente al tema, en los roles y actitudes asumidos ante la audiencia, y la forma en que dichos recursos se combinan para construir el sentido del discurso.', ['Evalúan el aporte de los recursos multimodales y estilísticos en obras literarias, cinematográficas y digitales.']],
  ['OA 05', 'Producción', 'Basal', TXT_4M_05, ['Realizan reescrituras creativas, adaptaciones o ensayos académicos cuidando la factura formal y estilística.']],
  ['OA 08', 'Investigación', 'Complementario', 'Investigar sobre diversos temas para enriquecer sus lecturas y análisis, o para responder interrogantes propias de la asignatura: seleccionando fuentes e información según criterios de validez y confiabilidad; procesando la información mediante herramientas digitales o impresas y géneros discursivos determinados; comunicando sus hallazgos por medio de géneros (escritos, orales o audiovisuales) del ámbito educativo; haciendo uso ético de la información investigada por medio de recursos de citación y referencia.', ['Desarrollan investigaciones autónomas integrando marcos teóricos, fuentes primarias y secundarias y normas formales de citación.']]
]);

addUnidad('IV° MEDIO', 'LENGUA Y LITERATURA', 4, 'Unidad 4: Participación discursiva, argumentación pública y difusión de proyectos', [
  ['OA 03', 'Comprensión', 'Basal', TXT_4M_03, ['Evalúan el discurso público contemporáneo y el debate mediático en torno a dilemas éticos y ciudadanos.']],
  ['OA 05', 'Producción', 'Basal', TXT_4M_05, ['Escriben ensayos finales o ponencias académicas con dominio del registro formal, citación y estructura argumentativa.']],
  ['OA 06', 'Producción', 'Complementario', TXT_4M_06, ['Editan y publican producciones escritas o multimodales adaptadas a audiencias reales.']],
  ['OA 07', 'Producción', 'Basal', TXT_4M_07, ['Exponen y defienden oralmente sus ensayos o proyectos ante la comunidad escolar respondiendo contraargumentos con solvencia.']]
]);

module.exports = { LENGUAJE_MEDIA };
