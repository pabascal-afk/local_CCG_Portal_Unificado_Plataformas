/**
 * Catálogo Curricular Oficial MINEDUC — Educación Parvularia: Kinder (Segundo Nivel de Transición / NT2)
 * Fuentes oficiales:
 * 1. Bases Curriculares de la Educación Parvularia (BCEP 2018, Decreto Supremo N° 481/2018) — Tercer Nivel (Transición):
 *    - Ámbito Desarrollo Personal y Social (33 OAT): Identidad y Autonomía (13), Convivencia y Ciudadanía (11), Corporalidad y Movimiento (9).
 *    - Ámbito Comunicación Integral (17 OA): Lenguaje Verbal (10), Lenguajes Artísticos (7).
 *    - Ámbito Interacción y Comprensión del Entorno (35 OA): Exploración del Entorno Natural (12), Comprensión del Entorno Sociocultural (11), Pensamiento Matemático (12).
 * 2. Propuesta Curricular MINEDUC de Idioma Extranjero Inglés para Educación Parvularia — NT2 Kinder (14 ENKI OA).
 */

const EDUCACION_PARVULARIA_CURRICULO = [];

// =========================================================================
// 1. ÁMBITO TRANSVERSAL: DESARROLLO PERSONAL Y SOCIAL (33 OAT Oficiales)
// =========================================================================

const NUCLEO_IDENTIDAD_AUTONOMIA = [
  {
    num: 1, unidad: 1, eje: 'Identidad y Autonomía',
    descripcion: 'Comunicar a los demás, emociones y sentimientos tales como: amor, miedo, alegría, ira, que le provocan diversas narraciones o situaciones observadas en forma directa o a través de TICs.',
    indicadores: [
      'Nombra y describe emociones básicas y complejas que experimenta al escuchar cuentos, relatos o situaciones observadas en el aula.',
      'Relaciona expresiones gestuales, corporales y vocales de personajes o pares con estados emocionales específicos.',
      'Expresa verbal o gráficamente qué situaciones cotidianas o narraciones le producen alegría, asombro, temor o enojo.'
    ]
  },
  {
    num: 2, unidad: 1, eje: 'Identidad y Autonomía',
    descripcion: 'Manifestar disposición y confianza para relacionarse con algunos adultos y pares que no son parte del grupo o curso.',
    indicadores: [
      'Saluda, dialoga y participa con seguridad en experiencias compartidas con educadoras, asistentes o niños de otros niveles.',
      'Formula preguntas o solicita apoyo de manera respetuosa y confiada a adultos significativos de la comunidad educativa.',
      'Se integra espontáneamente a juegos o proyectos inter-cursos manteniendo una actitud abierta y cordial.'
    ]
  },
  {
    num: 3, unidad: 2, eje: 'Identidad y Autonomía',
    descripcion: 'Reconocer emociones y sentimientos en otras personas, observadas en forma directa o a través de TICs.',
    indicadores: [
      'Identifica estados emocionales en sus compañeros o en imágenes y recursos audiovisuales a partir de claves gestuales y contextuales.',
      'Explica con sus palabras posibles motivos por los que otra persona o personaje se siente triste, alegre, frustrado o entusiasmado.',
      'Muestra atención receptiva frente a las expresiones emocionales de sus pares durante las experiencias cotidianas y juegos.'
    ]
  },
  {
    num: 4, unidad: 2, eje: 'Identidad y Autonomía',
    descripcion: 'Expresar sus emociones y sentimientos autorregulándose en función de las necesidades propias, de los demás y las normas de funcionamiento grupal.',
    indicadores: [
      'Utiliza estrategias acordadas (respiración, diálogo, rincón de la calma) para modular su frustración o enojo durante el juego.',
      'Comunica verbalmente su molestia o desacuerdo sin recurrir a conductas impulsivas, considerando los acuerdos del grupo.',
      'Espera turnos y ajusta la intensidad de sus reacciones emocionales resguardando el bienestar propio y de sus pares.'
    ]
  },
  {
    num: 5, unidad: 1, eje: 'Identidad y Autonomía',
    descripcion: 'Comunicar sus preferencias, opiniones, ideas, en diversas situaciones cotidianas y juegos.',
    indicadores: [
      'Fundamenta con razones sencillas la elección de rincones, materiales, cuentos o roles en situaciones de juego libre y guiado.',
      'Expresa su punto de vista en asambleas o círculos de conversación escuchando las preferencias de sus compañeros.',
      'Propone ideas originales para enriquecer experiencias grupales, narraciones o creaciones colectivas.'
    ]
  },
  {
    num: 6, unidad: 3, eje: 'Identidad y Autonomía',
    descripcion: 'Planificar proyectos y juegos, en función de sus ideas e intereses, proponiendo actividades, organizando los recursos, incorporando los ajustes necesarios e iniciándose en la apreciación de sus resultados.',
    indicadores: [
      'Define junto a sus pares qué juego o proyecto realizarán, acordando pasos sencillos y distribuyendo materiales requeridos.',
      'Modifica su estrategia o selección de materiales cuando surge un imprevisto durante el desarrollo de un proyecto de aula.',
      'Comenta al cierre de la experiencia qué resultó de acuerdo con lo planificado y qué mejoraría en una próxima oportunidad.'
    ]
  },
  {
    num: 7, unidad: 1, eje: 'Identidad y Autonomía',
    descripcion: 'Comunicar rasgos de su identidad de género, roles (nieta/o, vecino/a, entre otros), sentido de pertenencia y cualidades personales.',
    indicadores: [
      'Describe vínculos y roles que desempeña dentro de su familia, curso y barrio reconociéndose como parte activa de ellos.',
      'Expresa con valoración características personales, intereses y elementos de su historia familiar en conversaciones o dibujos.',
      'Reconoce símbolos, espacios y tradiciones de su curso y colegio que fortalecen su sentido de pertenencia.'
    ]
  },
  {
    num: 8, unidad: 4, eje: 'Identidad y Autonomía',
    descripcion: 'Comunicar sus características identitarias, fortalezas, habilidades y desafíos personales.',
    indicadores: [
      'Identifica y verbaliza actividades motoras, artísticas, comunicativas o lógicas en las que se siente seguro y hábil.',
      'Reconoce con naturalidad tareas que aún le cuestan y solicita o acepta andamiaje para superarlas.',
      'Comparte con orgullo sus avances personales a lo largo del año en instancias de portafolio o círculo de cierre.'
    ]
  },
  {
    num: 9, unidad: 1, eje: 'Identidad y Autonomía',
    descripcion: 'Cuidar su bienestar personal, llevando a cabo sus prácticas de higiene, alimentación y vestuario, con independencia y progresiva responsabilidad.',
    indicadores: [
      'Realiza autónomamente el lavado de manos, higiene bucal y orden de sus pertenencias en los períodos constantes de la jornada.',
      'Se pone y quita prendas de abrigo o delantal y organiza sus utensilios de colación sin requerir asistencia permanente.',
      'Explica por qué las rutinas de higiene, descanso e hidratación favorecen el cuidado diario de su salud.'
    ]
  },
  {
    num: 10, unidad: 4, eje: 'Identidad y Autonomía',
    descripcion: 'Comunicar a otras personas desafíos alcanzados, identificando acciones que aportaron a su logro y definiendo nuevas metas.',
    indicadores: [
      'Relata qué pasos, práctica o esfuerzo le permitieron concretar una construcción, juego complejo o desafío personal.',
      'Formula nuevas metas sencillas de aprendizaje o juego a partir de los logros revisados en su documentación pedagógica.',
      'Valora la perseverancia propia y de sus compañeros al enfrentar retos cotidianos en el aula y patio.'
    ]
  },
  {
    num: 11, unidad: 2, eje: 'Identidad y Autonomía',
    descripcion: 'Distinguir parámetros establecidos para la regulación de alimentos, tales como: etiquetado de sellos, fechas de vencimiento, entre otros.',
    indicadores: [
      'Identifica sellos de advertencia nutricional ("Alto en") en envases reales o simulados y explica su significado para la salud.',
      'Diferencia alimentos frescos y saludables frente a productos ultraprocesados durante colaciones y juegos de supermercado.',
      'Reconoce la presencia e importancia de la fecha de vencimiento y condiciones de conservación al explorar envases.'
    ]
  },
  {
    num: 12, unidad: 3, eje: 'Identidad y Autonomía',
    descripcion: 'Anticipar acciones y prever algunas situaciones o desafíos que se pueden presentar, en juegos, proyectos, sucesos que experimenta o que observa a través de TICs.',
    indicadores: [
      'Predice posibles consecuencias de una acción dentro de un juego, experimento o relato audiovisual antes de que ocurra.',
      'Prepara con anticipación materiales o resguardos necesarios antes de salir al patio, huerto o actividad grupal.',
      'Propone alternativas preventivas frente a obstáculos que podrían surgir durante un proyecto colaborativo.'
    ]
  },
  {
    num: 13, unidad: 3, eje: 'Identidad y Autonomía',
    descripcion: 'Representar en juegos sociodramáticos, sus pensamientos y experiencias atribuyendo significados a objetos, personas y situaciones.',
    indicadores: [
      'Asume roles simbólicos variados en rincones y juegos sociodramáticos recreando vivencias familiares o comunitarias.',
      'Otorga significados imaginativos a objetos concretos no estructurados para integrarlos coherentemente en la trama del juego.',
      'Construye diálogos y secuencias simbólicas compartidas con sus pares expresando ideas y emociones a través del personaje.'
    ]
  }
];

