/**
 * Catálogo Curricular Oficial MINEDUC — Orientación (1° Básico a II° Medio)
 * - 1° a 3° Básico: 8 OAs oficiales por nivel (OA 01 a OA 08 — Decreto 439/2012)
 * - 4° a 6° Básico: 9 OAs oficiales por nivel (OA 01 a OA 09 — Decreto 439/2012)
 * - 7° Básico a II° Medio: 10 OAs oficiales por nivel (OA 01 a OA 10 — Decretos 614/2013 y 369/2015)
 * Nota MINEDUC: En la Actualización de la Priorización Curricular, Orientación
 * no recorta OAs; todos se consideran integrales/Basales para el desarrollo socioemocional.
 */

const oas = [];

function registrarPlan(nivel, asignatura, mapaOAs, unidades) {
    const usados = new Set();
    for (const [numUnidad, nombreUnidad, asignaciones] of unidades) {
        for (const [codigo, indicadores] of asignaciones) {
            const def = mapaOAs[codigo];
            if (!def) {
                throw new Error(`[Curriculo] OA no definido: ${asignatura} ${nivel} ${codigo}`);
            }
            usados.add(codigo);
            oas.push({
                nivel,
                asignatura,
                unidad: numUnidad,
                nombre_unidad: nombreUnidad,
                eje: def.eje,
                codigo,
                categoria: def.categoria,
                descripcion: def.descripcion,
                indicadores
            });
        }
    }
    for (const cod of Object.keys(mapaOAs)) {
        if (!usados.has(cod)) {
            throw new Error(`[Curriculo] OA oficial sin unidad asignada: ${asignatura} ${nivel} ${cod}`);
        }
    }
}

const ORI = 'ORIENTACION';
const EJE_CP = 'Crecimiento Personal';
const EJE_BA = 'Bienestar y Autocuidado';
const EJE_RI = 'Relaciones Interpersonales';
const EJE_PP = 'Participación y Pertenencia';
const EJE_TE = 'Trabajo Escolar';
const EJE_PPD = 'Pertenencia y Participación Democrática';
const EJE_GPA = 'Gestión y Proyección del Aprendizaje';

// --- 1° BÁSICO (OR01: 8 OAs oficiales) ---
registrarPlan('1° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Observar, describir y valorar sus características personales, sus habilidades e intereses.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar emociones experimentadas por ellos y por los demás (por ejemplo, pena, rabia, miedo, alegría) y distinguir diversas formas de expresarlas.' },
    'OA 03': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Observar, describir y valorar las expresiones de afecto y cariño, que dan y reciben, en los ámbitos familiar, escolar y social (por ejemplo, compartir tiempo, escuchar a los demás, dar y recibir ayuda).' },
    'OA 04': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar y practicar, en forma guiada, conductas protectoras y de autocuidado en relación a: rutinas de higiene; actividades de descanso, recreación y actividad física; hábitos de alimentación; cuidado personal y límites de privacidad; resguardo en la entrega de información personal.' },
    'OA 05': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Manifestar actitudes de solidaridad y respeto, que favorezcan la convivencia, como: utilizar formas de buen trato (por ejemplo, saludar, despedirse, pedir por favor); actuar en forma respetuosa (por ejemplo, escuchar, respetar turnos, rutinas y pertenencias); compartir con los pares (por ejemplo, jugar juntos, prestarse útiles, ayudar al que lo necesita).' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Identificar conflictos que surgen entre pares y practicar formas de solucionarlos como escuchar al otro, ponerse en su lugar, buscar un acuerdo, reconciliarse.' },
    'OA 07': { eje: EJE_PP, categoria: 'Basal', descripcion: 'Reconocer, describir y valorar sus grupos de pertenencia (familia, curso, pares), las personas que los componen y sus características, y participar activamente en ellos (por ejemplo, ayudando en el orden de la casa y sala de clases).' },
    'OA 08': { eje: EJE_TE, categoria: 'Basal', descripcion: 'Practicar hábitos y actitudes que favorezcan el proceso de aprendizaje, como: traer y cuidar los útiles escolares; mantener el orden de la sala de clases y materiales; identificar los nuevos aprendizajes adquiridos para incentivar la motivación.' }
}, [
    [1, 'Unidad 1: Conociéndome, valorando mis emociones y mis hábitos escolares iniciales', [
        ['OA 01', [
            'Nombran características personales, gustos y actividades en las que se sienten hábiles.',
            'Describen rasgos físicos, preferencias e intereses cotidianos que los distinguen dentro de su entorno escolar.',
            'Expresan valoración positiva por sus propias habilidades durante conversaciones guiadas en el aula.'
        ]],
        ['OA 02', [
            'Reconocen alegría, pena, rabia y miedo en sí mismos y en otros, distinguiendo formas respetuosas de expresarlas.',
            'Identifican gestos faciales y posturas corporales asociadas a distintas emociones experimentadas por sus compañeros.',
            'Practican maneras adecuadas de manifestar sus sentimientos sin dañar a los demás ni a sí mismos.'
        ]],
        ['OA 08', [
            'Cuidan sus útiles escolares, mantienen su puesto ordenado y comentan qué cosas nuevas han aprendido.',
            'Traen diariamente sus materiales escolares ordenados aplicando hábitos básicos de organización personal.',
            'Reconocen aprendizajes nuevos alcanzados en clases fortaleciendo su disposición y motivación por aprender.'
        ]]
    ]],
    [2, 'Unidad 2: Afecto familiar y escolar, hábitos saludables y autocuidado guiado', [
        ['OA 03', [
            'Describen gestos cotidianos de cariño, escucha y ayuda mutua en su familia y en su curso.',
            'Observan y valoran demostraciones de afecto recibidas y entregadas en sus espacios familiares y sociales cercanos.',
            'Reconocen la importancia de compartir tiempo y escuchar atentamente a los demás como expresión de cuidado afectivo.'
        ]],
        ['OA 04', [
            'Practican con guía docente lavado de manos, alimentación saludable, descanso y resguardo de datos personales ante desconocidos.',
            'Identifican conductas protectoras de higiene diaria, actividad física y recreación segura bajo orientación del profesor.',
            'Reconocen límites de privacidad corporal e informativa resguardando sus datos personales frente a personas desconocidas.'
        ]]
    ]],
    [3, 'Unidad 3: Buen trato, respeto y solución pacífica de desacuerdos entre compañeros', [
        ['OA 05', [
            'Saludan, piden por favor, dan las gracias, respetan turnos de palabra y comparten juegos y materiales.',
            'Manifiestan actitudes de convivencia respetuosa cuidando las pertenencias de sus pares y las rutinas del aula.',
            'Integran a sus compañeros en actividades recreativas y escolares demostrando solidaridad cotidiana.'
        ]],
        ['OA 06', [
            'Reconocen desacuerdos simples en el recreo o sala y practican escuchar al compañero, pedir disculpas y acordar soluciones.',
            'Identifican situaciones conflictivas habituales entre pares describiendo qué originó el desacuerdo.',
            'Practican con apoyo docente ponerse en el lugar del otro para alcanzar acuerdos pacíficos y reconciliarse.'
        ]]
    ]],
    [4, 'Unidad 4: Mi familia y mi curso: pertenencia, colaboración y motivación por aprender', [
        ['OA 05', [
            'Colaboran solidariamente con compañeros que requieren apoyo en actividades cotidianas.',
            'Utilizan formas constantes de buen trato en el trabajo grupal escuchando las ideas de sus pares con respeto.',
            'Comparten útiles y espacios comunes favoreciendo una convivencia respetuosa al cierre del año escolar.'
        ]],
        ['OA 07', [
            'Describen a los integrantes de su familia y de su curso valorando su aporte y cooperando en el orden común.',
            'Identifican características propias de sus grupos de pertenencia reconociendo el vínculo afectivo que los une.',
            'Participan activamente en tareas simples de cuidado y orden de la sala de clases y del hogar.'
        ]],
        ['OA 08', [
            'Reconocen sus avances anuales en el aprendizaje escolar manteniendo orden y cuidado de los materiales del aula.',
            'Practican rutinas constantes de ordenamiento de mobiliario y útiles al finalizar cada jornada de clases.',
            'Identifican logros personales obtenidos durante el año demostrando entusiasmo frente a nuevos desafíos escolares.'
        ]]
    ]]
]);

