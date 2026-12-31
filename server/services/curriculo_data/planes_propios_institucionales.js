/**
 * Planes Propios Institucionales — Colegio Cerro Grande
 * Educación Física y Salud — III° Medio (OA 01 a OA 11) y IV° Medio (OA 01 a OA 13)
 * Tipo: PROPIO | Suplantar_MINEDUC: SI (excluir_oas_mineduc = 1)
 *
 * Renumeración coherente y sin colisiones a partir de la articulación institucional
 * de los tres programas diferenciados MINEDUC (Decreto 193/2019):
 *  - Ciencias del Ejercicio Físico y Deportivo (CEFD)
 *  - Promoción de Estilos de Vida Activos y Saludables (PEVAS)
 *  - Expresión Corporal y Danza (ECD)
 */

const PLANES_PROPIOS_INSTITUCIONALES = [];

function agregarOAPropio(nivel, unidad, nombreUnidad, codigo, eje, descripcion, indicadores, origenMineduc) {
  PLANES_PROPIOS_INSTITUCIONALES.push({
    tipo_plan: 'PROPIO',
    excluir_oas_mineduc: 1,
    descripcion_plan: `Plan Propio Educación Física y Salud (${nivel}) — Colegio Cerro Grande`,
    nivel,
    asignatura: 'EDUCACION FISICA Y SALUD',
    unidad,
    nombre_unidad: `Unidad ${unidad}: ${nombreUnidad}`,
    eje,
    codigo,
    categoria: 'Basal',
    descripcion,
    origen_mineduc: origenMineduc,
    indicadores
  });
}

// =========================================================================
// III° MEDIO — EDUCACIÓN FÍSICA Y SALUD (11 OAs únicos: OA 01 a OA 11)
// =========================================================================

// Unidad 1: Acondicionamiento físico y desarrollo de las capacidades físicas (OA 01, OA 02, OA 03, OA 04)
agregarOAPropio(
  'III° Medio', 1, 'Acondicionamiento físico y desarrollo de las capacidades físicas',
  'OA 01', 'Ciencias del Ejercicio Físico y Deportivo',
  'Practicar una variedad de actividades físico-deportivas que sean de su interés, respetando sus necesidades e individualidades.',
  [
    'Participan regularmente en rutinas y circuitos de acondicionamiento físico seleccionando ejercicios acordes a sus intereses y nivel inicial.',
    'Adaptan cargas, repeticiones y pausas de trabajo respetando sus características individuales y principios de seguridad.',
    'Ejecutan protocolos de calentamiento específico y vuelta a la calma valorando la progresión personal por sobre la comparación externa.'
  ],
  'CEFD OA 1'
);

agregarOAPropio(
  'III° Medio', 1, 'Acondicionamiento físico y desarrollo de las capacidades físicas',
  'OA 02', 'Ciencias del Ejercicio Físico y Deportivo',
  'Evaluar las adaptaciones agudas y crónicas que provoca el ejercicio físico para comprender su impacto en el rendimiento físico y deportivo.',
  [
    'Miden y registran respuestas fisiológicas agudas durante el esfuerzo (frecuencia cardíaca, frecuencia respiratoria, temperatura y percepción de fatiga).',
    'Explican adaptaciones crónicas cardiovasculares, neuromusculares y metabólicas asociadas al entrenamiento sistemático.',
    'Relacionan los cambios observados en sus indicadores fisiológicos con la evolución de su rendimiento físico.'
  ],
  'CEFD OA 2'
);

agregarOAPropio(
  'III° Medio', 1, 'Acondicionamiento físico y desarrollo de las capacidades físicas',
  'OA 03', 'Ciencias del Ejercicio Físico y Deportivo',
  'Implementar y evaluar programas de entrenamiento físico para mejorar su condición física y la de otros.',
  [
    'Aplican baterías diagnósticas de condición física para establecer líneas base personales y de sus pares.',
    'Ejecutan sesiones estructuradas de entrenamiento controlando volumen, intensidad, densidad y técnica de ejecución.',
    'Evalúan formativamente la efectividad del programa implementado proponiendo ajustes fundamentados en los registros obtenidos.'
  ],
  'CEFD OA 3'
);

agregarOAPropio(
  'III° Medio', 1, 'Acondicionamiento físico y desarrollo de las capacidades físicas',
  'OA 04', 'Promoción de Estilos de Vida Activos y Saludables',
  'Implementar programas de entrenamiento para mejorar la condición física asociada a la salud (resistencia, fuerza, flexibilidad, composición corporal).',
  [
    'Desarrollan sesiones equilibradas orientadas a resistencia cardiorrespiratoria, fuerza muscular funcional y movilidad articular.',
    'Monitorean zonas seguras de esfuerzo mediante frecuencia cardíaca y escala de percepción subjetiva (Borg).',
    'Relacionan el fortalecimiento de las capacidades físicas con la prevención de lesiones y el bienestar integral.'
  ],
  'PEVAS OA 3'
);