const NUCLEO_CONVIVENCIA_CIUDADANIA = [
  {
    num: 1, unidad: 1, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Participar en actividades y juegos colaborativos, planificando, acordando estrategias para un propósito común y asumiendo progresivamente responsabilidades en ellos.',
    indicadores: [
      'Acuerda turnos, roles y reglas sencillas con sus compañeros para alcanzar una meta común en juegos de construcción o patio.',
      'Cumple con la tarea o rol asumido dentro de su equipo cuidando los materiales compartidos.',
      'Colabora activamente ayudando a sus pares para completar desafíos colectivos del curso.'
    ]
  },
  {
    num: 2, unidad: 3, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Participar en actividades solidarias, que integran a las familias, la comunidad educativa y local.',
    indicadores: [
      'Se involucra con entusiasmo en campañas o acciones solidarias organizadas junto a las familias y el colegio.',
      'Explica con sus palabras cómo una acción de ayuda o cuidado beneficia a otros miembros de la comunidad.',
      'Elabora mensajes, regalos o aportes concretos destinados al bienestar de pares o vecinos del entorno local.'
    ]
  },
  {
    num: 3, unidad: 2, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Manifestar empatía y solidaridad frente a situaciones que vivencian sus pares, o que observa en textos o TICs, practicando acciones de escucha, apoyo y colaboración.',
    indicadores: [
      'Consuela, escucha o acompaña espontáneamente a un compañero que manifiesta tristeza, malestar o dificultad.',
      'Comparte materiales y ofrece ayuda concreta cuando observa que un par lo necesita durante una experiencia.',
      'Propone gestos empáticos frente a problemáticas vividas por personajes de cuentos o relatos audiovisuales.'
    ]
  },
  {
    num: 4, unidad: 3, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Apreciar el significado que tienen para las personas y las comunidades, diversas manifestaciones culturales que se desarrollan en su entorno.',
    indicadores: [
      'Participa respetuosamente en celebraciones, músicas, danzas y relatos propios de su localidad y de pueblos originarios.',
      'Comenta el valor que tienen fiestas tradicionales o costumbres familiares para quienes las celebran.',
      'Formula preguntas con curiosidad y respeto acerca de expresiones culturales diversas presentes en su comunidad escolar.'
    ]
  },
  {
    num: 5, unidad: 2, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Aplicar estrategias pacíficas frente a la resolución de conflictos cotidianos con otros niños y niñas.',
    indicadores: [
      'Dialoga con sus pares para expresar qué ocurrió en un desacuerdo de juego escuchando la versión del otro.',
      'Propone soluciones justas (compartir turnos, intercambiar materiales, buscar acuerdo) para resolver conflictos sin agresión.',
      'Solicita mediación del adulto cuando el diálogo inicial entre pares requiere apoyo para alcanzar un acuerdo pacífico.'
    ]
  },
  {
    num: 6, unidad: 1, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Respetar normas y acuerdos creados colaborativamente con pares y adultos, para el bienestar del grupo.',
    indicadores: [
      'Participa en la construcción consensuada de acuerdos de convivencia de la sala y los recuerda en la rutina diaria.',
      'Respeta turnos de palabra en asambleas y cuida los espacios comunes conforme a los compromisos del curso.',
      'Reconoce cómo el cumplimiento de los acuerdos grupales permite jugar y aprender en un ambiente seguro y grato.'
    ]
  },
  {
    num: 7, unidad: 2, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Identificar objetos, comportamientos y situaciones de riesgo que pueden atentar contra su seguridad, bienestar y el de los demás.',
    indicadores: [
      'Señala zonas, objetos o acciones riesgosas en la sala, patio o desplazamientos explicando cómo prevenir accidentes.',
      'Practica protocolos de autocuidado y evacuación segura durante simulacros escolares (sismos, emergencias) manteniendo la calma.',
      'Advierte a sus pares o al adulto mediador cuando detecta una situación física potencialmente peligrosa.'
    ]
  },
  {
    num: 8, unidad: 1, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Comprender que algunas de sus acciones y decisiones respecto al desarrollo de juegos y proyectos colectivos, influyen en las de sus pares.',
    indicadores: [
      'Anticipa y conversa con su grupo cómo sus decisiones individuales (compartir materiales, cambiar una regla, incluir a otros) impactan en el juego colectivo.',
      'Asume corresponsabilidad en el desarrollo de proyectos grupales escuchando cómo sus acciones afectan el bienestar y participación de sus pares.',
      'Repara o ajusta acuerdos con sus compañeros cuando reconoce que una decisión propia dificultó el trabajo o juego común.'
    ]
  },
  {
    num: 9, unidad: 4, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Reconocer, y progresivamente hacer respetar el derecho a expresarse libremente, a ser escuchado y a que su opinión sea tomada en cuenta.',
    indicadores: [
      'Expresa libremente sus opiniones, ideas y sentires en asambleas y proyectos esperando ser escuchado con atención por pares y adultos.',
      'Escucha activamente las intervenciones de sus compañeros validando que todas las voces del grupo merecen ser consideradas.',
      'Participa en decisiones colectivas del aula reconociendo su derecho y el de los demás a opinar y ser tomados en cuenta.'
    ]
  },
  {
    num: 10, unidad: 4, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Reconocer progresivamente requerimientos esenciales de las prácticas de convivencia democrática, tales como: la escucha de opiniones divergentes, el respeto por los demás, de los turnos, de los acuerdos de las mayorías.',
    indicadores: [
      'Escucha con respeto opiniones distintas a la propia durante diálogos, asambleas y planificación de juegos grupales.',
      'Respeta turnos de participación y acepta constructivamente los acuerdos adoptados por mayoría en votaciones cotidianas del curso.',
      'Practica el buen trato y el cumplimiento de acuerdos colectivos promoviendo una convivencia democrática e inclusiva.'
    ]
  },
  {
    num: 11, unidad: 4, eje: 'Convivencia y Ciudadanía',
    descripcion: 'Apreciar la diversidad de las personas y sus formas de vida, tales como: singularidades fisonómicas, lingüísticas, religiosas, de género, entre otras.',
    indicadores: [
      'Expresa respeto y valoración hacia las diferencias físicas, culturales, lingüísticas y de género en relatos y en la vida escolar.',
      'Reconoce que todas las personas merecen igual consideración y buen trato independientemente de sus singularidades.',
      'Representa en producciones artísticas o diálogos la riqueza de vivir en una comunidad diversa e inclusiva.'
    ]
  }
];