// --- 2° BÁSICO (OR02: 8 OAs oficiales) ---
registrarPlan('2° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Observar, describir y valorar sus características personales, sus habilidades e intereses.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar emociones experimentadas por ellos y por los demás (por ejemplo, pena, rabia, miedo, alegría) y distinguir diversas formas de expresarlas.' },
    'OA 03': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Observar, describir y valorar las expresiones de afecto y cariño, que dan y reciben, en los ámbitos familiar, escolar y social (por ejemplo, compartir tiempo, escuchar a los demás, dar y recibir ayuda).' },
    'OA 04': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar y practicar, en forma guiada, conductas protectoras y de autocuidado en relación a: rutinas de higiene; actividades de descanso, recreación y actividad física; hábitos de alimentación; cuidado personal y límites de privacidad; resguardo en la entrega de información personal.' },
    'OA 05': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Manifestar actitudes de solidaridad y respeto, que favorezcan la convivencia, como: utilizar formas de buen trato (por ejemplo, saludar, despedirse, pedir por favor); actuar en forma respetuosa (por ejemplo, escuchar, respetar turnos, rutinas y pertenencias); compartir con los pares (por ejemplo, jugar juntos, prestarse útiles, ayudar al que lo necesita).' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Identificar conflictos que surgen entre pares y practicar formas de solucionarlos como escuchar al otro, ponerse en su lugar, buscar un acuerdo, reconciliarse.' },
    'OA 07': { eje: EJE_PP, categoria: 'Basal', descripcion: 'Reconocer, describir y valorar sus grupos de pertenencia (familia, curso, pares), las personas que los componen y sus características, y participar activamente en ellos (por ejemplo, ayudando en el orden de la casa y sala de clases).' },
    'OA 08': { eje: EJE_TE, categoria: 'Basal', descripcion: 'Practicar hábitos y actitudes que favorezcan el proceso de aprendizaje, como: traer y cuidar los útiles escolares; mantener el orden de la sala de clases y materiales; identificar los nuevos aprendizajes adquiridos para incentivar la motivación.' }
}, [
    [1, 'Unidad 1: Mis habilidades, expresión emocional y organización para aprender', [
        ['OA 01', [
            'Describen sus intereses personales y talentos valorando también las cualidades distintas de sus compañeros.',
            'Observan y nombran destrezas artísticas, motrices o académicas propias que fortalecen su autoestima escolar.',
            'Manifiestan aprecio por sus características personales reconociendo lo que disfrutan hacer en distintos ámbitos.'
        ]],
        ['OA 02', [
            'Distinguen reacciones impulsivas de formas constructivas de expresar rabia, frustración, miedo o alegría.',
            'Identifican emociones experimentadas por sí mismos y por otros en relatos o situaciones reales del curso.',
            'Seleccionan modos respetuosos de comunicar sus estados emocionales favoreciendo el bienestar integral en el aula.'
        ]],
        ['OA 08', [
            'Organizan su mochila y materiales diariamente e identifican logros que fortalecen su motivación escolar.',
            'Cuidan cuadernos, textos y útiles personales manteniéndolos disponibles para el desarrollo de las actividades.',
            'Describen nuevos conocimientos y destrezas adquiridas reflexionando sobre cómo los lograron.'
        ]]
    ]],
    [2, 'Unidad 2: Vínculos de afecto y prácticas guiadas de bienestar y autocuidado', [
        ['OA 03', [
            'Valoran acciones concretas de cuidado, escucha y afecto que reciben y brindan en su familia y escuela.',
            'Describen formas cotidianas de expresar cariño y gratitud hacia sus seres significativos en el ámbito familiar y social.',
            'Reconocen cómo dar y recibir ayuda fortalece los lazos de confianza dentro del curso.'
        ]],
        ['OA 04', [
            'Aplican rutinas de higiene diaria, recreación saludable, límites de privacidad personal y acudida a adultos de confianza.',
            'Identifican y practican de modo guiado conductas de autocuidado vinculadas a alimentación equilibrada y descanso.',
            'Distinguen información personal que debe resguardarse evitando compartir datos privados con personas ajenas.'
        ]]
    ]],
    [3, 'Unidad 3: Convivencia solidaria, empatía inicial y reconciliación en conflictos', [
        ['OA 05', [
            'Practican normas de cortesía, cuidado de pertenencias ajenas e integración de todos en juegos de patio.',
            'Manifiestan actitudes solidarias prestando ayuda oportuna a compañeros que enfrentan dificultades en tareas o juegos.',
            'Respetan turnos de participación, reglas comunes y acuerdos de convivencia respetuosa en la sala de clases.'
        ]],
        ['OA 06', [
            'Aplican pasos guiados de diálogo, empatía y reconciliación frente a conflictos cotidianos entre pares.',
            'Identifican causas frecuentes de desacuerdos escolares diferenciando acciones que agravan o resuelven el problema.',
            'Escuchan la versión de sus compañeros poniéndose en su lugar antes de proponer una solución compartida.'
        ]]
    ]],
    [4, 'Unidad 4: Participación activa en mis grupos de pertenencia y cierre formativo', [
        ['OA 05', [
            'Demuestran actitudes de cooperación y solidaridad en proyectos grupales de cierre de año.',
            'Emplean lenguaje de buen trato al coordinarse con pares en actividades colectivas del curso.',
            'Valoran la colaboración mutua respetando ritmos y pertenencias durante las dinámicas grupales.'
        ]],
        ['OA 07', [
            'Asumen encargos semanales en la sala de clases y describen cómo colaboran en su hogar y curso.',
            'Reconocen características distintivas de su familia, curso y grupo de amigos valorando su sentido de pertenencia.',
            'Participan con entusiasmo en actividades comunitarias del aula contribuyendo al bienestar común.'
        ]],
        ['OA 08', [
            'Evalúan sus hábitos de orden, responsabilidad con útiles y aprendizajes logrados en el nivel.',
            'Mantienen ordenados los espacios de trabajo grupal cuidando los materiales compartidos de la sala.',
            'Reconocen los principales aprendizajes alcanzados durante segundo básico proyectando interés por seguir aprendiendo.'
        ]]
    ]]
]);

// --- 3° BÁSICO (OR03: 8 OAs oficiales) ---
registrarPlan('3° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Observar, describir y valorar sus características, habilidades y fortalezas (en lo familiar, afectivo, académico y social, entre otros) y proponerse acciones concretas para los aspectos que requiera superar.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar y aceptar sus propias emociones y las de los demás, y practicar estrategias personales de manejo emocional (por ejemplo, esperar un tiempo, escuchar al otro y considerar su impacto en los demás).' },
    'OA 03': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Reconocer y valorar la afectividad y los vínculos familiares como expresión de cariño, respeto mutuo y cuidado de la vida.' },
    'OA 04': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar y practicar en forma autónoma conductas protectoras y de autocuidado en relación a: rutinas de higiene; actividades de descanso, recreación y actividad física; hábitos de alimentación; cuidado personal y privacidad; resguardo de información personal; prevención ante situaciones de riesgo o sustancias nocivas.' },
    'OA 05': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Manifestar actitudes de solidaridad y respeto, que favorezcan la convivencia, como: actuar en forma empática (poniéndose en el lugar del otro); utilizar un buen trato (por ejemplo, saludar, despedirse, pedir por favor); evitar y rechazar toda forma de maltrato y discriminación, ya sea por etnia, género, religión, nacionalidad, etc.; respetar el derecho de todos a expresar opiniones y ser diferente; prestar ayuda especialmente a quien lo necesite; respetar el ambiente de aprendizaje.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Resolver conflictos entre pares en forma guiada, y aplicar estrategias diversas de resolución de problemas, tales como escuchar, describir los sentimientos del otro y buscar un acuerdo que satisfaga a ambas partes.' },
    'OA 07': { eje: EJE_PP, categoria: 'Basal', descripcion: 'Participar en forma guiada en la comunidad escolar y en la organización del curso: proponiendo y aceptando iniciativas, y asumiendo responsabilidades; respetando los derechos de los demás en la distribución de roles y responsabilidades.' },
    'OA 08': { eje: EJE_TE, categoria: 'Basal', descripcion: 'Manifestar hábitos y actitudes de esfuerzo e interés que favorezcan el aprendizaje, como: asistir puntualmente a clases y cumplir a tiempo con los trabajos pedidos; organizar su tiempo y sus útiles; respetar el estudio y el trabajo de otros; evitar el plagio y la copia; preguntar y buscar información sobre temas de su interés; desarrollar actividades en relación a sus propios intereses.' }
}, [
    [1, 'Unidad 1: Fortalezas personales, autorregulación emocional y hábitos de estudio', [
        ['OA 01', [
            'Reconocen sus fortalezas familiares, sociales y escolares y se proponen una meta concreta de superación personal.',
            'Observan y valoran sus habilidades en distintos ámbitos describiendo aspectos específicos que desean mejorar.',
            'Formulan acciones realizables a corto plazo para superar dificultades identificadas en su desempeño cotidiano.'
        ]],
        ['OA 02', [
            'Aplican estrategias simples de calma (respirar, hacer una pausa, escuchar) considerando el impacto de sus reacciones en otros.',
            'Aceptan sus propias emociones y las de sus compañeros sin descalificar lo que cada uno siente.',
            'Practican estrategias personales de manejo emocional en situaciones de tensión escolar.'
        ]],
        ['OA 08', [
            'Cumplen plazos escolares, organizan su tiempo y útiles, evitan la copia y respetan el ambiente de estudio.',
            'Asisten puntualmente a clases y mantienen ordenados sus materiales para favorecer su trabajo escolar.',
            'Desarrollan actividades de indagación sobre temas de su interés respetando el esfuerzo y producción de otros.'
        ]]
    ]],
    [2, 'Unidad 2: Vínculos afectivos respetuosos y autonomía inicial en el autocuidado', [
        ['OA 03', [
            'Valoran los vínculos de afecto, cuidado y respeto dentro de la familia y la comunidad cercana.',
            'Reconocen en la afectividad familiar una base fundamental para el respeto mutuo y el cuidado de la vida.',
            'Describen actitudes concretas que fortalecen la confianza y el cariño en sus relaciones significativas.'
        ]],
        ['OA 04', [
            'Practican hábitos autónomos de higiene, descanso, alimentación, privacidad de datos y comunicación oportuna con adultos confiables.',
            'Identifican de manera autónoma conductas de autocuidado orientadas a prevenir situaciones de riesgo o exposición a sustancias nocivas.',
            'Resguardan su privacidad personal y el manejo responsable de información propia en entornos presenciales y digitales.'
        ]]
    ]],
    [3, 'Unidad 3: Empatía, inclusión sin discriminación y acuerdos frente a conflictos', [
        ['OA 05', [
            'Actúan con empatía y buen trato rechazando burlas, exclusiones o discriminaciones por origen, género o creencias.',
            'Manifiestan solidaridad prestando apoyo específico a compañeros que lo requieren en actividades académicas o recreativas.',
            'Respetan el derecho de todos a expresar opiniones diversas y ser diferentes promoviendo una convivencia respetuosa.'
        ]],
        ['OA 06', [
            'Resuelven conflictos con mediación docente escuchando, reconociendo emociones del otro y acordando soluciones justas.',
            'Describen los sentimientos y necesidades de las partes involucradas frente a un desacuerdo escolar.',
            'Aplican diversas estrategias de resolución de problemas buscando acuerdos satisfactorios para ambos compañeros.'
        ]]
    ]],
    [4, 'Unidad 4: Organización democrática del curso, responsabilidades y esfuerzo académico', [
        ['OA 05', [
            'Respetan opiniones diversas y contribuyen a mantener un clima de aula acogedor para el aprendizaje.',
            'Evitan actitudes de maltrato verbal o exclusión cuidando activamente el ambiente de aprendizaje compartido.',
            'Practican diariamente formas de buen trato y escucha empática durante los debates y trabajos grupales.'
        ]],
        ['OA 07', [
            'Proponen iniciativas para el curso y cumplen encargos distribuidos equitativamente respetando derechos de todos.',
            'Participan en la organización guiada de actividades comunitarias aceptando iniciativas constructivas de sus pares.',
            'Asumen con responsabilidad los roles asignados en el curso resguardando la equidad en la distribución de tareas.'
        ]],
        ['OA 08', [
            'Formulan preguntas, indagan temas de interés y evalúan su constancia y honestidad en los trabajos escolares.',
            'Organizan su tiempo de estudio evitando el plagio y demostrando perseverancia frente a tareas desafiantes.',
            'Buscan información pertinente sobre temas de motivación personal compartiendo sus hallazgos con respeto.'
        ]]
    ]]
]);