// Unidad 2: Fundamentos técnicos y tácticos del juego colectivo (OA 05, OA 06, OA 01)
agregarOAPropio(
  'III° Medio', 2, 'Fundamentos técnicos y tácticos del juego colectivo',
  'OA 05', 'Promoción de Estilos de Vida Activos y Saludables',
  'Practicar una variedad de actividades físicas de intensidad moderada a vigorosa que sean de su interés, para adquirir un estilo de vida activo saludable.',
  [
    'Participan activamente en deportes colectivos y juegos modificados manteniendo intensidades moderadas a vigorosas durante la sesión.',
    'Aplican fundamentos técnicos de pase, recepción, desplazamiento y definición en situaciones reales de juego.',
    'Demuestran compromiso, juego limpio e inclusión de todos los integrantes en dinámicas de oposición y colaboración.'
  ],
  'PEVAS OA 1'
);

agregarOAPropio(
  'III° Medio', 2, 'Fundamentos técnicos y tácticos del juego colectivo',
  'OA 06', 'Promoción de Estilos de Vida Activos y Saludables',
  'Mantener un estilo de vida activo saludable por medio de la práctica regular de una variedad de actividades físicas que sean de su interés.',
  [
    'Sostienen una participación sistemática y autónoma en prácticas deportivas grupales dentro y fuera del horario escolar.',
    'Integran hábitos de hidratación, nutrición previa/posterior e higiene personal asociados a la práctica deportiva regular.',
    'Organizan colaborativamente encuentros y torneos recreativos promoviendo la adherencia a la actividad física.'
  ],
  'PEVAS OA 5'
);

agregarOAPropio(
  'III° Medio', 2, 'Fundamentos técnicos y tácticos del juego colectivo',
  'OA 01', 'Ciencias del Ejercicio Físico y Deportivo',
  'Practicar una variedad de actividades físico-deportivas que sean de su interés, respetando sus necesidades e individualidades.',
  [
    'Asumen roles tácticos ofensivos, defensivos y de organización en deportes colectivos acordes a sus fortalezas motrices.',
    'Resuelven problemas tácticos en superioridad e inferioridad numérica respetando los ritmos y capacidades de sus compañeros.',
    'Adecuan reglas y espacios de juego colectivo para favorecer la participación equitativa y segura del curso.'
  ],
  'CEFD OA 1'
);

// Unidad 3: Identidad cultural y expresión corporal (OA 07, OA 08, OA 09)
agregarOAPropio(
  'III° Medio', 3, 'Identidad cultural y expresión corporal',
  'OA 07', 'Expresión Corporal y Danza',
  'Manifestar la expresión de su corporalidad, y la de otros, desde el conocimiento de sus posibilidades físicas, motrices y expresivas.',
  [
    'Ejecutan secuencias rítmicas y danzas folclóricas o latinoamericanas demostrando conciencia postural, coordinación y fluidez.',
    'Reconocen y valoran las posibilidades expresivas propias y de sus pares en trabajos corporales individuales y grupales.',
    'Comunican ideas, emociones y rasgos de identidad cultural a través del gesto, la postura y el desplazamiento escénico.'
  ],
  'ECD OA 1'
);

agregarOAPropio(
  'III° Medio', 3, 'Identidad cultural y expresión corporal',
  'OA 08', 'Expresión Corporal y Danza',
  'Descubrir un lenguaje corporal propio, a través del movimiento, utilizando la improvisación y la creación.',
  [
    'Exploran libremente movimientos simétricos, asimétricos, segmentarios y globales mediante dinámicas de improvisación guiada.',
    'Crean frases de movimiento originales integrando estímulos musicales, percusivos o narrativos de diversas tradiciones culturales.',
    'Superan inhibiciones expresivas participando con respeto y apertura creativa en laboratorios de movimiento.'
  ],
  'ECD OA 2'
);

agregarOAPropio(
  'III° Medio', 3, 'Identidad cultural y expresión corporal',
  'OA 09', 'Expresión Corporal y Danza',
  'Utilizar las leyes del movimiento y las fuerzas externas como tiempo, espacio, peso, flujo y energía, para crear a través de su corporalidad diferentes posibilidades de movimiento.',
  [
    'Aplican variaciones de niveles espaciales (alto, medio, bajo), trayectorias, velocidades y contrastes de energía en composiciones grupales.',
    'Utilizan el peso corporal, contrapesos seguros y el flujo continuo o cortado como recursos expresivos coreográficos.',
    'Presentan y evalúan montajes expresivo-motores articulando música, uso del espacio escénico y cohesión colectiva.'
  ],
  'ECD OA 3'
);

// Unidad 4: Deportes alternativos, trekking y campamento (OA 05, OA 10, OA 11)
agregarOAPropio(
  'III° Medio', 4, 'Deportes alternativos, trekking y campamento',
  'OA 05', 'Promoción de Estilos de Vida Activos y Saludables',
  'Practicar una variedad de actividades físicas de intensidad moderada a vigorosa que sean de su interés, para adquirir un estilo de vida activo saludable.',
  [
    'Practican deportes alternativos (ultimate frisbee, balonmano playa/patio, indiaca, orientación terrestre) y caminatas de trekking con intensidad sostenida.',
    'Aplican técnicas de marcha eficiente, dosificación del esfuerzo y seguridad en actividades motrices en contacto con la naturaleza.',
    'Aplican principios de mínimo impacto ambiental ("No deje rastro") y trabajo cooperativo en experiencias de campamento y aire libre.'
  ],
  'PEVAS OA 1'
);

