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
        ['OA 01', ['Nombran características personales, gustos y actividades en las que se sienten hábiles.']],
        ['OA 02', ['Reconocen alegría, pena, rabia y miedo en sí mismos y en otros, distinguiendo formas respetuosas de expresarlas.']],
        ['OA 08', ['Cuidan sus útiles escolares, mantienen su puesto ordenado y comentan qué cosas nuevas han aprendido.']]
    ]],
    [2, 'Unidad 2: Afecto familiar y escolar, hábitos saludables y autocuidado guiado', [
        ['OA 03', ['Describen gestos cotidianos de cariño, escucha y ayuda mutua en su familia y en su curso.']],
        ['OA 04', ['Practican con guía docente lavado de manos, alimentación saludable, descanso y resguardo de datos personales ante desconocidos.']]
    ]],
    [3, 'Unidad 3: Buen trato, respeto y solución pacífica de desacuerdos entre compañeros', [
        ['OA 05', ['Saludan, piden por favor, dan las gracias, respetan turnos de palabra y comparten juegos y materiales.']],
        ['OA 06', ['Reconocen desacuerdos simples en el recreo o sala y practican escuchar al compañero, pedir disculpas y acordar soluciones.']]
    ]],
    [4, 'Unidad 4: Mi familia y mi curso: pertenencia, colaboración y motivación por aprender', [
        ['OA 05', ['Colaboran solidariamente con compañeros que requieren apoyo en actividades cotidianas.']],
        ['OA 07', ['Describen a los integrantes de su familia y de su curso valorando su aporte y cooperando en el orden común.']],
        ['OA 08', ['Reconocen sus avances anuales en el aprendizaje escolar manteniendo orden y cuidado de los materiales del aula.']]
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
        ['OA 01', ['Describen sus intereses personales y talentos valorando también las cualidades distintas de sus compañeros.']],
        ['OA 02', ['Distinguen reacciones impulsivas de formas constructivas de expresar rabia, frustración, miedo o alegría.']],
        ['OA 08', ['Organizan su mochila y materiales diariamente e identifican logros que fortalecen su motivación escolar.']]
    ]],
    [2, 'Unidad 2: Vínculos de afecto y prácticas guiadas de bienestar y autocuidado', [
        ['OA 03', ['Valoran acciones concretas de cuidado, escucha y afecto que reciben y brindan en su familia y escuela.']],
        ['OA 04', ['Aplican rutinas de higiene diaria, recreación saludable, límites de privacidad personal y acudida a adultos de confianza.']]
    ]],
    [3, 'Unidad 3: Convivencia solidaria, empatía inicial y reconciliación en conflictos', [
        ['OA 05', ['Practican normas de cortesía, cuidado de pertenencias ajenas e integración de todos en juegos de patio.']],
        ['OA 06', ['Aplican pasos guiados de diálogo, empatía y reconciliación frente a conflictos cotidianos entre pares.']]
    ]],
    [4, 'Unidad 4: Participación activa en mis grupos de pertenencia y cierre formativo', [
        ['OA 05', ['Demuestran actitudes de cooperación y solidaridad en proyectos grupales de cierre de año.']],
        ['OA 07', ['Asumen encargos semanales en la sala de clases y describen cómo colaboran en su hogar y curso.']],
        ['OA 08', ['Evalúan sus hábitos de orden, responsabilidad con útiles y aprendizajes logrados en el nivel.']]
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
        ['OA 01', ['Reconocen sus fortalezas familiares, sociales y escolares y se proponen una meta concreta de superación personal.']],
        ['OA 02', ['Aplican estrategias simples de calma (respirar, hacer una pausa, escuchar) considerando el impacto de sus reacciones en otros.']],
        ['OA 08', ['Cumplen plazos escolares, organizan su tiempo y útiles, evitan la copia y respetan el ambiente de estudio.']]
    ]],
    [2, 'Unidad 2: Vínculos afectivos respetuosos y autonomía inicial en el autocuidado', [
        ['OA 03', ['Valoran los vínculos de afecto, cuidado y respeto dentro de la familia y la comunidad cercana.']],
        ['OA 04', ['Practican hábitos autónomos de higiene, descanso, alimentación, privacidad de datos y comunicación oportuna con adultos confiables.']]
    ]],
    [3, 'Unidad 3: Empatía, inclusión sin discriminación y acuerdos frente a conflictos', [
        ['OA 05', ['Actúan con empatía y buen trato rechazando burlas, exclusiones o discriminaciones por origen, género o creencias.']],
        ['OA 06', ['Resuelven conflictos con mediación docente escuchando, reconociendo emociones del otro y acordando soluciones justas.']]
    ]],
    [4, 'Unidad 4: Organización democrática del curso, responsabilidades y esfuerzo académico', [
        ['OA 05', ['Respetan opiniones diversas y contribuyen a mantener un clima de aula acogedor para el aprendizaje.']],
        ['OA 07', ['Proponen iniciativas para el curso y cumplen encargos distribuidos equitativamente respetando derechos de todos.']],
        ['OA 08', ['Formulan preguntas, indagan temas de interés y evalúan su constancia y honestidad en los trabajos escolares.']]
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
        ['OA 01', ['Evalúan sus fortalezas personales y diseñan acciones concretas para superar dificultades académicas o relacionales.']],
        ['OA 02', ['Regulan la expresión de sus emociones escuchando activamente y anticipando consecuencias en la convivencia.']],
        ['OA 09', ['Planifican horarios de estudio, entregan trabajos puntualmente y actúan con honestidad académica evitando la copia.']]
    ]],
    [2, 'Unidad 2: Crecimiento, respeto por los ritmos de desarrollo y conductas de autocuidado', [
        ['OA 03', ['Reconocen la importancia del afecto, el respeto y la confianza en los vínculos familiares y cercanos.']],
        ['OA 04', ['Comprenden cambios físicos y socioafectivos iniciales de su crecimiento respetando los distintos ritmos entre pares.']],
        ['OA 05', ['Practican autocuidado autónomo en higiene, nutrición, privacidad digital y acudida a redes familiares y escolares de apoyo.']]
    ]],
    [3, 'Unidad 3: Convivencia inclusiva, buen trato y mediación guiada de conflictos', [
        ['OA 06', ['Promueven la inclusión, la empatía y el rechazo activo a burlas, estereotipos o cualquier tipo de discriminación.']],
        ['OA 07', ['Utilizan pasos de escucha empática, expresión de sentimientos y negociación para alcanzar acuerdos equitativos.']]
    ]],
    [4, 'Unidad 4: Acuerdos democráticos en el curso, ciudadanía escolar y proyección de intereses', [
        ['OA 06', ['Cuidan el clima de respeto y solidaridad en actividades colaborativas del curso.']],
        ['OA 08', ['Toman decisiones de curso mediante diálogo y votación democrática cumpliendo con responsabilidad los cargos asumidos.']],
        ['OA 09', ['Investigan y comparten temas de su interés personal demostrando perseverancia y autonomía escolar.']]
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
        ['OA 01', ['Reconocen con valoración positiva sus capacidades personales e identifican desafíos concretos de crecimiento.']],
        ['OA 02', ['Describen matices emocionales y practican comunicación asertiva evaluando sus efectos en sí mismos y en sus pares.']],
        ['OA 09', ['Establecen metas trimestrales/semestrales de aprendizaje y planifican su estudio con anticipación evitando el plagio.']]
    ]],
    [2, 'Unidad 2: Desarrollo en la pubertad, ciudadanía digital segura y prevención en salud', [
        ['OA 03', ['Comprenden cambios propios de la pubertad valorando el respeto a sí mismos y a sus compañeros.']],
        ['OA 04', ['Resguardan su privacidad en entornos digitales, acuden a fuentes confiables y mantienen diálogo con adultos de confianza.']],
        ['OA 05', ['Identifican riesgos del tabaco y alcohol reconociendo factores protectores como el deporte, pasatiempos y manejo del estrés.']]
    ]],
    [3, 'Unidad 3: Convivencia empática, rechazo al acoso escolar y resolución autónoma de conflictos', [
        ['OA 06', ['Promueven el buen trato, la inclusión y el rechazo activo al acoso presencial o digital y a toda discriminación.']],
        ['OA 07', ['Seleccionan autónomamente estrategias de diálogo, negociación o solicitud de mediación para resolver conflictos entre pares.']]
    ]],
    [4, 'Unidad 4: Consejo de Curso, liderazgo democrático y aprendizaje colaborativo', [
        ['OA 08', ['Planifican y evalúan proyectos del Consejo de Curso, participan en elecciones de directiva y cumplen compromisos democráticos.']],
        ['OA 09', ['Trabajan colaborativamente respetando aportes diversos y evalúan el cumplimiento de sus metas anuales de aprendizaje.']]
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
        ['OA 01', ['Argumentan una autovaloración equilibrada reconociendo talentos propios y metas de mejora al cierre del ciclo básico.']],
        ['OA 02', ['Autorregulan estados emocionales intensos aplicando comunicación asertiva y consideración empática hacia los demás.']],
        ['OA 09', ['Diseñan agendas personales de estudio anticipado, trabajo colaborativo e indagación honesta sin plagio.']]
    ]],
    [2, 'Unidad 2: Autocuidado integral, convivencia digital responsable y vida saludable', [
        ['OA 03', ['Reflexionan sobre los cambios socioafectivos de la pubertad valorando el respeto y el cuidado mutuo entre pares.']],
        ['OA 04', ['Aplican criterios de seguridad digital, huella en redes sociales, consulta de fuentes serias y comunicación familiar.']],
        ['OA 05', ['Analizan presiones de grupo frente a sustancias nocivas y proponen estrategias saludables de manejo del estrés.']]
    ]],
    [3, 'Unidad 3: Respeto a la diversidad, buen trato y mediación autónoma entre pares', [
        ['OA 06', ['Lideran acciones de inclusión, solidaridad y cuidado del clima de aprendizaje frente a estereotipos o exclusiones.']],
        ['OA 07', ['Aplican de manera autónoma protocolos de diálogo y negociación constructiva ante desacuerdos grupales.']]
    ]],
    [4, 'Unidad 4: Proyectos comunitarios del Consejo de Curso y transición a 7° Básico', [
        ['OA 08', ['Diseñan, ejecutan y evalúan democráticamente un proyecto de servicio o mejora para su curso o escuela.']],
        ['OA 09', ['Sistematizan estrategias de estudio y organización personal que fortalezcan su transición hacia 7° Básico.']]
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
        ['OA 01', ['Construyen una visión positiva de sí mismos integrando cambios propios de la adolescencia, motivaciones y capacidades.']],
        ['OA 09', ['Vinculan sus intereses y talentos personales con las oportunidades que ofrece el aprendizaje en las distintas asignaturas.']],
        ['OA 10', ['Definen metas académicas progresivas y monitorean sus hábitos y técnicas de estudio al iniciar 7° Básico.']]
    ]],
    [2, 'Unidad 2: Afectividad responsable, bienestar cotidiano y prevención de riesgos', [
        ['OA 02', ['Reflexionan sobre las dimensiones afectiva, ética y social del desarrollo adolescente acudiendo a fuentes confiables.']],
        ['OA 03', ['Identifican factores de riesgo adolescente practicando comunicación asertiva y reconociendo redes de apoyo escolar y familiar.']],
        ['OA 04', ['Incorporan hábitos diarios de sueño reparador, alimentación, deporte y seguridad digital en redes sociales.']]
    ]],
    [3, 'Unidad 3: Convivencia presencial y digital basada en derechos y resolución pacífica', [
        ['OA 05', ['Evalúan interacciones presenciales y en redes sociales desde la dignidad, igualdad, inclusión y no discriminación.']],
        ['OA 06', ['Resuelven desacuerdos cotidianos mediante escucha empática, diálogo respetuoso y acuerdos libres de violencia.']]
    ]],
    [4, 'Unidad 4: Organización democrática del curso, metas colectivas y evaluación de logros', [
        ['OA 07', ['Identifican necesidades comunes del curso y colaboran en metas compartidas valorando el aporte de cada integrante.']],
        ['OA 08', ['Participan democráticamente en el Consejo de Curso y elecciones estudiantiles promoviendo equidad y respeto a la diversidad.']],
        ['OA 10', ['Evalúan el cumplimiento de sus metas anuales de aprendizaje redefiniendo estrategias para el siguiente nivel.']]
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
        ['OA 01', ['Fortalecen individual y grupalmente su identidad adolescente reconociendo capacidades e intereses emergentes.']],
        ['OA 09', ['Relacionan sus motivaciones y aptitudes con alternativas de continuidad en Educación Media (HC, TP, artística).']],
        ['OA 10', ['Planifican metas académicas y líneas de acción concretas para cerrar con éxito la Educación Básica.']]
    ]],
    [2, 'Unidad 2: Vínculos afectivos saludables, autocuidado digital y factores protectores', [
        ['OA 02', ['Analizan el valor del respeto, la responsabilidad afectiva y la consulta de fuentes especializadas en la adolescencia.']],
        ['OA 03', ['Desarrollan respuestas asertivas frente a presión social y reconocen redes institucionales y familiares de apoyo.']],
        ['OA 04', ['Promueven en su curso rutinas equilibradas de sueño, nutrición, actividad física y ciudadanía digital segura.']]
    ]],
    [3, 'Unidad 3: Derechos en la convivencia presencial/virtual, negociación y mediación escolar', [
        ['OA 05', ['Examinan críticamente situaciones de ciberconvivencia y trato cotidiano promoviendo dignidad, inclusión y respeto.']],
        ['OA 06', ['Aplican negociación y mediación entre pares para transformar conflictos en acuerdos respetuosos y duraderos.']]
    ]],
    [4, 'Unidad 4: Solidaridad escolar, deliberación democrática en Consejo de Curso y cierre de ciclo', [
        ['OA 07', ['Ejecutan acciones solidarias y colaborativas que aportan al bienestar de su curso y comunidad educativa.']],
        ['OA 08', ['Deliberan y acuerdan democráticamente iniciativas en Consejo de Curso respetando diversidad de posturas e igualdad de derechos.']],
        ['OA 10', ['Evalúan sus logros académicos anuales ajustando sus estrategias de estudio autónomo para I° Medio.']]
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
        ['OA 01', ['Comparan alternativas iniciales de proyecto de vida reconociendo cómo sus decisiones cotidianas influyen en su futuro.']],
        ['OA 09', ['Exploran áreas académicas, técnicas, artísticas y laborales contrastándolas con sus habilidades e intereses.']],
        ['OA 10', ['Asumen compromisos concretos de organización y estudio en I° Medio alineados con sus metas personales.']]
    ]],
    [2, 'Unidad 2: Vínculos afectivos basados en el respeto, manejo del estrés y redes de apoyo', [
        ['OA 02', ['Analizan situaciones de vínculos juveniles desde el respeto mutuo, la responsabilidad y el resguardo de la integridad física y emocional.']],
        ['OA 03', ['Evalúan riesgos en contextos juveniles e identifican redes familiares, escolares y servicios especializados de orientación y salud.']],
        ['OA 04', ['Practican estrategias autónomas de manejo del estrés académico, uso positivo del tiempo libre, descanso y nutrición.']]
    ]],
    [3, 'Unidad 3: Relaciones constructivas en entornos digitales/presenciales y acuerdos en marco de derechos', [
        ['OA 05', ['Promueven activamente relaciones constructivas e inclusivas en el liceo y en redes sociales bajo principios de dignidad e igualdad.']],
        ['OA 06', ['Evalúan alternativas frente a conflictos juveniles optando por acuerdos de beneficio mutuo y compromiso recíproco.']]
    ]],
    [4, 'Unidad 4: Participación democrática estudiantil e iniciativas de buen trato comunitario', [
        ['OA 07', ['Evalúan canales institucionales de participación estudiantil (Consejo de Curso, Centro de Estudiantes) y comunitaria.']],
        ['OA 08', ['Diseñan e implementan grupalmente una iniciativa escolar que promueve buen trato, justicia y convivencia pacífica.']],
        ['OA 10', ['Revisan sus logros académicos anuales proyectando metas y hábitos para II° Medio.']]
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
        ['OA 01', ['Evalúan cómo sus decisiones académicas, intereses y capacidades configuran trayectorias posibles de proyecto de vida.']],
        ['OA 09', ['Contrastan informadamente planes diferenciados HC, especialidades TP y trayectorias formativo-laborales para III° y IV° Medio.']],
        ['OA 10', ['Diseñan un plan vocacional y académico concreto identificando requisitos, fortalezas y compromisos de estudio.']]
    ]],
    [2, 'Unidad 2: Ética del cuidado en vínculos juveniles, salud mental y prevención colectiva', [
        ['OA 02', ['Fundamentan criterios de respeto, reciprocidad, privacidad y cuidado emocional en las relaciones afectivas juveniles.']],
        ['OA 03', ['Evalúan factores de riesgo y protección en su entorno cercano articulando estrategias preventivas y uso oportuno de redes de apoyo.']],
        ['OA 04', ['Lideran prácticas autónomas de salud mental, regulación del estrés, ocio saludable y seguridad personal y colectiva.']]
    ]],
    [3, 'Unidad 3: Ciudadanía digital ética, inclusión y mediación de conflictos en marco de derechos', [
        ['OA 05', ['Lideran campañas o acuerdos de convivencia presencial y digital fundamentados en derechos humanos, inclusión y no discriminación.']],
        ['OA 06', ['Resuelven conflictos complejos en el curso discerniendo soluciones justas con compromisos verificables de las partes.']]
    ]],
    [4, 'Unidad 4: Liderazgo democrático juvenil, acción comunitaria y proyección al ciclo diferenciado', [
        ['OA 07', ['Analizan críticamente mecanismos de participación democrática escolar y local proponiendo mejoras de representatividad.']],
        ['OA 08', ['Ejecutan en alianza con estamentos del liceo o actores locales un proyecto de promoción del buen trato y justicia escolar.']],
        ['OA 10', ['Consolidan su elección vocacional y metas académicas para iniciar el ciclo de Formación Diferenciada en III° Medio.']]
    ]]
]);

module.exports = oas;