// --- 4° BÁSICO (OR04: 9 OAs oficiales) ---
registrarPlan('4° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Observar, describir y valorar sus características, habilidades y fortalezas (en lo familiar, afectivo, académico y social, entre otros) y proponerse acciones concretas para los aspectos que requiera superar.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar y aceptar sus propias emociones y las de los demás, y practicar estrategias personales de manejo emocional (por ejemplo, esperar un tiempo, escuchar al otro y considerar su impacto en los demás).' },
    'OA 03': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Reconocer y valorar la afectividad y los vínculos familiares como expresión de cariño, compromiso y respeto mutuo.' },
    'OA 04': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Reconocer y valorar el proceso de crecimiento y desarrollo afectivo y físico propio de su etapa evolutiva, respetando los diferentes ritmos de desarrollo entre sus pares.' },
    'OA 05': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Identificar y practicar en forma autónoma conductas protectoras y de autocuidado en relación a: rutinas de higiene; actividades de descanso, recreación y actividad física; hábitos de alimentación; cuidado personal y límites de privacidad; resguardo en la entrega de información personal; prevención ante situaciones de riesgo o sustancias nocivas.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Manifestar actitudes de solidaridad y respeto, que favorezcan la convivencia, como: actuar en forma empática (poniéndose en el lugar del otro); utilizar un buen trato (por ejemplo, saludar, despedirse, pedir por favor); evitar y rechazar toda forma de maltrato y discriminación, ya sea por etnia, género, religión, nacionalidad, etc.; respetar el derecho de todos a expresar opiniones y pensar diferente; prestar ayuda especialmente a quien lo necesite; respetar el ambiente de aprendizaje.' },
    'OA 07': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Resolver conflictos entre pares en forma guiada, y aplicar estrategias diversas de resolución de problemas, tales como escuchar, describir los sentimientos del otro y buscar un acuerdo que satisfaga a ambas partes.' },
    'OA 08': { eje: EJE_PP, categoria: 'Basal', descripcion: 'Participar en forma guiada en la comunidad escolar y en la organización del curso: proponiendo y aceptando iniciativas, y asumiendo responsabilidades; estableciendo acuerdos a través del diálogo y de la toma de decisiones democrática; respetando los derechos de los demás en la distribución de roles y responsabilidades.' },
    'OA 09': { eje: EJE_TE, categoria: 'Basal', descripcion: 'Manifestar hábitos y actitudes de esfuerzo e interés que favorezcan el aprendizaje, como: asistir puntualmente a clases y cumplir a tiempo con los trabajos pedidos; organizar su tiempo y sus útiles; respetar el estudio y el trabajo de otros; evitar el plagio y la copia; preguntar y buscar información sobre temas de su interés; desarrollar actividades en relación a sus propios intereses.' }
}, [
    [1, 'Unidad 1: Autovaloración, regulación emocional y responsabilidad en el aprendizaje', [
        ['OA 01', [
            'Evalúan sus fortalezas personales y diseñan acciones concretas para superar dificultades académicas o relacionales.',
            'Describen con objetividad sus habilidades familiares, afectivas y sociales reconociendo avances respecto de años anteriores.',
            'Monitorean el cumplimiento de las acciones personales que se propusieron para mejorar áreas desafiantes.'
        ]],
        ['OA 02', [
            'Regulan la expresión de sus emociones escuchando activamente y anticipando consecuencias en la convivencia.',
            'Identifican y aceptan emociones propias y ajenas validando la diversidad de reacciones ante una misma situación.',
            'Utilizan estrategias personales de autorregulación emocional antes de responder en momentos de conflicto.'
        ]],
        ['OA 09', [
            'Planifican horarios de estudio, entregan trabajos puntualmente y actúan con honestidad académica evitando la copia.',
            'Asisten puntualmente, organizan sus útiles y cuidan el silencio o concentración durante el trabajo escolar.',
            'Respetan las producciones intelectuales de sus compañeros rechazando cualquier forma de plagio.'
        ]]
    ]],
    [2, 'Unidad 2: Crecimiento, respeto por los ritmos de desarrollo y conductas de autocuidado', [
        ['OA 03', [
            'Reconocen la importancia del afecto, el respeto y la confianza en los vínculos familiares y cercanos.',
            'Valoran el compromiso y el cuidado mutuo como pilares de la afectividad en la familia y la comunidad escolar.',
            'Identifican expresiones saludables de cariño que promueven la seguridad emocional y el respeto recíproco.'
        ]],
        ['OA 04', [
            'Comprenden cambios físicos y socioafectivos iniciales de su crecimiento respetando los distintos ritmos entre pares.',
            'Valoran su propio proceso de desarrollo físico y afectivo evitando comentarios descalificadores hacia el cuerpo de otros.',
            'Reconocen que cada estudiante atraviesa la etapa evolutiva a un ritmo particular que merece respeto y consideración.'
        ]],
        ['OA 05', [
            'Practican autocuidado autónomo en higiene, nutrición, privacidad digital y acudida a redes familiares y escolares de apoyo.',
            'Implementan conductas de autocuidado en actividad física, recreación saludable y descanso adecuado para su bienestar integral.',
            'Identifican conductas protectoras frente a riesgos cotidianos y sustancias nocivas manteniendo límites claros de privacidad.'
        ]]
    ]],
    [3, 'Unidad 3: Convivencia inclusiva, buen trato y mediación guiada de conflictos', [
        ['OA 06', [
            'Promueven la inclusión, la empatía y el rechazo activo a burlas, estereotipos o cualquier tipo de discriminación.',
            'Actúan solidariamente ayudando a compañeros vulnerables o que atraviesan dificultades en la convivencia escolar.',
            'Respetan el derecho de todos a pensar diferente utilizando sistemáticamente formas de buen trato.'
        ]],
        ['OA 07', [
            'Utilizan pasos de escucha empática, expresión de sentimientos y negociación para alcanzar acuerdos equitativos.',
            'Resuelven desacuerdos entre pares en forma guiada describiendo con respeto cómo les afectó la situación.',
            'Evalúan distintas alternativas de solución hasta consensuar un acuerdo que satisfaga a ambas partes.'
        ]]
    ]],
    [4, 'Unidad 4: Acuerdos democráticos en el curso, ciudadanía escolar y proyección de intereses', [
        ['OA 06', [
            'Cuidan el clima de respeto y solidaridad en actividades colaborativas del curso.',
            'Defienden un ambiente de aprendizaje libre de maltrato respetando normas acordadas colectivamente.',
            'Fomentan la integración respetuosa de compañeros con opiniones o características culturales diversas.'
        ]],
        ['OA 08', [
            'Toman decisiones de curso mediante diálogo y votación democrática cumpliendo con responsabilidad los cargos asumidos.',
            'Proponen y acogen iniciativas para mejorar la vida comunitaria del curso respetando los derechos de cada integrante.',
            'Participan en la distribución equitativa de roles y responsabilidades evaluando colectivamente los acuerdos logrados.'
        ]],
        ['OA 09', [
            'Investigan y comparten temas de su interés personal demostrando perseverancia y autonomía escolar.',
            'Formulan preguntas pertinentes en clases y buscan información confiable para profundizar áreas de interés propio.',
            'Sostienen hábitos constantes de esfuerzo, puntualidad y organización personal hasta el término del año.'
        ]]
    ]]
]);