agregarOAPropio(
  'III° Medio', 4, 'Deportes alternativos, trekking y campamento',
  'OA 10', 'Promoción de Estilos de Vida Activos y Saludables',
  'Valorar los beneficios del ejercicio físico en la salud para promover un estilo de vida activo saludable.',
  [
    'Analizan los beneficios fisiológicos, psicológicos y socioemocionales de la actividad física al aire libre y en entornos naturales.',
    'Fundamentan cómo la práctica recreativa y de deportes alternativos reduce el estrés y el sedentarismo juvenil.',
    'Promueven entre sus pares actitudes de autocuidado, protección solar, hidratación y disfrute activo del entorno natural.'
  ],
  'PEVAS OA 2'
);

agregarOAPropio(
  'III° Medio', 4, 'Deportes alternativos, trekking y campamento',
  'OA 11', 'Promoción de Estilos de Vida Activos y Saludables',
  'Diseñar y aplicar una variedad de acciones y estrategias, utilizando las posibilidades que ofrece la tecnología y el entorno, para adquirir un estilo de vida activo saludable.',
  [
    'Planifican rutas de trekking, circuitos en parques locales o jornadas de deportes alternativos considerando topografía, clima y seguridad.',
    'Utilizan aplicaciones de geolocalización, podómetros, brújulas o registros digitales para monitorear distancias, tiempos e intensidad.',
    'Evalúan colaborativamente la logística, gestión del riesgo e impacto saludable de las salidas o proyectos ejecutados.'
  ],
  'PEVAS OA 6'
);

// =========================================================================
// IV° MEDIO — EDUCACIÓN FÍSICA Y SALUD (13 OAs únicos: OA 01 a OA 13)
// =========================================================================

// Unidad 1: Acondicionamiento físico, evaluación y planificación del entrenamiento (OA 01, OA 02, OA 03, OA 04)
agregarOAPropio(
  'IV° Medio', 1, 'Acondicionamiento físico, evaluación y planificación del entrenamiento',
  'OA 01', 'Ciencias del Ejercicio Físico y Deportivo',
  'Practicar una variedad de actividades físico-deportivas que sean de su interés, respetando sus necesidades e individualidades.',
  [
    'Ejecutan autónomamente rutinas variadas de entrenamiento funcional, fuerza y resistencia adaptadas a sus metas personales.',
    'Regulan cargas externas, rangos articulares y tiempos de recuperación atendiendo a sus capacidades individuales.',
    'Demuestran dominio técnico postural y prevención activa de lesiones durante la práctica físico-deportiva.'
  ],
  'CEFD OA 1'
);

agregarOAPropio(
  'IV° Medio', 1, 'Acondicionamiento físico, evaluación y planificación del entrenamiento',
  'OA 02', 'Ciencias del Ejercicio Físico y Deportivo',
  'Evaluar las adaptaciones agudas y crónicas que provoca el ejercicio físico para comprender su impacto en el rendimiento físico y deportivo.',
  [
    'Analizan curvas de frecuencia cardíaca de esfuerzo y recuperación para interpretar su eficiencia cardiovascular.',
    'Comparan indicadores diagnósticos y de cierre explicando las adaptaciones crónicas logradas tras varias semanas de entrenamiento.',
    'Fundamentan con vocabulario fisiológico cómo los principios de sobrecarga, especificidad y reversibilidad inciden en el rendimiento.'
  ],
  'CEFD OA 2'
);

agregarOAPropio(
  'IV° Medio', 1, 'Acondicionamiento físico, evaluación y planificación del entrenamiento',
  'OA 03', 'Ciencias del Ejercicio Físico y Deportivo',
  'Implementar y evaluar programas de entrenamiento físico para mejorar su condición física y la de otros.',
  [
    'Diseñan microciclos y sesiones de entrenamiento personalizadas definiendo objetivos medibles, ejercicios, series e intensidades.',
    'Guían y retroalimentan a compañeros en la ejecución técnica y control de cargas durante las sesiones prácticas.',
    'Evalúan cuantitativa y cualitativamente los resultados del plan de entrenamiento reajustando variables según la progresión.'
  ],
  'CEFD OA 3'
);

agregarOAPropio(
  'IV° Medio', 1, 'Acondicionamiento físico, evaluación y planificación del entrenamiento',
  'OA 04', 'Ciencias del Ejercicio Físico y Deportivo',
  'Diseñar y aplicar diferentes sistemas de entrenamiento para mejorar su rendimiento físico y deportivo.',
  [
    'Aplican sistemas continuos, fraccionados (HIIT, Fartlek), circuitos de fuerza-resistencia y flexibilidad según el objetivo físico buscado.',
    'Justifican la elección del sistema de entrenamiento en función de las vías energéticas (aeróbica y anaeróbica) predominantes.',
    'Comparan la respuesta fisiológica y mecánica obtenida al experimentar distintos métodos de entrenamiento.'
  ],
  'CEFD OA 5'
);

