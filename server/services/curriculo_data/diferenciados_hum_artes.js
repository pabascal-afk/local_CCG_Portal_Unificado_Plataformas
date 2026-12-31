/**
 * Catálogo Curricular Oficial MINEDUC — Formación Diferenciada HC y Artes (III° y IV° Medio)
 * Decreto Supremo N° 193/2019 — Área Lengua, Filosofía, Historia/Cs. Sociales y Música:
 * 7. LECTURA Y ESCRITURA ESPECIALIZADA (LL-LEES-3y4)
 * 8. TALLER DE LITERATURA (LL-TLIT-3y4)
 * 9. FILOSOFÍA POLÍTICA (FI-FIPO-3y4)
 * 10. COMPRENSIÓN HISTÓRICA DEL PRESENTE (HI-CHPR-3y4)
 * 11. ECONOMÍA Y SOCIEDAD (HI-ECSO-3y4)
 * 12. GEOGRAFÍA, TERRITORIO Y DESAFÍOS SOCIOAMBIENTALES (HI-GTDS-3y4)
 * 13. MÚSICA (III° y IV° Medio — Plan Común Electivo FG-MUSI-3y4 / Artes Musicales)
 */

const DIFERENCIADOS_HUM_ARTES = [];

function registrarElectivo3y4(asignatura, mapaOAs, unidades, opciones = {}) {
  for (const nivel of ['III° MEDIO', 'IV° MEDIO']) {
    const sufijo = 'con autonomía crítica y proyección académica o ciudadana.';
    const usados = new Set();
    for (const [numUnidad, nombreUnidad, asignaciones] of unidades) {
      for (const [codigo, indsBase, ejeUnidad] of asignaciones) {
        const def = mapaOAs[codigo];
        if (!def) {
          throw new Error(`[Curriculo FDHC] OA no definido: ${asignatura} ${nivel} ${codigo}`);
        }
        usados.add(codigo);
        const indicadores = indsBase.map((txt, idx) => {
          if (nivel === 'III° MEDIO' || opciones.mantenerIndicadoresExactos) return txt;
          if (idx === indsBase.length - 1) {
            return txt.replace(/\.$/, '') + `, ${sufijo}`;
          }
          return txt;
        });
        DIFERENCIADOS_HUM_ARTES.push({
          nivel,
          asignatura,
          unidad: numUnidad,
          nombre_unidad: nombreUnidad,
          eje: ejeUnidad || def.eje,
          codigo,
          categoria: def.categoria || 'Basal',
          descripcion: def.descripcion,
          indicadores
        });
      }
    }
    for (const cod of Object.keys(mapaOAs)) {
      if (!usados.has(cod)) {
        throw new Error(`[Curriculo FDHC] OA sin unidad asignada: ${asignatura} ${cod}`);
      }
    }
  }
}

// =========================================================================
// 7. LECTURA Y ESCRITURA ESPECIALIZADA (5 OAs oficiales — LL-LEES-3y4)
// =========================================================================
registrarElectivo3y4('LECTURA Y ESCRITURA ESPECIALIZADA', {
  'OA 01': {
    eje: 'Producción',
    categoria: 'Basal',
    descripcion: 'Producir textos pertenecientes a diversos géneros discursivos académicos, en los cuales se gestione información recogida de distintas fuentes y se demuestre dominio especializado de un tema.'
  },
  'OA 02': {
    eje: 'Producción',
    categoria: 'Basal',
    descripcion: 'Participar de manera activa en procesos colaborativos de producción de textos especializados —como autor, lector, revisor— al interior de una comunidad de "pares especialistas" que leen, escriben y aprenden sobre un tema en particular.'
  },
  'OA 03': {
    eje: 'Comprensión',
    categoria: 'Basal',
    descripcion: 'Utilizar diversas estrategias para registrar y procesar información obtenida en soportes impresos o digitales, en coherencia con el tema, los propósitos comunicativos y las convenciones discursivas de los textos que producirán.'
  },
  'OA 04': {
    eje: 'Producción',
    categoria: 'Basal',
    descripcion: 'Utilizar diversas estrategias para construir y transformar el conocimiento por escrito, en coherencia con los temas, los propósitos comunicativos y las convenciones discursivas de los textos que producirán.'
  },
  'OA 05': {
    eje: 'Investigación',
    categoria: 'Basal',
    descripcion: 'Buscar, evaluar y seleccionar rigurosamente fuentes disponibles en soportes impresos y digitales, considerando la validez, veracidad y responsabilidad de su autoría.'
  }
}, [
  [1, 'Unidad 1: Procesando información', [
    ['OA 03', [
      'Registran y jerarquizan ideas nucleares de artículos académicos mediante fichas analíticas, resúmenes ejecutivos y mapas conceptuales.',
      'Sintetizan información cuantitativa y cualitativa de múltiples soportes digitales e impresos adecuándola a su propósito de lectura.',
      'Contrastan enfoques teóricos de distintas fuentes especializadas manteniendo fidelidad conceptual al parafrasear.'
    ]],
    ['OA 05', [
      'Aplican criterios explícitos de autoridad académica, arbitraje, actualidad y respaldo institucional al buscar fuentes en bases de datos.',
      'Discriminan artículos de divulgación rigurosa y literatura científica frente a publicaciones sin respaldo verificable en internet.',
      'Organizan repertorios bibliográficos iniciales aplicando normas formales de citación y resguardo de la autoría intelectual.'
    ]]
  ]],
  [2, 'Unidad 2: Conociendo las comunidades especializadas', [
    ['OA 01', [
      'Analizan y aplican la estructura retórica, registro formal y léxico técnico propios de reseñas críticas, informes y monografías disciplinares.',
      'Redactan textos académicos breves integrando voces de autores especialistas mediante citas directas e indirectas pertinentes.',
      'Demuestran dominio conceptual de un tópico especializado adecuando el género discursivo a una audiencia académica.'
    ]],
    ['OA 05', [
      'Seleccionan corpus especializados de distintas comunidades disciplinares comparando sus convenciones de validación y referencia.',
      'Evalúan sesgos metodológicos, alcances y confiabilidad de fuentes primarias y secundarias empleadas en su campo de estudio.',
      'Sistematizan referencias cruzadas asegurando trazabilidad ética de cada dato e interpretación incorporada en sus escritos.'
    ]]
  ]],
  [3, 'Unidad 3: Transformando el conocimiento', [
    ['OA 02', [
      'Intercambian borradores asumiendo roles de lector crítico y revisor par mediante pautas focalizadas en coherencia y rigor conceptual.',
      'Formulan retroalimentaciones constructivas sobre la progresión temática, solidez de evidencias y adecuación genérica de textos de sus pares.',
      'Incorporan selectivamente observaciones de la comunidad de pares especialistas para fortalecer sus argumentos escritos.'
    ]],
    ['OA 04', [
      'Transforman datos y hallazgos de diversas fuentes en explicaciones y tesis propias superando la mera reproducción reproductiva de citas.',
      'Reestructuran párrafos, conectores lógicos, nominalizaciones y mecanismos de correferencia para construir conocimiento especializado por escrito.',
      'Reformulan borradores sucesivos ajustando precisión terminológica y densidad informativa según el género académico elegido.'
    ]]
  ]],
  [4, 'Unidad 4: Colaborando en la construcción del conocimiento', [
    ['OA 01', [
      'Producen artículos de divulgación científica, ensayos académicos o ponencias completas integrando marcos conceptuales y evidencias contrastadas.',
      'Articulan introducción, desarrollo analítico, conclusiones y aparato crítico conforme a estándares formales de publicación escolar o universitaria.',
      'Socializan sus producciones especializadas en simposios, revistas o paneles académicos respondiendo interrogantes disciplinares.'
    ]],
    ['OA 02', [
      'Coeditan publicaciones colectivas coordinando criterios editoriales, revisión cruzada de pares y consistencia estilística del volumen.',
      'Participan en comités editoriales de aula deliberando con fundamentos técnicos sobre la claridad y rigor de los textos a difundir.',
      'Evalúan el aporte del trabajo colaborativo entre pares especialistas en la calidad final del conocimiento comunicado.'
    ]],
    ['OA 04', [
      'Integran recursos multimodales (tablas, diagramas, infografías técnicas) con prosa explicativa densa para facilitar la transferencia de saberes.',
      'Adaptan investigaciones especializadas a formatos de divulgación rigurosa sin distorsionar la validez conceptual de los hallazgos.',
      'Justifican las decisiones retóricas y discursivas adoptadas durante el proceso de transformación escrita del conocimiento.'
    ]]
  ]]
]);