// --- 5° BÁSICO (OR05: 9 OAs oficiales) ---
registrarPlan('5° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Demostrar una valoración positiva de sí mismo reconociendo habilidades, fortalezas y aspectos que requiera superar.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Distinguir y describir emociones y reconocer y practicar formas apropiadas de expresarlas, considerando el posible impacto en sí mismo y en otros.' },
    'OA 03': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Reconocer y valorar el proceso de desarrollo afectivo y físico que viven en la pubertad, apreciando la importancia del respeto, la confianza y el cuidado mutuo en sus vínculos.' },
    'OA 04': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Practicar en forma autónoma conductas protectoras y de autocuidado, como: mantener una comunicación efectiva con la familia o adulto de su confianza; resguardar la privacidad evitando exponer información personal en redes sociales; seleccionar fuentes de información confiables; realizar un uso seguro y responsable de entornos digitales.' },
    'OA 05': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Reconocer y describir causas y consecuencias del consumo de sustancias nocivas (por ejemplo, tabaco y alcohol), identificar factores que lo previenen y proponer estrategias para enfrentarlo, como mantener hábitos de vida saludable y aprender a manejar el estrés.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Manifestar actitudes de solidaridad y respeto, que favorezcan la convivencia, como: actuar en forma empática (poniéndose en el lugar del otro); utilizar un buen trato (por ejemplo, saludar, despedirse, pedir por favor); evitar y rechazar toda forma de violencia y discriminación, ya sea por etnia, género, religión, nacionalidad, etc.; respetar el derecho de todos a expresar opiniones y ser diferente; prestar ayuda especialmente a quien lo necesite; respetar el ambiente de aprendizaje.' },
    'OA 07': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Resolver conflictos de convivencia en forma autónoma, seleccionando y aplicando diversas estrategias de resolución de problemas.' },
    'OA 08': { eje: EJE_PP, categoria: 'Basal', descripcion: 'Participar activa y colaborativamente en la comunidad escolar y en la organización del curso: planificando y evaluando actividades encaminadas a un objetivo; organizándose para resolver problemas cotidianos de la comunidad; asumiendo y cumpliendo responsabilidades; participando en las elecciones de curso y aceptando los resultados; respetando los derechos de los demás, sin discriminar en la distribución de roles y responsabilidades; estableciendo acuerdos a través del diálogo y la toma de decisiones democráticas.' },
    'OA 09': { eje: EJE_TE, categoria: 'Basal', descripcion: 'Practicar en forma autónoma y perseverante, hábitos y actitudes orientadas a favorecer el aprendizaje y a desarrollar sus intereses, tales como: establecer metas de aprendizaje; estudiar con anticipación, organizando su tiempo; trabajar en forma colaborativa; respetar el estudio y el trabajo de otros; evitar el plagio y la copia; preguntar y buscar información sobre temas de su interés.' }
}, [
    [1, 'Unidad 1: Autoestima, expresión emocional y organización autónoma del estudio', [
        ['OA 01', [
            'Reconocen con valoración positiva sus capacidades personales e identifican desafíos concretos de crecimiento.',
            'Demuestran aprecio equilibrado por sus habilidades y fortalezas evitando descalificaciones hacia sí mismos.',
            'Asumen con actitud constructiva aquellos aspectos personales que requieren superación progresiva.'
        ]],
        ['OA 02', [
            'Describen matices emocionales y practican comunicación asertiva evaluando sus efectos en sí mismos y en sus pares.',
            'Distinguen emociones complejas en experiencias cotidianas diferenciando modos apropiados e inapropiados de expresarlas.',
            'Consideran anticipadamente el impacto relacional de sus palabras y gestos sobre el bienestar de los demás.'
        ]],
        ['OA 09', [
            'Establecen metas trimestrales/semestrales de aprendizaje y planifican su estudio con anticipación evitando el plagio.',
            'Practican de forma autónoma y perseverante hábitos de estudio organizados para cumplir con sus objetivos académicos.',
            'Trabajan colaborativamente respetando el esfuerzo ajeno y profundizando temas de su propio interés.'
        ]]
    ]],
    [2, 'Unidad 2: Desarrollo en la pubertad, ciudadanía digital segura y prevención en salud', [
        ['OA 03', [
            'Comprenden cambios propios de la pubertad valorando el respeto a sí mismos y a sus compañeros.',
            'Reconocen el proceso de desarrollo físico y afectivo puberal apreciando la confianza y el cuidado mutuo en sus vínculos.',
            'Expresan dudas e inquietudes sobre su etapa evolutiva con respeto hacia la diversidad de ritmos entre pares.'
        ]],
        ['OA 04', [
            'Resguardan su privacidad en entornos digitales, acuden a fuentes confiables y mantienen diálogo con adultos de confianza.',
            'Practican conductas de autocuidado en internet evitando exponer datos personales o imágenes en redes sociales.',
            'Seleccionan información verificada y realizan un uso seguro y responsable de las plataformas digitales escolares.'
        ]],
        ['OA 05', [
            'Identifican riesgos del tabaco y alcohol reconociendo factores protectores como el deporte, pasatiempos y manejo del estrés.',
            'Describen causas y consecuencias físicas y sociales del consumo de sustancias nocivas en la preadolescencia.',
            'Proponen estrategias saludables concretas para enfrentar presiones de consumo y cuidar su bienestar integral.'
        ]]
    ]],
    [3, 'Unidad 3: Convivencia empática, rechazo al acoso escolar y resolución autónoma de conflictos', [
        ['OA 06', [
            'Promueven el buen trato, la inclusión y el rechazo activo al acoso presencial o digital y a toda discriminación.',
            'Actúan con empatía poniéndose en el lugar del otro y prestando ayuda oportuna a quien enfrenta dificultades.',
            'Respetan el derecho a la diversidad de opiniones, creencias, género o nacionalidad cuidando el ambiente de aprendizaje.'
        ]],
        ['OA 07', [
            'Seleccionan autónomamente estrategias de diálogo, negociación o solicitud de mediación para resolver conflictos entre pares.',
            'Analizan problemas de convivencia cotidianos identificando intereses y necesidades de las personas involucradas.',
            'Alcanzan acuerdos pacíficos sin intervención directiva constante evaluando la justicia de la solución adoptada.'
        ]]
    ]],
    [4, 'Unidad 4: Consejo de Curso, liderazgo democrático y aprendizaje colaborativo', [
        ['OA 08', [
            'Planifican y evalúan proyectos del Consejo de Curso, participan en elecciones de directiva y cumplen compromisos democráticos.',
            'Se organizan colaborativamente para abordar problemáticas cotidianas del curso respetando decisiones mayoritarias y derechos de minorías.',
            'Distribuyen roles y responsabilidades sin discriminar promoviendo acuerdos mediante el diálogo democrático.'
        ]],
        ['OA 09', [
            'Trabajan colaborativamente respetando aportes diversos y evalúan el cumplimiento de sus metas anuales de aprendizaje.',
            'Buscan información en fuentes variadas para enriquecer trabajos grupales sin recurrir a la copia o al plagio.',
            'Mantienen una actitud perseverante de indagación e interés autónomo en proyectos de cierre de año.'
        ]]
    ]]
]);