// Unidad 2: Desarrollo táctico, estratégico y competencia (OA 05, OA 06, OA 04)
agregarOAPropio(
  'IV° Medio', 2, 'Desarrollo táctico, estratégico y competencia',
  'OA 05', 'Promoción de Estilos de Vida Activos y Saludables',
  'Practicar una variedad de actividades físicas de intensidad moderada a vigorosa que sean de su interés, para adquirir un estilo de vida activo saludable.',
  [
    'Participan en encuentros deportivos reglamentados y juegos tácticos sosteniendo alta implicación motriz e intensidad vigorosa.',
    'Ejecutan sistemas tácticos ofensivos y defensivos colectivos tomando decisiones rápidas frente a cambios del adversario.',
    'Respetan normas de arbitraje, ética deportiva y resolución dialogada de controversias en contextos competitivos.'
  ],
  'PEVAS OA 1'
);

agregarOAPropio(
  'IV° Medio', 2, 'Desarrollo táctico, estratégico y competencia',
  'OA 06', 'Promoción de Estilos de Vida Activos y Saludables',
  'Mantener un estilo de vida activo saludable por medio de la práctica regular de una variedad de actividades físicas que sean de su interés.',
  [
    'Gestionan autónomamente campeonatos internos, ligas recreativas y espacios de práctica deportiva escolar.',
    'Proyectan un plan personal de continuidad deportiva y vida activa para su transición egresada de enseñanza media.',
    'Asumen roles de liderazgo, organización, arbitraje y seguridad durante competencias del nivel.'
  ],
  'PEVAS OA 5'
);

agregarOAPropio(
  'IV° Medio', 2, 'Desarrollo táctico, estratégico y competencia',
  'OA 04', 'Ciencias del Ejercicio Físico y Deportivo',
  'Diseñar y aplicar diferentes sistemas de entrenamiento para mejorar su rendimiento físico y deportivo.',
  [
    'Diseñan calentamientos específicos y bloques de preparación física integrada orientados a las demandas tácticas del deporte practicado.',
    'Entrenan velocidad de reacción, agilidad, potencia y resistencia intermitente transferibles a situaciones reales de competencia.',
    'Evalúan cómo la preparación física específica mejora la eficacia técnico-táctica individual y del equipo.'
  ],
  'CEFD OA 5'
);

// Unidad 3: Creación coreográfica y patrimonio cultural (OA 07, OA 08, OA 09)
agregarOAPropio(
  'IV° Medio', 3, 'Creación coreográfica y patrimonio cultural',
  'OA 07', 'Expresión Corporal y Danza',
  'Manifestar la expresión de su corporalidad, y la de otros, desde el conocimiento de sus posibilidades físicas, motrices y expresivas.',
  [
    'Interpretan danzas patrimoniales chilenas, latinoamericanas o contemporáneas con dominio rítmico, postura escénica y expresividad.',
    'Integran a todos los miembros del grupo valorando la diversidad corporal como aporte estético a la puesta en escena.',
    'Contextualizan cultural e históricamente las manifestaciones dancísticas representadas ante la comunidad escolar.'
  ],
  'ECD OA 1'
);

agregarOAPropio(
  'IV° Medio', 3, 'Creación coreográfica y patrimonio cultural',
  'OA 08', 'Expresión Corporal y Danza',
  'Descubrir un lenguaje corporal propio, a través del movimiento, utilizando la improvisación y la creación.',
  [
    'Desarrollan procesos de investigación corporal e improvisación colectiva para construir motivos coreográficos propios.',
    'Fusionan elementos del patrimonio cultural con lenguajes expresivos juveniles o urbanos en creaciones originales.',
    'Fundamentan las decisiones expresivas, musicales y simbólicas adoptadas en su propuesta coreográfica.'
  ],
  'ECD OA 2'
);

agregarOAPropio(
  'IV° Medio', 3, 'Creación coreográfica y patrimonio cultural',
  'OA 09', 'Expresión Corporal y Danza',
  'Utilizar las leyes del movimiento y las fuerzas externas como tiempo, espacio, peso, flujo y energía, para crear a través de su corporalidad diferentes posibilidades de movimiento.',
  [
    'Estructuran coreografías completas articulando formaciones espaciales, cánones, unísonos, dinámicas de peso y contrastes temporales.',
    'Coordinan transiciones fluidas, enlaces grupales y uso expresivo de la energía corporal en función de la dramaturgia musical.',
    'Coevalúan constructivamente el montaje escénico considerando precisión rítmica, uso del espacio y proyección expresiva.'
  ],
  'ECD OA 3'
);

// Unidad 4: Promoción de la vida activa y saludable (OA 10, OA 11, OA 12, OA 13)
agregarOAPropio(
  'IV° Medio', 4, 'Promoción de la vida activa y saludable',
  'OA 10', 'Promoción de Estilos de Vida Activos y Saludables',
  'Valorar los beneficios del ejercicio físico en la salud para promover un estilo de vida activo saludable.',
  [
    'Argumentan con evidencia científica el rol protector del ejercicio regular frente a enfermedades crónicas no transmisibles y trastornos del ánimo.',
    'Evalúan críticamente sus propios hábitos de sueño, alimentación, tiempo de pantalla y movimiento diario.',
    'Lideran campañas o intervenciones activas en el colegio que motivan a cursos menores a adoptar hábitos saludables.'
  ],
  'PEVAS OA 2'
);