// =========================================================================
// 8. TALLER DE LITERATURA (6 OAs oficiales — LL-TLIT-3y4)
// =========================================================================
registrarElectivo3y4('TALLER DE LITERATURA', {
  'OA 01': {
    eje: 'Taller de Literatura',
    categoria: 'Basal',
    descripcion: 'Producir diversos géneros escritos y audiovisuales para desarrollar y comunicar sus interpretaciones de las obras leídas.'
  },
  'OA 02': {
    eje: 'Taller de Literatura',
    categoria: 'Basal',
    descripcion: 'Producir textos pertenecientes a diversos géneros discursivos de la literatura que den cuenta de sus proyectos personales y creativos.'
  },
  'OA 03': {
    eje: 'Taller de Literatura',
    categoria: 'Basal',
    descripcion: 'Contribuir con sus comentarios, sugerencias, interpretaciones y críticas a los procesos de lectura colectiva y de escritura creativa de sus pares.'
  },
  'OA 04': {
    eje: 'Taller de Literatura',
    categoria: 'Basal',
    descripcion: 'Revisar y reescribir sus propias producciones (escritas, orales o audiovisuales) a la luz de los comentarios, críticas y sugerencias de sus pares, para enriquecer su producción creativa.'
  },
  'OA 05': {
    eje: 'Taller de Literatura',
    categoria: 'Basal',
    descripcion: 'Construir trayectorias de lectura que surjan de sus propios intereses, gustos literarios e inquietudes, explicitando criterios de selección de obras y compartiendo dichas trayectorias con sus pares.'
  },
  'OA 06': {
    eje: 'Taller de Literatura',
    categoria: 'Basal',
    descripcion: 'Producir textos y otras producciones que den cuenta de sus reflexiones sobre sí mismos y sobre diversas temáticas del mundo y del ser humano, surgidas de las interpretaciones de las obras leídas, de sus trayectorias de lectura personales y de los criterios de selección para estas.'
  }
}, [
  [1, 'Unidad 1: Construyamos trayectorias de lectura', [
    ['OA 01', [
      'Interpretan obras literarias considerando sus características, temáticas y recursos expresivos.',
      'Comunican sus interpretaciones mediante textos escritos y producciones audiovisuales.',
      'Elaboran comentarios y reflexiones fundamentadas utilizando recursos propios del género seleccionado.'
    ]],
    ['OA 05', [
      'Seleccionan obras literarias de acuerdo con sus intereses, gustos e inquietudes personales.',
      'Establecen relaciones entre las obras seleccionadas y sus experiencias o lecturas anteriores.',
      'Explicitan criterios personales para justificar la selección de sus lecturas y comparten sus trayectorias lectoras.'
    ]]
  ]],
  [2, 'Unidad 2: Transformemos experiencias reales', [
    ['OA 02', [
      'Producen textos literarios pertenecientes a distintos géneros discursivos.',
      'Transforman experiencias personales o acontecimientos reales en creaciones literarias utilizando recursos narrativos y poéticos.',
      'Desarrollan proyectos de escritura personal considerando planificación, propósito y destinatario.'
    ]],
    ['OA 06', [
      'Producen textos en los que comunican reflexiones sobre sí mismos y diversas temáticas humanas.',
      'Relacionan sus experiencias personales con temas y conflictos presentes en las obras leídas.',
      'Seleccionan un género literario pertinente y redactan a partir de un plan de escritura que respeta sus convenciones.'
    ]]
  ]],
  [3, 'Unidad 3: Aprendamos a crear colectivamente', [
    ['OA 02', [
      'Producen textos literarios colaborativos y personales pertenecientes a distintos géneros discursivos.',
      'Aplican recursos narrativos, poéticos y lingüísticos de acuerdo con las características del género seleccionado.',
      'Desarrollan proyectos creativos y editoriales colectivos considerando planificación, propósito y destinatario.'
    ]],
    ['OA 03', [
      'Entregan comentarios y sugerencias pertinentes sobre las producciones de sus compañeros.',
      'Fundamentan sus interpretaciones y críticas considerando las características de los textos.',
      'Participan activamente en instancias de lectura colectiva e incorporan aportes de sus pares en la creación literaria.'
    ]]
  ]],
  [4, 'Unidad 4: Experimentemos con nuevos formatos artísticos', [
    ['OA 03', [
      'Entregan comentarios, sugerencias y críticas fundamentadas durante la experimentación con formatos artísticos y multimodales.',
      'Participan activamente en la revisión colaborativa y curaduría de los proyectos creativos de sus pares.'
    ]],
    ['OA 04', [
      'Revisan sus producciones escritas, orales o audiovisuales considerando criterios de contenido, estructura y uso del lenguaje.',
      'Evalúan los comentarios y sugerencias recibidos de sus compañeros identificando fortalezas y oportunidades de mejora.',
      'Reescriben y modifican sus producciones para enriquecer su calidad estética y efecto comunicativo.'
    ]],
    ['OA 06', [
      'Producen obras en formatos diversos y multimodales comunicando reflexiones sobre sí mismos y problemáticas del ser humano.',
      'Combinan intencionadamente recursos lingüísticos y no lingüísticos surgidos de sus interpretaciones y trayectorias de lectura.'
    ]]
  ]]
]);