const NUCLEO_CORPORALIDAD_MOVIMIENTO = [
  {
    num: 1, unidad: 1, eje: 'Corporalidad y Movimiento',
    descripcion: 'Manifestar iniciativa para resguardar el autocuidado de su cuerpo y su confortabilidad, en función de su propio bienestar.',
    indicadores: [
      'Comunica oportunamente sensaciones de calor, frío, sed, cansancio o incomodidad adoptando medidas autónomas de alivio.',
      'Ajusta su postura corporal al trabajar en mesa, alfombra o suelo e hidrata su cuerpo tras juegos motores activos.',
      'Alterna momentos de actividad motriz intensa con pausas de descanso y relajación guiada.'
    ]
  },
  {
    num: 2, unidad: 1, eje: 'Corporalidad y Movimiento',
    descripcion: 'Apreciar sus características corporales, manifestando interés y cuidado por su bienestar y apariencia personal.',
    indicadores: [
      'Representa su figura corporal completa integrando detalles físicos propios con valoración positiva.',
      'Muestra agrado y cuidado por su presentación personal e higiene luego de experiencias plásticas o motrices.',
      'Reconoce positivamente las capacidades de su cuerpo para jugar, expresarse y desplazarse.'
    ]
  },
  {
    num: 3, unidad: 2, eje: 'Corporalidad y Movimiento',
    descripcion: 'Tomar conciencia de su cuerpo, de algunas de sus características internas (tales como: ritmo cardíaco, de respiración), de su esquema y progresivamente de su tono corporal y lateralidad, por medio de juegos.',
    indicadores: [
      'Percibe y describe cambios en los latidos de su corazón, respiración y temperatura antes y después del juego activo.',
      'Controla tensión y relajación muscular segmentaria en dinámicas lúdicas de estatuas, equilibrio y expresión corporal.',
      'Reconoce progresivamente izquierda y derecha en su propio cuerpo durante juegos motores y canciones.'
    ]
  },
  {
    num: 4, unidad: 3, eje: 'Corporalidad y Movimiento',
    descripcion: 'Comunicar nuevas posibilidades de acción logradas a través de su cuerpo en situaciones cotidianas y de juego, empleando vocabulario preciso.',
    indicadores: [
      'Describe con precisión verbal nuevos desplazamientos, giros, saltos o destrezas corporales que logra ejecutar.',
      'Propone variantes motrices creativas para superar circuitos o juegos corporales utilizando nombres exactos de segmentos del cuerpo.',
      'Comparte con entusiasmo los avances motores conquistados respecto de etapas previas del año.'
    ]
  },
  {
    num: 5, unidad: 2, eje: 'Corporalidad y Movimiento',
    descripcion: 'Comunicar el bienestar que le produce el movimiento, al ejercitar y recrear su cuerpo en forma habitual, con y sin implementos u obstáculos.',
    indicadores: [
      'Participa con disfrute y energía en juegos motores diarios al aire libre con aros, cuerdas, balones y circuitos.',
      'Expresa verbalmente las sensaciones placenteras y de vitalidad que experimenta tras moverse y jugar corporalmente.',
      'Inicia espontáneamente juegos activos con sus pares durante los períodos de patio y recreación.'
    ]
  },
  {
    num: 6, unidad: 1, eje: 'Corporalidad y Movimiento',
    descripcion: 'Coordinar con precisión y eficiencia sus habilidades psicomotrices finas en función de sus intereses de exploración y juego.',
    indicadores: [
      'Recorta con tijeras siguiendo líneas curvas y mixtas, pliega papel, ensarta y modela piezas pequeñas con control óculo-manual.',
      'Utiliza prensión adecuada de lápices, pinceles, punzones y herramientas lúdicas regulando la presión del trazo.',
      'Abotona, sube cierres y manipula encajes o piezas de construcción fina con precisión y autonomía.'
    ]
  },
  {
    num: 7, unidad: 3, eje: 'Corporalidad y Movimiento',
    descripcion: 'Resolver desafíos prácticos manteniendo control, equilibrio y coordinación al combinar diversos movimientos, posturas y desplazamientos tales como: lanzar y recibir, desplazarse en planos inclinados, seguir ritmos, en una variedad de juegos.',
    indicadores: [
      'Combina carrera, salto, giro, reptado y equilibrio dinámico sobre líneas o superficies elevadas bajas sin perder estabilidad.',
      'Lanza y atrapa balones o bolsas sensoriales con ambas manos ajustando dirección y distancia respecto de un compañero.',
      'Adapta la velocidad y secuencia de sus movimientos corporales a distintos pulsos y ritmos musicales.'
    ]
  },
  {
    num: 8, unidad: 4, eje: 'Corporalidad y Movimiento',
    descripcion: 'Coordinar sus habilidades psicomotoras practicando posturas y movimientos de fuerza, resistencia y tracción tales como: tirar la cuerda, transportar objetos, utilizar implementos, en situaciones cotidianas y de juego.',
    indicadores: [
      'Ejecuta juegos cooperativos de tracción, empuje y transporte seguro de implementos regulando su fuerza corporal.',
      'Mantiene posturas equilibradas y seguras al levantar, trasladar u ordenar materiales del aula y patio.',
      'Supera circuitos motores continuos demostrando resistencia adecuada a su etapa de desarrollo.'
    ]
  },
  {
    num: 9, unidad: 4, eje: 'Corporalidad y Movimiento',
    descripcion: 'Utilizar categorías de ubicación espacial y temporal, tales como: adelante/atrás/al lado/entre, día/noche, hoy/mañana, antes/durante/después, en situaciones cotidianas y lúdicas.',
    indicadores: [
      'Se ubica y desplaza en el espacio siguiendo y dando referencias como adelante, atrás, al lado y entre objetos o compañeros.',
      'Organiza secuencias de acciones motrices empleando adecuadamente las nociones antes, durante y después.',
      'Relaciona momentos de la jornada y actividades con referentes temporales como hoy, ayer, mañana, día y noche.'
    ]
  }
];

// =========================================================================
// 2. ÁMBITO COMUNICACIÓN INTEGRAL (Lenguaje Verbal + Lenguajes Artísticos)
// =========================================================================

const NUCLEO_LENGUAJE_VERBAL = [
  {
    num: 1, unidad: 1, eje: 'Comunicación Oral',
    descripcion: 'Expresarse oralmente en forma clara y comprensible, empleando estructuras oracionales completas, conjugaciones verbales adecuadas y precisas con los tiempos, personas e intenciones comunicativas.',
    indicadores: [
      'Relata experiencias personales, juegos o sucesos empleando oraciones completas y comprensibles para pares y adultos.',
      'Conjuga adecuadamente verbos de uso frecuente en pasado, presente y futuro según el propósito de su mensaje.',
      'Modula y organiza sus ideas oralmente al formular preguntas, explicaciones o peticiones en contextos cotidianos.'
    ]
  },
  {
    num: 2, unidad: 1, eje: 'Comunicación Oral',
    descripcion: 'Comprender textos orales como preguntas, explicaciones, relatos, instrucciones y algunos conceptos abstractos en distintas situaciones comunicativas, identificando la intencionalidad comunicativa de diversos interlocutores.',
    indicadores: [
      'Sigue instrucciones orales de dos o tres pasos consecutivos en juegos, rutinas y experiencias de aprendizaje.',
      'Responde pertinentemente a preguntas abiertas sobre explicaciones, relatos y conceptos trabajados en asamblea.',
      'Reconoce si un mensaje oral escuchado busca informar, preguntar, invitar a jugar o expresar afecto.'
    ]
  },
  {
    num: 3, unidad: 2, eje: 'Iniciación a la Lectura y Conciencia Fonológica',
    descripcion: 'Descubrir en contextos lúdicos, atributos fonológicos de palabras conocidas, tales como conteo de palabras, segmentación y conteo de sílabas, identificación de sonidos finales e iniciales.',
    indicadores: [
      'Segmenta y cuenta sílabas de palabras familiares apoyándose en palmadas, saltos o material concreto.',
      'Identifica y agrupa palabras que comienzan o terminan con el mismo sonido vocálico o consonántico en juegos rimados.',
      'Reconoce rimas, aliteraciones y cantidad de palabras dentro de oraciones breves presentadas lúdicamente.'
    ]
  },
  {
    num: 4, unidad: 2, eje: 'Comunicación Oral',
    descripcion: 'Comunicar oralmente temas de su interés, empleando un vocabulario variado e incorporando palabras nuevas y pertinentes a las distintas situaciones comunicativas e interlocutores.',
    indicadores: [
      'Expone brevemente ante el grupo sobre un animal, fenómeno, cuento o proyecto favorito usando palabras nuevas aprendidas.',
      'Incorpora espontáneamente vocabulario preciso extraído de lecturas e indagaciones en sus conversaciones diarias.',
      'Adecua el tono y registro de su expresión oral al dialogar con compañeros, educadoras o visitas de la comunidad.'
    ]
  },
  {
    num: 5, unidad: 1, eje: 'Iniciación a la Lectura y Conciencia Fonológica',
    descripcion: 'Manifestar interés por descubrir el contenido y algunos propósitos de diferentes textos escritos (manipulando, explorando, realizando descripciones y conjeturas) a través del contacto cotidiano con algunos de ellos, o del uso de TICs.',
    indicadores: [
      'Explora autónomamente libros álbum, cuentos, enciclopedias infantiles, recetas y afiches en la biblioteca de aula.',
      'Formula hipótesis sobre el tema y función de un texto (contar una historia, informar, preparar una receta) a partir de su portada y formato.',
      'Comenta con entusiasmo hallazgos e ilustraciones de textos impresos o digitales explorados.'
    ]
  },
  {
    num: 6, unidad: 2, eje: 'Iniciación a la Lectura y Conciencia Fonológica',
    descripcion: 'Comprender contenidos explícitos de textos literarios y no literarios, a partir de la escucha atenta, describiendo información y realizando progresivamente inferencias y predicciones.',
    indicadores: [
      'Describe personajes, lugares y hechos principales de cuentos, poemas, leyendas y textos informativos escuchados.',
      'Formula predicciones fundamentadas sobre qué sucederá en un relato antes y durante la lectura en voz alta.',
      'Realiza inferencias sencillas acerca de causas de acciones o motivaciones de los personajes a partir de pistas del texto.'
    ]
  },
  {
    num: 7, unidad: 3, eje: 'Iniciación a la Lectura y Conciencia Fonológica',
    descripcion: 'Reconocer palabras que se encuentran en diversos soportes asociando algunos fonemas a sus correspondientes grafemas.',
    indicadores: [
      'Reconoce visualmente su nombre propio, el de compañeros y palabras significativas frecuentes del ambiente letrado del aula.',
      'Asocia vocales y consonantes de uso frecuente con su sonido correspondiente en juegos de lectura emergente.',
      'Identifica letras y palabras clave en letreros, etiquetas, títulos de cuentos y soportes digitales.'
    ]
  },
  {
    num: 8, unidad: 4, eje: 'Iniciación a la Escritura',
    descripcion: 'Representar gráficamente algunos trazos, letras, signos, palabras significativas y mensajes simples legibles, utilizando diferentes recursos y soportes en situaciones auténticas.',
    indicadores: [
      'Realiza trazos continuos, guirnaldas y grafías respetando progresivamente dirección izquierda-derecha en diversos formatos.',
      'Escribe su nombre propio y palabras significativas breves con intención comunicativa en tarjetas, listas o rótulos de proyectos.',
      'Produce mensajes emergentes combinando dibujos, letras y palabras para comunicar ideas reales en juegos y rincones.'
    ]
  },
  {
    num: 9, unidad: 3, eje: 'Comunicación Oral e Interculturalidad',
    descripcion: 'Comunicar mensajes simples en la lengua indígena pertinente a la comunidad donde habita.',
    indicadores: [
      'Pronuncia y emplea saludos o palabras significativas de pueblos originarios presentes en el territorio nacional y regional.',
      'Reconoce el significado cultural de vocablos indígenas integrados en cuentos, canciones y toponimia local.',
      'Participa con valoración en rondas, cantos o relatos breves que incorporan expresiones de lenguas originarias.'
    ]
  },
  {
    num: 10, unidad: 4, eje: 'Comunicación Oral e Interculturalidad',
    descripcion: 'Reconocer algunas palabras o mensajes sencillos de lenguas maternas de sus pares, distintas al castellano.',
    indicadores: [
      'Identifica saludos, canciones o palabras cotidianas provenientes de otras lenguas presentes en su curso o entorno.',
      'Muestra curiosidad respetuosa al escuchar expresiones en distintos idiomas compartidas por familias o recursos multimediales.',
      'Integra palabras de cortesía en diversas lenguas durante rutinas de bienvenida y juegos interculturales.'
    ]
  }
];