agregarOAPropio(
  'IV° Medio', 4, 'Promoción de la vida activa y saludable',
  'OA 11', 'Promoción de Estilos de Vida Activos y Saludables',
  'Evaluar el impacto que produce el ejercicio físico para la salud y el bienestar personal y social.',
  [
    'Analizan indicadores de bienestar físico, salud mental y cohesión social vinculados a comunidades físicamente activas.',
    'Evalúan barreras ambientales, laborales o académicas para la vida activa proponiendo soluciones realistas para la etapa post-escolar.',
    'Reflexionan sobre el impacto social y comunitario de los espacios públicos destinados al deporte y la recreación.'
  ],
  'PEVAS OA 4'
);

agregarOAPropio(
  'IV° Medio', 4, 'Promoción de la vida activa y saludable',
  'OA 12', 'Promoción de Estilos de Vida Activos y Saludables',
  'Diseñar y aplicar una variedad de acciones y estrategias, utilizando las posibilidades que ofrece la tecnología y el entorno, para adquirir un estilo de vida activo saludable.',
  [
    'Diseñan e implementan proyectos de pausas activas, circuitos urbanos o recreos deportivos aprovechando la infraestructura del entorno.',
    'Emplean recursos tecnológicos (relojes/sensores, planillas de seguimiento o apps de actividad física) para autogestionar su plan saludable.',
    'Evalúan la adherencia y resultados de las estrategias aplicadas para sostener una vida activa autónoma.'
  ],
  'PEVAS OA 6'
);

agregarOAPropio(
  'IV° Medio', 4, 'Promoción de la vida activa y saludable',
  'OA 13', 'Ciencias del Ejercicio Físico y Deportivo',
  'Analizar los efectos que provoca la actividad física, la alimentación saludable y las ayudas ergogénicas en el rendimiento físico y deportivo.',
  [
    'Analizan el aporte energético de macronutrientes, micronutrientes e hidratación antes, durante y después del esfuerzo físico.',
    'Evalúan críticamente beneficios reales, mitos y riesgos para la salud asociados a suplementos deportivos, bebidas energéticas y ayudas ergogénicas.',
    'Fundamentan decisiones éticas y saludables sobre nutrición deportiva rechazando sustancias dopantes o prácticas riesgosas.'
  ],
  'CEFD OA 4'
);

// =========================================================================
// KINDER (EDUCACIÓN PARVULARIA) — PLANES PROPIOS SEMESTRALES (2 UNIDADES)
// Reorganización institucional en 2 unidades (Primer semestre / Segundo semestre)
// con selección priorizada de OAs/OATs BCEP 2018 y focos metodológicos propios.
// =========================================================================

const { NUCLEOS_BCEP_KINDER } = require('./educacion_parvularia');

function pad2Kinder(n) {
  return String(n).padStart(2, '0');
}

function obtenerBaseKinder(catalogoNucleo, num) {
  const encontrado = (catalogoNucleo || []).find(item => Number(item.num) === Number(num));
  if (!encontrado) {
    throw new Error(`[PLAN PROPIO KINDER] No se encontró OA/OAT N° ${num} en el núcleo base.`);
  }
  return encontrado;
}

function registrarPlanPropioKinderSemestral({
  asignatura,
  descripcionPlan,
  unidades
}) {
  for (const u of unidades) {
    const nombreUnidadFinal = u.titulo.startsWith('Unidad')
      ? u.titulo
      : `Unidad ${u.numero}: ${u.titulo}`;
    for (const sel of u.objetivos) {
      const base = obtenerBaseKinder(sel.catalogo, sel.num);
      const codigo = `${sel.prefijo} ${pad2Kinder(sel.num)}`;
      const descripcionConFoco = sel.foco
        ? `${base.descripcion} [Foco institucional: ${sel.foco}]`
        : base.descripcion;
      PLANES_PROPIOS_INSTITUCIONALES.push({
        tipo_plan: 'PROPIO',
        excluir_oas_mineduc: 1,
        descripcion_plan: descripcionPlan,
        nivel: 'Kinder',
        asignatura,
        unidad: u.numero,
        semestre: u.numero === 1 ? 1 : 2,
        nombre_unidad: nombreUnidadFinal,
        eje: base.eje,
        codigo,
        categoria: 'Basal',
        descripcion: descripcionConFoco,
        origen_mineduc: `BCEP ${codigo}`,
        indicadores: base.indicadores.slice()
      });
    }
  }
}

// Selección institucional por núcleo y semestre (orden exacto del documento oficial del nivel)
const SELECCION_IA_SEM1 = [
  { num: 1, foco: 'Emociones y sentimientos — Asamblea' },
  { num: 2, foco: 'Disposición y confianza con otros — Asamblea' },
  { num: 3, foco: 'Reconocer emociones y sentimientos — Asamblea' },
  { num: 4, foco: 'Expresar emociones y sentimientos — Asamblea' },
  { num: 5, foco: 'Comunicar preferencias — Asamblea' },
  { num: 6, foco: 'Proyectos y juegos — Asamblea' }
];
const SELECCION_IA_SEM2 = [
  { num: 7, foco: 'Rasgos de su identidad — Asamblea' },
  { num: 8, foco: 'Comunicar características identitarias — Asamblea' },
  { num: 9, foco: 'Bienestar personal — Asamblea' },
  { num: 10, foco: 'Comunicar desafíos alcanzados — Asamblea' },
  { num: 12, foco: 'Anticipar acciones — Asamblea' },
  { num: 13, foco: 'Juegos sociodramáticos — Asamblea' }
];