// =========================================================================
// 9. FILOSOFÍA POLÍTICA (6 OAs + 4 OAH oficiales — FI-FIPO-3y4)
// =========================================================================
registrarElectivo3y4('FILOSOFIA POLITICA', {
  'OA 01': {
    eje: 'Filosofía Política',
    categoria: 'Basal',
    descripcion: 'Formular preguntas e hipótesis acerca de un problema político a partir de la lectura de textos filosóficos fundamentales, considerando diversas perspectivas y métodos propios de la disciplina.'
  },
  'OA 02': {
    eje: 'Filosofía Política',
    categoria: 'Basal',
    descripcion: 'Evaluar críticamente, desde el horizonte del bien común, las relaciones de poder y su expresión tanto en la institucionalidad política como entre los individuos de una sociedad en contextos de la vida cotidiana.'
  },
  'OA 03': {
    eje: 'Filosofía Política',
    categoria: 'Basal',
    descripcion: 'Examinar críticamente textos de la tradición filosófica que expresen diversas perspectivas sobre la justicia, la libertad, la responsabilidad, la igualdad y la felicidad, considerando cómo estos conceptos se relacionan con diversas visiones del ser humano, la ética y la política.'
  },
  'OA 04': {
    eje: 'Filosofía Política',
    categoria: 'Basal',
    descripcion: 'Participar activamente en diálogos filosóficos acerca de las formas de organización del poder en la sociedad, sus fundamentos y finalidades, tomando en cuenta diversas posiciones acerca del Estado, los actores sociales y las instituciones.'
  },
  'OA 05': {
    eje: 'Filosofía Política',
    categoria: 'Basal',
    descripcion: 'Investigar problemas sociales relacionados con sus contextos y la desigualdad de género, considerando diversas perspectivas filosóficas, cuidando la rigurosidad argumentativa, proponiendo soluciones para su mejora y utilizando diferentes formas de expresión.'
  },
  'OA 06': {
    eje: 'Filosofía Política',
    categoria: 'Basal',
    descripcion: 'Distinguir argumentos válidos o falaces, a fin de comparar razonamientos filosóficos relativos al poder y la política desde diversas corrientes de pensamiento filosófico y posicionarse de modo consistente frente a ellos.'
  },
  'OA a': {
    eje: 'Habilidades Filosóficas',
    categoria: 'Basal',
    descripcion: 'Formular preguntas significativas para su vida a partir del análisis de conceptos y teorías filosóficas, poniendo en duda aquello que aparece como “cierto” o “dado” y proyectando diversas respuestas posibles.'
  },
  'OA b': {
    eje: 'Habilidades Filosóficas',
    categoria: 'Basal',
    descripcion: 'Analizar y fundamentar problemas presentes en textos filosóficos, considerando sus supuestos, conceptos, métodos de razonamiento e implicancias en la vida cotidiana.'
  },
  'OA c': {
    eje: 'Habilidades Filosóficas',
    categoria: 'Basal',
    descripcion: 'Participar en diálogos sobre grandes problemas de la filosofía pertinentes para sus contextos, sostenidos a partir de argumentos de los distintos participantes, utilizando métodos de razonamiento filosófico y valorando la controversia y la diversidad como factores fundamentales para el desarrollo del pensamiento.'
  },
  'OA d': {
    eje: 'Habilidades Filosóficas',
    categoria: 'Basal',
    descripcion: 'Elaborar visiones personales respecto de problemas filosóficos a partir de las perspectivas de diversos filósofos, siendo capaces tanto de reconstruir sus fundamentos como de cuestionarlos y plantear nuevos puntos de vista.'
  }
}, [
  [1, 'Unidad 1: La filosofía es necesaria para la teoría y la práctica política', [
    ['OA 01', [
      'Formulan preguntas e hipótesis sobre problemáticas políticas a partir de textos filosóficos fundamentales.',
      'Identifican tesis, argumentos y supuestos presentes en discursos políticos.'
    ]],
    ['OA 06', [
      'Comparan perspectivas y razonamientos filosóficos sobre el poder y la política.',
      'Distinguen argumentos válidos de falacias y fundamentan una postura personal consistente.'
    ]],
    ['OA a', [
      'Formulan preguntas significativas para su vida poniendo en duda supuestos políticos dados por ciertos.'
    ]],
    ['OA b', [
      'Analizan y fundamentan problemas políticos presentes en textos filosóficos considerando sus supuestos e implicancias.'
    ]]
  ]],
  [2, 'Unidad 2: Concepciones del ser humano y la sociedad en que queremos vivir', [
    ['OA 03', [
      'Analizan distintas concepciones filosóficas sobre justicia, libertad, igualdad, responsabilidad y felicidad.',
      'Relacionan las concepciones del ser humano con diferentes modelos éticos y políticos de organización social.'
    ]],
    ['OA 06', [
      'Comparan argumentos de distintas corrientes filosóficas distinguiendo razonamientos válidos de falaces.',
      'Elaboran propuestas fundamentadas y consistentes sobre la sociedad en que desean vivir.'
    ]],
    ['OA a', [
      'Problematizan concepciones tradicionales del ser humano y la justicia proyectando diversas respuestas posibles.'
    ]],
    ['OA b', [
      'Reconstruyen conceptos, supuestos antropológicos y métodos de razonamiento en textos de filosofía política.'
    ]]
  ]],
  [3, 'Unidad 3: Individuo, sociedad y Estado: relaciones de poder', [
    ['OA 02', [
      'Analizan críticamente las relaciones de poder presentes en la sociedad, las instituciones y la vida cotidiana.',
      'Evalúan las formas de organización política y ejercicio del poder considerando el horizonte del bien común.'
    ]],
    ['OA 04', [
      'Reconocen distintas concepciones filosóficas sobre el Estado, la autoridad, los actores sociales y el poder.',
      'Participan activamente en diálogos filosóficos acerca de la organización del poder utilizando argumentos fundamentados.'
    ]],
    ['OA c', [
      'Participan en diálogos y debates filosóficos valorando la controversia y la diversidad de perspectivas.'
    ]],
    ['OA d', [
      'Elaboran visiones personales sobre el Estado y las relaciones de poder reconstruyendo y cuestionando posturas filosóficas.'
    ]]
  ]],
  [4, 'Unidad 4: Aproximaciones a problemas políticos contemporáneos', [
    ['OA 02', [
      'Analizan las relaciones de poder y desigualdades contemporáneas en instituciones y contextos cotidianos desde el bien común.'
    ]],
    ['OA 05', [
      'Investigan problemáticas sociales y políticas presentes en su contexto y vinculadas con la desigualdad de género.',
      'Proponen soluciones argumentadas a problemáticas sociales mediante diferentes formas de expresión.'
    ]],
    ['OA c', [
      'Analizan desigualdades sociales y de género dialogando desde distintas perspectivas y métodos de razonamiento filosófico.'
    ]],
    ['OA d', [
      'Elaboran posturas personales fundamentadas frente a problemas políticos contemporáneos planteando nuevos puntos de vista.'
    ]]
  ]]
]);