const NUCLEO_LENGUAJES_ARTISTICOS = [
  {
    num: 1, unidad: 1, eje: 'Apreciación Estética',
    descripcion: 'Apreciar producciones artísticas de diversos contextos (en forma directa o a través de medios tecnológicos), describiendo y comparando algunas características visuales, musicales o escénicas (desplazamiento, ritmo, carácter expresivo, colorido, formas, diseño, entre otros).',
    indicadores: [
      'Observa y escucha atentamente pinturas, esculturas, músicas y danzas identificando colores, formas, timbres y ritmos.',
      'Compara dos obras artísticas o musicales señalando semejanzas y diferencias en su colorido, velocidad o carácter expresivo.',
      'Reconoce manifestaciones artísticas del patrimonio local, chileno y universal presentadas en aula o salidas pedagógicas.'
    ]
  },
  {
    num: 2, unidad: 2, eje: 'Apreciación Estética',
    descripcion: 'Comunicar sus impresiones, emociones e ideas respecto de diversas obras de arte, producciones propias y de sus pares (artesanías, piezas musicales, obras plásticas y escénicas, entre otras).',
    indicadores: [
      'Expresa qué sensaciones, recuerdos o emociones le provoca una pieza musical, pintura, obra de títeres o artesanía.',
      'Comenta con respeto y valoración aspectos que le gustan de sus propias creaciones y de los trabajos artísticos de sus pares.',
      'Explica la idea o historia que quiso transmitir en su creación plástica, musical o escénica.'
    ]
  },
  {
    num: 3, unidad: 1, eje: 'Expresión Creativa',
    descripcion: 'Interpretar canciones y juegos musicales, utilizando de manera integrada diversos recursos tales como, la voz, el cuerpo, instrumentos musicales y objetos.',
    indicadores: [
      'Canta canciones y rondas infantiles siguiendo el pulso, variaciones de intensidad (fuerte/suave) y velocidad (rápido/lento).',
      'Acompaña juegos musicales combinando percusión corporal, instrumentos de percusión menor y objetos sonoros cotidianos.',
      'Explora timbres y secuencias sonoras grupales manteniendo escucha y coordinación con sus compañeros.'
    ]
  },
  {
    num: 4, unidad: 3, eje: 'Expresión Creativa',
    descripcion: 'Expresar corporalmente sensaciones, emociones e ideas a partir de la improvisación de escenas dramáticas, juegos teatrales, mímica y danza.',
    indicadores: [
      'Improvisa movimientos libres, danzas y mímicas para representar animales, fenómenos de la naturaleza o emociones.',
      'Participa en juegos teatrales y funciones de títeres utilizando gestos, desplazamientos y matices de voz expresivos.',
      'Crea secuencias coreográficas o dramáticas breves en pequeño grupo a partir de cuentos o estímulos musicales.'
    ]
  },
  {
    num: 5, unidad: 2, eje: 'Expresión Creativa',
    descripcion: 'Representar plásticamente emociones, ideas, experiencias e intereses, a través de líneas, formas, colores, texturas, con recursos y soportes en plano y volumen.',
    indicadores: [
      'Experimenta con pintura, collage, grabado y modelado en greda o masa combinando colores, texturas y volúmenes.',
      'Selecciona autónomamente materiales reciclados, naturales y plásticos según su propósito creativo.',
      'Construye obras bidimensionales y esculturas tridimensionales que expresan sus vivencias e imaginación.'
    ]
  },
  {
    num: 6, unidad: 4, eje: 'Expresión Creativa',
    descripcion: 'Experimentar diversas combinaciones de expresión plástica, corporal y musical, comunicando las razones del proceso realizado.',
    indicadores: [
      'Integra dibujo, pintura, música y movimiento corporal en proyectos artísticos colectivos o muestras del nivel.',
      'Relata por qué eligió determinados colores, sonidos o movimientos durante su proceso de experimentación artística.',
      'Explora libremente combinaciones multisensoriales descubriendo nuevos efectos visuales y sonoros.'
    ]
  },
  {
    num: 7, unidad: 4, eje: 'Expresión Creativa',
    descripcion: 'Representar a través del dibujo, sus ideas, intereses y experiencias, incorporando detalles a las figuras humanas y a objetos de su entorno, ubicándolos en parámetros básicos de organización espacial (arriba/abajo, dentro/fuera).',
    indicadores: [
      'Dibuja figuras humanas completas incorporando detalles expresivos, vestimenta y elementos significativos del contexto.',
      'Organiza espacialmente sus dibujos distribuyendo elementos arriba/abajo, dentro/fuera y línea de base o cielo.',
      'Utiliza el dibujo detallado como medio para narrar experiencias, observaciones científicas y relatos imaginados.'
    ]
  }
];

// =========================================================================
// 3. ÁMBITO INTERACCIÓN Y COMPRENSIÓN DEL ENTORNO
// =========================================================================