const SELECCION_CC_SEM1 = [
  { num: 6, foco: 'Normas y acuerdos — Bienvenida cordial' },
  { num: 7, foco: 'Objetos, comportamientos y situaciones de riesgo — Bienvenida cordial' },
  { num: 1, foco: 'Juegos colaborativos — Bienvenida cordial' },
  { num: 3, foco: 'Empatía y solidaridad — Bienvenida cordial' },
  { num: 5, foco: 'Resolución de conflictos — Bienvenida cordial' }
];
const SELECCION_CC_SEM2 = [
  { num: 8, foco: 'Acciones y decisiones — Bienvenida cordial' },
  { num: 9, foco: 'Derecho a expresarse libremente — Bienvenida cordial' },
  { num: 2, foco: 'Actividades solidarias — Bienvenida cordial' },
  { num: 4, foco: 'Personas significativas de la comunidad — Bienvenida cordial' },
  { num: 10, foco: 'Prácticas de convivencia democráticas — Bienvenida cordial' },
  { num: 11, foco: 'Diversidad de las personas — Bienvenida cordial' }
];

const SELECCION_CM_SEM1 = [
  { num: 6, foco: 'Habilidades motrices finas' },
  { num: 2, foco: 'Dibujarse a sí mismo' },
  { num: 3, foco: 'Tomar conciencia de su cuerpo, ritmo cardíaco, respiración, inflar globos, lateralidad' },
  { num: 1, foco: 'Autocuidado' },
  { num: 9, foco: 'Ubicación espacial y temporal' }
];
const SELECCION_CM_SEM2 = [
  { num: 7, foco: 'Circuitos creados por ellos' },
  { num: 8, foco: 'Fuerza, resistencia y tracción' },
  { num: 4, foco: 'Posibilidades de acción, comunicarlas' },
  { num: 5, foco: 'Cómo se siente tu cuerpo' }
];

const SELECCION_LV_SEM1 = [
  { num: 4, foco: 'Transversal, de la mano con la asamblea diaria' },
  { num: 1, foco: 'Transversal, se desarrolla conversando' },
  { num: 2, foco: 'Comprensión lectora y oral' },
  { num: 5, foco: 'Mensajería, exploración de textos, lectura diaria de cuentos elegidos por ellos' },
  { num: 3, foco: 'Fonológico, juegos de palmas, rimas, trabalenguas, sonido inicial' }
];
const SELECCION_LV_SEM2 = [
  { num: 6, foco: 'Preguntas de inferencia' },
  { num: 7, foco: 'Palabras asociadas a fonemas y grafemas con palabras significativas de los niños' },
  { num: 8, foco: 'Escribir para comunicar algo, no para practicar la letra' },
  { num: 10, foco: 'Mini libro de palabras' }
];

const SELECCION_LA_SEM1 = [
  { num: 5, foco: 'Ofrecer materiales no estructurados' },
  { num: 7, foco: 'Evolución del dibujo, documentación' },
  { num: 3, foco: 'Ellos crean la música' },
  { num: 4, foco: 'Danzando con música' }
];
const SELECCION_LA_SEM2 = [
  { num: 1, foco: 'Apreciar obras de otros para dialogar, no para copiar' },
  { num: 2, foco: 'Mini galería y preguntar' },
  { num: 6, foco: 'Expresión artística integrada (incluye todo)' }
];

const SELECCION_EN_SEM1 = [
  { num: 1, foco: 'Asombro' },
  { num: 6, foco: 'Observar, clasificar, describir, plantar' },
  { num: 4, foco: 'Propiedades básicas de los objetos' },
  { num: 5, foco: 'Cambios y efectos' },
  { num: 7, foco: 'Conexión con el OA 6: documentar crecimiento, comparación de fotos de crecimiento' },
  { num: 9, foco: 'Bitácora del explorador' }
];
const SELECCION_EN_SEM2 = [
  { num: 2, foco: 'Conjeturas y predicciones (junto con el OA 10, primero hablan y después lo hacen)' },
  { num: 10, foco: 'Conjeturas en mezclas y disoluciones' },
  { num: 3, foco: 'Proyecto huerta' },
  { num: 8, foco: 'Acciones de cuidado y de ambiente sostenible' },
  { num: 11, foco: 'Ambientes saludables (nace de la reflexión del tema anterior)' },
  { num: 12, foco: 'Cierre de proyecto con documentación fotográfica' }
];

const SELECCION_ES_SEM1 = [
  { num: 1, foco: 'Vínculo, panel con fotos de la familia, qué hacen, juegos de roles' },
  { num: 7, foco: 'Importancia de las instituciones, conocer' },
  { num: 10, foco: 'Normas de protección y seguridad' },
  { num: 11, foco: 'Maquetas, recorridos, mapa' },
  { num: 9, foco: 'Transversal, estrategias de indagación' }
];
const SELECCION_ES_SEM2 = [
  { num: 2, foco: 'Diversas formas de vida, cómo viven otros niños' },
  { num: 5, foco: 'Museo en la sala, abuelos cuentan cómo era su infancia' },
  { num: 8, foco: 'Se conecta con el OA 5: elegir 3 personas y qué quisieron resolver' },
  { num: 3, foco: 'Objetos tecnológicos' },
  { num: 4, foco: 'Formular interpretaciones sobre los inventos (se conecta con el OA 3)' }
];