// =========================================================================
// 10. COMPRENSIÓN HISTÓRICA DEL PRESENTE (5 OAs oficiales — HI-CHPR-3y4)
// =========================================================================
registrarElectivo3y4('COMPRENSION HISTORICA DEL PRESENTE', {
  'OA 01': {
    eje: 'Historia reciente y comprensión del presente',
    categoria: 'Basal',
    descripcion: 'Analizar diversas perspectivas historiográficas sobre cambios recientes en la sociedad chilena y su impacto a nivel local considerando procesos de democratización tales como el fortalecimiento de la sociedad civil y el respeto a los derechos humanos, la búsqueda de la disminución de la desigualdad, y la inclusión creciente de nuevos grupos y movimientos sociales.'
  },
  'OA 02': {
    eje: 'Historia reciente y comprensión del presente',
    categoria: 'Basal',
    descripcion: 'Analizar diversas perspectivas historiográficas sobre procesos de la historia reciente, considerando la importancia del conocimiento histórico en la sociedad y el protagonismo de individuos y grupos en cuanto sujetos históricos.'
  },
  'OA 03': {
    eje: 'Problematización histórica del presente',
    categoria: 'Basal',
    descripcion: 'Elaborar preguntas y explicaciones históricas a partir de problemas o tópicos del presente en el contexto local y nacional, considerando categorías y metodologías propias de la disciplina.'
  },
  'OA 04': {
    eje: 'Historia local y memoria comunitaria',
    categoria: 'Basal',
    descripcion: 'Proponer iniciativas que contribuyan al mejoramiento de la sociedad en la que viven, considerando antecedentes y fundamentos históricos en el marco de una sociedad democrática e inclusiva.'
  },
  'OA 05': {
    eje: 'Historia local y memoria comunitaria',
    categoria: 'Basal',
    descripcion: 'Participar en el desarrollo de iniciativas de historia local, recogiendo relatos y fuentes propias de la comunidad cercana para relevar espacios de memoria.'
  }
}, [
  [1, 'Unidad 1: Presente y conocimiento histórico: la historia reciente y sus principales procesos', [
    ['OA 01', [
      'Comparan dos interpretaciones históricas sobre un cambio reciente de la sociedad chilena, identificando en qué coinciden y en qué difieren.',
      'Explican, con un ejemplo local, cómo un proceso de democratización incidió en los derechos, la participación o la inclusión de un grupo social.'
    ], 'Historia reciente y comprensión del presente'],
    ['OA 02', [
      'Distinguen cómo dos interpretaciones históricas explican un mismo proceso y qué protagonismo atribuyen a los individuos o grupos involucrados.',
      'Explican cómo el estudio de un proceso de la historia reciente ayuda a comprender una situación del presente, apoyándose en las fuentes trabajadas.'
    ], 'Historia reciente y comprensión del presente']
  ]],
  [2, 'Unidad 2: Sujetos históricos en la democratización de Chile durante su historia reciente', [
    ['OA 01', [
      'Contrastan interpretaciones históricas sobre el aporte de una organización o movimiento social a la democratización de Chile.',
      'Explican, con evidencias de un caso local, cómo las demandas de un grupo se vincularon con avances o tensiones en materia de participación, derechos o inclusión.'
    ], 'Protagonismo de los sujetos históricos en el Chile reciente'],
    ['OA 02', [
      'Comparan cómo distintas interpretaciones valoran el protagonismo de los sujetos históricos en una transformación política, social, económica o cultural.',
      'Explican cómo las acciones y demandas de dos actores influyeron en un mismo proceso de la historia reciente de Chile.'
    ], 'Protagonismo de los sujetos históricos en el Chile reciente'],
    ['OA 03', [
      'Formulan una pregunta histórica sobre la participación de un actor en un asunto del presente, delimitando el lugar y el período que investigarán.',
      'Responden la pregunta con evidencias, relacionando las acciones del actor estudiado con un proceso nacional de la historia reciente.'
    ], 'Protagonismo de los sujetos históricos en el Chile reciente']
  ]],
  [3, 'Unidad 3: Problematizando los cambios y continuidades en la historia de la vida cotidiana', [
    ['OA 02', [
      'Comparan dos interpretaciones históricas sobre una transformación de la vida cotidiana, identificando los aspectos y actores que destaca cada una.',
      'Explican, con apoyo de fuentes, cómo distintos grupos vivieron un mismo cambio en ámbitos como el trabajo, la familia, la educación o el uso del espacio público.'
    ], 'Vida cotidiana, identidades, memoria y patrimonio'],
    ['OA 03', [
      'Formulan una pregunta histórica sobre una práctica o problema de la vida cotidiana actual y delimitan el período que investigarán.',
      'Explican un cambio y una continuidad en la vida cotidiana de una comunidad mediante el contraste de fuentes de distintos momentos.'
    ], 'Vida cotidiana, identidades, memoria y patrimonio'],
    ['OA 04', [
      'Proponen una acción que contribuya a preservar o difundir la memoria y el patrimonio de una comunidad, a partir de los antecedentes investigados.',
      'Justifican cómo la iniciativa fortalece la pertenencia comunitaria e incorpora las experiencias de distintos grupos.'
    ], 'Vida cotidiana, identidades, memoria y patrimonio']
  ]],
  [4, 'Unidad 4: Construyendo historia reciente para contribuir a nuestra comunidad', [
    ['OA 03', [
      'Formulan una pregunta histórica sobre un lugar, práctica o problema del presente de la comunidad, delimitando el espacio y el período de estudio.',
      'Elaboran una explicación sobre los cambios y continuidades del caso mediante el contraste de fotografías, testimonios u otras fuentes locales.'
    ], 'Historia local y memoria comunitaria'],
    ['OA 04', [
      'Diseñan una iniciativa viable para preservar, difundir o recuperar un espacio de memoria local, identificando las acciones y los actores que podrían participar.',
      'Justifican la propuesta con antecedentes históricos y explican cómo incorpora las memorias de distintos grupos de la comunidad.'
    ], 'Historia local y memoria comunitaria'],
    ['OA 05', [
      'Recogen relatos, testimonios y fuentes propias de la comunidad cercana para relevar espacios de memoria local, resguardando el uso ético de la información.',
      'Presentan una muestra de historia local en la que explican, con las fuentes recopiladas, por qué el lugar investigado es significativo para la memoria de la comunidad.'
    ], 'Historia local y memoria comunitaria']
  ]]
], { mantenerIndicadoresExactos: true });