// --- 6° BÁSICO (OR06: 9 OAs oficiales) ---
registrarPlan('6° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Demostrar una valoración positiva de sí mismo reconociendo habilidades, fortalezas y aspectos que requiera superar.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Distinguir y describir emociones y reconocer y practicar formas apropiadas de expresarlas, considerando el posible impacto en sí mismo y en otros.' },
    'OA 03': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Reconocer y valorar el proceso de desarrollo afectivo y físico en la pubertad y preadolescencia, promoviendo relaciones basadas en el respeto, la empatía y la responsabilidad.' },
    'OA 04': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Practicar en forma autónoma conductas protectoras y de autocuidado, como: mantener una comunicación efectiva con la familia o adulto de su confianza; resguardar la privacidad evitando exponer información personal en redes sociales; seleccionar fuentes de información confiables; realizar un uso seguro y responsable de redes sociales y entornos digitales.' },
    'OA 05': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Reconocer y describir causas y consecuencias del consumo de sustancias nocivas (por ejemplo, tabaco, alcohol y otras), identificar factores que lo previenen y proponer estrategias para enfrentarlo, como mantener hábitos de vida saludable y aprender a manejar el estrés.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Manifestar actitudes de solidaridad y respeto, que favorezcan la convivencia, como: actuar en forma empática (poniéndose en el lugar del otro); utilizar un buen trato (por ejemplo, saludar, despedirse, pedir por favor); evitar y rechazar toda forma de violencia y discriminación, ya sea por etnia, género, religión, nacionalidad, etc.; respetar el derecho de todos a expresar opiniones y ser diferente; prestar ayuda especialmente a quien lo necesite; respetar el ambiente de aprendizaje.' },
    'OA 07': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Resolver conflictos de convivencia en forma autónoma, seleccionando y aplicando diversas estrategias de resolución de problemas.' },
    'OA 08': { eje: EJE_PP, categoria: 'Basal', descripcion: 'Participar activa y colaborativamente en la comunidad escolar y en la organización del curso: planificando y evaluando actividades encaminadas a un objetivo; organizándose para resolver problemas cotidianos de la comunidad; asumiendo y cumpliendo responsabilidades; participando en las elecciones de curso y aceptando los resultados; respetando los derechos de los demás, sin discriminar en la distribución de roles y responsabilidades; estableciendo acuerdos a través del diálogo y la toma de decisiones democráticas.' },
    'OA 09': { eje: EJE_TE, categoria: 'Basal', descripcion: 'Practicar en forma autónoma y perseverante, hábitos y actitudes orientadas a favorecer el aprendizaje y a desarrollar sus intereses, tales como: establecer metas de aprendizaje; estudiar con anticipación, organizando su tiempo; trabajar en forma colaborativa; respetar el estudio y el trabajo de otros; evitar el plagio y la copia; preguntar y buscar información sobre temas de su interés.' }
}, [
    [1, 'Unidad 1: Identidad preadolescente, gestión emocional y autonomía académica', [
        ['OA 01', [
            'Argumentan una autovaloración equilibrada reconociendo talentos propios y metas de mejora al cierre del ciclo básico.',
            'Expresan confianza en sus capacidades personales valorando habilidades desarrolladas en ámbitos académicos, sociales y creativos.',
            'Identifican aspectos personales susceptibles de fortalecimiento proponiendo estrategias realistas para superarlos.'
        ]],
        ['OA 02', [
            'Autorregulan estados emocionales intensos aplicando comunicación asertiva y consideración empática hacia los demás.',
            'Distinguen y describen emociones experimentadas en situaciones preadolescentes diferenciando reacciones constructivas de impulsivas.',
            'Evalúan anticipadamente el impacto de sus formas de expresión emocional sobre su propio bienestar integral y el de sus compañeros.'
        ]],
        ['OA 09', [
            'Diseñan agendas personales de estudio anticipado, trabajo colaborativo e indagación honesta sin plagio.',
            'Fijan metas progresivas de aprendizaje escolar organizando tiempos semanales con autonomía y perseverancia.',
            'Respetan el estudio y la producción intelectual de sus pares evitando la copia y compartiendo fuentes confiables.'
        ]]
    ]],
    [2, 'Unidad 2: Autocuidado integral, convivencia digital responsable y vida saludable', [
        ['OA 03', [
            'Reflexionan sobre los cambios socioafectivos de la pubertad valorando el respeto y el cuidado mutuo entre pares.',
            'Reconocen y valoran el proceso de desarrollo físico y afectivo en la preadolescencia fortaleciendo la empatía relacional.',
            'Promueven vínculos basados en la responsabilidad y el respeto hacia la intimidad y ritmo evolutivo propio y ajeno.'
        ]],
        ['OA 04', [
            'Aplican criterios de seguridad digital, huella en redes sociales, consulta de fuentes serias y comunicación familiar.',
            'Practican conductas de autocuidado resguardando datos personales e imágenes sensibles frente a riesgos en entornos virtuales.',
            'Mantienen canales efectivos de diálogo con su familia o adultos de confianza ante dudas o situaciones problemáticas en línea.'
        ]],
        ['OA 05', [
            'Analizan presiones de grupo frente a sustancias nocivas y proponen estrategias saludables de manejo del estrés.',
            'Explican causas y consecuencias del consumo de tabaco, alcohol y otras sustancias sobre la salud y proyectos juveniles.',
            'Identifican factores protectores personales y familiares fortaleciendo hábitos de vida saludable en la vida diaria.'
        ]]
    ]],
    [3, 'Unidad 3: Respeto a la diversidad, buen trato y mediación autónoma entre pares', [
        ['OA 06', [
            'Lideran acciones de inclusión, solidaridad y cuidado del clima de aprendizaje frente a estereotipos o exclusiones.',
            'Practican diariamente actitudes de convivencia respetuosa rechazando toda manifestación de violencia física, verbal o digital.',
            'Defienden el derecho de todas las personas a expresar sus ideas y ser diferentes sin sufrir discriminación.'
        ]],
        ['OA 07', [
            'Aplican de manera autónoma protocolos de diálogo y negociación constructiva ante desacuerdos grupales.',
            'Seleccionan estrategias pertinentes de resolución pacífica considerando las emociones y perspectivas de las partes involucradas.',
            'Evalúan la eficacia y equidad de los acuerdos alcanzados para preservar la armonía dentro del curso.'
        ]]
    ]],
    [4, 'Unidad 4: Proyectos comunitarios del Consejo de Curso y transición a 7° Básico', [
        ['OA 08', [
            'Diseñan, ejecutan y evalúan democráticamente un proyecto de servicio o mejora para su curso o escuela.',
            'Participan activa y respetuosamente en elecciones y deliberaciones del curso aceptando resultados mediante toma de decisiones democrática.',
            'Asumen responsabilidades compartidas sin discriminación de roles para resolver problemas cotidianos de la comunidad escolar.'
        ]],
        ['OA 09', [
            'Sistematizan estrategias de estudio y organización personal que fortalezcan su transición hacia 7° Básico.',
            'Indagan temas de interés personal demostrando autonomía, constancia y respeto por el ambiente de aprendizaje grupal.',
            'Evalúan su trayectoria de hábitos escolares reconociendo fortalezas consolidadas al egresar de sexto básico.'
        ]]
    ]]
]);