const SELECCION_PM_SEM1 = [
  { num: 3, foco: 'Posición de objetos respecto a un punto de referencia' },
  { num: 2, foco: 'Clasificar y seriar' },
  { num: 1, foco: 'Patrones' },
  { num: 4, foco: 'Cuantificadores, no numérico' },
  { num: 5, foco: 'Orientación temporal' },
  { num: 6, foco: 'Números hasta el 20, contar con sentido en juegos' }
];
const SELECCION_PM_SEM2 = [
  { num: 7, foco: 'Representar números' },
  { num: 8, foco: 'Resolver problemas agregando o quitando' },
  { num: 10, foco: 'Atributos de figuras 2D y 3D (va de la mano con la construcción)' },
  { num: 9, foco: 'Registrar perspectivas de lo construido (va de la mano con el OA 10)' },
  { num: 11, foco: 'Medidas no estandarizadas' }
];

function mapearSeleccionNucleo(seleccion, catalogo, prefijo) {
  return seleccion.map(s => ({ ...s, catalogo, prefijo }));
}

// 1. Identidad y Autonomía (Kinder — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'IDENTIDAD Y AUTONOMIA',
  descripcionPlan: 'Plan Propio Semestral Identidad y Autonomía (Kinder — Asamblea) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre (Asamblea)', objetivos: mapearSeleccionNucleo(SELECCION_IA_SEM1, NUCLEOS_BCEP_KINDER.IDENTIDAD_AUTONOMIA, 'OAT') },
    { numero: 2, titulo: 'Segundo semestre (Asamblea)', objetivos: mapearSeleccionNucleo(SELECCION_IA_SEM2, NUCLEOS_BCEP_KINDER.IDENTIDAD_AUTONOMIA, 'OAT') }
  ]
});

// 2. Convivencia y Ciudadanía (Kinder — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'CONVIVENCIA Y CIUDADANIA',
  descripcionPlan: 'Plan Propio Semestral Convivencia y Ciudadanía (Kinder — Bienvenida cordial) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre (Bienvenida cordial)', objetivos: mapearSeleccionNucleo(SELECCION_CC_SEM1, NUCLEOS_BCEP_KINDER.CONVIVENCIA_CIUDADANIA, 'OAT') },
    { numero: 2, titulo: 'Segundo semestre (Bienvenida cordial)', objetivos: mapearSeleccionNucleo(SELECCION_CC_SEM2, NUCLEOS_BCEP_KINDER.CONVIVENCIA_CIUDADANIA, 'OAT') }
  ]
});

// 3. Corporalidad y Movimiento (Kinder — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'CORPORALIDAD Y MOVIMIENTO',
  descripcionPlan: 'Plan Propio Semestral Corporalidad y Movimiento (Kinder) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre', objetivos: mapearSeleccionNucleo(SELECCION_CM_SEM1, NUCLEOS_BCEP_KINDER.CORPORALIDAD_MOVIMIENTO, 'OAT') },
    { numero: 2, titulo: 'Segundo semestre', objetivos: mapearSeleccionNucleo(SELECCION_CM_SEM2, NUCLEOS_BCEP_KINDER.CORPORALIDAD_MOVIMIENTO, 'OAT') }
  ]
});

// 4. Desarrollo Personal y Social agrupado (KDPYS — 2 unidades semestrales filtrables por núcleo)
registrarPlanPropioKinderSemestral({
  asignatura: 'DESARROLLO PERSONAL Y SOCIAL',
  descripcionPlan: 'Plan Propio Semestral Ámbito Desarrollo Personal y Social / KDPYS (Kinder) — Colegio Cerro Grande',
  unidades: [
    {
      numero: 1,
      titulo: 'Primer semestre (Asamblea, bienvenida cordial y conciencia corporal)',
      objetivos: [
        ...mapearSeleccionNucleo(SELECCION_IA_SEM1, NUCLEOS_BCEP_KINDER.IDENTIDAD_AUTONOMIA, 'OAT-IA'),
        ...mapearSeleccionNucleo(SELECCION_CC_SEM1, NUCLEOS_BCEP_KINDER.CONVIVENCIA_CIUDADANIA, 'OAT-CC'),
        ...mapearSeleccionNucleo(SELECCION_CM_SEM1, NUCLEOS_BCEP_KINDER.CORPORALIDAD_MOVIMIENTO, 'OAT-CM')
      ]
    },
    {
      numero: 2,
      titulo: 'Segundo semestre (Identidad, convivencia democrática y desafíos motores)',
      objetivos: [
        ...mapearSeleccionNucleo(SELECCION_IA_SEM2, NUCLEOS_BCEP_KINDER.IDENTIDAD_AUTONOMIA, 'OAT-IA'),
        ...mapearSeleccionNucleo(SELECCION_CC_SEM2, NUCLEOS_BCEP_KINDER.CONVIVENCIA_CIUDADANIA, 'OAT-CC'),
        ...mapearSeleccionNucleo(SELECCION_CM_SEM2, NUCLEOS_BCEP_KINDER.CORPORALIDAD_MOVIMIENTO, 'OAT-CM')
      ]
    }
  ]
});