// =========================================================================
// 11. ECONOMÍA Y SOCIEDAD (8 OAs oficiales — HI-ECSO-3y4)
// =========================================================================
registrarElectivo3y4('ECONOMIA Y SOCIEDAD', {
  'OA 01': {
    eje: 'Agentes y Decisiones Económicas',
    categoria: 'Basal',
    descripcion: 'Explicar la economía como una ciencia social que estudia las decisiones que toman las personas en su vida cotidiana, así como la familia, el sector privado y el Estado para enfrentar la escasez, considerando su método científico (supuestos y experiencias económicas), principios fundamentales y el análisis positivo y normativo.'
  },
  'OA 02': {
    eje: 'Agentes y Decisiones Económicas',
    categoria: 'Basal',
    descripcion: 'Analizar críticamente la manera en que los economistas estudian la toma de decisiones de los agentes, considerando incentivos, escasez, costos y beneficios marginales y sociales y los aportes de la economía del comportamiento.'
  },
  'OA 03': {
    eje: 'Funcionamiento e Imperfecciones del Mercado',
    categoria: 'Basal',
    descripcion: 'Investigar la interacción entre consumidores y productores en el mercado, considerando factores como la oferta, la demanda, la elasticidad, la inflación, la fijación de precios y el rol del Estado.'
  },
  'OA 04': {
    eje: 'Sistemas Económicos',
    categoria: 'Complementario',
    descripcion: 'Investigar los distintos sistemas económicos, de mercado, mixto y centralizado, considerando las teorías que los sustentan, las maneras como resuelven el problema económico y las relaciones que establecen entre los distintos agentes económicos y algunas experiencias de su implementación.'
  },
  'OA 05': {
    eje: 'Funcionamiento e Imperfecciones del Mercado',
    categoria: 'Basal',
    descripcion: 'Analizar críticamente las imperfecciones inherentes del mercado (como externalidades y asimetrías de información) y las fallas de competencia (colusión, monopolios), evaluando los efectos sociales y económicos de estas situaciones y las respuestas regulatorias del Estado.'
  },
  'OA 06': {
    eje: 'Globalización y Desarrollo Sustentable',
    categoria: 'Complementario',
    descripcion: 'Analizar el comercio internacional considerando ventajas comparativas, términos de intercambio, alianzas y tratados a los que suscriben los países, el impacto en las economías locales y nacionales y los desafíos que enfrentan al insertarse en el mercado global.'
  },
  'OA 07': {
    eje: 'Macroeconomía y Políticas Públicas',
    categoria: 'Basal',
    descripcion: 'Explicar políticas económicas relacionadas al crecimiento y desarrollo en Chile en el contexto de la necesidad pública a la que responden, aplicando conceptos de la macroeconomía.'
  },
  'OA 08': {
    eje: 'Globalización y Desarrollo Sustentable',
    categoria: 'Basal',
    descripcion: 'Investigar desafíos actuales que enfrentan distintas economías desarrolladas y en vías de desarrollo para alcanzar el bienestar del individuo y la sociedad, en relación con el crecimiento económico, la interdependencia, la promoción de una economía sustentable y la equidad.'
  }
}, [
  [1, 'Unidad 1: Economía, de la teoría a la práctica: los agentes económicos y sus decisiones', [
    ['OA 01', [
      'Explican el problema de la escasez relativa, el costo de oportunidad y el flujo circular entre familias, empresas, sector externo y Estado.',
      'Distinguen afirmaciones de economía positiva frente a juicios de economía normativa en debates de política económica nacional.',
      'Ejemplifican cómo supuestos y modelos económicos permiten analizar decisiones cotidianas de consumo, ahorro y asignación pública.'
    ]],
    ['OA 02', [
      'Evalúan decisiones económicas cotidianas aplicando conceptos de incentivos, análisis costo-beneficio marginal y costos sociales.',
      'Contrastan el modelo del agente racional clásico con sesgos cognitivos y heurísticas estudiados por la economía del comportamiento.',
      'Analizan casos reales de endeudamiento, consumo o políticas de incentivos evaluando sus consecuencias individuales y colectivas.'
    ]]
  ]],
  [2, 'Unidad 2: El mercado: imperfecciones y externalidades', [
    ['OA 03', [
      'Representan e interpretan desplazamientos de oferta y demanda, formación de precios de equilibrio y elasticidad-precio en mercados reales.',
      'Analizan efectos de controles de precios, impuestos, subsidios e inflación sobre el poder adquisitivo y el bienestar de los hogares.',
      'Investigan con datos empíricos el comportamiento de mercados relevantes para su región y para la canasta básica nacional.'
    ]],
    ['OA 04', [
      'Comparan cómo los sistemas de libre mercado, centralizados y de economía mixta resuelven qué, cómo y para quién producir.',
      'Relacionan escuelas del pensamiento económico (clásica, marxista, keynesiana, neoliberal) con experiencias históricas de implementación.',
      'Evalúan fortalezas y tensiones de distintos modelos económicos respecto de eficiencia productiva, provisión social y derechos.'
    ]],
    ['OA 05', [
      'Analizan casos documentados de monopolio, oligopolio, colusión, asimetrías de información y externalidades negativas ambientales en Chile.',
      'Evalúan el impacto social y distributivo de las fallas de mercado sobre consumidores, pymes y ecosistemas locales.',
      'Examinan el rol fiscalizador y regulatorio de instituciones públicas (FNE, TDLC, SERNAC, Superintendencias y tributación verde).'
    ]]
  ]],
  [3, 'Unidad 3: Políticas macroeconómicas', [
    ['OA 07', [
      'Interpretan indicadores macroeconómicos oficiales de Chile (PIB, IMACEC, IPC, desempleo, coeficiente de Gini e índice de desarrollo humano).',
      'Explican mecanismos y objetivos de la política fiscal del Estado y de la política monetaria autónoma del Banco Central de Chile.',
      'Evalúan políticas públicas orientadas al crecimiento, empleo, redistribución y superación de la pobreza según las necesidades sociales que abordan.'
    ]]
  ]],
  [4, 'Unidad 4: Globalización, comercio y desarrollo económico', [
    ['OA 06', [
      'Explican ventajas comparativas, balanza comercial, tipo de cambio, términos de intercambio y tratados comerciales suscritos por Chile.',
      'Analizan efectos de la apertura comercial y cadenas globales de valor sobre sectores exportadores, regiones productivas y empleo local.',
      'Evalúan riesgos de dependencia primaria y desafíos de diversificación productiva e innovación en la economía chilena.'
    ]],
    ['OA 08', [
      'Investigan comparativamente desafíos de equidad social, transición energética, economía circular y cambio tecnológico en distintas economías.',
      'Contrastan enfoques de crecimiento económico tradicional con indicadores multidimensionales de bienestar y desarrollo sustentable.',
      'Proponen lineamientos económicos éticos y sostenibles para conciliación entre productividad, equidad territorial y límites ecológicos.'
    ]]
  ]]
]);