// --- 7° BÁSICO (OR07: 10 OAs oficiales — 5 ejes) ---
registrarPlan('7° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Construir, en forma individual y colectiva, representaciones positivas de sí mismos, incorporando sus características, motivaciones, intereses y capacidades, considerando las experiencias de cambio asociadas a la pubertad y adolescencia.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Analizar, considerando sus experiencias e inquietudes, la importancia que tiene para el desarrollo personal la integración de las distintas dimensiones de la afectividad, el cuidado personal y el respeto mutuo en los vínculos, utilizando fuentes de información apropiadas para su desarrollo.' },
    'OA 03': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Identificar situaciones que puedan exponer a las y los adolescentes al consumo de sustancias nocivas para el organismo o a conductas de riesgo y violencia, reconociendo la importancia de desarrollar estrategias para enfrentarlas y contar con recursos tales como la comunicación asertiva y la ayuda de personas significativas y/o especializadas, dentro o fuera del establecimiento.' },
    'OA 04': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Integrar a su vida cotidiana acciones que favorezcan el bienestar y la vida saludable en el plano personal y en la comunidad escolar, optando por una alimentación saludable, un descanso apropiado, realizando actividad física o practicando deporte, resguardando su integridad personal e incorporando medidas de seguridad en el uso de redes sociales, entre otros.' },
    'OA 05': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Analizar sus relaciones, presenciales o virtuales a través de las redes sociales, y las de su entorno inmediato atendiendo a los derechos de las personas involucradas, considerando los principios de igualdad, dignidad, inclusión y no discriminación, identificando circunstancias en las que no se ha actuado conforme a estos derechos y reconociendo el impacto en el bienestar de quienes se vean involucrados.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Resolver conflictos y desacuerdos a través del diálogo, la escucha empática y la búsqueda de soluciones en forma respetuosa y sin recurrir a la violencia, considerando los puntos de vista de los demás.' },
    'OA 07': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Reconocer intereses, inquietudes, problemas o necesidades compartidas con su grupo de pertenencia, ya sea dentro del curso u otros espacios de participación, y colaborar para alcanzar metas comunes valorando el trabajo en equipo y los aportes de cada uno de sus miembros.' },
    'OA 08': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Participar en la organización del curso y en la elección de representantes, aportando a la construcción de una comunidad escolar democrática, basada en el diálogo, el respeto a la diversidad y el reconocimiento de los derechos de hombres y mujeres.' },
    'OA 09': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Reconocer sus intereses, motivaciones, necesidades y capacidades, comprendiendo la relevancia del aprendizaje escolar sistemático para la exploración y desarrollo de estos, así como para la elaboración de sus proyectos personales.' },
    'OA 10': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Gestionar de manera autónoma su propio proceso de aprendizaje escolar, a través del establecimiento de metas progresivas de aprendizaje, la definición de líneas de acción para lograrlas, el monitoreo de logros y la redefinición de acciones que resulten necesarias.' }
}, [
    [1, 'Unidad 1: Identidad adolescente, autoconocimiento y gestión autónoma del aprendizaje', [
        ['OA 01', [
            'Construyen una visión positiva de sí mismos integrando cambios propios de la adolescencia, motivaciones y capacidades.',
            'Elaboran de modo individual y colectivo representaciones de sí mismos que valoran sus características e intereses emergentes.',
            'Reconocen las transformaciones físicas y emocionales de la pubertad y adolescencia como oportunidades de crecimiento personal.'
        ]],
        ['OA 09', [
            'Vinculan sus intereses y talentos personales con las oportunidades que ofrece el aprendizaje en las distintas asignaturas.',
            'Comprenden la relevancia del aprendizaje escolar sistemático para explorar sus motivaciones y proyectar metas personales.',
            'Identifican necesidades formativas propias relacionando contenidos escolares con el desarrollo de sus capacidades.'
        ]],
        ['OA 10', [
            'Definen metas académicas progresivas y monitorean sus hábitos y técnicas de estudio al iniciar 7° Básico.',
            'Establecen líneas de acción concretas para gestionar autónomamente sus tiempos y deberes escolares.',
            'Revisan periódicamente sus avances académicos redefiniendo estrategias de estudio cuando detectan dificultades.'
        ]]
    ]],
    [2, 'Unidad 2: Afectividad responsable, bienestar cotidiano y prevención de riesgos', [
        ['OA 02', [
            'Reflexionan sobre las dimensiones afectiva, ética y social del desarrollo adolescente acudiendo a fuentes confiables.',
            'Analizan la importancia del cuidado personal y el respeto mutuo para integrar equilibradamente la afectividad en sus vínculos.',
            'Contrastan sus experiencias e inquietudes sobre afectividad utilizando información rigurosa y apropiada para su etapa.'
        ]],
        ['OA 03', [
            'Identifican factores de riesgo adolescente practicando comunicación asertiva y reconociendo redes de apoyo escolar y familiar.',
            'Evalúan situaciones que exponen al consumo de sustancias nocivas, conductas riesgosas o violencia en su entorno cercano.',
            'Reconocen la relevancia de recurrir oportunamente a personas significativas y servicios especializados dentro o fuera del establecimiento.'
        ]],
        ['OA 04', [
            'Incorporan hábitos diarios de sueño reparador, alimentación, deporte y seguridad digital en redes sociales.',
            'Integran en su rutina escolar y familiar conductas de autocuidado orientadas a preservar su integridad personal y bienestar integral.',
            'Adoptan medidas activas de resguardo de privacidad y prevención de riesgos al interactuar en entornos digitales.'
        ]]
    ]],
    [3, 'Unidad 3: Convivencia presencial y digital basada en derechos y resolución pacífica', [
        ['OA 05', [
            'Evalúan interacciones presenciales y en redes sociales desde la dignidad, igualdad, inclusión y no discriminación.',
            'Identifican situaciones cotidianas o virtuales donde se vulneran derechos de pares analizando su impacto en el bienestar común.',
            'Promueven formas de convivencia respetuosa acordes con los principios de igualdad y trato digno en el curso.'
        ]],
        ['OA 06', [
            'Resuelven desacuerdos cotidianos mediante escucha empática, diálogo respetuoso y acuerdos libres de violencia.',
            'Consideran legítimamente los puntos de vista de otros estudiantes al buscar soluciones pacíficas frente a conflictos escolares.',
            'Practican alternativas constructivas de diálogo que evitan agresiones verbales, exclusión o represalias entre pares.'
        ]]
    ]],
    [4, 'Unidad 4: Organización democrática del curso, metas colectivas y evaluación de logros', [
        ['OA 07', [
            'Identifican necesidades comunes del curso y colaboran en metas compartidas valorando el aporte de cada integrante.',
            'Reconocen intereses e inquietudes colectivas en sus grupos de pertenencia promoviendo el trabajo en equipo solidario.',
            'Participan activamente en acciones colaborativas asumiendo tareas específicas en beneficio del bienestar grupal.'
        ]],
        ['OA 08', [
            'Participan democráticamente en el Consejo de Curso y elecciones estudiantiles promoviendo equidad y respeto a la diversidad.',
            'Aportan a la construcción de una comunidad escolar democrática basada en el diálogo y el reconocimiento igualitario de derechos entre hombres y mujeres.',
            'Ejercen ciudadanía escolar respetando procedimientos de representación y acuerdos adoptados por el curso.'
        ]],
        ['OA 10', [
            'Evalúan el cumplimiento de sus metas anuales de aprendizaje redefiniendo estrategias para el siguiente nivel.',
            'Monitorean autónomamente logros y obstáculos experimentados durante séptimo básico en las diversas asignaturas.',
            'Ajustan sus planes de organización personal proyectando hábitos sostenibles de aprendizaje escolar.'
        ]]
    ]]
]);

// --- 8° BÁSICO (OR08: 10 OAs oficiales — 5 ejes) ---
registrarPlan('8° BASICO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Construir, en forma individual y colectiva, representaciones positivas de sí mismos, incorporando sus características, motivaciones, intereses y capacidades, considerando las experiencias de cambio asociadas a la pubertad y adolescencia.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Analizar, considerando sus experiencias e inquietudes, la importancia que tiene para el desarrollo personal la integración de las distintas dimensiones de la afectividad, el cuidado personal y el respeto mutuo en los vínculos, utilizando fuentes de información apropiadas para su desarrollo.' },
    'OA 03': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Identificar situaciones que puedan exponer a las y los adolescentes al consumo de sustancias nocivas para el organismo o a conductas de riesgo y violencia, reconociendo la importancia de desarrollar estrategias para enfrentarlas y contar con recursos tales como la comunicación asertiva y la ayuda de personas significativas y/o especializadas, dentro o fuera del establecimiento.' },
    'OA 04': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Integrar a su vida cotidiana acciones que favorezcan el bienestar y la vida saludable en el plano personal y en la comunidad escolar, optando por una alimentación saludable, un descanso apropiado, realizando actividad física o practicando deporte, resguardando su integridad personal e incorporando medidas de seguridad en el uso de redes sociales, entre otros.' },
    'OA 05': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Analizar sus relaciones, presenciales o virtuales a través de las redes sociales, y las de su entorno inmediato atendiendo a los derechos de las personas involucradas, considerando los principios de igualdad, dignidad, inclusión y no discriminación, identificando circunstancias en las que no se ha actuado conforme a estos derechos y reconociendo el impacto en el bienestar de quienes se vean involucrados.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Resolver conflictos y desacuerdos de manera constructiva, aplicando estrategias como el diálogo, la negociación y la mediación, propiciando acuerdos basados en la empatía, el respeto y la valoración de la diversidad de opiniones.' },
    'OA 07': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Contribuir a la convivencia y al bienestar del curso y de la escuela, manifestando empatía y solidaridad con los demás, y colaborando activamente frente a necesidades o problemáticas comunes.' },
    'OA 08': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Elaborar acuerdos orientados al logro de fines compartidos por el curso, utilizando para esto los espacios de participación disponibles (como Consejo de Curso u otros), contribuyendo democráticamente a través del diálogo, el debate y el respeto a la diversidad de opiniones y los derechos de hombres y mujeres.' },
    'OA 09': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Reconocer sus intereses, motivaciones, necesidades y capacidades, comprendiendo la relevancia del aprendizaje escolar sistemático para la exploración y desarrollo de estos, así como para la elaboración de sus proyectos personales.' },
    'OA 10': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Gestionar de manera autónoma su propio proceso de aprendizaje escolar, a través del establecimiento de metas progresivas de aprendizaje, la definición de líneas de acción para lograrlas, el monitoreo de logros y la redefinición de acciones que resulten necesarias.' }
}, [
    [1, 'Unidad 1: Autoconcepto adolescente, exploración vocacional inicial y proyección a Educación Media', [
        ['OA 01', [
            'Fortalecen individual y grupalmente su identidad adolescente reconociendo capacidades e intereses emergentes.',
            'Construyen representaciones positivas de sí mismos integrando aprendizajes y cambios vividos hacia el término de la enseñanza básica.',
            'Valoran en actividades colectivas las motivaciones y cualidades propias que orientan su desarrollo personal.'
        ]],
        ['OA 09', [
            'Relacionan sus motivaciones y aptitudes con alternativas de continuidad en Educación Media (HC, TP, artística).',
            'Comprenden el valor del aprendizaje sistemático como herramienta para explorar opciones futuras y elaborar proyectos personales.',
            'Analizan necesidades y capacidades propias vinculándolas con las exigencias formativas de la etapa siguiente.'
        ]],
        ['OA 10', [
            'Planifican metas académicas y líneas de acción concretas para cerrar con éxito la Educación Básica.',
            'Gestionan autónomamente sus tiempos de preparación escolar definiendo prioridades y mecanismos de seguimiento.',
            'Redefinen acciones de estudio al identificar brechas entre sus metas progresivas y los resultados parciales obtenidos.'
        ]]
    ]],
    [2, 'Unidad 2: Vínculos afectivos saludables, autocuidado digital y factores protectores', [
        ['OA 02', [
            'Analizan el valor del respeto, la responsabilidad afectiva y la consulta de fuentes especializadas en la adolescencia.',
            'Reflexionan sobre cómo integrar la dimensión afectiva, el cuidado personal y el respeto mutuo en sus relaciones interpersonales.',
            'Evalúan la confiabilidad de fuentes de información juvenil para responder dudas propias del desarrollo adolescente.'
        ]],
        ['OA 03', [
            'Desarrollan respuestas asertivas frente a presión social y reconocen redes institucionales y familiares de apoyo.',
            'Identifican contextos de riesgo asociados al consumo de sustancias nocivas, violencia o conductas peligrosas en la adolescencia.',
            'Elaboran estrategias preventivas personales valorando la ayuda de adultos significativos y equipos especializados.'
        ]],
        ['OA 04', [
            'Promueven en su curso rutinas equilibradas de sueño, nutrición, actividad física y ciudadanía digital segura.',
            'Integran cotidianamente conductas de autocuidado que resguardan su integridad física, emocional y bienestar integral.',
            'Aplican medidas preventivas concretas en el uso responsable de redes sociales y espacios comunitarios escolares.'
        ]]
    ]],
    [3, 'Unidad 3: Derechos en la convivencia presencial/virtual, negociación y mediación escolar', [
        ['OA 05', [
            'Examinan críticamente situaciones de ciberconvivencia y trato cotidiano promoviendo dignidad, inclusión y respeto.',
            'Analizan relaciones presenciales y virtuales de su entorno verificando el respeto por los principios de igualdad y no discriminación.',
            'Identifican las consecuencias emocionales y relacionales que provocan las conductas discriminatorias en los involucrados.'
        ]],
        ['OA 06', [
            'Aplican negociación y mediación entre pares para transformar conflictos en acuerdos respetuosos y duraderos.',
            'Resuelven desacuerdos de manera constructiva valorando la diversidad de opiniones mediante el diálogo empático.',
            'Asumen roles de mediación imparcial facilitando consensos equitativos en situaciones cotidianas del curso.'
        ]]
    ]],
    [4, 'Unidad 4: Solidaridad escolar, deliberación democrática en Consejo de Curso y cierre de ciclo', [
        ['OA 07', [
            'Ejecutan acciones solidarias y colaborativas que aportan al bienestar de su curso y comunidad educativa.',
            'Manifiestan empatía y disposición de servicio frente a problemáticas comunes que afectan a integrantes de su escuela.',
            'Evalúan el impacto comunitario de las iniciativas solidarias realizadas por el curso durante el año.'
        ]],
        ['OA 08', [
            'Deliberan y acuerdan democráticamente iniciativas en Consejo de Curso respetando diversidad de posturas e igualdad de derechos.',
            'Utilizan espacios formales de participación estudiantil para consensuar metas compartidas mediante debate respetuoso.',
            'Resguardan la equidad entre hombres y mujeres al definir acuerdos y distribuir responsabilidades colectivas.'
        ]],
        ['OA 10', [
            'Evalúan sus logros académicos anuales ajustando sus estrategias de estudio autónomo para I° Medio.',
            'Monitorean el cumplimiento de sus metas anuales reconociendo hábitos efectivos que deben consolidar en Educación Media.',
            'Proyectan líneas de acción realistas para afrontar con autonomía los desafíos académicos del próximo ciclo.'
        ]]
    ]]
]);