// 5. Lenguaje Verbal (LV — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'LENGUAJE VERBAL',
  descripcionPlan: 'Plan Propio Semestral Lenguaje Verbal / LV (Kinder) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre', objetivos: mapearSeleccionNucleo(SELECCION_LV_SEM1, NUCLEOS_BCEP_KINDER.LENGUAJE_VERBAL, 'OA') },
    { numero: 2, titulo: 'Segundo semestre', objetivos: mapearSeleccionNucleo(SELECCION_LV_SEM2, NUCLEOS_BCEP_KINDER.LENGUAJE_VERBAL, 'OA') }
  ]
});

// 6. Lenguajes Artísticos (KLA — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'LENGUAJES ARTISTICOS',
  descripcionPlan: 'Plan Propio Semestral Lenguajes Artísticos / KLA (Kinder) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre', objetivos: mapearSeleccionNucleo(SELECCION_LA_SEM1, NUCLEOS_BCEP_KINDER.LENGUAJES_ARTISTICOS, 'OA') },
    { numero: 2, titulo: 'Segundo semestre', objetivos: mapearSeleccionNucleo(SELECCION_LA_SEM2, NUCLEOS_BCEP_KINDER.LENGUAJES_ARTISTICOS, 'OA') }
  ]
});

// 7. Exploración del Entorno Natural (Kinder — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'EXPLORACION DEL ENTORNO NATURAL',
  descripcionPlan: 'Plan Propio Semestral Exploración del Entorno Natural (Kinder) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre (Asombro y exploración sensorial)', objetivos: mapearSeleccionNucleo(SELECCION_EN_SEM1, NUCLEOS_BCEP_KINDER.ENTORNO_NATURAL, 'OA') },
    { numero: 2, titulo: 'Segundo semestre (Indagación profunda y acción)', objetivos: mapearSeleccionNucleo(SELECCION_EN_SEM2, NUCLEOS_BCEP_KINDER.ENTORNO_NATURAL, 'OA') }
  ]
});

// 8. Comprensión del Entorno Sociocultural (Kinder — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'COMPRENSION DEL ENTORNO SOCIOCULTURAL',
  descripcionPlan: 'Plan Propio Semestral Comprensión del Entorno Sociocultural (Kinder) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre', objetivos: mapearSeleccionNucleo(SELECCION_ES_SEM1, NUCLEOS_BCEP_KINDER.ENTORNO_SOCIOCULTURAL, 'OA') },
    { numero: 2, titulo: 'Segundo semestre', objetivos: mapearSeleccionNucleo(SELECCION_ES_SEM2, NUCLEOS_BCEP_KINDER.ENTORNO_SOCIOCULTURAL, 'OA') }
  ]
});

// 9. Exploración del Entorno Natural y Sociocultural agrupado (KEDEN — 2 unidades semestrales filtrables por núcleo)
registrarPlanPropioKinderSemestral({
  asignatura: 'EXPLORACION DEL ENTORNO NATURAL Y SOCIOCULTURAL',
  descripcionPlan: 'Plan Propio Semestral Exploración del Entorno Natural y Sociocultural / KEDEN (Kinder) — Colegio Cerro Grande',
  unidades: [
    {
      numero: 1,
      titulo: 'Primer semestre (Asombro, exploración sensorial y entorno cercano)',
      objetivos: [
        ...mapearSeleccionNucleo(SELECCION_EN_SEM1, NUCLEOS_BCEP_KINDER.ENTORNO_NATURAL, 'OA-EN'),
        ...mapearSeleccionNucleo(SELECCION_ES_SEM1, NUCLEOS_BCEP_KINDER.ENTORNO_SOCIOCULTURAL, 'OA-ES')
      ]
    },
    {
      numero: 2,
      titulo: 'Segundo semestre (Indagación profunda, acción, memoria e inventos)',
      objetivos: [
        ...mapearSeleccionNucleo(SELECCION_EN_SEM2, NUCLEOS_BCEP_KINDER.ENTORNO_NATURAL, 'OA-EN'),
        ...mapearSeleccionNucleo(SELECCION_ES_SEM2, NUCLEOS_BCEP_KINDER.ENTORNO_SOCIOCULTURAL, 'OA-ES')
      ]
    }
  ]
});

// 10. Pensamiento Matemático (KPM — 2 unidades semestrales)
registrarPlanPropioKinderSemestral({
  asignatura: 'PENSAMIENTO MATEMATICO',
  descripcionPlan: 'Plan Propio Semestral Pensamiento Matemático / KPM (Kinder) — Colegio Cerro Grande',
  unidades: [
    { numero: 1, titulo: 'Primer semestre (Explorar, clasificar y ubícate)', objetivos: mapearSeleccionNucleo(SELECCION_PM_SEM1, NUCLEOS_BCEP_KINDER.PENSAMIENTO_MATEMATICO, 'OA') },
    { numero: 2, titulo: 'Segundo semestre (Representar, medir, resolver, comunicar)', objetivos: mapearSeleccionNucleo(SELECCION_PM_SEM2, NUCLEOS_BCEP_KINDER.PENSAMIENTO_MATEMATICO, 'OA') }
  ]
});

module.exports = {
  PLANES_PROPIOS_INSTITUCIONALES
};