// =========================================================================
// 12. GEOGRAFÍA, TERRITORIO Y DESAFÍOS SOCIOAMBIENTALES (6 OAs — HI-GTDS-3y4)
// =========================================================================
registrarElectivo3y4('GEOGRAFIA, TERRITORIO Y DESAFIOS SOCIOAMBIENTALES', {
  'OA 01': {
    eje: 'Espacio Geográfico y Sociedad',
    categoria: 'Basal',
    descripcion: 'Explicar el espacio geográfico como una construcción social producto de las interacciones entre los grupos humanos y el medio, que influyen en las múltiples dimensiones de la vida en sociedad.'
  },
  'OA 02': {
    eje: 'Dinámicas Físico-Naturales del Territorio',
    categoria: 'Basal',
    descripcion: 'Reconocer las dinámicas físico-naturales que configuran el territorio nacional, considerando la interdependencia y fragilidad de los ambientes, y su importancia para la vida en sociedad.'
  },
  'OA 03': {
    eje: 'Planificación y Conflictos Territoriales',
    categoria: 'Basal',
    descripcion: 'Analizar las decisiones políticas, económicas y sociales que se toman en torno a los espacios geográficos locales y nacionales, considerando los distintos actores que participan de ellas y el impacto que tienen en el entorno natural.'
  },
  'OA 04': {
    eje: 'Planificación y Justicia Socioespacial',
    categoria: 'Basal',
    descripcion: 'Evaluar la organización territorial y ambiental del país y los instrumentos de planificación que la regulan, considerando criterios tales como accesibilidad, conectividad, conservación, preservación, reducción de riesgos, sustentabilidad ambiental y justicia socioespacial.'
  },
  'OA 05': {
    eje: 'Riesgos Socionaturales',
    categoria: 'Basal',
    descripcion: 'Reconocer el carácter social del riesgo de desastres que caracteriza a la geografía de Chile, considerando los diferentes usos del espacio y sus condiciones territoriales y ambientales.'
  },
  'OA 06': {
    eje: 'Herramientas e Investigación Geográfica',
    categoria: 'Complementario',
    descripcion: 'Recoger, sistematizar y comunicar información sobre procesos y dinámicas espaciales mediante el uso de estrategias y metodologías propias de la geografía (cartografía, georreferenciación, imágenes, estadísticas, trabajo de campo, entrevistas y mapeos participativos).'
  }
}, [
  [1, 'Unidad 1: El espacio geográfico, objeto de estudio de la geografía y construcción del ser humano a través del tiempo', [
    ['OA 01', [
      'Explican cómo procesos históricos, culturales, productivos y políticos configuran y resignifican el espacio geográfico urbano y rural.',
      'Analizan relaciones recíprocas entre asentamientos humanos y características del medio en su comuna y región.',
      'Ejemplifican cómo la organización del espacio cotidiano incide en la calidad de vida, movilidad, identidad y cohesión social.'
    ]],
    ['OA 06', [
      'Levantan y representan información espacial del entorno cercano mediante observación de terreno, croquis y herramientas de georreferenciación digital.',
      'Interpretan imágenes satelitales históricas y actuales para identificar transformaciones espaciales a escala barrial y regional.',
      'Comunican diagnósticos espaciales integrando cartografía temática, fotografías y registros cualitativos.'
    ]]
  ]],
  [2, 'Unidad 2: El paisaje cambia en el tiempo por causas naturales y por la acción de la sociedad', [
    ['OA 02', [
      'Explican interacciones entre relieve, tectónica, clima, hidrografía y vegetación en la configuración de las cuencas y ambientes naturales de Chile.',
      'Analizan condiciones de fragilidad e interdependencia ecológica en ecosistemas áridos, costeros, andinos, mediterráneos o australes del país.',
      'Evalúan cómo alteraciones antrópicas o climáticas sobre un componente biofísico repercuten sistémicamente en el paisaje y la disponibilidad hídrica.'
    ]]
  ]],
  [3, 'Unidad 3: El territorio se organiza y planifica para responder a las relaciones entre ser humano y medio', [
    ['OA 03', [
      'Identifican intereses, asimetrías y posturas de actores estatales, empresariales y comunitarios en conflictos socioambientales y territoriales de Chile.',
      'Analizan impactos ambientales, económicos y sociales derivados de decisiones de localización industrial, extractiva, energética o inmobiliaria.',
      'Argumentan propuestas de gobernanza territorial participativa orientadas al desarrollo sustentable.'
    ]],
    ['OA 04', [
      'Examinan alcances y limitaciones de instrumentos de ordenamiento territorial (Planes Reguladores Comunales, SEIA, áreas silvestres protegidas y manejo de cuencas).',
      'Evalúan desigualdades territoriales en accesibilidad a servicios, áreas verdes, vivienda y conectividad bajo criterios de justicia socioespacial.',
      'Proponen mejoras de planificación urbana o rural para su localidad conciliando conservación ambiental, habitabilidad e inclusión.'
    ]]
  ]],
  [4, 'Unidad 4: Desafíos y riesgos socionaturales: una oportunidad para la participación ciudadana', [
    ['OA 05', [
      'Distinguen amenaza natural (sísmica, volcánica, tsunamigénica, hidrometeorológica o forestal) de vulnerabilidad social y exposición territorial en Chile.',
      'Analizan cómo la ocupación informal o no planificada de bordes costeros, quebradas y laderas amplifica socialmente el riesgo de desastres.',
      'Evalúan planes locales de gestión y reducción de riesgo de desastres (SENAPRED/municipios) identificando capacidades comunitarias de resiliencia.'
    ]],
    ['OA 06', [
      'Elaboran mapeos participativos y cartografías digitales de amenazas, zonas seguras y vulnerabilidades socioespaciales en su entorno escolar o barrial.',
      'Integran estadísticas censales, capas SIG, entrevistas vecinales y trabajo de campo para fundamentar propuestas preventivas.',
      'Comunican planes ciudadanos de prevención y educación socioambiental ante la comunidad educativa.'
    ]]
  ]]
]);