// --- I° MEDIO (OR1M: 10 OAs oficiales — 5 ejes) ---
registrarPlan('I° MEDIO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Comparar distintas alternativas posibles de sus proyectos de vida, en los ámbitos laboral, familiar u otros, considerando sus intereses, condiciones, capacidades y la manera en que las propias decisiones y experiencias pueden influir en que estas alternativas se hagan realidad.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Analizar de manera fundamentada temáticas y situaciones relacionadas con la afectividad y los vínculos interpersonales, en función de valores como el respeto hacia todo ser humano, la responsabilidad y el cuidado de sí mismos y de los demás, considerando el resguardo de la salud, la privacidad y la integridad física y emocional.' },
    'OA 03': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Evaluar, en sí mismos y en su entorno, situaciones problemáticas y/o de riesgo relacionadas con el consumo de sustancias, conductas riesgosas y la violencia, entre otros, e identificar y recurrir a redes de apoyo a las que pueden pedir ayuda, como familia, profesores, instituciones de salud, centros comunitarios y fonos y páginas web especializadas, entre otras.' },
    'OA 04': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Promover y llevar a cabo de manera autónoma acciones que favorezcan la vida saludable a nivel personal y social, manifestando interés y preocupación ante problemas y situaciones de su entorno y de sus vidas (cuidado de la alimentación, manejo adecuado del estrés, uso positivo del tiempo de ocio, prevención de riesgos y seguridad personal en situaciones cotidianas, entre otros).' },
    'OA 05': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Promover en su entorno relaciones interpersonales constructivas, sean estas presenciales o por medio de las redes sociales, sobre la base del análisis de situaciones, considerando los derechos de las personas acorde a los principios de igualdad, dignidad, inclusión y no discriminación.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Discriminar alternativas para la resolución de conflictos en un marco de derechos, que promuevan la búsqueda de acuerdos que beneficien a las partes involucradas y que impliquen el compromiso recíproco.' },
    'OA 07': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Evaluar en su entorno social e institucional las formas de participación democrática, valorando su aporte a la vida en sociedad y reconociendo canales y mecanismos institucionales para incidir en asuntos públicos y comunitarios.' },
    'OA 08': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Desarrollar iniciativas orientadas a promover el respeto, la justicia, el buen trato y las relaciones pacíficas en su comunidad escolar y/o su entorno, colaborando con otros actores e instituciones.' },
    'OA 09': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Contrastar diversos posibles caminos a seguir en el desarrollo de sus proyectos de vida, tomando en cuenta distintas opciones laborales y académicas y reconociendo sus habilidades e intereses.' },
    'OA 10': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Diseñar aspectos de sus posibles proyectos de vida considerando elementos como habilidades, motivaciones, metas personales, posibilidades y limitaciones, asumiendo desafíos y compromisos académicos para alcanzarlos.' }
}, [
    [1, 'Unidad 1: Adaptación a Educación Media, identidad juvenil e inicio del proyecto de vida', [
        ['OA 01', [
            'Comparan alternativas iniciales de proyecto de vida reconociendo cómo sus decisiones cotidianas influyen en su futuro.',
            'Analizan posibles trayectorias laborales, familiares y personales considerando sus intereses, capacidades y condiciones reales.',
            'Reflexionan sobre cómo las experiencias actuales abren o restringen escenarios futuros en su proyecto de vida.'
        ]],
        ['OA 09', [
            'Exploran áreas académicas, técnicas, artísticas y laborales contrastándolas con sus habilidades e intereses.',
            'Evalúan distintos caminos formativos disponibles en la enseñanza media y postsecundaria según sus motivaciones personales.',
            'Identifican requerimientos básicos de distintas opciones ocupacionales y académicas de su interés.'
        ]],
        ['OA 10', [
            'Asumen compromisos concretos de organización y estudio en I° Medio alineados con sus metas personales.',
            'Diseñan aspectos iniciales de su proyecto de vida integrando habilidades, posibilidades, limitaciones y desafíos académicos.',
            'Planifican estrategias de desempeño escolar coherentes con las metas trazadas al ingresar a la Educación Media.'
        ]]
    ]],
    [2, 'Unidad 2: Vínculos afectivos basados en el respeto, manejo del estrés y redes de apoyo', [
        ['OA 02', [
            'Analizan situaciones de vínculos juveniles desde el respeto mutuo, la responsabilidad y el resguardo de la integridad física y emocional.',
            'Fundamentan criterios éticos sobre afectividad juvenil considerando el cuidado de sí mismos, de los demás y de la privacidad.',
            'Evalúan problemáticas interpersonales vinculadas a la salud integral y los límites consentidos en las relaciones.'
        ]],
        ['OA 03', [
            'Evalúan riesgos en contextos juveniles e identifican redes familiares, escolares y servicios especializados de orientación y salud.',
            'Analizan en sí mismos y en su entorno situaciones de consumo de sustancias, violencia o conductas riesgosas.',
            'Localizan canales concretos de ayuda como centros comunitarios, líneas telefónicas y portales especializados de atención juvenil.'
        ]],
        ['OA 04', [
            'Practican estrategias autónomas de manejo del estrés académico, uso positivo del tiempo libre, descanso y nutrición.',
            'Promueven acciones de vida saludable en su entorno escolar abordando problemáticas cotidianas de seguridad personal y prevención.',
            'Implementan hábitos de autocuidado y aprovechamiento constructivo del ocio para fortalecer su bienestar físico y socioemocional.'
        ]]
    ]],
    [3, 'Unidad 3: Relaciones constructivas en entornos digitales/presenciales y acuerdos en marco de derechos', [
        ['OA 05', [
            'Promueven activamente relaciones constructivas e inclusivas en el liceo y en redes sociales bajo principios de dignidad e igualdad.',
            'Analizan situaciones reales o virtuales identificando prácticas que fortalecen o vulneran la no discriminación entre jóvenes.',
            'Impulsan acuerdos cotidianos de trato respetuoso en plataformas digitales y espacios presenciales del establecimiento.'
        ]],
        ['OA 06', [
            'Evalúan alternativas frente a conflictos juveniles optando por acuerdos de beneficio mutuo y compromiso recíproco.',
            'Discriminan estrategias de resolución de conflictos en un marco de derechos descartando soluciones impositivas o violentas.',
            'Formulan compromisos verificables que resguardan los intereses legítimos de todas las partes involucradas.'
        ]]
    ]],
    [4, 'Unidad 4: Participación democrática estudiantil e iniciativas de buen trato comunitario', [
        ['OA 07', [
            'Evalúan canales institucionales de participación estudiantil (Consejo de Curso, Centro de Estudiantes) y comunitaria.',
            'Valoran el aporte de las formas de participación democrática para incidir organizadamente en asuntos públicos del entorno.',
            'Identifican mecanismos formales mediante los cuales los estudiantes pueden presentar propuestas ante instituciones escolares o locales.'
        ]],
        ['OA 08', [
            'Diseñan e implementan grupalmente una iniciativa escolar que promueve buen trato, justicia y convivencia pacífica.',
            'Colaboran con diversos actores e instituciones de la comunidad educativa para fomentar relaciones basadas en el respeto.',
            'Evalúan los alcances comunitarios de su iniciativa proponiendo continuidades que fortalezcan la convivencia del liceo.'
        ]],
        ['OA 10', [
            'Revisan sus logros académicos anuales proyectando metas y hábitos para II° Medio.',
            'Contrastan los compromisos asumidos al inicio del año con sus resultados académicos reconociendo fortalezas y áreas de ajuste.',
            'Actualizan el diseño de su proyecto de vida incorporando aprendizajes alcanzados durante primer año medio.'
        ]]
    ]]
]);