const NUCLEO_ENTORNO_NATURAL = [
  {
    num: 1, unidad: 1, eje: 'Exploración del Entorno Natural',
    descripcion: 'Manifestar interés y asombro al ampliar información sobre cambios que ocurren en el entorno natural, a las personas, animales, plantas, lugares y cuerpos celestes, utilizando diversas fuentes y procedimientos.',
    indicadores: [
      'Formula preguntas espontáneas sobre fenómenos del clima, estaciones del año, plantas, insectos, el Sol y la Luna.',
      'Observa con lupas y consulta libros ilustrados o videos educativos para ampliar lo que sabe sobre la naturaleza.',
      'Comparte con entusiasmo descubrimientos realizados durante recorridos por el patio, jardín o entorno local.'
    ]
  },
  {
    num: 2, unidad: 2, eje: 'Exploración del Entorno Natural',
    descripcion: 'Formular conjeturas y predicciones acerca de las causas o consecuencias de fenómenos naturales que observa, a partir de sus conocimientos y experiencias previas.',
    indicadores: [
      'Plantea hipótesis sencillas sobre por qué llueve, se forman sombras, caen las hojas o cambia el día a la noche.',
      'Contrasta sus predicciones iniciales con lo observado directamente en experiencias prácticas de indagación.',
      'Relaciona causas y efectos observables en fenómenos cotidianos del tiempo atmosférico y del entorno.'
    ]
  },
  {
    num: 3, unidad: 1, eje: 'Exploración del Entorno Natural',
    descripcion: 'Reconocer la importancia del agua y la energía solar para la vida humana, los animales y las plantas, a partir de experiencias directas o TICs.',
    indicadores: [
      'Comprueba mediante germinación o cultivo escolar qué ocurre con las plantas en presencia o ausencia de agua y luz solar.',
      'Explica funciones vitales del agua y del Sol para las personas, animales y vegetación de su región.',
      'Practica hábitos diarios de uso responsable y ahorro del agua durante la rutina escolar.'
    ]
  },
  {
    num: 4, unidad: 2, eje: 'Exploración del Entorno Natural',
    descripcion: 'Comunicar propiedades básicas de los objetos y elementos naturales que explora, tales como: transparencia/opacidad, flexibilidad/rigidez, rugosidad/lisura, relacionándolos con posibles usos.',
    indicadores: [
      'Explora táctil y visualmente piedras, maderas, hojas, telas y plásticos describiendo si son lisos, rugosos, rígidos o flexibles.',
      'Clasifica objetos cotidianos según su transparencia, flotabilidad o textura en estaciones sensoriales.',
      'Explica por qué ciertos materiales resultan adecuados para construir o proteger objetos según sus propiedades.'
    ]
  },
  {
    num: 5, unidad: 3, eje: 'Exploración del Entorno Natural',
    descripcion: 'Explorar los cambios o efectos que se producen en los materiales al aplicarles fuerza, calor o agua.',
    indicadores: [
      'Experimenta qué sucede al moldear, estirar, humedecer o exponer al calor suave materiales seguros como greda, hielo o papel.',
      'Describe cambios reversibles e irreversibles simples observados en agua (hielo/líquido) y masas.',
      'Registra mediante dibujos de antes y después las transformaciones sufridas por los materiales explorados.'
    ]
  },
  {
    num: 6, unidad: 1, eje: 'Exploración del Entorno Natural',
    descripcion: 'Establecer relaciones de semejanzas y diferencias de animales y plantas, a partir de algunas características (tamaño, color, textura y morfología), sus necesidades básicas (formas de alimentación y abrigo), y los lugares que habitan, al observarlos en forma directa, en libros ilustrados o en TICs.',
    indicadores: [
      'Compara animales nativos y domésticos según su cubierta corporal, desplazamiento, alimentación y hábitat.',
      'Identifica partes observables de las plantas (raíz, tallo, hojas, flores, semillas) comparando especies del entorno.',
      'Agrupa seres vivos utilizando criterios observables de morfología y ambiente terrestre o acuático.'
    ]
  },
  {
    num: 7, unidad: 2, eje: 'Exploración del Entorno Natural',
    descripcion: 'Describir semejanzas y diferencias respecto a características, necesidades básicas y cambios que ocurren en el proceso de crecimiento, en personas, animales y plantas.',
    indicadores: [
      'Ordena secuencias ilustradas del ciclo de vida de plantas, insectos, aves, mamíferos y seres humanos.',
      'Reconoce necesidades comunes de alimentación, agua, aire y cuidado que requieren los seres vivos para crecer.',
      'Compara cambios físicos propios desde que era bebé hasta Kinder con el desarrollo de otros seres vivos.'
    ]
  },
  {
    num: 8, unidad: 4, eje: 'Exploración del Entorno Natural',
    descripcion: 'Practicar algunas acciones cotidianas, que contribuyen al cuidado de ambientes sostenibles, tales como manejo de desechos en paseos al aire libre, separación de residuos, utilizar envases o papeles, plantar flores o árboles.',
    indicadores: [
      'Clasifica residuos reciclables (papel, plástico, orgánicos) en los puntos limpios de la sala y establecimiento.',
      'Participa activamente en el riego, plantación y cuidado del huerto o jardineras escolares.',
      'Reutiliza materiales limpios en proyectos plásticos y mantiene libres de basura los espacios de juego.'
    ]
  },
  {
    num: 9, unidad: 3, eje: 'Exploración del Entorno Natural',
    descripcion: 'Comunicar sus observaciones, los instrumentos utilizados y los hallazgos obtenidos en experiencias de indagación en el entorno natural, mediante relatos, representaciones gráficas o fotografías.',
    indicadores: [
      'Utiliza lupas, pinzas, frascos observadores o balanzas simples explicando para qué sirve cada instrumento.',
      'Registra en su bitácora de ciencias dibujos u observaciones de insectos, hojas o experimentos realizados.',
      'Expone oralmente ante sus compañeros los pasos y hallazgos de una pequeña indagación grupal.'
    ]
  },
  {
    num: 10, unidad: 3, eje: 'Exploración del Entorno Natural',
    descripcion: 'Formular conjeturas a partir de los cambios observados en mezclas y disoluciones, estableciendo relaciones de posible causalidad y comunicándolas a través de diferentes medios.',
    indicadores: [
      'Anticipa qué ocurrirá al mezclar agua con tierra, aceite, sal, azúcar o pigmentos naturales.',
      'Distingue sustancias que se disuelven en el agua de aquellas que permanecen separadas tras agitarlas.',
      'Explica oral y gráficamente las relaciones de causa y efecto observadas al preparar mezclas seguras.'
    ]
  },
  {
    num: 11, unidad: 4, eje: 'Exploración del Entorno Natural',
    descripcion: 'Identificar las condiciones que caracterizan los ambientes saludables, tales como: aire y agua limpia, combustión natural, reciclaje, reutilización y reducción de basura, tomando conciencia progresiva de cómo estas contribuyen a su salud.',
    indicadores: [
      'Distingue en imágenes y en su entorno cercano características de ambientes limpios frente a espacios contaminados.',
      'Relaciona la pureza del aire, el agua limpia y las áreas verdes con el bienestar y salud de las personas.',
      'Explica cómo las prácticas de reducir, reutilizar y reciclar ayudan a mantener saludable su barrio y escuela.'
    ]
  },
  {
    num: 12, unidad: 4, eje: 'Exploración del Entorno Natural',
    descripcion: 'Comprender que la acción humana puede aportar al desarrollo de ambientes sostenibles y también al deterioro de estos.',
    indicadores: [
      'Reconoce ejemplos concretos de acciones humanas que protegen o dañan ecosistemas marinos y terrestres de Chile.',
      'Propone compromisos colectivos del curso para proteger la flora, fauna y limpieza del entorno escolar.',
      'Argumenta con razones sencillas la responsabilidad de las personas en el cuidado de la naturaleza.'
    ]
  }
];