// =========================================================================
// 13. MÚSICA III° Y IV° MEDIO (Plan Común Electivo FG-MUSI-3y4 / Artes Musicales)
// =========================================================================
registrarElectivo3y4('MUSICA', {
  'OA 01': {
    eje: 'Interpretar y Crear',
    categoria: 'Basal',
    descripcion: 'Experimentar con diversos estilos musicales contemporáneos, utilizando diferentes recursos de producción musical (voz, objetos sonoros, instrumentos musicales y tecnologías).'
  },
  'OA 02': {
    eje: 'Interpretar y Crear',
    categoria: 'Basal',
    descripcion: 'Crear música para expresar emociones e ideas, tomando riesgos creativos al seleccionar recursos de producción y al aplicar elementos del lenguaje musical (ritmo, armonía, duración, tono, entre otros).'
  },
  'OA 03': {
    eje: 'Interpretar y Crear',
    categoria: 'Basal',
    descripcion: 'Interpretar repertorio personal y de músicos de diferentes estilos, en forma individual o en conjunto, considerando elementos característicos del estilo y un trabajo técnico coherente con los propósitos expresivos.'
  },
  'OA 04': {
    eje: 'Escuchar y Apreciar',
    categoria: 'Basal',
    descripcion: 'Analizar propósitos expresivos de obras musicales de diferentes estilos a partir de criterios estéticos (lenguaje musical, aspectos técnicos, emociones, sensaciones e ideas que genera, entre otros), utilizando conceptos disciplinarios.'
  },
  'OA 05': {
    eje: 'Reflexionar y Relacionar',
    categoria: 'Complementario',
    descripcion: 'Argumentar juicios estéticos de obras musicales de diferentes estilos, considerando criterios estéticos, propósitos expresivos y aspectos contextuales.'
  },
  'OA 06': {
    eje: 'Reflexionar y Relacionar',
    categoria: 'Complementario',
    descripcion: 'Evaluar críticamente procesos y resultados de obras musicales, personales y de sus pares, considerando criterios estéticos, aspectos técnicos y propósitos expresivos, y dando cuenta de una postura personal fundada y respetuosa.'
  },
  'OA 07': {
    eje: 'Interpretar y Crear',
    categoria: 'Complementario',
    descripcion: 'Diseñar y gestionar colaborativamente proyectos de difusión de obras e interpretaciones musicales propias, empleando diversidad de medios o TIC.'
  }
}, [
  [1, 'Unidad 1: Descubriendo la música en la vida', [
    ['OA 04', [
      'Analizan auditivamente obras de diversos géneros populares, folclóricos y contemporáneos relacionando textura, timbre, forma y propósito expresivo.',
      'Explican con terminología musical precisa cómo los recursos sonoros generan emociones, identidades y sentidos en contextos cotidianos.',
      'Comparan tratamientos rítmicos, melódicos y armónicos entre referentes musicales de distintas épocas y territorios.'
    ]],
    ['OA 05', [
      'Fundamentan juicios estéticos sobre manifestaciones musicales contemporáneas vinculando elementos sonoros con su contexto histórico y sociocultural.',
      'Debaten respetuosamente acerca de funciones sociales, mediáticas e identitarias de la música en la juventud actual.',
      'Elaboran críticas musicales escritas u orales respaldadas en criterios estéticos y análisis auditivo.'
    ]]
  ]],
  [2, 'Unidad 2: Música y tecnologías', [
    ['OA 01', [
      'Experimentan con software de edición de audio, secuenciadores, micrófonos, voz, instrumentos y objetos sonoros en diversos estilos actuales.',
      'Exploran posibilidades tímbricas y expresivas combinando fuentes acústicas, electroacústicas y herramientas digitales.',
      'Registran y editan maquetas sonoras aplicando parámetros básicos de mezcla, paneo, ecualización y dinámica.'
    ]],
    ['OA 04', [
      'Identifican recursos tecnológicos de producción musical (síntesis, sampling, loops, efectos espaciales) y su impacto estético en obras actuales.',
      'Analizan cómo la evolución tecnológica ha transformado los modos de componer, interpretar y escuchar música en los siglos XX y XXI.',
      'Relacionan decisiones técnicas de producción sonora con la intencionalidad comunicativa de obras audiovisuales y musicales.'
    ]]
  ]],
  [3, 'Unidad 3: Haciendo música', [
    ['OA 02', [
      'Componen o arreglan piezas vocales, instrumentales o digitales originales articulando ritmo, armonía, forma y textura según una idea expresiva.',
      'Asumen decisiones creativas innovadoras combinando referentes estilísticos diversos con recursos de producción propios.',
      'Documentan sus bocetos, partituras convencionales o no convencionales y pistas digitales a lo largo del proceso compositivo.'
    ]],
    ['OA 03', [
      'Interpretan individualmente y en ensamble repertorio de variados estilos demostrando precisión rítmica, afinación, fraseo y cohesión grupal.',
      'Adecuan recursos técnicos vocales e instrumentales a los rasgos estilísticos y expresivos de las obras abordadas.',
      'Gestionan ensayos colaborativos resolviendo autónomamente desafíos de balance sonoro, entradas y expresividad.'
    ]],
    ['OA 06', [
      'Evalúan constructivamente ensayos y creaciones propias y de sus pares aplicando criterios técnicos, estilísticos y expresivos acordados.',
      'Incorporan mejoras interpretativas y compositivas a partir de la escucha crítica de grabaciones de sus propios desempeños.',
      'Fundamentan con respeto y vocabulario disciplinar sus autoevaluaciones y coevaluaciones musicales.'
    ]]
  ]],
  [4, 'Unidad 4: Compartiendo nuestra música', [
    ['OA 03', [
      'Presentan en vivo o en formato audiovisual un repertorio consolidado de interpretaciones y creaciones propias con dominio escénico y expresivo.',
      'Integran fluidez técnica, comunicación musical entre intérpretes y conexión con la audiencia durante la muestra artística.',
      'Resguardan condiciones acústicas, técnicas y de montaje necesarias para una ejecución musical de calidad.'
    ]],
    ['OA 07', [
      'Diseñan y producen colaborativamente conciertos escolares, sesiones grabadas o plataformas digitales para difundir sus obras musicales.',
      'Organizan roles de producción, sonido, difusión gráfica/digital y mediación con el público destinatario.',
      'Evalúan el impacto comunitario y comunicativo del proyecto de difusión musical ejecutado.'
    ]]
  ]]
]);

module.exports = {
  DIFERENCIADOS_HUM_ARTES
};