// --- II° MEDIO (OR2M: 10 OAs oficiales — 5 ejes) ---
registrarPlan('II° MEDIO', ORI, {
    'OA 01': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Comparar distintas alternativas posibles de sus proyectos de vida, en los ámbitos laboral, familiar u otros, considerando sus intereses, condiciones, capacidades y la manera en que las propias decisiones y experiencias pueden influir en que estas alternativas se hagan realidad.' },
    'OA 02': { eje: EJE_CP, categoria: 'Basal', descripcion: 'Analizar de manera fundamentada temáticas y situaciones relacionadas con la afectividad y los vínculos interpersonales, en función de valores como el respeto hacia todo ser humano, la responsabilidad y el cuidado de sí mismos y de los demás, considerando el resguardo de la salud, la privacidad y la integridad física y emocional.' },
    'OA 03': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Evaluar, en sí mismos y en su entorno, situaciones problemáticas y/o de riesgo relacionadas con el consumo de sustancias, conductas riesgosas y la violencia, entre otros, e identificar y recurrir a redes de apoyo a las que pueden pedir ayuda, como familia, profesores, instituciones de salud, centros comunitarios y fonos y páginas web especializadas, entre otras.' },
    'OA 04': { eje: EJE_BA, categoria: 'Basal', descripcion: 'Promover y llevar a cabo de manera autónoma acciones que favorezcan la vida saludable a nivel personal y social, manifestando interés y preocupación ante problemas y situaciones de su entorno y de sus vidas (cuidado de la alimentación, manejo adecuado del estrés, uso positivo del tiempo de ocio, prevención de riesgos y seguridad personal en situaciones cotidianas, entre otros).' },
    'OA 05': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Promover en su entorno relaciones interpersonales constructivas, sean estas presenciales o por medio de las redes sociales, sobre la base del análisis de situaciones, considerando los derechos de las personas acorde a los principios de igualdad, dignidad, inclusión y no discriminación.' },
    'OA 06': { eje: EJE_RI, categoria: 'Basal', descripcion: 'Discriminar alternativas para la resolución de conflictos en un marco de derechos, que promuevan la búsqueda de acuerdos que beneficien a las partes involucradas y que impliquen el compromiso recíproco.' },
    'OA 07': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Evaluar en su entorno social e institucional las formas de participación democrática, valorando su aporte a la vida en sociedad y reconociendo canales y mecanismos institucionales para incidir en asuntos públicos y comunitarios.' },
    'OA 08': { eje: EJE_PPD, categoria: 'Basal', descripcion: 'Desarrollar iniciativas orientadas a promover el respeto, la justicia, el buen trato y las relaciones pacíficas en su comunidad escolar y/o su entorno, colaborando con otros actores e instituciones.' },
    'OA 09': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Contrastar diversos posibles caminos a seguir en el desarrollo de sus proyectos de vida, tomando en cuenta distintas opciones laborales y académicas y reconociendo sus habilidades e intereses.' },
    'OA 10': { eje: EJE_GPA, categoria: 'Basal', descripcion: 'Diseñar aspectos de sus posibles proyectos de vida considerando elementos como habilidades, motivaciones, metas personales, posibilidades y limitaciones, asumiendo desafíos y compromisos académicos para alcanzarlos.' }
}, [
    [1, 'Unidad 1: Proyecto de vida y toma de decisiones vocacionales para la electividad de III° Medio', [
        ['OA 01', [
            'Evalúan cómo sus decisiones académicas, intereses y capacidades configuran trayectorias posibles de proyecto de vida.',
            'Comparan alternativas laborales, familiares y de desarrollo personal considerando oportunidades y condiciones de su contexto.',
            'Argumentan la coherencia entre sus elecciones actuales y las proyecciones que desean materializar a mediano plazo.'
        ]],
        ['OA 09', [
            'Contrastan informadamente planes diferenciados HC, especialidades TP y trayectorias formativo-laborales para III° y IV° Medio.',
            'Analizan información curricular y vocacional relacionando asignaturas electivas con sus intereses y habilidades consolidadas.',
            'Evalúan diversas rutas académicas y laborales futuras ponderando exigencias, proyecciones y afinidad personal.'
        ]],
        ['OA 10', [
            'Diseñan un plan vocacional y académico concreto identificando requisitos, fortalezas y compromisos de estudio.',
            'Integran motivaciones personales, posibilidades reales y limitaciones en la definición de metas vocacionales para el ciclo superior.',
            'Asumen desafíos académicos específicos orientados a sustentar su postulación a la modalidad o especialidad elegida.'
        ]]
    ]],
    [2, 'Unidad 2: Ética del cuidado en vínculos juveniles, salud mental y prevención colectiva', [
        ['OA 02', [
            'Fundamentan criterios de respeto, reciprocidad, privacidad y cuidado emocional en las relaciones afectivas juveniles.',
            'Analizan dilemas propios de la afectividad y los vínculos desde valores éticos que resguardan la salud y dignidad personal.',
            'Evalúan el rol de la responsabilidad mutua para prevenir relaciones abusivas o vulneraciones de la integridad física y emocional.'
        ]],
        ['OA 03', [
            'Evalúan factores de riesgo y protección en su entorno cercano articulando estrategias preventivas y uso oportuno de redes de apoyo.',
            'Analizan críticamente situaciones de violencia, consumo problemático o conductas de riesgo presentes en espacios juveniles.',
            'Identifican y difunden recursos especializados institucionales, comunitarios y digitales disponibles para solicitar ayuda oportuna.'
        ]],
        ['OA 04', [
            'Lideran prácticas autónomas de salud mental, regulación del estrés, ocio saludable y seguridad personal y colectiva.',
            'Promueven iniciativas de vida saludable que atienden inquietudes reales de alimentación, descanso y prevención de riesgos en el liceo.',
            'Sostienen autónomamente rutinas cotidianas orientadas al equilibrio emocional y bienestar personal y social.'
        ]]
    ]],
    [3, 'Unidad 3: Ciudadanía digital ética, inclusión y mediación de conflictos en marco de derechos', [
        ['OA 05', [
            'Lideran campañas o acuerdos de convivencia presencial y digital fundamentados en derechos humanos, inclusión y no discriminación.',
            'Analizan problemáticas relacionales de su entorno presencial y virtual promoviendo el respeto irrestricto a la dignidad e igualdad.',
            'Fomentan relaciones interpersonales constructivas interviniendo asertivamente frente a conductas excluyentes en redes sociales.'
        ]],
        ['OA 06', [
            'Resuelven conflictos complejos en el curso discerniendo soluciones justas con compromisos verificables de las partes.',
            'Discriminan alternativas de mediación y negociación en un marco de derechos que asegure acuerdos de beneficio mutuo.',
            'Monitorean el cumplimiento recíproco de los compromisos asumidos tras abordar desacuerdos comunitarios.'
        ]]
    ]],
    [4, 'Unidad 4: Liderazgo democrático juvenil, acción comunitaria y proyección al ciclo diferenciado', [
        ['OA 07', [
            'Analizan críticamente mecanismos de participación democrática escolar y local proponiendo mejoras de representatividad.',
            'Evalúan la efectividad de canales institucionales de incidencia juvenil valorando su contribución a la vida en sociedad.',
            'Identifican oportunidades concretas de participación ciudadana para abordar asuntos públicos de interés juvenil y comunitario.'
        ]],
        ['OA 08', [
            'Ejecutan en alianza con estamentos del liceo o actores locales un proyecto de promoción del buen trato y justicia escolar.',
            'Articulan trabajo colaborativo con redes escolares o territoriales para impulsar relaciones pacíficas y solidarias.',
            'Evalúan los resultados de su proyecto comunitario sistematizando aprendizajes de liderazgo ético y corresponsabilidad.'
        ]],
        ['OA 10', [
            'Consolidan su elección vocacional y metas académicas para iniciar el ciclo de Formación Diferenciada en III° Medio.',
            'Evalúan fortalezas, limitaciones y compromisos académicos alcanzados en segundo medio proyectando su trayectoria hacia el egreso.',
            'Sistematizan un plan personal de metas formativas que oriente sus decisiones en los últimos años de Educación Media.'
        ]]
    ]]
]);

module.exports = oas;