const NUCLEO_ENTORNO_SOCIOCULTURAL = [
  {
    num: 1, unidad: 1, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Comprender los roles que desarrollan miembros de su familia y de su comunidad, y su aporte para el bienestar común.',
    indicadores: [
      'Describe oficios, profesiones y labores que realizan integrantes de su familia y trabajadores de la escuela y barrio.',
      'Explica cómo el trabajo colaborativo de bomberos, personal de salud, docentes y recolectores aporta a toda la comunidad.',
      'Representa en juegos de roles diversas ocupaciones comunitarias valorando sin estereotipos el aporte de cada una.'
    ]
  },
  {
    num: 2, unidad: 3, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Apreciar diversas formas de vida de comunidades, del país y del mundo, en el pasado y en el presente, tales como: viviendas, paisajes, alimentación, costumbres, identificando mediante diversas fuentes de documentación gráfica y audiovisual, sus características relevantes.',
    indicadores: [
      'Compara viviendas, vestimentas, comidas y paisajes de distintas zonas de Chile y del mundo mediante fotografías y videos.',
      'Reconoce costumbres de pueblos originarios y de comunidades del pasado contrastándolas con su vida cotidiana actual.',
      'Manifiesta valoración y respeto frente a la diversidad cultural observada en relatos y documentales infantiles.'
    ]
  },
  {
    num: 3, unidad: 2, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Comparar características de diseño, funcionamiento, utilidad, precaución de uso e impacto en el entorno, de diferentes objetos tecnológicos.',
    indicadores: [
      'Compara herramientas y artefactos cotidianos explicando para qué sirven, cómo funcionan y cómo usarlos con seguridad.',
      'Identifica precauciones necesarias frente a enchufes, tijeras o aparatos eléctricos del hogar y la escuela.',
      'Reflexiona de manera inicial sobre el impacto ambiental de ciertos objetos y envases desechables.'
    ]
  },
  {
    num: 4, unidad: 2, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Formular interpretaciones respecto de las necesidades y situaciones que dieron origen a creaciones e inventos, tales como: refrigerador, radio, avión, naves espaciales, cámara fotográfica, entre otros.',
    indicadores: [
      'Explica qué problema o necesidad humana buscaban resolver inventos como la rueda, el teléfono, el avión o el refrigerador.',
      'Compara cómo se conservaban alimentos, viajaban o se comunicaban las personas antes y después de ciertos inventos.',
      'Diseña o modela prototipos imaginativos propios para solucionar una necesidad cotidiana del aula o del hogar.'
    ]
  },
  {
    num: 5, unidad: 3, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Comunicar algunos relatos sociales sobre hechos significativos del pasado de su comunidad y país, apoyándose en recursos tales como: fotografías, videos, utensilios u objetos representativos.',
    indicadores: [
      'Narra con sus palabras hitos o historias familiares, locales y nacionales apoyándose en fotografías u objetos antiguos.',
      'Reconoce cambios ocurridos a través del tiempo en su ciudad o localidad al observar imágenes históricas.',
      'Participa en exposiciones o muestras de memoria familiar y comunitaria compartiendo relatos recopilados en casa.'
    ]
  },
  {
    num: 6, unidad: 3, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Reconocer diversas acciones para el cuidado del patrimonio cultural material (construcciones, obras de carácter arqueológico, lugares) e inmaterial (tradiciones, celebraciones), de su comunidad local.',
    indicadores: [
      'Identifica lugares históricos, plazas, monumentos, fiestas y tradiciones representativas de La Serena, la región y Chile.',
      'Propone acciones concretas de respeto y conservación al visitar o conocer espacios patrimoniales y museos.',
      'Participa activamente en la puesta en valor de juegos tradicionales, relatos orales y expresiones folclóricas locales.'
    ]
  },
  {
    num: 7, unidad: 1, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Reconocer la importancia del servicio que prestan instituciones, organizaciones, lugares y obras de interés patrimonial, tales como: escuelas, transporte público, empresas, iglesias, museos, bibliotecas, entre otros.',
    indicadores: [
      'Asocia instituciones cercanas (escuela, hospital, biblioteca, bomberos, carabineros, museo) con el servicio que brindan.',
      'Explica a qué institución acudir frente a distintas necesidades cotidianas de salud, aprendizaje, cultura o emergencia.',
      'Recrea en maquetas o rincones de juego el funcionamiento de instituciones y servicios públicos del barrio.'
    ]
  },
  {
    num: 8, unidad: 4, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Conocer sobre la vida de algunas mujeres y hombres, que han realizado en el pasado y en el presente, aportes diversos en su comunidad, país, y el mundo, a través de relatos, o con apoyo de TICs.',
    indicadores: [
      'Reconoce aportes relevantes de mujeres y hombres destacados en las artes, ciencias, deporte y cultura de Chile y el mundo.',
      'Comenta qué cualidades o acciones de personajes biografiados (como Gabriela Mistral u otros referentes) le llaman la atención.',
      'Relaciona historias de vida escuchadas con el aporte que cualquier persona puede realizar a su comunidad.'
    ]
  },
  {
    num: 9, unidad: 4, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Ampliar sus estrategias de indagación utilizando diversas fuentes, instrumentos y tecnologías de la información y comunicación, para expandir su conocimiento del entorno sociocultural.',
    indicadores: [
      'Formula preguntas de entrevista sencillas a familiares o miembros de la comunidad para indagar sobre un tema social.',
      'Consulta fotografías, mapas infantiles, libros y recursos digitales guiados para obtener información sobre otras culturas.',
      'Organiza y comunica en paneles gráficos los datos recogidos en sus indagaciones socioculturales.'
    ]
  },
  {
    num: 10, unidad: 2, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Identificar algunas normas de protección y seguridad de su entorno cotidiano, referidas a tránsito, incendios, sismos, y otras pertinentes a su contexto geográfico.',
    indicadores: [
      'Reconoce señales básicas de tránsito (semáforo, paso de cebra, pare) y normas de seguridad vial como peatón y pasajero.',
      'Identifica zonas seguras y vías de evacuación ante sismos, alertas costeras o incendios pertinentes a su localidad.',
      'Explica por qué respetar las normas de prevención protege la vida propia y la de toda la comunidad.'
    ]
  },
  {
    num: 11, unidad: 4, eje: 'Comprensión del Entorno Sociocultural',
    descripcion: 'Identificar lugares de su entorno a través de su representación geográfica, tales como: maquetas, fotografías aéreas, dibujos y planos.',
    indicadores: [
      'Ubica espacios conocidos de la sala, escuela o barrio en planos sencillos, croquis y maquetas construidas en grupo.',
      'Reconoce elementos del paisaje local (mar, cerros, calles, plazas) en fotografías aéreas o mapas ilustrados.',
      'Traza recorridos simples en un plano pictórico para indicar cómo llegar de un punto a otro de su entorno.'
    ]
  }
];

const NUCLEO_PENSAMIENTO_MATEMATICO = [
  {
    num: 1, unidad: 1, eje: 'Patrones, Clasificación y Relaciones Lógicas',
    descripcion: 'Crear patrones sonoros, visuales, gestuales, corporales u otros, de dos o tres elementos.',
    indicadores: [
      'Identifica y extiende secuencias repetitivas de dos y tres elementos (AB, ABB, ABC) con material concreto, sonidos o movimientos.',
      'Crea patrones originales combinando colores, figuras, palmadas o posturas corporales y explica su regla de formación.',
      'Detecta y corrige el elemento faltante o erróneo dentro de una serie rítmica o visual.'
    ]
  },
  {
    num: 2, unidad: 1, eje: 'Patrones, Clasificación y Relaciones Lógicas',
    descripcion: 'Experimentar con diversos objetos, estableciendo relaciones al clasificar por dos o tres atributos a la vez (forma, color, tamaño, función, masa, materialidad, entre otros) y seriar por altura, ancho, longitud o capacidad.',
    indicadores: [
      'Agrupa colecciones de objetos concretos aplicando simultáneamente dos o tres criterios (forma, color y tamaño) y justifica su clasificación.',
      'Ordena series de 5 o más elementos de menor a mayor o viceversa según longitud, altura, ancho o capacidad.',
      'Inserta correctamente un nuevo objeto dentro de una seriación ya construida manteniendo el orden creciente o decreciente.'
    ]
  },
  {
    num: 3, unidad: 1, eje: 'Espacio, Tiempo y Geometría',
    descripcion: 'Comunicar la posición de objetos y personas respecto de un punto u objeto de referencia, empleando conceptos de ubicación (dentro/fuera; encima/debajo/entre; al frente de/detrás de); distancia (cerca/lejos) y dirección (adelante/atrás/hacia el lado), en situaciones lúdicas.',
    indicadores: [
      'Describe con precisión dónde se encuentra un objeto o compañero usando nociones como entre, encima, debajo, delante, detrás, cerca y lejos.',
      'Sigue y entrega instrucciones de desplazamiento espacial en juegos de búsqueda del tesoro, cuadrículas de piso y circuitos.',
      'Ubica elementos concretos y gráficos respecto de un punto de referencia dado.'
    ]
  },
  {
    num: 4, unidad: 2, eje: 'Cuantificación y Números',
    descripcion: 'Emplear cuantificadores, tales como: “más que”, “menos que”, “igual que”, al comparar cantidades de objetos en situaciones cotidianas.',
    indicadores: [
      'Compara colecciones concretas por correspondencia uno a uno o conteo determinando dónde hay más que, menos que o igual que.',
      'Iguala dos grupos de objetos agregando o quitando elementos en juegos y rutinas del aula.',
      'Utiliza adecuadamente cuantificadores comparativos al describir resultados de votaciones o juegos grupales.'
    ]
  },
  {
    num: 5, unidad: 2, eje: 'Espacio, Tiempo y Geometría',
    descripcion: 'Orientarse temporalmente en situaciones cotidianas, empleando nociones y relaciones de secuencia (antes/ahora/después/al mismo tiempo, día/noche), frecuencia (siempre/a veces/nunca) y duración (larga/corta).',
    indicadores: [
      'Ordena secuencias temporales de 4 o más escenas de un cuento, receta o rutina diaria usando antes, ahora y después.',
      'Emplea nociones de frecuencia (siempre, a veces, nunca) y días de la semana al comentar actividades en el calendario del aula.',
      'Compara la duración larga o corta de canciones, juegos o desplazamientos cotidianos.'
    ]
  },
  {
    num: 6, unidad: 2, eje: 'Cuantificación y Números',
    descripcion: 'Emplear los números, para contar, identificar, cuantificar y comparar cantidades hasta el 20 e indicar orden o posición de algunos elementos en situaciones cotidianas o juegos.',
    indicadores: [
      'Cuenta colecciones de hasta 20 objetos concretos aplicando correspondencia biunívoca y reconociendo la cardinalidad del conjunto.',
      'Compara números y cantidades hasta el 20 en juegos de tablero, asistencia diaria e inventarios de rincones.',
      'Indica la posición ordinal de elementos o participantes en una fila o carrera utilizando números ordinales (1° al 10°).'
    ]
  },
  {
    num: 7, unidad: 3, eje: 'Cuantificación y Números',
    descripcion: 'Representar números y cantidades hasta el 10, en forma concreta, pictórica y simbólica.',
    indicadores: [
      'Asocia numerales escritos del 0 al 10 con su cantidad correspondiente usando cubos conectables, fichas y dibujos (enfoque COPISI).',
      'Compone y descompone cantidades hasta el 10 con material concreto y esquemas pictóricos sencillos.',
      'Traza y utiliza los símbolos numéricos hasta el 10 para registrar puntajes, conteos o etiquetas en experiencias lúdicas.'
    ]
  },
  {
    num: 8, unidad: 3, eje: 'Resolución de Problemas y Medición',
    descripcion: 'Resolver problemas simples de manera concreta y pictórica agregando o quitando hasta 10 elementos, comunicando las acciones llevadas a cabo.',
    indicadores: [
      'Resuelve situaciones lúdicas de juntar, agregar o quitar elementos en el ámbito hasta el 10 apoyándose en material concreto.',
      'Representa mediante dibujos simples la acción de agregar o quitar realizada para encontrar el total resultante.',
      'Explica con sus palabras qué hizo con los objetos para llegar a la respuesta del problema.'
    ]
  },
  {
    num: 9, unidad: 3, eje: 'Espacio, Tiempo y Geometría',
    descripcion: 'Representar objetos desde arriba, del lado, abajo, a través de dibujos, fotografías o TICs, formulando conjeturas frente a sus descubrimientos.',
    indicadores: [
      'Observa cuerpos y construcciones desde distintas perspectivas (desde arriba, de frente, de lado) anticipando cómo se verán.',
      'Dibuja o fotografía un mismo objeto desde diferentes puntos de vista reconociendo cambios en su silueta aparente.',
      'Asocia vistas superiores o laterales con el objeto tridimensional correspondiente en juegos de observación.'
    ]
  },
  {
    num: 10, unidad: 4, eje: 'Espacio, Tiempo y Geometría',
    descripcion: 'Identificar atributos de figuras 2D y 3D, tales como: forma, cantidad de lados, vértices, caras, que observa en su entorno.',
    indicadores: [
      'Reconoce figuras 2D (círculo, cuadrado, triángulo, rectángulo) describiendo su forma, número de lados y vértices.',
      'Explora cuerpos 3D (cubo, esfera, cilindro, cono, pirámide) identificando caras planas o curvas y si ruedan o se apilan.',
      'Relaciona objetos reales del entorno escolar con figuras 2D y cuerpos geométricos 3D equivalentes.'
    ]
  },
  {
    num: 11, unidad: 4, eje: 'Resolución de Problemas y Medición',
    descripcion: 'Emplear medidas no estandarizadas, para determinar longitud de objetos, registrando datos, en diversas situaciones lúdicas o actividades cotidianas.',
    indicadores: [
      'Mide el largo, ancho o alto de mesas, caminos y objetos usando unidades no estandarizadas como pasos, palmas, bloques o lápices.',
      'Registra en tablas pictóricas simples cuántas unidades no estandarizadas midió cada objeto para compararlos.',
      'Comprende lúdicamente que al cambiar el tamaño del objeto unidad varía la cantidad de veces necesaria para cubrir una longitud.'
    ]
  },
  {
    num: 12, unidad: 4, eje: 'Resolución de Problemas y Medición',
    descripcion: 'Comunicar el proceso desarrollado en la resolución de problemas concretos, identificando la pregunta, acciones y posibles respuestas.',
    indicadores: [
      'Identifica cuál es el desafío o pregunta a resolver frente a un problema práctico o matemático concreto.',
      'Verbaliza paso a paso la estrategia, ensayo y material utilizado para explorar soluciones junto a sus pares.',
      'Evalúa si la respuesta obtenida resuelve coherentemente la situación planteada inicialmente.'
    ]
  }
];

// =========================================================================
// 4. PROPUESTA CURRICULAR MINEDUC INGLÉS NT2 KINDER (14 ENKI OA)
// =========================================================================

const NUCLEO_INGLES_KINDER = [
  {
    num: 1, unidad: 1, eje: 'Comprensión Oral (Listening)',
    descripcion: 'Comprender textos acompañados por imágenes, leídos por un adulto o en formato audiovisual, muy breves y simples, con un patrón que se repite, tales como rimas y chants (nursery rhymes), canciones y cuentos.',
    indicadores: [
      'Escucha con atención e interés nursery rhymes, canciones de saludo y cuentos ilustrados breves en inglés.',
      'Sigue el ritmo y realiza gestos al escuchar estribillos o patrones repetitivos en canciones y chants del aula.',
      'Señala ilustraciones correspondientes a momentos clave de un cuento breve narrado en inglés.'
    ]
  },
  {
    num: 2, unidad: 1, eje: 'Comprensión Oral (Listening)',
    descripcion: 'Comprender textos orales acompañados de imágenes o gestos, relacionados con temas familiares y del entorno cercano (instrucciones de aula, saludos, objetos de la sala, partes del cuerpo, colores, números hasta cinco, familia, animales y clima).',
    indicadores: [
      'Ejecuta acciones físicas frente a consignas cotidianas en inglés como sit down, stand up, line up, listen y touch your head.',
      'Identifica colores, útiles escolares, partes del cuerpo y cantidades del 1 al 5 al escucharlos con apoyo visual.',
      'Reconoce saludos, despedidas, miembros de la familia, animales y estados del tiempo en juegos auditivos.'
    ]
  },
  {
    num: 3, unidad: 2, eje: 'Comprensión Oral (Listening)',
    descripcion: 'Demostrar comprensión de textos orales identificando personajes, objetos y animales comunes, siguiendo instrucciones simples en contextos lúdicos, reconociendo palabras frecuentes y sonidos iniciales propios del inglés.',
    indicadores: [
      'Señala o selecciona tarjetas (flashcards) de personajes, animales y objetos nombrados durante dinámicas lúdicas.',
      'Sigue reglas e instrucciones simples en inglés dentro de juegos grupales tipo Simon Says o estaciones sensoriales.',
      'Discrimina auditivamente sonidos iniciales frecuentes propios del inglés en canciones y juegos fonológicos.'
    ]
  },
  {
    num: 4, unidad: 2, eje: 'Comprensión Oral (Listening)',
    descripcion: 'Escuchar textos orales y aplicar estrategias de apoyo a la comprensión, tales como relacionar el texto con imágenes, gestos y mímicas del adulto mediador.',
    indicadores: [
      'Asocia palabras o expresiones nuevas escuchadas en inglés con los gestos, títeres o láminas mostradas por la docente.',
      'Anticipa el tema de una canción o microcuento en inglés observando las ilustraciones previas.',
      'Mantiene escucha activa apoyándose en claves visuales del ambiente alfabetizador de la sala.'
    ]
  },
  {
    num: 5, unidad: 3, eje: 'Comprensión Oral (Listening)',
    descripcion: 'Reaccionar a lo escuchado por medio de respuestas a preguntas cerradas (yes/no, colores, objetos), completación de frases con palabras conocidas, dibujos, mímicas y acciones.',
    indicadores: [
      'Responde preguntas cerradas simples (Yes/No, What color is it?) de forma verbal breve o mediante gestos.',
      'Completa oralmente la palabra final conocida de una rima o patrón repetitivo iniciado por la docente.',
      'Representa mediante mímica, movimiento corporal o dibujo libre lo comprendido en un relato o canción en inglés.'
    ]
  },
  {
    num: 6, unidad: 2, eje: 'Comprensión de Lectura Guiada',
    descripcion: 'Seguir una lectura guiada con apoyo de imágenes y comprender textos muy breves como cuentos, etiquetas, rimas, chants y listas, identificando personajes, vocabulario aprendido y sonidos iniciales conocidos.',
    indicadores: [
      'Sigue con la mirada las páginas de un Big Book o cuento ilustrado identificando a sus personajes principales en inglés.',
      'Reconoce etiquetas visuales del aula asociando la imagen con palabras familiares trabajadas oralmente.',
      'Identifica sonidos iniciales trabajados al explorar rimas ilustradas junto al adulto.'
    ]
  },
  {
    num: 7, unidad: 3, eje: 'Comprensión de Lectura Guiada',
    descripcion: 'Seguir una lectura guiada y demostrar comprensión de textos con patrones repetidos y apoyo de imágenes, identificando lugares comunes, objetos frecuentes, colores, familia, clima, animales y cantidades hasta cinco.',
    indicadores: [
      'Participa en lecturas corales de cuentos con estructura repetitiva anticipando el vocabulario ilustrado.',
      'Ubica en láminas de lectura elementos de la casa, familia, granja, clima y cantidades hasta cinco nombrados en el texto.',
      'Relaciona pictogramas y frases breves recurrentes con su significado dentro de la historia.'
    ]
  },
  {
    num: 8, unidad: 3, eje: 'Comprensión de Lectura Guiada',
    descripcion: 'Seguir la lectura de palabras aisladas o frases con patrones repetidos y aplicar estrategias para apoyar la comprensión, como relacionar el texto con imágenes y jugar a leer textos conocidos.',
    indicadores: [
      'Empareja tarjetas ilustradas con etiquetas de palabras clave conocidas en juegos de rincones.',
      'Juega a leer cuentos breves familiares pasando las páginas en orden y verbalizando palabras aprendidas en inglés.',
      'Dibuja escenas o elementos coherentes con una frase ilustrada leída en conjunto.'
    ]
  },
  {
    num: 9, unidad: 4, eje: 'Comprensión de Lectura Guiada',
    descripcion: 'Reaccionar a lo leído por medio de dibujos, respuestas a preguntas cerradas y relación de palabras de acuerdo con su sonido inicial, final o rimas.',
    indicadores: [
      'Expresa mediante dibujos o modelado su parte o personaje favorito de un cuento ilustrado leído en inglés.',
      'Agrupa lúdicamente tarjetas ilustradas cuyas palabras en inglés riman o comparten sonido inicial.',
      'Responde con palabras clave o gestos a preguntas simples sobre lo ocurrido en la lectura guiada.'
    ]
  },
  {
    num: 10, unidad: 1, eje: 'Expresión Oral (Speaking)',
    descripcion: 'Reproducir chants, rimas y canciones muy breves y simples para familiarizarse con los sonidos propios del inglés.',
    indicadores: [
      'Interpreta grupalmente canciones y chants breves en inglés imitando entonación, ritmo y pronunciación lúdica.',
      'Reproduce onomatopeyas, rimas y secuencias sonoras simples con entusiasmo y confianza.',
      'Acompaña la reproducción vocal de rimas en inglés con coreografías y expresión corporal.'
    ]
  },
  {
    num: 11, unidad: 1, eje: 'Expresión Oral (Speaking)',
    descripcion: 'Participar en interacciones de la clase y de la rutina diaria, con apoyo del docente e imágenes, usando el vocabulario aprendido y expresiones muy frecuentes.',
    indicadores: [
      'Utiliza fórmulas cotidianas de saludo, despedida y cortesía (Hello, Good morning, Goodbye, Thank you, Please).',
      'Participa en la rutina inicial respondiendo preguntas breves sobre su nombre, estado de ánimo o clima del día.',
      'Emplea palabras aprendidas para pedir turno o nombrar materiales durante juegos guiados en inglés.'
    ]
  },
  {
    num: 12, unidad: 4, eje: 'Expresión Oral (Speaking)',
    descripcion: 'Expresarse oralmente en forma muy simple sobre temas familiares y de su entorno cercano, apoyándose en gestos, imágenes, objetos concretos y mediación docente.',
    indicadores: [
      'Nombra en inglés colores, animales, juguetes, prendas o alimentos favoritos mostrándolos al grupo (Show and Tell).',
      'Expresa preferencias sencillas (I like...) apoyándose en láminas, títeres o material concreto.',
      'Interactúa en microdiálogos lúdicos con pares o marionetas utilizando vocabulario temático del nivel.'
    ]
  },
  {
    num: 13, unidad: 4, eje: 'Expresión Escrita Emergente',
    descripcion: 'Experimentar con la escritura emergente de sonidos iniciales de palabras conocidas o palabras simples de alta correspondencia (CVC), con apoyo de imágenes y modelos concretos.',
    indicadores: [
      'Traza en arena, pizarra o papel letras iniciales asociadas a vocabulario ilustrado en inglés.',
      'Arma palabras muy breves (tipo CVC como cat, dog, sun) manipulando letras móviles o tarjetas con modelo visual.',
      'Copia de manera lúdica y guiada iniciales o palabras cortas significativas junto a su ilustración.'
    ]
  },
  {
    num: 14, unidad: 4, eje: 'Expresión Escrita Emergente',
    descripcion: 'Escribir de forma emergente y guiada, con apoyo de imágenes y tarjetas de palabras, para nominar y etiquetar objetos, animales y personas.',
    indicadores: [
      'Rotula dibujos propios o maquetas pegando o copiando etiquetas de palabras conocidas en inglés.',
      'Elabora diccionarios pictóricos o tarjetas visuales del curso asociando dibujo y palabra modelo.',
      'Reconoce y utiliza tarjetas de palabras frecuentes para completar paneles temáticos del aula.'
    ]
  }
];

// =========================================================================
// UNIDADES TEMÁTICAS ANUALES SUGERIDAS PARA KINDER (Editables por Proyecto)
// =========================================================================
const NOMBRES_UNIDADES_KINDER = {
  1: 'Unidad 1: Nos conocemos, convivimos y exploramos jugando',
  2: 'Unidad 2: Descubriendo emociones, sonidos y maravillas de la naturaleza',
  3: 'Unidad 3: Indagamos, creamos y compartimos en comunidad',
  4: 'Unidad 4: Comunicamos nuestros logros y nos proyectamos con autonomía'
};

function pad2(n) {
  return String(n).padStart(2, '0');
}

function registrarPlanKinder(asignatura, items, prefijoCodigo = 'OA') {
  const ordenados = items.slice().sort((a, b) => (a.unidad - b.unidad) || (a.num - b.num));
  for (const it of ordenados) {
    const codigo = it.codigo || `${prefijoCodigo} ${pad2(it.num)}`;
    EDUCACION_PARVULARIA_CURRICULO.push({
      nivel: 'Kinder',
      asignatura,
      unidad: it.unidad,
      nombre_unidad: NOMBRES_UNIDADES_KINDER[it.unidad],
      eje: it.eje,
      codigo,
      categoria: 'Basal',
      descripcion: it.descripcion,
      indicadores: it.indicadores.slice()
    });
  }
}

// 1. Planes individuales de los 8 Núcleos Oficiales BCEP 2018
registrarPlanKinder('IDENTIDAD Y AUTONOMIA', NUCLEO_IDENTIDAD_AUTONOMIA, 'OAT');
registrarPlanKinder('CONVIVENCIA Y CIUDADANIA', NUCLEO_CONVIVENCIA_CIUDADANIA, 'OAT');
registrarPlanKinder('CORPORALIDAD Y MOVIMIENTO', NUCLEO_CORPORALIDAD_MOVIMIENTO, 'OAT');
registrarPlanKinder('LENGUAJE VERBAL', NUCLEO_LENGUAJE_VERBAL, 'OA');
registrarPlanKinder('LENGUAJES ARTISTICOS', NUCLEO_LENGUAJES_ARTISTICOS, 'OA');
registrarPlanKinder('EXPLORACION DEL ENTORNO NATURAL', NUCLEO_ENTORNO_NATURAL, 'OA');
registrarPlanKinder('COMPRENSION DEL ENTORNO SOCIOCULTURAL', NUCLEO_ENTORNO_SOCIOCULTURAL, 'OA');
registrarPlanKinder('PENSAMIENTO MATEMATICO', NUCLEO_PENSAMIENTO_MATEMATICO, 'OA');

// 2. Plan agrupado para sigla KDPYS (Ámbito Desarrollo Personal y Social completo: 33 OAT filtrables por núcleo)
const ITEMS_KDPYS = [
  ...NUCLEO_IDENTIDAD_AUTONOMIA.map(x => ({ ...x, codigo: `OAT-IA ${pad2(x.num)}` })),
  ...NUCLEO_CONVIVENCIA_CIUDADANIA.map(x => ({ ...x, codigo: `OAT-CC ${pad2(x.num)}` })),
  ...NUCLEO_CORPORALIDAD_MOVIMIENTO.map(x => ({ ...x, codigo: `OAT-CM ${pad2(x.num)}` }))
];
registrarPlanKinder('DESARROLLO PERSONAL Y SOCIAL', ITEMS_KDPYS);

// 3. Plan agrupado para sigla KEDEN (Exploración del Entorno Natural + Comprensión del Entorno Sociocultural: 23 OA filtrables por núcleo)
const ITEMS_KEDEN = [
  ...NUCLEO_ENTORNO_NATURAL.map(x => ({ ...x, codigo: `OA-EN ${pad2(x.num)}` })),
  ...NUCLEO_ENTORNO_SOCIOCULTURAL.map(x => ({ ...x, codigo: `OA-ES ${pad2(x.num)}` }))
];
registrarPlanKinder('EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL', ITEMS_KEDEN);

// 4. Propuesta Curricular Oficial MINEDUC Inglés Kinder (NT2 — 14 ENKI OA)
registrarPlanKinder('INGLES', NUCLEO_INGLES_KINDER, 'OA');

// 5. Listado oficial de los 33 OAT Transversales BCEP 2018 para articulación OA + OAT en todos los núcleos de Kinder
const OATS_TRANSVERSALES_BCEP_KINDER = ITEMS_KDPYS.map(it => ({
  codigo: it.codigo,
  nucleo: it.eje,
  ambito: 'Desarrollo Personal y Social',
  unidad_sugerida: `Unidad ${it.unidad}`,
  descripcion: it.descripcion,
  indicadores: it.indicadores.slice()
}));

const NUCLEOS_BCEP_KINDER = {
  IDENTIDAD_AUTONOMIA: NUCLEO_IDENTIDAD_AUTONOMIA,
  CONVIVENCIA_CIUDADANIA: NUCLEO_CONVIVENCIA_CIUDADANIA,
  CORPORALIDAD_MOVIMIENTO: NUCLEO_CORPORALIDAD_MOVIMIENTO,
  LENGUAJE_VERBAL: NUCLEO_LENGUAJE_VERBAL,
  LENGUAJES_ARTISTICOS: NUCLEO_LENGUAJES_ARTISTICOS,
  ENTORNO_NATURAL: NUCLEO_ENTORNO_NATURAL,
  ENTORNO_SOCIOCULTURAL: NUCLEO_ENTORNO_SOCIOCULTURAL,
  PENSAMIENTO_MATEMATICO: NUCLEO_PENSAMIENTO_MATEMATICO
};

module.exports = {
  EDUCACION_PARVULARIA_CURRICULO,
  OATS_TRANSVERSALES_BCEP_KINDER,
  NOMBRES_UNIDADES_KINDER,
  NUCLEOS_BCEP_KINDER
};
