/**
 * Catálogo Curricular Oficial MINEDUC — Bloque 1:
 * - FILOSOFÍA (III° y IV° Medio — Decreto 193/2019)
 * - ARTES VISUALES (1° Básico a II° Medio — Decretos 439/2012 y 614/2013 / 369/2015)
 * - MÚSICA (1° Básico a II° Medio — Decretos 439/2012 y 614/2013 / 369/2015)
 *
 * Cada OA se define una sola vez por nivel con su texto oficial íntegro MINEDUC
 * y se asigna a las Unidades Oficiales del Programa de Estudio sin truncar su redacción.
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

// ============================================================================
// 1. FILOSOFÍA (III° Y IV° MEDIO — Plan Común Formación General)
// Nota MINEDUC: En la Actualización de la Priorización Curricular, Filosofía
// mantiene la totalidad de sus OAs sin recorte para resguardar su ciclo bianual.
// ============================================================================

registrarPlan('III° MEDIO', 'FILOSOFIA', {
    'OA 01': {
        eje: 'Filosofía',
        categoria: 'Basal',
        descripcion: 'Describir las características del quehacer filosófico, considerando el problema de su origen y sentido, e identificando algunas de sus grandes preguntas y temas.'
    },
    'OA 02': {
        eje: 'Filosofía',
        categoria: 'Basal',
        descripcion: 'Analizar y fundamentar diversas perspectivas filosóficas, considerando posibles relaciones con la cotidianidad, así como normas, valores, creencias y visiones de mundo de los pensadores que las desarrollaron.'
    },
    'OA 03': {
        eje: 'Filosofía',
        categoria: 'Basal',
        descripcion: 'Formular preguntas filosóficas referidas al ser y la naturaleza de la realidad que sean significativas para su vida, considerando conceptos y teorías ontológicas fundamentales.'
    },
    'OA 04': {
        eje: 'Filosofía',
        categoria: 'Basal',
        descripcion: 'Formular preguntas filosóficas referidas al conocimiento, la ciencia y la verdad que sean significativas para su vida, considerando conceptos y teorías epistemológicas fundamentales.'
    },
    'OA 05': {
        eje: 'Métodos de la Filosofía',
        categoria: 'Basal',
        descripcion: 'Dialogar sobre grandes problemas de la ontología y/o la epistemología, confrontando diversas perspectivas filosóficas y fundamentando visiones personales.'
    },
    'OA 06': {
        eje: 'Métodos de la Filosofía',
        categoria: 'Basal',
        descripcion: 'Aplicar principios y herramientas elementales de argumentación en el diálogo, la escritura y diferentes contextos, considerando la consistencia y rigurosidad lógica, la identificación de razonamientos válidos e inválidos y métodos de razonamiento filosófico.'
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
    [1, 'Unidad 1: La filosofía nos permite cuestionar la realidad y a nosotros mismos', [
        ['OA 01', [
            'Explican el origen del filosofar a partir del asombro, la duda y las situaciones límite.',
            'Distinguen las preguntas filosóficas de las preguntas empíricas, formales o de sentido común.',
            'Identifican grandes temas del quehacer filosófico (realidad, conocimiento y sentido de la existencia) en textos introductorios.'
        ]],
        ['OA 06', [
            'Identifican premisas, conclusiones y falacias informales en textos breves y discusiones filosóficas iniciales.',
            'Distinguen razonamientos deductivos e inductivos válidos de inferencias inválidas en diálogos iniciales.',
            'Redactan párrafos argumentativos breves aplicando criterios básicos de coherencia y consistencia lógica.'
        ]],
        ['OA a', [
            'Formulan preguntas filosóficas significativas poniendo en duda supuestos cotidianos dados por ciertos.',
            'Proyectan diversas respuestas posibles frente a interrogantes iniciales acerca del sentido de la filosofía.'
        ]],
        ['OA b', [
            'Analizan problemas filosóficos en textos introductorios identificando sus conceptos centrales y supuestos.',
            'Reconocen implicancias de los planteamientos filosóficos estudiados en situaciones de la vida cotidiana.'
        ]]
    ]],
    [2, 'Unidad 2: La realidad, el cambio y el sentido de la vida', [
        ['OA 02', [
            'Contrastan perspectivas metafísicas sobre el ser, la sustancia y el devenir en autores clásicos y modernos.',
            'Explican cómo las normas, creencias y concepciones de mundo influyen en distintas respuestas sobre el sentido de la existencia.',
            'Relacionan teorías ontológicas acerca del cambio y la permanencia con experiencias cotidianas de identidad personal.'
        ]],
        ['OA 03', [
            'Formulan preguntas ontológicas significativas sobre la existencia, el tiempo, la relación mente-cuerpo y la libertad humana.',
            'Distinguen conceptos ontológicos fundamentales como ser, esencia, apariencia, realidad y contingencia.',
            'Exponen oralmente o por escrito problemas referidos a la naturaleza de lo real usando categorías ontológicas.'
        ]],
        ['OA b', [
            'Reconstruyen conceptos, supuestos y métodos de razonamiento en textos ontológicos fundamentales.',
            'Vinculan problemas metafísicos acerca de lo real y el cambio con interrogantes de la experiencia cotidiana.'
        ]],
        ['OA d', [
            'Elaboran visiones personales frente a problemas ontológicos reconstruyendo y cuestionando posturas de diversos filósofos.',
            'Fundamentan puntos de vista propios acerca de la realidad y el sentido de la vida.'
        ]]
    ]],
    [3, 'Unidad 3: El conocimiento, la ciencia y la verdad', [
        ['OA 02', [
            'Analizan los supuestos históricos y culturales de distintas teorías sobre el conocimiento humano y el saber científico.',
            'Vinculan discusiones epistemológicas sobre la objetividad y el método científico con debates contemporáneos.',
            'Fundamentan la relevancia de examinar las creencias y criterios de validez que sustentan el conocimiento cotidiano.'
        ]],
        ['OA 04', [
            'Comparan corrientes epistemológicas (racionalismo, empirismo, criticismo, escepticismo) y concepciones de la verdad.',
            'Formulan preguntas epistemológicas significativas sobre los límites de la percepción, la razón y la certeza científica.',
            'Distinguen criterios de verdad (correspondencia, coherencia, consenso) aplicándolos a casos de conocimiento actual.'
        ]],
        ['OA a', [
            'Formulan interrogantes críticas sobre qué podemos conocer con certeza y qué damos por verdadero sin cuestionar.',
            'Exploran respuestas alternativas frente a problemas epistemológicos sobre ciencia, percepción y verdad.'
        ]],
        ['OA b', [
            'Analizan textos epistemológicos identificando sus supuestos, criterios de justificación y métodos de razonamiento.',
            'Evalúan las implicancias de distintas teorías del conocimiento en prácticas científicas y cotidianas.'
        ]]
    ]],
    [4, 'Unidad 4: Diálogo y conocimiento colectivo', [
        ['OA 05', [
            'Dialogan sobre grandes problemas de la ontología y/o la epistemología confrontando diversas perspectivas filosóficas.',
            'Articulan preguntas, objeciones y réplicas en seminarios o coloquios filosóficos integrando autores estudiados.',
            'Fundamentan y enriquecen sus visiones personales a partir de la deliberación filosófica colectiva.'
        ]],
        ['OA 06', [
            'Aplican principios de consistencia y rigurosidad lógica en diálogos filosóficos y ensayos escritos.',
            'Identifican razonamientos válidos e inválidos o falaces en discusiones ontológicas y epistemológicas.',
            'Utilizan métodos de razonamiento filosófico (análisis conceptual, contraejemplos, reducción al absurdo) para sostener posturas.'
        ]],
        ['OA c', [
            'Participan activamente en diálogos filosóficos pertinentes para su contexto sosteniendo posturas con argumentos.',
            'Valoran la controversia y la diversidad de perspectivas como factores esenciales para construir pensamiento crítico.'
        ]],
        ['OA d', [
            'Elaboran visiones personales rigurosas reconstruyendo fundamentos de diversos filósofos y planteando nuevos puntos de vista.',
            'Cuestionan críticamente supuestos propios y ajenos para consolidar una postura autónoma en el diálogo colectivo.'
        ]]
    ]]
]);

registrarPlan('IV° MEDIO', 'FILOSOFIA', {
    'OA 01': {
        eje: 'La filosofía permite cuestionar el conocimiento y las acciones del ser humano',
        categoria: 'Basal',
        descripcion: 'Explicar los alcances, límites y fines del quehacer filosófico, considerando sus aportes al conocimiento y la acción, así como su relación con otras disciplinas y formas del saber.'
    },
    'OA 02': {
        eje: 'La ética permite evaluar y mejorar los supuestos de nuestros actos',
        categoria: 'Basal',
        descripcion: 'Formular preguntas filosóficas referidas a la praxis que sean significativas para su vida, considerando diversas teorías éticas fundamentales y conceptos como la justicia, la libertad y la igualdad.'
    },
    'OA 03': {
        eje: 'Comprensión de problemas éticos y políticos contemporáneos',
        categoria: 'Basal',
        descripcion: 'Dialogar sobre problemas contemporáneos de la ética y la política, confrontando diversas perspectivas filosóficas y fundamentando visiones personales.'
    },
    'OA 04': {
        eje: 'Métodos de la Filosofía',
        categoria: 'Basal',
        descripcion: 'Evaluar diferentes tipos de argumentos presentes en textos filosóficos y fundamentar su validez o carácter falaz, considerando referentes teóricos, empíricos y del sentido común para apoyar o refutar una tesis.'
    },
    'OA 05': {
        eje: 'El impacto de la filosofía en la vida cotidiana',
        categoria: 'Basal',
        descripcion: 'Evaluar el impacto de ideas filosóficas relacionadas con la ontología, la epistemología y la ética en cuestiones actuales de la cultura, el mundo laboral, la tecnología, la política, las artes, entre otras posibilidades, utilizando diferentes formas de expresión y representación de ideas.'
    },
    'OA a': {
        eje: 'Habilidades Filosóficas',
        categoria: 'Basal',
        descripcion: 'Formular preguntas significativas para su vida a partir del análisis de conceptos y teorías filosóficas, poniendo en duda aquello que aparece como “cierto” o “dado” y proyectando diversas respuestas posibles.'
    },
    'OA b': {
        eje: 'Habilidades Filosóficas',
        categoria: 'Basal',
        descripcion: 'Buscar, evaluar y seleccionar rigurosamente fuentes disponibles en soportes impresos y digitales, considerando la validez, veracidad y responsabilidad de su autoría.'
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
    [1, 'Unidad 1: La filosofía permite cuestionar el conocimiento y las acciones del ser humano', [
        ['OA 01', [
            'Explican los alcances, límites y fines del quehacer filosófico.',
            'Analizan la especificidad del saber filosófico y su relación con las ciencias, las artes y otras formas del saber.'
        ]],
        ['OA b', [
            'Buscan, evalúan y seleccionan rigurosamente fuentes filosóficas impresas y digitales considerando su validez, veracidad y autoría.'
        ]],
        ['OA d', [
            'Reconocen los aportes de la filosofía al conocimiento y a la acción humana.',
            'Elaboran visiones personales reconstruyendo y cuestionando los fundamentos de diversos filósofos.'
        ]]
    ]],
    [2, 'Unidad 2: La ética permite evaluar y mejorar los supuestos de nuestros actos', [
        ['OA 02', [
            'Analizan dilemas éticos a partir de distintas perspectivas filosóficas.',
            'Formulan preguntas filosóficas referidas a la praxis considerando conceptos como justicia, libertad e igualdad.'
        ]],
        ['OA 04', [
            'Evalúan diferentes tipos de argumentos en textos éticos fundamentando su validez o carácter falaz.',
            'Utilizan referentes teóricos, empíricos y del sentido común para apoyar o refutar tesis morales.'
        ]],
        ['OA c', [
            'Formulan preguntas filosóficas relacionadas con situaciones de la vida cotidiana y dialogan valorando la diversidad de argumentos.'
        ]],
        ['OA d', [
            'Elaboran y fundamentan posturas éticas personales reconstruyendo y cuestionando perspectivas de diversos filósofos.'
        ]]
    ]],
    [3, 'Unidad 3: Comprensión de problemas éticos y políticos contemporáneos', [
        ['OA 03', [
            'Participan activamente en diálogos filosóficos sobre problemas contemporáneos de la ética y la política.',
            'Confrontan diversas perspectivas filosóficas fundamentando visiones personales.'
        ]],
        ['OA 04', [
            'Evalúan críticamente la validez o carácter falaz de argumentos presentes en debates éticos y políticos actuales.'
        ]],
        ['OA b', [
            'Defienden una postura personal mediante argumentos fundamentados en fuentes rigurosamente seleccionadas y verificadas.'
        ]],
        ['OA c', [
            'Comparan distintas perspectivas filosóficas frente a problemas éticos y políticos utilizando métodos de razonamiento filosófico.'
        ]]
    ]],
    [4, 'Unidad 4: El impacto de la filosofía en la vida cotidiana', [
        ['OA 05', [
            'Explican problemas de la sociedad contemporánea a partir de conceptos y teorías filosóficas.',
            'Evalúan el impacto de ideas ontológicas, epistemológicas y éticas en la cultura, el mundo laboral, la tecnología, la política y las artes.'
        ]],
        ['OA a', [
            'Investigan conceptos y teorías filosóficas relacionadas con fenómenos actuales formulando preguntas significativas.'
        ]],
        ['OA d', [
            'Relacionan ideas filosóficas con situaciones de la cultura, tecnología, política, arte y mundo laboral planteando nuevos puntos de vista.'
        ]]
    ]]
]);

// ============================================================================
// 2. ARTES VISUALES (1° BÁSICO A II° MEDIO — Programas de Estudio MINEDUC)
// ============================================================================

// --- 1° BÁSICO (AR01: 5 OAs oficiales) ---
registrarPlan('1° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Expresar y crear trabajos de arte a partir de la observación del: entorno natural (paisaje, animales y plantas); entorno cultural (vida cotidiana y familiar); entorno artístico (obras de arte local, chileno, latinoamericano y del resto del mundo).'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Experimentar y aplicar elementos del lenguaje visual en sus trabajos de arte: línea (gruesa, delgada, recta, ondulada e irregular); color (puro, mezclado, fríos y cálidos); textura (visual y táctil).'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Expresar emociones e ideas en sus trabajos de arte a partir de la experimentación con: materiales de modelado, de reciclaje, naturales, papeles, cartones, pegamentos, lápices, pinturas, textiles e imágenes digitales; herramientas para dibujar, pintar, cortar, modelar y unir (tijeras, pinceles, otros); procedimientos de dibujo, pintura, collage, escultura, dibujo digital y otros.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Observar y comunicar oralmente sus primeras impresiones de lo que sienten y piensan de obras de arte por variados medios.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Explicar sus preferencias frente al trabajo de arte personal y de sus pares, usando elementos del lenguaje visual.'
    }
}, [
    [1, 'Unidad 1: Materiales y herramientas', [
        ['OA 01', [
            'Crean dibujos y pinturas a partir de la observación directa de su entorno familiar, escolar y natural cercano.',
            'Representan animales, plantas o espacios de su sala y patio utilizando lápices de colores y témperas.',
            'Identifican detalles visuales de su entorno cercano para incorporarlos en sus primeras composiciones artísticas.'
        ]],
        ['OA 02', [
            'Experimentan con tipos de líneas (gruesas, delgadas, rectas, onduladas e irregulares) en dibujos libres y guiados.',
            'Trazan líneas de distintos grosores y direcciones explorando diferentes presiones y posiciones del lápiz o pincel.',
            'Reconocen líneas rectas, onduladas e irregulares en objetos cotidianos y las aplican en sus trabajos iniciales.'
        ]],
        ['OA 03', [
            'Exploran el uso seguro de lápices, pinturas, papeles, tijeras y pegamentos en ejercicios de dibujo y collage.',
            'Manipulan materiales de papel, cartón y pegamento para recortar, rasgar y adherir figuras simples.',
            'Expresan ideas propias combinando pinceles, lápices de cera y papeles de colores con cuidado del espacio de trabajo.'
        ]],
        ['OA 04', [
            'Comunican oralmente lo que sienten e imaginan al observar obras de arte figurativas de animales, niños y familias.',
            'Nombran elementos reconocibles (personas, mascotas, lugares) en pinturas observadas en láminas o proyecciones.',
            'Expresan mediante gestos o relatos breves sus primeras impresiones frente a retratos y escenas infantiles.'
        ]]
    ]],
    [2, 'Unidad 2: Las emociones y la vida cotidiana', [
        ['OA 01', [
            'Representan escenas de su vida cotidiana, juegos y celebraciones familiares a partir de la observación de obras chilenas.',
            'Dibujan actividades diarias compartidas con su familia, amistades o comunidad escolar con detalle visual.',
            'Crean trabajos inspirados en costumbres cotidianas observadas en pinturas de artistas chilenos.'
        ]],
        ['OA 02', [
            'Aplican colores puros y mezclados para expresar distintas emociones en autorretratos y escenas familiares.',
            'Exploran mezclas básicas de témpera sobre el soporte para obtener nuevos tonos según su intención emotiva.',
            'Combinan líneas expresivas y colores puros en representaciones de alegría, calma, sorpresa o enojo.'
        ]],
        ['OA 03', [
            'Modelan figuras humanas y animales expresando emociones con plasticina, greda o materiales reciclados.',
            'Utilizan procedimientos de amasado, pellizco y unión para construir personajes cotidianos en volumen.',
            'Crean collages emotivos integrando recortes de revistas, textiles y dibujos sobre situaciones familiares.'
        ]],
        ['OA 04', [
            'Describen oralmente emociones, personajes y colores observados en pinturas chilenas y latinoamericanas.',
            'Relacionan las expresiones faciales y colores de obras observadas con sentimientos propios de la vida diaria.',
            'Comentan qué historias o momentos familiares les recuerdan las obras de arte presentadas en clases.'
        ]],
        ['OA 05', [
            'Mencionan qué les gusta de sus trabajos y los de sus compañeros refiriéndose a líneas y colores utilizados.',
            'Señalan con respeto aspectos llamativos de las emociones y colores presentes en las obras del curso.',
            'Explican por qué eligieron determinados colores o trazos para expresar una emoción en su trabajo personal.'
        ]]
    ]],
    [3, 'Unidad 3: Diversos procedimientos, materiales y formas de expresión', [
        ['OA 01', [
            'Crean trabajos visuales inspirados en paisajes, plantas e insectos de su entorno natural y en obras del arte universal.',
            'Observan características de árboles, flores, montañas o insectos locales para recrearlos con sello personal.',
            'Establecen vínculos visuales entre obras de paisajes del mundo y los entornos naturales que conocen.'
        ]],
        ['OA 02', [
            'Distinguen y aplican colores cálidos y fríos en composiciones pictóricas y collages sobre el paisaje.',
            'Asocian gamas cálidas y frías a momentos del día o estaciones del año en sus pinturas de paisaje.',
            'Combinan líneas onduladas e irregulares con contrastes cálido-frío para destacar elementos naturales.'
        ]],
        ['OA 03', [
            'Combinan procedimientos de pintura, corte, plegado, collage y dibujo digital simple para expresar ideas propias.',
            'Experimentan con herramientas digitales básicas o pinceles variados para crear paisajes imaginados.',
            'Aplican técnicas de recorte, plegado y pegado de papeles y cartones para dar variedad a sus composiciones.'
        ]],
        ['OA 04', [
            'Expresan impresiones personales frente a paisajes y esculturas de artistas locales y del resto del mundo.',
            'Describen qué sensaciones de temperatura, calma o movimiento les transmiten los paisajes observados.',
            'Formulan comentarios orales sobre los materiales que reconocen en obras visuales de distintas culturas.'
        ]],
        ['OA 05', [
            'Explican sus preferencias en exposiciones de aula usando términos simples de color y línea.',
            'Identifican qué procedimientos o materiales resultaron más atractivos en sus trabajos de paisaje y los de sus pares.',
            'Comentan sus preferencias respecto al uso de colores cálidos y fríos en las creaciones expuestas.'
        ]]
    ]],
    [4, 'Unidad 4: Temáticas diversas; texturas visuales y táctiles', [
        ['OA 01', [
            'Desarrollan trabajos de arte integrando observaciones de animales marinos, aves, flora y obras de artesanía local.',
            'Crean composiciones originales inspiradas en la observación de piezas artesanales chilenas y seres vivos del entorno.',
            'Representan detalles de plumajes, escamas, cortezas y tejidos observados en su medio natural y cultural.'
        ]],
        ['OA 02', [
            'Experimentan y aplican texturas táctiles y visuales con materiales naturales, textiles, papeles y frottage.',
            'Diferencian superficies ásperas, suaves, rugosas y lisas al tacto y las recrean mediante tramas gráficas.',
            'Integran líneas variadas, colores y texturas visuales/táctiles en una misma obra expresiva.'
        ]],
        ['OA 03', [
            'Elaboran relieves y pequeñas esculturas combinando materiales de reciclaje, elementos naturales y pintura.',
            'Unen semillas, hojas secas, lanas, telas y cartones empleando pegamentos y herramientas con destreza.',
            'Experimentan con técnicas mixtas sobre soportes rígidos para resaltar las texturas de sus creaciones.'
        ]],
        ['OA 04', [
            'Comunican sensaciones e ideas que les provocan obras artísticas con ricas texturas visuales y táctiles.',
            'Describen cómo imaginan que se sentirían al tacto las superficies representadas en pinturas y relieves observados.',
            'Expresan oralmente sus impresiones frente a artesanías y esculturas con diversos materiales de su entorno.'
        ]],
        ['OA 05', [
            'Justifican sus preferencias frente a trabajos propios y de pares identificando líneas, colores y texturas.',
            'Valoran la diversidad de texturas táctiles y visuales logradas en las producciones finales del curso.',
            'Explican qué elementos del lenguaje visual prefieren en su trabajo anual y por qué.'
        ]]
    ]]
]);

// --- 2° BÁSICO (AR02: 5 OAs oficiales) ---
registrarPlan('2° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Expresar y crear trabajos de arte a partir de la observación del: entorno natural (figura humana y paisajes chilenos); entorno cultural (personas y patrimonio cultural de Chile); entorno artístico (obras de arte local, chileno, latinoamericano y del resto del mundo).'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Experimentar y aplicar elementos del lenguaje visual (incluidos los del nivel anterior) en sus trabajos de arte: línea (vertical, horizontal, diagonal, espiral y quebrada); color (primarios y secundarios); formas (geométricas).'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Expresar emociones e ideas en sus trabajos de arte, a partir de la experimentación con: materiales de modelado, de reciclaje, naturales, papeles, cartones, pegamentos, lápices, pinturas, textiles e imágenes digitales; herramientas para dibujar, pintar, cortar, modelar, unir y tecnológicas (pincel, tijera, mirete, computador, entre otras); procedimientos de dibujo, pintura, collage, escultura, dibujo digital, entre otros.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Comunicar y explicar sus impresiones de lo que sienten y piensan de obras de arte por variados medios.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Explicar sus preferencias frente al trabajo de arte personal y de sus pares, usando elementos del lenguaje visual.'
    }
}, [
    [1, 'Unidad 1: El paisaje y las personas del entorno', [
        ['OA 01', [
            'Crean pinturas y dibujos inspirados en paisajes chilenos (norte, centro, sur) y en las personas de su entorno cercano.',
            'Representan elementos naturales y personas del entorno combinando observación directa con imaginación visual.',
            'Observan posturas y actividades de personas del entorno para incorporarlas en composiciones de paisajes chilenos.'
        ]],
        ['OA 02', [
            'Aplican líneas verticales, horizontales, diagonales, espirales y quebradas en composiciones del entorno natural.',
            'Utilizan líneas diagonales y espirales para sugerir movimiento del viento, agua o personajes fantásticos.',
            'Combinan líneas rectas horizontales y verticales para estructurar elementos del paisaje chileno.'
        ]],
        ['OA 03', [
            'Experimentan con témpera, acuarela, papeles y herramientas de corte en representaciones de paisajes y personas del entorno.',
            'Exploran técnicas de aguada o veladura simple con pinceles de distintos tamaños en trabajos sobre la naturaleza.',
            'Integran dibujo digital básico o collage con papeles pintados para representar escenas de su localidad.'
        ]],
        ['OA 04', [
            'Explican oralmente o mediante dibujos las sensaciones que les producen paisajes de pintores chilenos.',
            'Describen detalles de retratos y paisajes chilenos señalando qué elementos llaman más su atención.',
            'Comunican sus impresiones sobre la postura y movimiento de figuras humanas en obras observadas.'
        ]]
    ]],
    [2, 'Unidad 2: Patrimonio cultural de Chile', [
        ['OA 01', [
            'Crean obras visuales basadas en fiestas tradicionales, artesanías y patrimonio cultural de las regiones de Chile.',
            'Observan máscaras, textiles y cerámicas patrimoniales chilenas para proponer diseños visuales propios.',
            'Representan tradiciones culturales locales integrando detalles de vestuario, arquitectura o instrumentos típicos.'
        ]],
        ['OA 02', [
            'Integran formas geométricas, líneas quebradas y espirales en diseños inspirados en artesanía tradicional chilena.',
            'Componen cenefas, guardas y patrones simétricos combinando cuadrados, triángulos, círculos y rectángulos.',
            'Aplican contrastes entre colores primarios y secundarios para destacar formas geométricas en sus creaciones.'
        ]],
        ['OA 03', [
            'Construyen objetos y relieves combinando collage textil, cartones, materiales reciclados y dibujo digital.',
            'Utilizan tijeras, pegamentos y herramientas tecnológicas con precisión y cuidado para elaborar piezas inspiradas en el patrimonio.',
            'Experimentan procedimientos variados de estampado simple, pintura y ensamblaje para expresar ideas culturales.'
        ]],
        ['OA 04', [
            'Describen y explican sus impresiones sobre piezas de patrimonio cultural y artístico chileno (cerámica, cestería, textil).',
            'Identifican formas geométricas, líneas y colores presentes en objetos patrimoniales de pueblos originarios y artesanía local.',
            'Explican por qué consideran valiosas las expresiones artísticas patrimoniales observadas.'
        ]],
        ['OA 05', [
            'Comparan respetuosamente trabajos del curso utilizando criterios de forma geométrica, línea y colorido.',
            'Explican sus preferencias frente a las creaciones inspiradas en tradiciones chilenas usando lenguaje visual básico.',
            'Reconocen ideas originales en la combinación de materiales realizada por sus compañeros.'
        ]]
    ]],
    [3, 'Unidad 3: Figura humana y paisajes de Chile', [
        ['OA 01', [
            'Representan la figura humana, oficios y paisajes regionales de Chile en trabajos bidimensionales y tridimensionales.',
            'Observan obras costumbristas y paisajistas chilenas y latinoamericanas para crear escenas de distintas zonas del país.',
            'Retratan figuras humanas en paisajes urbanos y rurales de Chile destacando gestos, posturas y vestimentas.'
        ]],
        ['OA 02', [
            'Obtienen colores secundarios a partir de la mezcla de primarios y los aplican con intención expresiva en paisajes.',
            'Experimentan distintas proporciones al mezclar rojo, amarillo y azul para lograr verdes, naranjas y violetas.',
            'Asocian colores primarios y secundarios a climas y atmósferas en representaciones de paisajes y figuras humanas.'
        ]],
        ['OA 03', [
            'Modelan figuras humanas expresivas utilizando greda, pastas de modelar y herramientas como estecas o miretes.',
            'Emplean técnicas de unión segura y texturado superficial en esculturas pequeñas sobre personas y oficios de Chile.',
            'Expresan ideas sobre los paisajes de Chile mediante pinturas, collages textiles y dibujos digitales.'
        ]],
        ['OA 04', [
            'Comunican lo que sienten y piensan frente a figuras humanas y paisajes del arte chileno y latinoamericano.',
            'Explican qué sensaciones transmiten los personajes y paisajes observados relacionándolas con gestos y colores de la obra.',
            'Comparten por medios orales o escritos breves interpretaciones sobre obras de artistas chilenos.'
        ]],
        ['OA 05', [
            'Explican qué trabajos propios o de sus pares logran mayor expresividad según el uso de colores primarios y secundarios.',
            'Señalan aspectos logrados en la representación de la figura humana y el paisaje en los trabajos de clases.',
            'Justifican sus preferencias frente a composiciones propias y ajenas valorando el esfuerzo creativo.'
        ]]
    ]],
    [4, 'Unidad 4: Diversas actividades, paisajes e ideas', [
        ['OA 01', [
            'Elaboran proyectos visuales combinando la observación de fauna chilena y obras de arte universal.',
            'Crean composiciones temáticas integrando observaciones del entorno natural, cultural y artístico trabajadas durante el año.',
            'Representan animales autóctonos en su hábitat observando fotografías, ilustraciones y esculturas de referencia.'
        ]],
        ['OA 02', [
            'Combinan formas geométricas, tipos de líneas, colores primarios/secundarios y texturas del nivel anterior.',
            'Organizan intencionadamente líneas y formas geométricas en planos y volúmenes con propósito expresivo.',
            'Enriquecen superficies pictóricas y escultóricas contrastando colores primarios/secundarios con texturas táctiles.'
        ]],
        ['OA 03', [
            'Realizan esculturas y ensamblajes con materiales naturales y de reciclaje demostrando manejo de unión y acabado.',
            'Aplican procedimientos de pintura, collage y modelado integrando herramientas manuales y digitales según su proyecto.',
            'Prueban distintas combinaciones de papeles, textiles y elementos naturales para lograr expresividad en su obra final.'
        ]],
        ['OA 04', [
            'Comunican sus interpretaciones frente a esculturas y pinturas de diversas épocas y culturas.',
            'Explican sus impresiones sobre obras de fauna o temáticas diversas relacionando materiales, formas y sensaciones.',
            'Expresan por medios verbales o visuales qué ideas les sugieren obras universales y latinoamericanas observadas.'
        ]],
        ['OA 05', [
            'Fundamentan sus preferencias frente a sus creaciones y las de sus pares empleando vocabulario visual del nivel.',
            'Evalúan con criterios sencillos qué elementos del lenguaje visual (línea, color primario/secundario, forma geométrica) destacan en la muestra final.',
            'Comunican qué aprendieron al experimentar con diversos materiales y procedimientos a lo largo del año.'
        ]]
    ]]
]);

// --- 3° BÁSICO (AR03: 5 OAs oficiales) ---
registrarPlan('3° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte con un propósito expresivo personal y basados en la observación del: entorno natural (animales, plantas y fenómenos naturales); entorno cultural (creencias de distintas culturas: mitos, seres imaginarios, dioses, fiestas, tradiciones, otros); entorno artístico (arte de la Antigüedad y movimientos artísticos como fauvismo, expresionismo y art nouveau).'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Aplicar elementos del lenguaje visual (incluidos los de niveles anteriores) en sus trabajos de arte, con diversos propósitos expresivos y creativos: color (frío, cálido y expresivo); textura (en plano y volumen); forma (real y recreada).'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte a partir de experiencias, intereses y temas del entorno natural y artístico, demostrando manejo de: materiales de modelado, de reciclaje, naturales, papeles, cartones, pegamentos, lápices, pinturas, textiles e imágenes digitales; herramientas para dibujar, pintar, cortar, modelar, unir y tecnológicas (pincel, tijera, mirete, computador, cámara fotográfica, entre otras); procedimientos de dibujo, pintura, grabado, escultura, técnicas mixtas, artesanía, fotografía, entre otros.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Describir sus observaciones de obras de arte y objetos, usando elementos del lenguaje visual y expresando lo que sienten y piensan.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Describir fortalezas y aspectos a mejorar en el trabajo de arte personal y de sus pares, usando criterios de uso de materiales, procedimientos técnicos y propósito expresivo.'
    }
}, [
    [1, 'Unidad 1: El entorno natural, animales, plantas y fenómenos naturales', [
        ['OA 01', [
            'Crean pinturas y grabados simples con propósito expresivo basados en fenómenos naturales (tormentas, erupciones, estaciones) y flora/fauna.',
            'Registran mediante bocetos de observación directa características de plantas, insectos, aves o paisajes cercanos.',
            'Expresan una intención personal clara (calma, asombro, fuerza) al representar fenómenos de la naturaleza.'
        ]],
        ['OA 02', [
            'Aplican gamas de colores cálidos, fríos y expresivos junto a texturas en plano para representar fenómenos de la naturaleza.',
            'Recrean y transforman formas reales de animales y plantas en composiciones con intención estética propia.',
            'Combinan texturas visuales en superficies planas para diferenciar follajes, aguas, rocas o cielos.'
        ]],
        ['OA 03', [
            'Demuestran manejo de procedimientos de pintura, frottage y monocopia utilizando pinceles, esponjas y soportes variados.',
            'Utilizan herramientas de dibujo y pintura con control del trazo, limpieza y cuidado de los materiales naturales o reciclados.',
            'Experimentan técnicas mixtas integrando papeles, pigmentos y fotografía simple del entorno natural.'
        ]],
        ['OA 04', [
            'Describen obras pictóricas sobre la naturaleza identificando colores, formas reales o recreadas y sensaciones evocadas.',
            'Explican cómo los artistas observados usan el color cálido, frío o las texturas para transmitir la fuerza del entorno natural.',
            'Expresan oralmente o por escrito qué sienten y piensan frente a representaciones artísticas de animales y paisajes.'
        ]],
        ['OA 05', [
            'Identifican logros y aspectos a mejorar en el manejo de materiales pictóricos en sus trabajos y los de sus compañeros.',
            'Evalúan si el uso de colores y texturas en plano permitió comunicar el propósito expresivo sobre el fenómeno natural.',
            'Formulan sugerencias concretas y respetuosas sobre el acabado de pinturas y grabados de sus pares.'
        ]]
    ]],
    [2, 'Unidad 2: Creencias de distintas culturas: mitos, seres imaginarios, dioses y fiestas', [
        ['OA 01', [
            'Diseñan y modelan seres mitológicos, máscaras festivas y dioses inspirados en relatos y tradiciones de diversas culturas.',
            'Investigan rasgos simbólicos de mitos y festividades culturales para crear personajes propios con intención expresiva.',
            'Integran elementos del entorno natural y cultural en la invención visual de criaturas imaginarias y deidades.'
        ]],
        ['OA 02', [
            'Recrean formas reales e imaginarias incorporando texturas táctiles en volumen tridimensional.',
            'Aplican colores expresivos para destacar rasgos fantásticos, rituales o festivos en máscaras y figuras modeladas.',
            'Combinan texturas lisas, rugosas y grabadas sobre volúmenes para enriquecer la superficie de seres mitológicos.'
        ]],
        ['OA 03', [
            'Elaboran esculturas, máscaras o títeres mediante modelado, papel maché y ensamblaje de materiales reciclados y textiles.',
            'Manejan herramientas de corte, unión y modelado (tijeras, miretes, estecas) con destreza y seguridad en trabajos volumétricos.',
            'Incorporan aplicaciones textiles, plumas, cartones y pintura decorativa demostrando dominio de técnicas mixtas.'
        ]],
        ['OA 04', [
            'Observan y describen objetos rituales, máscaras y representaciones mitológicas usando vocabulario de forma y textura.',
            'Comunican lo que sienten y piensan frente a imágenes de seres fantásticos y fiestas tradicionales de distintas culturas.',
            'Identifican similitudes y diferencias visuales entre máscaras o deidades de diversas tradiciones culturales.'
        ]],
        ['OA 05', [
            'Evalúan fortalezas en la construcción tridimensional y el logro del propósito expresivo propio y de sus pares.',
            'Describen aspectos técnicos a mejorar en la unión de materiales reciclados, textiles o acabado superficial de las esculturas.',
            'Verifican que los colores y texturas aplicados refuercen el carácter mítico o festivo propuesto.'
        ]]
    ]],
    [3, 'Unidad 3: Arte de la Antigüedad y movimientos artísticos', [
        ['OA 01', [
            'Crean trabajos visuales inspirados en la pintura mural, cerámica, mosaicos y escultura del arte de la Antigüedad (Egipto, Grecia, Roma).',
            'Reinterpretan escenas cotidianas, figuras de perfil o motivos geométricos antiguos con un propósito expresivo actual.',
            'Diseñan vasijas, relieves o mosaicos incorporando referentes observados de civilizaciones de la Antigüedad.'
        ]],
        ['OA 02', [
            'Aplican formas reales y recreadas, líneas de contorno y contrastes de color en relieves y mosaicos escolares.',
            'Modelan texturas en volumen y plano inspiradas en bajorrelieves, frisos y cerámicas antiguas.',
            'Emplean gamas cromáticas cálidas, terrosas y contrastantes acordes a su propósito creativo.'
        ]],
        ['OA 03', [
            'Combinan técnicas mixtas de relieve, mosaico en papel/cartón, cerámica en frío y registro fotográfico básico.',
            'Demuestran manejo prolijo del corte de teselas, esgrafiado en arcilla o pintura mural en formato grupal.',
            'Utilizan cámara fotográfica o computador para documentar y editar detalles de sus creaciones inspiradas en la Antigüedad.'
        ]],
        ['OA 04', [
            'Describen características visuales, temas y sensaciones frente a obras emblemáticas de la Antigüedad clásica.',
            'Analizan el uso de formas reales o estilizadas, colores y texturas en murales egipcios, vasijas griegas y mosaicos romanos.',
            'Expresan ideas personales sobre cómo vivían las personas representadas en las obras de la Antigüedad.'
        ]],
        ['OA 05', [
            'Comentan constructivamente la prolijidad técnica y el uso de procedimientos en las obras del curso.',
            'Identifican fortalezas en la aplicación de técnicas de mosaico, relieve o cerámica en sus propios trabajos y los de pares.',
            'Proponen mejoras concretas respecto a la claridad de las formas y coherencia con el propósito expresivo.'
        ]]
    ]],
    [4, 'Unidad 4: Fauvismo, expresionismo y art nouveau', [
        ['OA 01', [
            'Crean pinturas y diseños decorativos con sello personal inspirados en obras del fauvismo, expresionismo y art nouveau.',
            'Observan pinturas fauvistas, expresionistas y diseños art nouveau para expresar emociones o motivos naturales propios.',
            'Elaboran retratos, paisajes o afiches decorativos reinterpretando libremente los referentes artísticos del período.'
        ]],
        ['OA 02', [
            'Utilizan color expresivo no naturalista, líneas onduladas orgánicas y formas recreadas con intención estética.',
            'Contrastan colores cálidos y fríos con libertad expresiva para enfatizar estados anímicos en sus composiciones.',
            'Integran texturas visuales en el plano mediante pinceladas marcadas y ritmos lineales decorativos.'
        ]],
        ['OA 03', [
            'Ejecutan proyectos de pintura, grabado escolar y fotografía o imagen digital aplicando los procedimientos aprendidos en el año.',
            'Demuestran dominio en el uso de pinceles, rodillos o herramientas digitales para lograr trazos y contrastes expresivos.',
            'Combinan dibujo, pintura y técnicas mixtas cuidando la presentación y limpieza final de sus producciones.'
        ]],
        ['OA 04', [
            'Comparan obras fauvistas, expresionistas y modernistas describiendo el uso expresivo del color, la línea y la forma.',
            'Comunican qué emociones o atmósferas les transmiten obras de Matisse, Kirchner, Munch o Mucha.',
            'Describen los materiales y procedimientos visuales que distinguen en obras de estos movimientos artísticos.'
        ]],
        ['OA 05', [
            'Autoevalúan y coevalúan los trabajos expuestos considerando materiales, técnica y claridad del propósito expresivo.',
            'Identifican los principales avances técnicos logrados durante el año en pintura, grabado, escultura o fotografía.',
            'Describen con argumentos visuales qué fortalezas destacan en los proyectos finales de sus compañeros.'
        ]]
    ]]
]);

// --- 4° BÁSICO (AR04: 5 OAs oficiales) ---
registrarPlan('4° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte con un propósito expresivo personal y basados en la observación del: entorno natural (naturaleza y paisaje americano); entorno cultural (América y sus tradiciones: cultura precolombina, tradiciones y artesanía americana); entorno artístico (arte precolombino y de movimientos artísticos como muralismo mexicano, naif y surrealismo).'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Aplicar elementos del lenguaje visual (incluidos los de niveles anteriores) en sus trabajos de arte, con diversos propósitos expresivos y creativos: líneas de contorno; color (tono y matiz); forma (figurativa y no figurativa).'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte a partir de experiencias, intereses y temas del entorno natural, cultural y artístico, demostrando manejo de: materiales de modelado, de reciclaje, naturales, papeles, cartones, pegamentos, lápices, pinturas, textiles e imágenes digitales; herramientas para dibujar, pintar, cortar, modelar, unir y tecnológicas (pincel, tijera, mirete, computador, cámara fotográfica, entre otras); procedimientos de dibujo, pintura, grabado, escultura, técnicas mixtas, artesanía, fotografía, entre otros.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Describir sus observaciones de obras de arte y objetos, usando elementos del lenguaje visual y expresando lo que sienten y piensan.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Describir fortalezas y aspectos a mejorar en el trabajo de arte personal y de sus pares, aplicando criterios de manejo de materiales, procedimientos técnicos y propósito expresivo.'
    }
}, [
    [1, 'Unidad 1: Entorno natural y paisaje americano', [
        ['OA 01', [
            'Crean pinturas y paisajes tridimensionales basados en selvas, altiplanos, cordilleras y costas del continente americano.',
            'Observan diversidad geográfica y climática de América en fotografías y obras artísticas para formular propuestas expresivas.',
            'Representan flora, fauna y relieves característicos de distintos ecosistemas americanos con intención personal.'
        ]],
        ['OA 02', [
            'Experimentan variaciones de tono y matiz del color y líneas de contorno para dar profundidad al paisaje americano.',
            'Aplican degradaciones tonales (aclarado y oscurecido) para diferenciar planos cercanos y lejanos.',
            'Delimitan formas figurativas del entorno natural americano empleando líneas de contorno de distinto espesor.'
        ]],
        ['OA 03', [
            'Aplican procedimientos de pintura acrílica/témpera, pastel graso y fotografía de elementos naturales con dominio técnico.',
            'Manejan herramientas de dibujo, pintura y registro fotográfico logrando limpieza y precisión en sus composiciones.',
            'Experimentan mezclas de materiales naturales y papeles pintados para construir relieves de paisajes americanos.'
        ]],
        ['OA 04', [
            'Describen tonos, matices y formas en pinturas de paisajes latinoamericanos comunicando sus impresiones personales.',
            'Identifican líneas de contorno y efectos de profundidad empleados por artistas para representar América.',
            'Expresan oralmente o por escrito qué sentimientos les despierta la observación de paisajes naturales americanos.'
        ]],
        ['OA 05', [
            'Evalúan el manejo del color (tonos y matices) y de las herramientas pictóricas en sus obras y las de sus pares.',
            'Describen fortalezas en la representación de planos y contornos en los paisajes elaborados por el curso.',
            'Proponen mejoras concretas en el uso de materiales y claridad del propósito expresivo.'
        ]]
    ]],
    [2, 'Unidad 2: Culturas precolombinas y artesanías americanas', [
        ['OA 01', [
            'Elaboran piezas inspiradas en textiles, cerámicas y orfebrería de culturas precolombinas (maya, azteca, inca y pueblos originarios en Chile).',
            'Observan iconografía, diseños y funciones de artesanías tradicionales americanas para crear trabajos propios.',
            'Expresan respeto e interés por las tradiciones visuales de América a través de propuestas bidimensionales o en volumen.'
        ]],
        ['OA 02', [
            'Combinan formas figurativas y no figurativas (geométricas/simbólicas) y líneas de contorno definidas en diseños precolombinos.',
            'Aplican variaciones de tono y matiz inspiradas en pigmentos terrosos, minerales y tintes naturales americanos.',
            'Contrastan figuras estilizadas de animales o deidades con patrones no figurativos repetitivos.'
        ]],
        ['OA 03', [
            'Demuestran manejo en procedimientos de artesanía textil simple, grabado en relieve y modelado cerámico.',
            'Utilizan telar de cartón, rodillos, miretes o herramientas de esgrafiado siguiendo procedimientos técnicos adecuados.',
            'Integran materiales reciclados, fibras y pigmentos logrando buena terminación en sus objetos inspirados en América.'
        ]],
        ['OA 04', [
            'Describen objetos de arte precolombino y artesanía americana identificando simetrías, formas, colores y función simbólica.',
            'Diferencian formas figurativas y no figurativas presentes en cerámicas, tejidos y orfebrería observados.',
            'Comunican sus apreciaciones estéticas sobre el valor patrimonial y expresivo de las artesanías americanas.'
        ]],
        ['OA 05', [
            'Identifican fortalezas y mejoras posibles en el acabado técnico de los objetos artesanales elaborados en clases.',
            'Evalúan el uso pertinente de herramientas de modelado, tejido o grabado en trabajos propios y de pares.',
            'Verifican la coherencia entre los diseños geométricos o figurativos elegidos y el propósito expresivo.'
        ]]
    ]],
    [3, 'Unidad 3: Pintura y escultura de culturas precolombinas y americanas', [
        ['OA 01', [
            'Crean relieves, tótems o esculturas inspirados en la cosmovisión y tradiciones festivas de los pueblos de América.',
            'Observan estelas, monolitos, murales y arquitectura ceremonial americana para proponer obras con sello propio.',
            'Representan escenas festivas o mitológicas americanas conectando la observación cultural con ideas personales.'
        ]],
        ['OA 02', [
            'Utilizan contrastes de tonos y matices junto a formas figurativas estilizadas y abstractas en volumen.',
            'Definen planos y relieves escultóricos mediante líneas de contorno grabadas o incisas sobre la superficie.',
            'Aplican armonías de color y gradaciones tonales en pinturas y policromía de esculturas.'
        ]],
        ['OA 03', [
            'Construyen esculturas y ensamblajes con cartón, greda, madera o reciclaje asegurando estabilidad y unión firme.',
            'Combinan procedimientos de tallado en material blando, modelado, ensamblaje y pintura decorativa con destreza.',
            'Registran fotográficamente distintos ángulos de sus esculturas para apreciar su tridimensionalidad.'
        ]],
        ['OA 04', [
            'Analizan oralmente esculturas monolíticas, murales antiguos y fiestas tradicionales americanas usando lenguaje visual.',
            'Describen cómo los tonos, matices y formas figurativas o no figurativas comunican ideas en obras americanas.',
            'Comparten qué emociones o interrogantes les provocan las esculturas precolombinas observadas.'
        ]],
        ['OA 05', [
            'Revisan críticamente sus esculturas y las de sus compañeros considerando uso de materiales y propósito expresivo.',
            'Identifican aciertos estructurales y aspectos por reforzar en la estabilidad y terminación de los relieves y tótems.',
            'Valoran la aplicación intencionada del lenguaje visual en las obras tridimensionales del curso.'
        ]]
    ]],
    [4, 'Unidad 4: Muralismo mexicano, arte naif y surrealismo', [
        ['OA 01', [
            'Realizan proyectos pictóricos colectivos e individuales inspirados en el muralismo mexicano, el arte naif y el surrealismo.',
            'Crean composiciones oníricas, narrativas o cotidianas integrando referentes artísticos latinoamericanos y universales.',
            'Expresan posturas, sueños o temas significativos de su entorno a partir de la observación de estos movimientos.'
        ]],
        ['OA 02', [
            'Integran líneas de contorno expresivas, riqueza de matices y formas figurativas/oníricas o no figurativas.',
            'Exploran transiciones suaves y contrastantes de tono y matiz para generar atmósferas surrealistas o murales.',
            'Articulan formas figurativas reales con elementos simbólicos o no figurativos con propósito creativo.'
        ]],
        ['OA 03', [
            'Ejecutan murales en papel/cartón, técnicas mixtas y fotomontajes o imágenes digitales creativas.',
            'Demuestran dominio de herramientas pictóricas, de recorte y edición digital básica en proyectos finales.',
            'Organizan materiales y procedimientos de trabajo colaborativo respetando tiempos y roles en producciones de gran formato.'
        ]],
        ['OA 04', [
            'Comparan obras de Rivera, Siqueiros, Rousseau, Kahlo, Matta o Miró describiendo sus elementos visuales e ideas.',
            'Identifican rasgos distintivos del muralismo, el arte naif y el surrealismo en cuanto a forma, tono, matiz y temática.',
            'Comunican opiniones fundamentadas sobre lo que sienten y piensan frente a estas corrientes artísticas.'
        ]],
        ['OA 05', [
            'Fundamentan fortalezas y aspectos a mejorar del proyecto anual considerando técnica, materiales y originalidad expresiva.',
            'Evalúan el desempeño individual y grupal en el uso de procedimientos pictóricos, escultóricos o digitales durante el año.',
            'Reconocen sus progresos en la aplicación del lenguaje visual al comentar las obras expuestas al cierre.'
        ]]
    ]]
]);

// --- 5° BÁSICO (AR05: 5 OAs oficiales) ---
registrarPlan('5° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte y diseños a partir de sus propias ideas y de la observación del: entorno cultural (Chile, su paisaje y sus costumbres en el pasado y en el presente); entorno artístico (impresionismo y postimpresionismo; y diseño en Chile, Latinoamérica y del resto del mundo).'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Aplicar y combinar elementos del lenguaje visual (incluidos los de niveles anteriores) en trabajos de arte y diseños con diferentes propósitos expresivos y creativos: color (complementario); formas (abiertas y cerradas); luz y sombra.'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte y diseños a partir de diferentes desafíos y temas del entorno cultural y artístico, demostrando dominio en el uso de: materiales de modelado, de reciclaje, naturales, papeles, cartones, pegamentos, lápices, pinturas, textiles e imágenes digitales; herramientas para dibujar, pintar, cortar, unir, modelar y tecnológicas (brocha, sierra de calar, esteca, cámara de video y proyector multimedia, entre otros); procedimientos de pintura, escultura, construcción, fotografía, video, diseño gráfico digital, entre otros.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Analizar e interpretar obras de arte y diseño en relación con la aplicación del lenguaje visual, contextos, materiales, estilos u otros.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Describir y comparar trabajos de arte y diseños personales y de sus pares, considerando: fortalezas y aspectos a mejorar; uso de materiales y procedimientos; aplicación de elementos del lenguaje visual; propósitos expresivos.'
    }
}, [
    [1, 'Unidad 1: El entorno cultural, paisaje y costumbres de Chile; impresionismo y postimpresionismo', [
        ['OA 01', [
            'Crean pinturas al aire libre o de taller sobre paisajes y costumbres chilenas dialogando con el impresionismo y postimpresionismo.',
            'Observan escenas urbanas, rurales o costeras de Chile en el pasado y presente para elaborar propuestas visuales originales.',
            'Traducen sus propias ideas sobre la identidad chilena utilizando recursos pictóricos observados en obras históricas.'
        ]],
        ['OA 02', [
            'Aplican pares de colores complementarios y efectos de luz y sombra mediante pincelada yuxtapuesta.',
            'Integran formas abiertas y cerradas para sugerir dinamismo atmosférico en escenas impresionistas del entorno.',
            'Generan volumen y profundidad pictórica contrastando zonas iluminadas cálidas con sombras en colores complementarios.'
        ]],
        ['OA 03', [
            'Demuestran dominio de procedimientos pictóricos (témpera, acrílico, pastel) y registro fotográfico de efectos lumínicos.',
            'Utilizan brochas, pinceles variados y espátulas o cartones para lograr pinceladas sueltas, empastes y veladuras.',
            'Editan o proyectan fotografías de luces y sombras naturales como base de estudio para sus pinturas.'
        ]],
        ['OA 04', [
            'Analizan obras impresionistas, postimpresionistas y de maestros chilenos (Lira, Valenzuela Llanos, Burchard) según luz, color y contexto.',
            'Interpretan cómo la pincelada y el uso de colores complementarios responden al contexto de pintura al aire libre.',
            'Explican relaciones entre estilo, materialidad y costumbres retratadas en pinturas chilenas del siglo XIX y XX.'
        ]],
        ['OA 05', [
            'Comparan trabajos propios y de pares evaluando la aplicación de colores complementarios, luz y sombra.',
            'Identifican fortalezas y aspectos a mejorar en el manejo de pinceles, mezcla óptica y propósito expresivo.',
            'Argumentan qué soluciones pictóricas resultan más efectivas para captar la atmósfera de los paisajes chilenos.'
        ]]
    ]],
    [2, 'Unidad 2: El lenguaje visual, escultura y arquitectura patrimonial', [
        ['OA 01', [
            'Desarrollan trabajos tridimensionales y maquetas inspirados en la arquitectura y costumbres de Chile en el pasado y presente.',
            'Proyectan bocetos previos basados en fachadas patrimoniales, iglesias, palafitos o esculturas públicas chilenas.',
            'Expresan ideas personales sobre la memoria y transformación del paisaje construido en sus propuestas escultóricas.'
        ]],
        ['OA 02', [
            'Combinan formas abiertas y cerradas y proyectan luces y sombras en volúmenes escultóricos y relieves.',
            'Aprovechan oquedades, vanos y salientes para que la luz genere contrastes reales de sombra sobre la escultura.',
            'Integran colores complementarios o acentos cromáticos en detalles constructivos de maquetas patrimoniales.'
        ]],
        ['OA 03', [
            'Construyen esculturas y estructuras con cartones, maderas, alambres o greda utilizando herramientas de corte y unión con seguridad.',
            'Demuestran destreza en el uso de estecas, sierras escolares, alicates o pegamentos para lograr uniones firmes y prolijas.',
            'Documentan el volumen construido mediante fotografía con distintas fuentes de luz direccional.'
        ]],
        ['OA 04', [
            'Interpretan obras escultóricas y patrimoniales chilenas relacionando su materialidad, estilo y contexto histórico.',
            'Analizan cómo la luz y la sombra moldean la percepción de formas abiertas y cerradas en esculturas observadas.',
            'Explican el valor cultural y estético de edificaciones y monumentos representativos de distintas regiones de Chile.'
        ]],
        ['OA 05', [
            'Evalúan fortalezas técnicas y expresivas en los volúmenes construidos considerando estabilidad, formas abiertas/cerradas y acabado.',
            'Comparan el uso de materiales reciclados, maderas o pastas de modelar en los trabajos tridimensionales del curso.',
            'Sugieren mejoras constructivas y de iluminación para potenciar el propósito expresivo de maquetas y esculturas.'
        ]]
    ]],
    [3, 'Unidad 3: El diseño y las artes visuales', [
        ['OA 01', [
            'Crean proyectos de diseño gráfico, industrial o de objetos cotidianos inspirados en referentes de Chile, Latinoamérica y el mundo.',
            'Investigan necesidades cotidianas o mensajes culturales para proponer diseños originales con identidad propia.',
            'Articulan observación del entorno cultural chileno con soluciones contemporáneas de diseño visual.'
        ]],
        ['OA 02', [
            'Integran contrastes de colores complementarios, formas abiertas/cerradas y jerarquía visual en afiches, envases o mobiliario a escala.',
            'Utilizan relaciones de luz y sombra (claroscuro o degradados) para simular volumen en bocetos y presentaciones de diseño.',
            'Seleccionan paletas de color y tipografías coherentes con el propósito comunicativo del objeto o pieza gráfica.'
        ]],
        ['OA 03', [
            'Utilizan procedimientos de construcción, fotografía y diseño gráfico digital para presentar prototipos funcionales y estéticos.',
            'Demuestran dominio en corte preciso de cartón pluma/cartulina, armado de envases y uso de herramientas digitales de maquetación.',
            'Elaboran registros fotográficos o videos breves que muestran la funcionalidad y terminación de sus diseños.'
        ]],
        ['OA 04', [
            'Analizan piezas de diseño gráfico, textil e industrial identificando relación entre forma, función, materialidad y lenguaje visual.',
            'Interpretan referentes del diseño chileno y latinoamericano en relación con su contexto cultural y época de creación.',
            'Explican cómo los colores complementarios y la composición dirigen la atención del espectador en objetos y afiches.'
        ]],
        ['OA 05', [
            'Comparan propuestas de diseño del curso según creatividad, funcionalidad, manejo digital/manual y propósito comunicativo.',
            'Identifican fortalezas y aspectos a mejorar en la terminación de prototipos y claridad visual de la información.',
            'Evalúan si la combinación de formas abiertas/cerradas y color complementario cumple con la intención de diseño.'
        ]]
    ]],
    [4, 'Unidad 4: Celebraciones de Chile y del mundo, diseño y artes escénicas', [
        ['OA 01', [
            'Diseñan vestuarios, máscaras o escenografías inspirados en fiestas patrimoniales de Chile (La Tirana, Chiloé, Rapa Nui) y del mundo.',
            'Crean propuestas visuales integradoras basadas en la observación de tradiciones escénicas y festivas locales y globales.',
            'Expresan ideas propias sobre el sentido comunitario de las celebraciones a través del diseño escénico.'
        ]],
        ['OA 02', [
            'Combinan intencionadamente efectos de luz y sombra, color complementario y formas expresivas en propuestas escenográficas.',
            'Experimentan con iluminación teatral a escala (linternas, celofanes) para probar contrastes cromáticos sobre maquetas o vestuarios.',
            'Articulan formas abiertas y cerradas en el espacio escénico para sugerir profundidad y dinamismo.'
        ]],
        ['OA 03', [
            'Integran construcción tridimensional, textiles, iluminación, fotografía o video breve para registrar sus proyectos visuales.',
            'Manejan procedimientos de costura simple, ensamblaje, pintura y herramientas tecnológicas de proyección o registro.',
            'Aplican técnicas mixtas cuidando la resistencia, portabilidad o estabilidad de máscaras, vestuarios y escenografías.'
        ]],
        ['OA 04', [
            'Interpretan manifestaciones visuales de festividades y artes escénicas considerando su contexto cultural y simbólico.',
            'Analizan el diseño de vestuario, iluminación y escenografía en registros de espectáculos chilenos y mundiales.',
            'Explican el papel de los materiales y del lenguaje visual para comunicar la identidad de cada celebración.'
        ]],
        ['OA 05', [
            'Realizan balance crítico de los proyectos anuales comparando dominio de procedimientos, lenguaje visual y logro expresivo.',
            'Describen fortalezas y aprendizajes alcanzados en diseño, escultura, pintura y medios digitales durante el año.',
            'Evalúan respetuosamente las presentaciones finales de sus pares atendiendo a coherencia estética y constructiva.'
        ]]
    ]]
]);

// --- 6° BÁSICO (AR06: 5 OAs oficiales) ---
registrarPlan('6° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte y diseños a partir de sus propias ideas y de la observación del: entorno cultural (el hombre contemporáneo y la ciudad); entorno artístico (el arte contemporáneo y el arte en el espacio público: murales y esculturas).'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Aplicar y combinar elementos del lenguaje visual (incluidos los de niveles anteriores) en trabajos de arte y diseños con diferentes propósitos expresivos y creativos: color (gamas y contrastes); volumen (lleno y vacío).'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos de arte y diseños a partir de diferentes desafíos y temas del entorno cultural y artístico, demostrando dominio en el uso de: materiales de modelado, de reciclaje, naturales, papeles, cartones, pegamentos, lápices, pinturas, textiles e imágenes digitales; herramientas para dibujar, pintar, cortar, unir, modelar y tecnológicas (rodillos de grabado, sierra de calar, mirete, cámara de video y proyector multimedia, entre otros); procedimientos de pintura, grabado, escultura, instalación, técnicas mixtas, arte digital, fotografía, video, murales, entre otros.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Analizar e interpretar obras de arte y objetos en relación con la aplicación del lenguaje visual, contextos, materiales, estilos u otros.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Evaluar críticamente trabajos de arte y diseños personales y de sus pares, considerando: expresión de emociones y problemáticas sociales; uso de materiales y procedimientos; aplicación de elementos del lenguaje visual; propósitos expresivos.'
    }
}, [
    [1, 'Unidad 1: Pintura y escultura contemporánea', [
        ['OA 01', [
            'Crean pinturas y esculturas expresando visiones propias sobre el ser humano contemporáneo y la vida en la ciudad.',
            'Observan escenas urbanas actuales y obras contemporáneas para plantear temáticas personales de identidad o entorno.',
            'Desarrollan bocetos proyectuales que articulan referentes del arte contemporáneo con problemáticas cotidianas.'
        ]],
        ['OA 02', [
            'Aplican gamas y contrastes cromáticos en pintura y relaciones de volumen lleno y vacío en escultura contemporánea.',
            'Combinan gamas armónicas o contrastes intensos de color para comunicar estados emocionales o tensiones urbanas.',
            'Exploran el vacío interior y los contornos en escultura como elementos activos de la composición tridimensional.'
        ]],
        ['OA 03', [
            'Demuestran dominio técnico en procedimientos pictóricos, técnicas mixtas y construcción escultórica con materiales diversos.',
            'Manipulan herramientas de corte, unión, modelado y pintura (acrílico, collage, reciclaje, miretes) con precisión y seguridad.',
            'Experimentan con soportes no tradicionales para potenciar la expresividad en pintura y escultura.'
        ]],
        ['OA 04', [
            'Analizan obras de arte moderno y contemporáneo (pop art, arte óptico, expresionismo abstracto, nueva figuración) según estilo y contexto.',
            'Interpretan cómo el uso de gamas cromáticas, contrastes y volúmenes llenos/vacíos comunica ideas sobre la sociedad actual.',
            'Relacionan la materialidad elegida por artistas contemporáneos con sus propósitos expresivos.'
        ]],
        ['OA 05', [
            'Evalúan críticamente obras propias y de pares considerando cómo comunican emociones o temáticas urbanas contemporáneas.',
            'Juzgan el dominio técnico de materiales, procedimientos y aplicación de gamas, contrastes o volumen lleno/vacío.',
            'Formulan argumentos constructivos sobre la coherencia entre la idea planteada y el resultado visual obtenido.'
        ]]
    ]],
    [2, 'Unidad 2: Grabado y diseño contemporáneo', [
        ['OA 01', [
            'Desarrollan series de grabado y diseños gráficos inspirados en problemáticas e imaginarios de la cultura urbana actual.',
            'Proponen imágenes múltiples y afiches o diseños contemporáneos que reflejan intereses personales y vida ciudadana.',
            'Observan referentes de gráfica contemporánea para enriquecer la síntesis visual de sus propuestas.'
        ]],
        ['OA 02', [
            'Utilizan contrastes de valor y gamas de color para potenciar el impacto visual de matrices impresas y piezas gráficas.',
            'Experimentan impresiones en distintas gamas cromáticas sobre un mismo diseño para comparar su efecto expresivo.',
            'Equilibran zonas llenas (tinta) y vacías (reserva de papel) en grabados y diseños gráficos.'
        ]],
        ['OA 03', [
            'Manejan herramientas y procedimientos de grabado escolar (xilografía en bandeja/goma, esténcil, monotipia) y diseño digital.',
            'Controlan la presión del rodillo, entintado uniforme, registro y edición seriada en sus estampaciones.',
            'Integran herramientas tecnológicas (computador, edición digital, fotografía) para ampliar las posibilidades de la gráfica.'
        ]],
        ['OA 04', [
            'Interpretan grabados patrimoniales y contemporáneos chilenos (Lira, Nemesio Antúnez, Santos Chávez) analizando técnica y lenguaje visual.',
            'Analizan piezas de diseño contemporáneo evaluando su estilo, contexto comunicativo y síntesis formal.',
            'Explican cómo los procedimientos de impresión múltiple han permitido difundir ideas artísticas y sociales.'
        ]],
        ['OA 05', [
            'Juzgan constructivamente la factura de impresión, originalidad y propósito expresivo en los grabados del curso.',
            'Evalúan la efectividad comunicativa y gráfica de sus diseños considerando contrastes cromáticos y limpieza técnica.',
            'Identifican qué decisiones técnicas mejoran la legibilidad y fuerza expresiva en las series gráficas.'
        ]]
    ]],
    [3, 'Unidad 3: Arte en el espacio público: murales y esculturas urbanas', [
        ['OA 01', [
            'Diseñan propuestas de murales y maquetas de escultura pública pensadas para espacios concretos de su escuela o barrio.',
            'Observan dinámicas del espacio público cotidiano para crear obras con sentido comunitario y diálogo urbano.',
            'Formulan proyectos visuales colectivos que responden a necesidades expresivas o sociales de su entorno local.'
        ]],
        ['OA 02', [
            'Articulan el volumen lleno y vacío con el espacio circundante y aplican contrastes cromáticos visibles a escala urbana.',
            'Seleccionan gamas de color acordes a la luz exterior y al carácter del emplazamiento elegido.',
            'Organizan planos y volúmenes considerando múltiples puntos de vista para el transeúnte.'
        ]],
        ['OA 03', [
            'Ejecutan bocetos murales, pintura colectiva a gran formato y maquetas tridimensionales con uso seguro de herramientas.',
            'Transponen bocetos a mayor escala mediante cuadrícula o proyección multimedia trabajando de manera coordinada.',
            'Construyen maquetas de emplazamiento urbano combinando cartones, reciclaje, modelado y registro fotográfico.'
        ]],
        ['OA 04', [
            'Analizan murales (Brigada Ramona Parra, Inti, Lira, Latuff) y esculturas públicas en Chile en relación con su entorno social.',
            'Interpretan cómo el arte en el espacio público dialoga con la arquitectura, la historia barrial y problemáticas ciudadanas.',
            'Explican el impacto de los materiales durables y las escalas monumentales en la experiencia del espectador.'
        ]],
        ['OA 05', [
            'Evalúan el aporte social, estético y técnico de las propuestas de intervención en espacio público creadas en equipo.',
            'Critican fundamentadamente la relación entre escala, contrastes cromáticos, volumen lleno/vacío y entorno elegido.',
            'Proponen ajustes técnicos o compositivos para fortalecer el mensaje comunitario de los murales y maquetas.'
        ]]
    ]],
    [4, 'Unidad 4: Instalación y arte contemporáneo multimedial', [
        ['OA 01', [
            'Crean instalaciones o proyectos de arte contemporáneo abordando problemáticas actuales de la ciudad y la convivencia.',
            'Transforman espacios cotidianos escolares mediante propuestas conceptuales basadas en su observación crítica del entorno.',
            'Sintetizan sus inquietudes personales y sociales en obras contemporáneas de carácter espacial o multimedial.'
        ]],
        ['OA 02', [
            'Integran recorrido espacial, llenos y vacíos, iluminación y gamas cromáticas con sentido conceptual y expresivo.',
            'Manipulan contrastes visuales y lumínicos en el espacio tridimensional para generar atmósferas inmersivas.',
            'Organizan la distribución de objetos y vacíos en la sala para guiar la lectura y experiencia del espectador.'
        ]],
        ['OA 03', [
            'Combinan instalación espacial, objetos intervenidos, fotografía, video o proyección multimedia para concretar su proyecto.',
            'Demuestran autonomía y seguridad en el montaje técnico de soportes digitales, sonoros y materiales diversos.',
            'Documentan el proceso y resultado de sus instalaciones mediante fotografía y video.'
        ]],
        ['OA 04', [
            'Interpretan instalaciones, land art y obras multimediales contemporáneas identificando sus soportes, conceptos y contextos.',
            'Analizan cómo los artistas contemporáneos amplían el lenguaje visual más allá del cuadro y la escultura tradicional.',
            'Relacionan la materialidad efímera o tecnológica de obras contemporáneas con las problemáticas sociales que abordan.'
        ]],
        ['OA 05', [
            'Evalúan críticamente el montaje final propio y de sus pares considerando reflexión social, materialidad y lenguaje visual.',
            'Fundamentan juicios sobre la eficacia del uso del espacio, los procedimientos multimediales y el propósito expresivo.',
            'Reflexionan sobre los aprendizajes logrados al abordar temas contemporáneos con diversos medios visuales.'
        ]]
    ]]
]);

// --- 7° BÁSICO (AR07: 6 OAs oficiales — 3 ejes) ---
registrarPlan('7° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos visuales basados en las percepciones, sentimientos e ideas generadas a partir de la observación de manifestaciones estéticas referidas a diversidad cultural, género e íconos sociales, patrimoniales y contemporáneos.'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Crear trabajos visuales a partir de intereses personales, experimentando con materiales sustentables en dibujo, pintura y escultura.'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos visuales a partir de la imaginación, experimentando con medios digitales de expresión contemporáneos como fotografía y edición de imágenes.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Interpretar manifestaciones visuales patrimoniales y contemporáneas, atendiendo a criterios como: características del medio de expresión, materialidad y lenguaje visual.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Interpretar relaciones entre el propósito expresivo del trabajo artístico personal y de sus pares y la utilización del lenguaje visual.'
    },
    'OA 06': {
        eje: 'Difundir y Comunicar',
        categoria: 'Basal',
        descripcion: 'Caracterizar y apreciar espacios de difusión de las artes visuales contemplando: medios de expresión presentes, espacio, montaje y público, entre otros.'
    }
}, [
    [1, 'Unidad 1: La diversidad cultural', [
        ['OA 01', [
            'Crean dibujos y pinturas expresando percepciones e ideas sobre la diversidad cultural en Chile y el mundo actual.',
            'Investigan manifestaciones estéticas multiculturales (textiles, rituales, gráficas populares) como punto de partida creativo.',
            'Plasman en composiciones visuales reflexiones personales sobre el encuentro entre identidades diversas.'
        ]],
        ['OA 02', [
            'Experimentan con pigmentos naturales, soportes reciclados y materiales sustentables en procedimientos de dibujo y pintura.',
            'Exploran tintes vegetales, tierras de color, carbón y papeles reutilizados evaluando su adherencia y expresividad.',
            'Combinan medios sustentables en dibujo y pintura respondiendo a intereses expresivos personales.'
        ]],
        ['OA 04', [
            'Interpretan obras patrimoniales y contemporáneas referidas a identidad y diversidad cultural según su materialidad y lenguaje visual.',
            'Identifican características propias del medio pictórico o gráfico en obras sobre diversidad cultural.',
            'Explican cómo los artistas seleccionados comunican pertenencia cultural mediante paletas cromáticas y símbolos.'
        ]],
        ['OA 05', [
            'Explican cómo el uso de colores, formas y composición aporta al propósito expresivo en sus trabajos y los de sus pares.',
            'Relacionan las decisiones visuales tomadas en pinturas y dibujos del curso con las ideas sobre diversidad cultural.',
            'Identifican aciertos expresivos en el trabajo propio y de compañeros mediante comentarios respetuosos.'
        ]]
    ]],
    [2, 'Unidad 2: El lenguaje fotográfico', [
        ['OA 01', [
            'Desarrollan series visuales inspiradas en manifestaciones estéticas contemporáneas vinculadas a identidad cultural y juvenil.',
            'Observan referentes fotográficos sobre cultura urbana, género e íconos sociales para definir la temática de su serie.',
            'Expresan sentimientos e ideas sobre su entorno cotidiano a través de secuencias visuales intencionadas.'
        ]],
        ['OA 03', [
            'Crean relatos fotográficos y fotomontajes aplicando planos, ángulos, encuadres, iluminación y edición digital de imágenes.',
            'Experimentan con regla de tercios, profundidad de campo, contrastes lumínicos y filtros en herramientas digitales.',
            'Integran collage digital o retoque fotográfico a partir de la imaginación para construir imágenes originales.'
        ]],
        ['OA 04', [
            'Analizan fotografías patrimoniales, documentales y artísticas identificando características del medio fotográfico y su lenguaje visual.',
            'Interpretan la relación entre encuadre, luz, materialidad fotográfica (análoga o digital) y época de la obra.',
            'Comparan fotografías contemporáneas y patrimoniales destacando cambios técnicos y estéticos.'
        ]],
        ['OA 05', [
            'Interpretan la coherencia entre las decisiones de encuadre/edición digital y el mensaje expresivo buscado.',
            'Explican cómo el plano, ángulo e iluminación utilizados en sus fotografías y las de pares fortalecen su propósito.',
            'Sugieren ajustes de recorte, contraste o secuencia narrativa para enriquecer relatos fotográficos del curso.'
        ]]
    ]],
    [3, 'Unidad 3: Creación en el volumen y género', [
        ['OA 01', [
            'Crean esculturas o relieves reflexionando sobre roles de género en distintas épocas y manifestaciones estéticas.',
            'Observan representaciones históricas y actuales de género en el arte para cuestionar estereotipos desde una postura personal.',
            'Comunican ideas sobre equidad, identidad y diversidad a través de proyectos escultóricos propios.'
        ]],
        ['OA 02', [
            'Construyen volúmenes escultóricos utilizando materiales reutilizados y sustentables con dominio de técnicas de unión y modelado.',
            'Experimentan con cartón corrugado, papel maché, textiles descartados, maderas recuperadas o greda natural.',
            'Exploran proporciones, equilibrio y terminación superficial en esculturas creadas a partir de intereses personales.'
        ]],
        ['OA 04', [
            'Interpretan esculturas históricas y contemporáneas sobre figura humana y género atendiendo a volumen, materialidad y contexto.',
            'Analizan cómo el lenguaje tridimensional y los materiales elegidos refuerzan visiones de género en distintas épocas.',
            'Comparan cánones corporales en esculturas patrimoniales y contemporáneas con mirada crítica.'
        ]],
        ['OA 05', [
            'Relacionan la elección de materiales sustentables y formas tridimensionales con el propósito expresivo logrado en el curso.',
            'Interpretan qué emociones o posturas sobre género transmiten las esculturas propias y las de sus compañeros.',
            'Explican cómo el lenguaje visual volumétrico (textura, proporción, espacio) sostiene el mensaje de cada obra.'
        ]]
    ]],
    [4, 'Unidad 4: Íconos sociales de diversas épocas y culturas', [
        ['OA 01', [
            'Reinterpretan visualmente íconos sociales, culturales y patrimoniales mediante propuestas gráficas y digitales propias.',
            'Observan íconos populares, mediáticos e históricos para reflexionar sobre su influencia en la sociedad contemporánea.',
            'Crean trabajos visuales que dialogan críticamente con símbolos culturales de diversas épocas.'
        ]],
        ['OA 03', [
            'Experimentan con intervención fotográfica y edición digital para resignificar íconos culturales contemporáneos.',
            'Aplican capas, tipografías, vectorización o montaje digital combinando imágenes propias con referentes icónicos.',
            'Exploran recursos creativos del medio digital para transformar el sentido original de fotografías e íconos.'
        ]],
        ['OA 05', [
            'Evalúan e interpretan las relaciones entre referente icónico, lenguaje visual empleado y propósito expresivo.',
            'Argumentan cómo la intervención digital o gráfica modifica la lectura de los símbolos trabajados por el curso.',
            'Reconocen fortalezas creativas en el uso del lenguaje visual al presentar su serie de íconos.'
        ]],
        ['OA 06', [
            'Caracterizan museos, galerías, centros culturales y plataformas virtuales analizando espacio, criterios de montaje y público.',
            'Identifican qué medios de expresión predominan y cómo se organiza la circulación de visitantes en espacios expositivos reales o digitales.',
            'Valoran el aporte de los espacios de difusión artística locales y virtuales para el acceso cultural de la comunidad.'
        ]]
    ]]
]);

// --- 8° BÁSICO (AR08: 6 OAs oficiales — 3 ejes) ---
registrarPlan('8° BASICO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos visuales basados en la apreciación y el análisis de manifestaciones estéticas referidas a la relación entre personas, naturaleza y medioambiente, en diferentes contextos.'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Crear trabajos visuales a partir de intereses personales, experimentando con materiales sustentables en técnicas de impresión, papeles y textiles.'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear trabajos visuales a partir de diferentes desafíos creativos, usando medios de expresión contemporáneos como la instalación.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Analizar manifestaciones visuales patrimoniales y contemporáneas, contemplando criterios como: contexto, materialidad, lenguaje visual y propósito expresivo.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Evaluar trabajos visuales personales y de sus pares, considerando criterios como: materialidad, lenguaje visual y propósito expresivo.'
    },
    'OA 06': {
        eje: 'Difundir y Comunicar',
        categoria: 'Basal',
        descripcion: 'Implementar propuestas de difusión hacia la comunidad de trabajos y proyectos de arte, en el contexto escolar y local, de forma directa o virtual, contemplando las manifestaciones visuales a exponer, el espacio, el montaje y el público, entre otros.'
    }
}, [
    [1, 'Unidad 1: Las personas y el paisaje', [
        ['OA 01', [
            'Crean obras visuales a partir del análisis de cómo distintas épocas y culturas han representado el vínculo entre ser humano y paisaje.',
            'Comparan visiones contemplativas, productivas o simbólicas del paisaje para fundamentar una propuesta visual propia.',
            'Expresan ideas sobre la relación cotidiana entre comunidad y territorio mediante composiciones originales.'
        ]],
        ['OA 02', [
            'Experimentan con técnicas de impresión (grabado verde, frottage, esténcil) sobre papeles artesanales o reciclados.',
            'Elaboran matrices reutilizables (tetrapak, cartón sellado, goma reciclada) cuidando el entintado y registro de copias.',
            'Exploran la combinación de distintos papeles y tintas sustentables según intereses personales.'
        ]],
        ['OA 04', [
            'Analizan pinturas y grabados de paisaje patrimoniales y contemporáneos considerando contexto histórico, materialidad y lenguaje visual.',
            'Identifican el propósito expresivo de obras de paisaje relacionando encuadre, paleta cromática y época.',
            'Explican diferencias entre representaciones tradicionales y contemporáneas del entorno natural.'
        ]],
        ['OA 05', [
            'Evalúan sus grabados y representaciones del paisaje según calidad de impresión, composición y propósito expresivo.',
            'Analizan el aporte de los materiales y papeles sustentables al resultado estético de trabajos propios y de pares.',
            'Formulan observaciones fundadas para perfeccionar la nitidez y coherencia visual en futuras ediciones.'
        ]]
    ]],
    [2, 'Unidad 2: Las personas y el medioambiente', [
        ['OA 01', [
            'Desarrollan proyectos visuales críticos sobre crisis ecológica, conservación y relación sustentable con el medioambiente.',
            'Investigan problemáticas ambientales locales o globales y sus representaciones artísticas para definir un enfoque propio.',
            'Proponen soluciones visuales que sensibilizan respecto al cuidado de ecosistemas y recursos naturales.'
        ]],
        ['OA 02', [
            'Crean obras textiles, ensamblajes de papel y tintes o soportes sustentables investigando sus posibilidades expresivas.',
            'Aplican técnicas textiles (bordado, tejido experimental, arpillería o intervención de telas reutilizadas) con intención creativa.',
            'Combinan papeles reciclados, fibras naturales y procedimientos de unión limpia en piezas bidimensionales o en relieve.'
        ]],
        ['OA 04', [
            'Analizan obras de land art, arte ecológico y arte textil contemporáneo relacionando materialidad, contexto y mensaje ambiental.',
            'Interpretan cómo el uso de elementos orgánicos, desechos o textiles refuerza el propósito expresivo ecológico.',
            'Contextualizan prácticas artísticas medioambientales chilenas e internacionales dentro de debates ecológicos actuales.'
        ]],
        ['OA 05', [
            'Evalúan trabajos propios y de pares considerando la coherencia entre el uso de materiales sustentables y el discurso ecológico.',
            'Juzgan la factura técnica de costuras, ensamblajes textiles o papeles en relación con el lenguaje visual.',
            'Proponen mejoras expresivas respetando las intenciones estéticas de cada compañero.'
        ]]
    ]],
    [3, 'Unidad 3: Instalación y arte contemporáneo', [
        ['OA 01', [
            'Proyectan y montan obras espaciales abordando problemáticas socioambientales o vínculos entre comunidad y territorio.',
            'Articulan bocetos, selección de objetos y referentes del arte contemporáneo para fundamentar una intervención espacial.',
            'Traducen preocupaciones sobre personas, naturaleza y medioambiente en experiencias visuales tridimensionales.'
        ]],
        ['OA 03', [
            'Crean instalaciones en el espacio escolar integrando objetos, iluminación, sonido o recorrido del espectador.',
            'Resuelven desafíos creativos del montaje espacial considerando escala, punto de vista y seguridad de los elementos.',
            'Experimentan con medios contemporáneos combinando soportes físicos y recursos audiovisuales en el espacio.'
        ]],
        ['OA 04', [
            'Analizan instalaciones de artistas chilenos e internacionales identificando uso del espacio, materialidad y propósito conceptual.',
            'Explican cómo el contexto de emplazamiento transforma el significado de una instalación contemporánea.',
            'Interpretan la interacción buscada con el espectador a partir del lenguaje visual y espacial de la obra.'
        ]],
        ['OA 05', [
            'Evalúan colaborativamente el impacto espacial, visual y conceptual de las instalaciones montadas por el curso.',
            'Analizan fortalezas y aspectos mejorables en la elección de materialidad, iluminación y organización del espacio.',
            'Contrastan el propósito expresivo declarado por cada equipo con la experiencia vivida al recorrer la instalación.'
        ]]
    ]],
    [4, 'Unidad 4: Espacios de difusión, diseño y naturaleza', [
        ['OA 02', [
            'Elaboran piezas gráficas impresas o textiles sustentables orientadas a la mediación y difusión cultural.',
            'Experimentan con impresión manual, timbres, plegados y papeles reciclados para producir catálogos, folletos o afiches de muestra.',
            'Aplican principios compositivos claros integrando técnicas sustentables aprendidas en el nivel.'
        ]],
        ['OA 04', [
            'Analizan propuestas curatoriales y de diseño biomimético o sustentable según contexto, lenguaje visual y público destinatario.',
            'Interpretan cómo exposiciones de arte contemporáneo articulan materialidad, montaje espacial y discurso ecológico.',
            'Identifican criterios estéticos y comunicativos presentes en muestras presenciales y catálogos virtuales.'
        ]],
        ['OA 05', [
            'Evalúan el portafolio anual propio y de sus pares aplicando criterios técnicos, estéticos y expresivos.',
            'Sintetizan sus avances en técnicas sustentables, instalación y análisis visual a lo largo de 8° Básico.',
            'Argumentan juicios equilibrados sobre la coherencia conceptual y formal de las obras seleccionadas para exponer.'
        ]],
        ['OA 06', [
            'Implementan una muestra presencial o galería virtual escolar organizando curaduría, cédulas, montaje espacial y mediación al público.',
            'Planifican roles de difusión, diseño del espacio expositivo y guion de recorrido considerando a la comunidad local.',
            'Evalúan la recepción del público escolar o comunitario frente a las obras difundidas.'
        ]]
    ]]
]);

// --- I° MEDIO (AR1M: 6 OAs oficiales — 3 ejes) ---
registrarPlan('I° MEDIO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear proyectos visuales con diversos propósitos, basados en la apreciación y reflexión acerca de la arquitectura, los espacios y el diseño urbano, en diferentes medios y contextos.'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Crear trabajos y proyectos visuales basados en sus imaginarios personales, investigando el manejo de materiales sustentables en procedimientos de grabado y pintura mural.'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear proyectos visuales basados en imaginarios personales, investigando y manejando medios contemporáneos como libro de artista y arte digital.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Realizar juicios críticos de manifestaciones visuales considerando las condiciones contextuales de su creador y utilizando criterios estéticos pertinentes.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Realizar juicios críticos de trabajos y proyectos visuales personales y de sus pares, fundamentados en criterios referidos a: el contexto, la materialidad, el lenguaje visual y el propósito expresivo.'
    },
    'OA 06': {
        eje: 'Difundir y Comunicar',
        categoria: 'Basal',
        descripcion: 'Diseñar propuestas de difusión hacia la comunidad de trabajos y proyectos de arte, en el contexto escolar y local, de forma directa o virtual, teniendo presente las manifestaciones visuales a exponer, el espacio, el montaje, el público y el aporte a la comunidad, entre otros.'
    }
}, [
    [1, 'Unidad 1: Grabado y libro de artista', [
        ['OA 02', [
            'Crean series de grabado (linografía, xilografía, punta seca sobre tetrapak o serigrafía) empleando insumos sustentables.',
            'Investigan tintas al agua, papeles reciclados y matrices reutilizables para optimizar la calidad de estampación.',
            'Expresan imaginarios personales mediante tirajes seriados cuidando el registro y acabado de cada copia.'
        ]],
        ['OA 03', [
            'Diseñan y construyen un libro de artista articulando secuencia narrativa, plegados, tipografía e imagen a partir de su imaginario personal.',
            'Investigan formatos contemporáneos de libro-objeto (acordeón, túnel, encuadernación experimental) como medio expresivo.',
            'Integran dibujo, grabado o gráfica digital en páginas secuenciales que dialogan entre sí.'
        ]],
        ['OA 04', [
            'Formulan juicios críticos sobre obras gráficas y libros de artista considerando el contexto histórico-cultural de sus autores.',
            'Aplican criterios estéticos pertinentes (tiraje, textura gráfica, ritmo visual, relación palabra-imagen) al valorar referentes.',
            'Contrastan funciones editoriales y artísticas en grabados y libros de artista chilenos e internacionales.'
        ]],
        ['OA 05', [
            'Argumentan apreciaciones críticas sobre los grabados y libros de artista del curso según materialidad, composición y propósito expresivo.',
            'Justifican cómo el contexto personal e imaginario del autor se refleja en las decisiones técnicas de su obra.',
            'Proponen mejoras fundamentadas sobre secuencia, legibilidad y factura gráfica en trabajos propios y de pares.'
        ]]
    ]],
    [2, 'Unidad 2: Arquitectura', [
        ['OA 01', [
            'Desarrollan proyectos visuales (maquetas, intervenciones, bocetos perspectivos) reflexionando sobre arquitectura patrimonial y contemporánea.',
            'Analizan cómo la escala humana, la luz y el entorno geográfico condicionan el diseño arquitectónico.',
            'Proponen soluciones espaciales originales con diversos propósitos habitables, culturales o estéticos.'
        ]],
        ['OA 04', [
            'Emiten juicios estéticos fundamentados sobre obras arquitectónicas chilenas y mundiales vinculando forma, función, sustentabilidad y contexto.',
            'Evalúan cómo las condiciones históricas, climáticas y sociales de los arquitectos influyen en sus edificios.',
            'Seleccionan criterios estéticos pertinentes (proporción, materialidad, relación interior-exterior) para valorar referentes.'
        ]],
        ['OA 05', [
            'Evalúan críticamente proyectos arquitectónicos propios y de pares atendiendo a escala, espacialidad, materialidad y sentido habitable.',
            'Argumentan la coherencia entre el propósito del proyecto, el lenguaje visual aplicado y la elección constructiva.',
            'Detectan aciertos y aspectos perfeccionables en maquetas y dibujos perspectivos mediante crítica constructiva.'
        ]],
        ['OA 06', [
            'Diseñan una propuesta de mediación o exposición sobre patrimonio arquitectónico local dirigida a la comunidad educativa.',
            'Planifican el espacio expositivo, el montaje de maquetas y el guion curatorial considerando al público y su aporte comunitario.',
            'Proyectan estrategias presenciales o virtuales de difusión que pongan en valor el entorno arquitectónico cercano.'
        ]]
    ]],
    [3, 'Unidad 3: Diseño urbano y pintura mural', [
        ['OA 01', [
            'Crean propuestas de diseño urbano y mejoramiento estético-funcional del espacio público barrial o escolar.',
            'Diagnostican necesidades de accesibilidad, encuentro o identidad en espacios urbanos reales para fundamentar sus diseños.',
            'Representan proyectos de mobiliario, señalética o paisaje urbano mediante planos, fotomontajes o maquetas.'
        ]],
        ['OA 02', [
            'Proyectan y ejecutan pintura mural individual o colectiva investigando soportes y materiales de bajo impacto ambiental.',
            'Experimentan pigmentos minerales, pinturas al agua ecológicas y preparación sustentable de muros o paneles.',
            'Plasman imaginarios personales y comunitarios adaptando la composición a la escala y arquitectura del emplazamiento.'
        ]],
        ['OA 04', [
            'Juzgan críticamente murales urbanos e intervenciones de diseño cívico analizando el contexto social de sus creadores.',
            'Utilizan criterios estéticos y espaciales para evaluar el diálogo entre obra mural, arquitectura y ciudadanía.',
            'Comparan tradiciones muralistas chilenas y latinoamericanas considerando sus condiciones de producción y recepción.'
        ]],
        ['OA 05', [
            'Fundamentan juicios críticos sobre los proyectos murales y urbanos del curso según impacto espacial, lenguaje visual y mensaje.',
            'Evalúan la pertinencia de los materiales sustentables empleados y su resistencia o integración con el entorno.',
            'Argumentan observaciones respetuosas sobre cómo fortalecer el propósito expresivo y comunicativo de cada proyecto.'
        ]]
    ]],
    [4, 'Unidad 4: Arte digital', [
        ['OA 03', [
            'Crean proyectos de arte digital (ilustración vectorial/bitmap, collage digital, GIF o animación breve) basados en imaginarios propios.',
            'Investigan herramientas de software gráfico, capas, paletas cromáticas digitales y composición temporal.',
            'Resuelven problemas expresivos combinando fotografía, dibujo escaneado y síntesis digital contemporánea.'
        ]],
        ['OA 04', [
            'Analizan críticamente obras de arte digital y medial contemporáneo empleando criterios estéticos y contextuales pertinentes.',
            'Consideran las posibilidades tecnológicas y culturales de los creadores digitales al formular juicios de valor.',
            'Interpretan cómo la interactividad, el glitch, la animación o el arte generativo amplían los lenguajes visuales actuales.'
        ]],
        ['OA 05', [
            'Evalúan proyectos digitales propios y de pares fundamentando en el dominio técnico del medio, lenguaje visual y expresividad.',
            'Relacionan el contexto de creación y el imaginario juvenil con las decisiones gráficas y digitales observadas.',
            'Formulan retroalimentación precisa sobre resolución, ritmo visual y coherencia estética en las piezas digitales.'
        ]],
        ['OA 06', [
            'Diseñan una plataforma virtual o muestra escolar abierta para difundir los proyectos visuales del año considerando público y aporte comunitario.',
            'Organizan criterios curatoriales, textos de sala y formato de montaje digital o presencial para exhibir grabados, arquitectura, murales y arte digital.',
            'Argumentan cómo su propuesta de difusión fortalece el vínculo cultural entre el curso y la comunidad local.'
        ]]
    ]]
]);

// --- II° MEDIO (AR2M: 6 OAs oficiales — 3 ejes) ---
registrarPlan('II° MEDIO', 'ARTES VISUALES', {
    'OA 01': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear proyectos visuales basados en la valoración crítica de manifestaciones estéticas referidas a problemáticas sociales y juveniles, en el espacio público y en diferentes contextos.'
    },
    'OA 02': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Complementario',
        descripcion: 'Crear trabajos y proyectos visuales basados en diferentes desafíos creativos, investigando el manejo de materiales sustentables en procedimientos de escultura y diseño.'
    },
    'OA 03': {
        eje: 'Expresar y Crear Visualmente',
        categoria: 'Basal',
        descripcion: 'Crear proyectos visuales basados en diferentes desafíos creativos, utilizando medios contemporáneos como video y multimedia.'
    },
    'OA 04': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Basal',
        descripcion: 'Argumentar juicios críticos referidos a la valoración de diversas manifestaciones visuales, configurando una selección personal de criterios estéticos.'
    },
    'OA 05': {
        eje: 'Apreciar y Responder frente al Arte',
        categoria: 'Complementario',
        descripcion: 'Argumentar evaluaciones y juicios críticos, valorando el trabajo visual personal y de sus pares, y seleccionando criterios de análisis según el tipo de trabajo o proyecto visual apreciado.'
    },
    'OA 06': {
        eje: 'Difundir y Comunicar',
        categoria: 'Basal',
        descripcion: 'Implementar propuestas de difusión hacia la comunidad de trabajos y proyectos de arte, en el contexto escolar y local, de forma directa o virtual, teniendo presente las manifestaciones visuales a exponer, el espacio, el montaje, el público y el aporte a la comunidad, entre otros.'
    }
}, [
    [1, 'Unidad 1: Problemáticas juveniles y medios contemporáneos', [
        ['OA 01', [
            'Diseñan proyectos visuales críticos en torno a identidad juvenil, cultura digital y problemáticas sociales actuales.',
            'Investigan manifestaciones estéticas contemporáneas y urbanas para fundamentar una postura visual personal.',
            'Proponen relatos visuales situados en el espacio público o entornos digitales que interpelan a sus pares.'
        ]],
        ['OA 03', [
            'Producen piezas de videoarte, microdocumental creativo o narrativa audiovisual aplicando guion visual, montaje y sonido.',
            'Experimentan con planos, ritmo de edición, iluminación y recursos multimedia para resolver desafíos expresivos.',
            'Integran lenguaje audiovisual contemporáneo cuidando la coherencia entre imagen en movimiento, audio y concepto.'
        ]],
        ['OA 04', [
            'Argumentan juicios críticos sobre obras audiovisuales y urbanas contemporáneas definiendo criterios estéticos propios.',
            'Fundamentan su valoración de videoarte o manifestaciones juveniles integrando análisis formal, conceptual y contextual.',
            'Contrastan interpretaciones personales con las de sus pares manteniendo una selección coherente de criterios estéticos.'
        ]],
        ['OA 05', [
            'Evalúan con criterios pertinentes al lenguaje audiovisual los proyectos de video propios y de sus pares.',
            'Argumentan fortalezas y mejoras en guion, encuadre, montaje y diseño sonoro atendiendo al género audiovisual elegido.',
            'Valorizan los aciertos expresivos y críticos logrados por cada equipo en sus producciones contemporáneas.'
        ]]
    ]],
    [2, 'Unidad 2: Problemáticas sociales y escultura', [
        ['OA 01', [
            'Crean proyectos escultóricos o intervenciones de objeto que interpelan problemáticas sociales, de memoria o derechos humanos.',
            'Analizan referentes de escultura contemporánea y memoriales en el espacio público para inspirar sus propuestas.',
            'Articulan investigación temática y bocetos tridimensionales con una valoración crítica del entorno social.'
        ]],
        ['OA 02', [
            'Investigan y aplican materiales reciclados, orgánicos o sustentables en procedimientos de escultura, ensamblaje y construcción.',
            'Prueban técnicas de ensamble, tallado, vaciado ecológico o modelado verificando resistencia estructural y acabado.',
            'Seleccionan materiales de bajo impacto cuyo simbolismo potencie el desafío creativo planteado.'
        ]],
        ['OA 04', [
            'Argumentan valoraciones estéticas sobre escultura contemporánea y arte público seleccionando criterios formales, simbólicos y contextuales.',
            'Justifican por qué determinadas obras escultóricas logran visibilizar tensiones sociales o memorias colectivas.',
            'Configuran una postura estética autónoma frente a intervenciones escultóricas en diversos contextos.'
        ]],
        ['OA 05', [
            'Fundamentan coevaluaciones sobre obras escultóricas del curso atendiendo a volumen, sustentabilidad material y potencia expresiva.',
            'Seleccionan criterios propios de análisis tridimensional (escala, equilibrio, textura, emplazamiento) según la pieza evaluada.',
            'Proponen orientaciones constructivas y estéticas precisas para optimizar la comunicación de la obra.'
        ]]
    ]],
    [3, 'Unidad 3: Instalación multimedial', [
        ['OA 01', [
            'Desarrollan instalaciones colectivas en espacios escolares abordando inquietudes juveniles y contingencia sociocultural.',
            'Diagnostican el potencial simbólico de lugares concretos del establecimiento para proyectar intervenciones críticas.',
            'Dialogan con referentes de arte contemporáneo latinoamericano al formular el concepto de su instalación.'
        ]],
        ['OA 03', [
            'Integran proyección de video, audio, iluminación y soportes físicos en un proyecto de instalación multimedial.',
            'Resuelven aspectos técnicos de sincronización audiovisual, cableado seguro y disposición espacial de dispositivos.',
            'Articulan el recorrido sensorial del espectador mediante la interacción entre medios digitales y espaciales.'
        ]],
        ['OA 04', [
            'Contrastan y argumentan juicios críticos frente a instalaciones multimediales chilenas e internacionales.',
            'Elaboran criterios estéticos personales que consideran inmersión, interacción tecnológica, espacialidad y discurso.',
            'Sustentan oralmente o por escrito análisis profundos sobre el sentido de obras multimediales contemporáneas.'
        ]],
        ['OA 05', [
            'Seleccionan criterios específicos de espacialidad e integración medial para evaluar las instalaciones realizadas.',
            'Argumentan juicios críticos sobre cómo la combinación de video, sonido y objeto potencia el mensaje juvenil o social.',
            'Evalúan el trabajo colaborativo y la resolución técnica alcanzada en el montaje colectivo.'
        ]]
    ]],
    [4, 'Unidad 4: Diseño y difusión', [
        ['OA 02', [
            'Crean objetos o sistemas de diseño sustentable (ecodiseño, afiche social, identidad visual) frente a desafíos comunitarios.',
            'Investigan ciclos de vida de materiales reciclados o biodegradables para prototipar piezas funcionales y estéticas.',
            'Aplican metodología proyectual de diseño desde la definición del problema hasta el prototipo final.'
        ]],
        ['OA 04', [
            'Argumentan críticamente el valor estético, ético y funcional de referentes de diseño contemporáneo.',
            'Integran criterios de sustentabilidad, usabilidad e impacto cultural dentro de su matriz personal de valoración estética.',
            'Comparan propuestas de diseño social e industrial fundamentando su vigencia y calidad visual.'
        ]],
        ['OA 05', [
            'Evalúan integralmente los proyectos de diseño y el proceso anual propio y colectivo con criterios fundamentados.',
            'Adecuan sus criterios de análisis según se trate de piezas de diseño sustentable, escultura, video o instalación.',
            'Argumentan con rigor crítico los aprendizajes estéticos y técnicos consolidados al término de II° Medio.'
        ]],
        ['OA 06', [
            'Ejecutan y gestionan una exposición presencial o virtual abierta a la comunidad local, liderando curaduría, montaje, difusión y mediación.',
            'Implementan piezas gráficas, señalética, iluminación y estrategias digitales para convocar y orientar al público asistente.',
            'Evalúan el impacto comunitario y la calidad curatorial de la muestra implementada a partir de la experiencia directa.'
        ]]
    ]]
]);

// ============================================================================
// 3. MÚSICA (1° BÁSICO A II° MEDIO — Programas de Estudio MINEDUC)
// - 1° y 2° Básico: 7 OAs oficiales (OA 01 a OA 07; OA 08 no existe en estos niveles)
// - 3° a 6° Básico: 8 OAs oficiales (OA 01 a OA 08)
// - 7° Básico a II° Medio: 7 OAs oficiales por curso (OA 01 a OA 07, redacción propia por nivel)
// ============================================================================

// --- 1° BÁSICO (MU01: 7 OAs oficiales) ---
registrarPlan('1° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar cualidades del sonido (altura, timbre, intensidad, duración) y elementos del lenguaje musical (pulsos, acentos, patrones, secciones) y representarlos de distintas formas.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Expresar sensaciones, emociones e ideas que les sugiere el sonido y la música escuchada, usando diversos medios expresivos (verbal, corporal, musical, visual).'
    },
    'OA 03': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar música en forma abundante de diversos contextos y culturas poniendo énfasis en: tradición escrita (docta), piezas instrumentales y vocales de corta duración (por ejemplo, piezas del "Álbum para la juventud" de R. Schumann, piezas de "Juguetería" de P. Bisquert); tradición oral (folclor, música de pueblos originarios), canciones, rondas, bailes y versos rítmicos; popular (jazz, rock, fusión, etc.) poniendo énfasis en música infantil (por ejemplo, canciones como "El Negro Cirilo" y videos como "Los Gorrioncitos" de Tikitiklip). (Escuchar apreciativamente al menos 20 músicas variadas de corta duración al año).'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar al unísono y tocar instrumentos de percusión convencionales y no convencionales.'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Explorar e improvisar ideas musicales con diversos medios sonoros (la voz, instrumentos convencionales y no convencionales, entre otros), utilizando las cualidades del sonido y elementos del lenguaje musical.'
    },
    'OA 06': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Presentar su trabajo musical, en forma individual y grupal, compartiendo con el curso y la comunidad.'
    },
    'OA 07': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Basal',
        descripcion: 'Identificar y describir experiencias musicales y sonoras en su propia vida.'
    }
}, [
    [1, 'Unidad 1: Escuchar, expresarse y descubrir el entorno sonoro cotidiano', [
        ['OA 01', [
            'Distinguen sonidos agudos/graves, fuertes/suaves y largos/cortos del entorno escolar y los representan con gestos o dibujos.',
            'Diferencian timbres de objetos cotidianos, voces de compañeros e instrumentos sencillos con ojos cerrados.',
            'Representan gráficamente la duración y altura de sonidos cotidianos mediante trazos simples.'
        ]],
        ['OA 02', [
            'Expresan mediante movimientos corporales libres y dibujos lo que sienten al escuchar paisajes sonoros y piezas breves.',
            'Describen oralmente sensaciones de agrado, sorpresa o calma frente a sonidos naturales y urbanos.',
            'Asocian sonidos de su entorno cotidiano con ideas, historias o imágenes simples.'
        ]],
        ['OA 03', [
            'Escuchan atentamente rondas infantiles, versos rítmicos y piezas breves de tradición oral y escrita adecuadas a su edad.',
            'Mantienen silencio y escucha activa durante audiciones cortas de música infantil y tradicional.',
            'Reconocen voces cantadas, habladas e instrumentos presentes en las primeras audiciones del año.'
        ]],
        ['OA 04', [
            'Cantan al unísono canciones breves y acompañan el pulso con percusión corporal y claves o sonajeros.',
            'Ejecutan ritmos sencillos con instrumentos de percusión no convencionales (botellas, tapas, tubos) cuidando el pulso.',
            'Siguen indicaciones básicas de inicio y término al cantar y tocar en grupo.'
        ]],
        ['OA 07', [
            'Comentan sonidos y canciones que escuchan habitualmente en su hogar, barrio y familia.',
            'Identifican situaciones diarias en que aparece la música o el sonido en su entorno cercano.',
            'Comparten preferencias respecto a cantos o juegos sonoros vividos fuera de la escuela.'
        ]]
    ]],
    [2, 'Unidad 2: Desarrollar la imaginación sonora, el pulso y la voz', [
        ['OA 01', [
            'Reconocen pulso, acentos y patrones rítmicos simples representándolos con palmas, pasos y grafías no convencionales.',
            'Identifican cambios de intensidad (fuerte/suave) y velocidad en secuencias sonoras escuchadas.',
            'Representan mediante líneas o figuras patrones de pulso y acento presentes en canciones breves.'
        ]],
        ['OA 02', [
            'Relacionan timbres y cambios de intensidad de obras escuchadas con personajes, animales o emociones.',
            'Expresan corporalmente desplazamientos lentos, rápidos, livianos o pesados sugeridos por la música.',
            'Dibujan o narran brevemente escenas imaginadas a partir del carácter de piezas instrumentales cortas.'
        ]],
        ['OA 03', [
            'Escuchan piezas breves como "Álbum para la juventud" de Schumann o canciones infantiles chilenas identificando sus contrastes.',
            'Muestran interés y concentración al escuchar obras instrumentales y vocales de corta duración.',
            'Distinguen canciones populares infantiles de piezas instrumentales de tradición escrita.'
        ]],
        ['OA 04', [
            'Cantan al unísono cuidando respiración y articulación, acompañando con instrumentos de percusión convencionales y cotidianos.',
            'Mantienen el pulso constante con panderos, toc-tocs o cotidiáfonos mientras entonan melodías simples.',
            'Reproducen breves esquemas rítmicos por imitación utilizando la voz y percusión menor.'
        ]],
        ['OA 05', [
            'Exploran sonidos vocales y de objetos cotidianos para sonorizar cuentos breves, rimas y adivinanzas.',
            'Improvisan efectos de altura, timbre e intensidad usando la voz e instrumentos no convencionales.',
            'Proponen ideas sonoras originales para acompañar relatos imaginarios del curso.'
        ]]
    ]],
    [3, 'Unidad 3: Cantar, jugar y tocar con tradiciones musicales de Chile', [
        ['OA 01', [
            'Identifican secciones contrastantes (inicio, repetición, final) en canciones y danzas tradicionales escuchadas.',
            'Reconocen timbres característicos de instrumentos del folclor y de pueblos originarios en audiciones breves.',
            'Siguen el pulso y los acentos de versos rítmicos y rondas tradicionales mediante gestos o dibujos.'
        ]],
        ['OA 02', [
            'Representan corporalmente rondas, juegos musicales y bailes infantiles del folclor chileno y de pueblos originarios.',
            'Comunican verbal o plásticamente las emociones que les producen cantos y danzas tradicionales.',
            'Expresan con mímica y movimiento el carácter alegre o sereno del repertorio tradicional.'
        ]],
        ['OA 03', [
            'Disfrutan y reconocen repertorio de tradición oral, pueblos originarios y música infantil chilena (como Tikitiklip).',
            'Escuchan abundantemente canciones tradicionales de distintas zonas de Chile respetando su diversidad.',
            'Identifican temas y personajes en canciones infantiles y rondas de tradición oral.'
        ]],
        ['OA 04', [
            'Interpretan al unísono canciones folclóricas infantiles manteniendo el pulso grupal con instrumentos de percusión.',
            'Cantan versos rítmicos y juegos tradicionales con dicción clara y entusiasmo colectivo.',
            'Acompañan bailes y rondas utilizando bombos, cajas, cascabeles o sonajeros cotidianos.'
        ]],
        ['OA 05', [
            'Improvisan ecos y patrones rítmicos sencillos usando percusión corporal e instrumentos no convencionales.',
            'Exploran diferentes modos de percutir instrumentos tradicionales y cotidianos variando intensidad y duración.',
            'Crean acompañamientos rítmicos simples para juegos verbales y rimas chilenas.'
        ]],
        ['OA 07', [
            'Describen la música presente en fiestas, juegos y celebraciones tradicionales de su familia y escuela.',
            'Identifican bailes o cantos típicos que han presenciado en actos escolares o encuentros comunitarios.',
            'Relacionan canciones tradicionales escuchadas con recuerdos familiares significativos.'
        ]]
    ]],
    [4, 'Unidad 4: Compartir nuestro trabajo musical y experiencias sonoras', [
        ['OA 02', [
            'Expresan oral y visualmente lo que más les gustó del repertorio escuchado durante el año.',
            'Comparten sensaciones e ideas que les evocan sus canciones favoritas mediante dibujos o relatos.',
            'Traducen en movimientos coordinados el carácter expresivo de piezas seleccionadas para el cierre.'
        ]],
        ['OA 03', [
            'Reconocen obras escuchadas en el año de tradición docta ("Juguetería" de Bisquert), folclórica y popular infantil.',
            'Escuchan con respeto las piezas elegidas por sus compañeros recordando sus principales rasgos.',
            'Demuestran apertura frente a músicas variadas de Chile y del mundo trabajadas en 1° Básico.'
        ]],
        ['OA 04', [
            'Cantan al unísono y tocan acompañamientos de percusión siguiendo las entradas y cierres indicados por el docente.',
            'Coordinan su voz y toque instrumental con el resto del curso manteniendo volumen equilibrado.',
            'Interpretan con seguridad el repertorio preparado para compartir con las familias.'
        ]],
        ['OA 05', [
            'Crean grupalmente una breve ambientación sonora aplicando contrastes de intensidad, altura y timbre.',
            'Exploran combinaciones de voces e instrumentos de percusión para inventar finales o introducciones simples.',
            'Improvisan respuestas sonoras breves respetando turnos dentro del grupo.'
        ]],
        ['OA 06', [
            'Presentan con entusiasmo y respeto su repertorio vocal y rítmico ante sus compañeros y familias.',
            'Mantienen actitud atenta y colaborativa antes, durante y después de las presentaciones individuales o grupales.',
            'Aprecian y aplauden respetuosamente el trabajo musical presentado por sus pares.'
        ]],
        ['OA 07', [
            'Relatan sus experiencias musicales favoritas vividas en clases y en su entorno cotidiano.',
            'Describen cómo han cambiado los sonidos y canciones que reconocen desde el inicio del año.',
            'Valoran la música como una experiencia compartida en la escuela y el hogar.'
        ]]
    ]]
]);

// --- 2° BÁSICO (MU02: 7 OAs oficiales) ---
registrarPlan('2° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar cualidades del sonido (altura, timbre, intensidad, duración) y elementos del lenguaje musical (pulsos, acentos, patrones, secciones) y representarlos de distintas formas.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Expresar sensaciones, emociones e ideas que les sugiere el sonido y la música escuchada, usando diversos medios expresivos (verbal, corporal, musical, visual).'
    },
    'OA 03': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar música en forma abundante de diversos contextos y culturas poniendo énfasis en: tradición escrita (docta), piezas instrumentales y/o vocales de corta duración (por ejemplo, danzas medievales, selección del "Cuaderno de A. M. Bach", selección del ballet "Cascanueces" de P. I. Tchaikovsky); tradición oral (folclor, música de pueblos originarios), canciones, rondas, bailes y versos rítmicos; popular (jazz, rock, fusión, etc.) poniendo énfasis en música infantil (por ejemplo, canciones como "La Elefanta Fresia" y música de películas como "El Libro de la Selva" y "El Rey León"). (Escuchar apreciativamente al menos 20 músicas variadas de corta duración al año).'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar al unísono y tocar instrumentos de percusión convencionales y no convencionales.'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Explorar e improvisar ideas musicales con diversos medios sonoros (la voz, instrumentos convencionales y no convencionales, entre otros), utilizando las cualidades del sonido y elementos del lenguaje musical.'
    },
    'OA 06': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Presentar su trabajo musical, en forma individual y grupal, compartiendo con el curso y la comunidad.'
    },
    'OA 07': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Basal',
        descripcion: 'Identificar y describir experiencias musicales y sonoras en su propia vida.'
    }
}, [
    [1, 'Unidad 1: Cualidades del sonido, timbres y ritmos en movimiento', [
        ['OA 01', [
            'Representan mediante musicogramas simples y movimiento corporal cambios de altura, timbre, intensidad y pulso.',
            'Diferencian sonidos de distintas alturas y duraciones en secuencias musicales breves.',
            'Identifican acentos y cambios de velocidad en marchas y danzas escuchadas en clases.'
        ]],
        ['OA 02', [
            'Expresan corporal, verbal y plásticamente imágenes e ideas sugeridas por piezas instrumentales breves.',
            'Traducen en gestos y desplazamientos las sensaciones de quietud o energía que transmite una obra.',
            'Dibujan secuencias visuales que reflejan los cambios expresivos de la música escuchada.'
        ]],
        ['OA 03', [
            'Escuchan danzas medievales, selecciones del "Cuaderno de Ana Magdalena Bach" y rondas tradicionales chilenas.',
            'Reconocen timbres de instrumentos antiguos y acústicos en obras instrumentales de corta duración.',
            'Comparan auditivamente piezas de tradición docta y oral manteniendo atención y respeto.'
        ]],
        ['OA 04', [
            'Cantan al unísono repertorio infantil marcando pulso y acento con instrumentos de percusión menor.',
            'Cuidan la postura corporal y emisión vocal natural al interpretar canciones al unísono.',
            'Ejecutan acompañamientos rítmicos básicos con objetos sonoros y percusión convencional.'
        ]],
        ['OA 07', [
            'Identifican y comparan entornos sonoros de su casa, escuela, naturaleza y ciudad.',
            'Describen qué sonidos o músicas acompañan momentos distintos de su rutina semanal.',
            'Comparten ejemplos de canciones o melodías significativas en su historia personal.'
        ]]
    ]],
    [2, 'Unidad 2: Historias, personajes y fantasía a través de la música', [
        ['OA 01', [
            'Identifican patrones rítmicos repetitivos (ostinati simples) y cambios de sección en obras descriptivas.',
            'Representan gráficamente timbres instrumentales asociados a distintos personajes de una obra musical.',
            'Distinguen contrastes de intensidad (fuerte/suave) y duración que crean suspenso o dinamismo.'
        ]],
        ['OA 02', [
            'Dramatizan escenas y personajes sugeridos por fragmentos del ballet "Cascanueces" de Tchaikovsky o bandas sonoras.',
            'Comunican oralmente emociones e ideas fantásticas evocadas por música de cine y ballet.',
            'Proponen ilustraciones o breves relatos inspirados en los timbres y ritmos escuchados.'
        ]],
        ['OA 03', [
            'Escuchan apreciativamente repertorio infantil ("La Elefanta Fresia") y música de películas ("El Libro de la Selva", "El Rey León").',
            'Reconocen cómo distintos instrumentos y voces caracterizan escenas de fantasía o aventura.',
            'Completan audiciones variadas de corta duración mostrando curiosidad por diferentes géneros.'
        ]],
        ['OA 04', [
            'Cantan con expresividad y acompañan canciones con patrones rítmicos en pandero, triángulo, cajas chinas y cotidiáfonos.',
            'Ajustan el volumen de su voz e instrumento para no tapar a sus compañeros durante el canto grupal.',
            'Interpretan efectos sonoros narrativos con precisión siguiendo claves visuales del curso.'
        ]],
        ['OA 05', [
            'Improvisan secuencias sonoras vocales e instrumentales para acompañar relatos e historias imaginadas.',
            'Exploran cualidades del sonido (timbre, altura, intensidad) para representar personajes fantásticos.',
            'Combinan voces y percusión no convencional en pequeñas creaciones musicales grupales.'
        ]]
    ]],
    [3, 'Unidad 3: Folclor, pueblos originarios y juego musical colectivo', [
        ['OA 01', [
            'Reconocen timbres de instrumentos tradicionales y secciones (estrofa y estribillo) en canciones folclóricas.',
            'Identifican pulsos, acentos y patrones rítmicos en versos y danzas de pueblos originarios.',
            'Representan mediante esquemas simples la repetición y contraste de secciones en piezas folclóricas.'
        ]],
        ['OA 02', [
            'Expresan mediante danza y dibujo el carácter festivo o ceremonial de músicas tradicionales escuchadas.',
            'Explican con sus palabras qué emociones les provocan cantos y ritmos de distintas comunidades.',
            'Coordinan movimientos grupales en rondas y juegos rítmicos siguiendo cambios de sección.'
        ]],
        ['OA 03', [
            'Escuchan y valoran cantos, rondas y ritmos de pueblos originarios y del folclor de distintas zonas de Chile.',
            'Identifican instrumentos autóctonos y tradicionales en grabaciones de repertorio oral.',
            'Muestran actitud respetuosa hacia las expresiones sonoras de culturas originarias y regionales.'
        ]],
        ['OA 04', [
            'Interpretan al unísono canciones folclóricas combinando canto y acompañamiento de percusión convencional y no convencional.',
            'Mantienen el tempo común al ejecutar patrones rítmicos repetitivos en conjunto.',
            'Participan activamente en juegos de ecos rítmicos y vocales en grupo.'
        ]],
        ['OA 05', [
            'Crean grupalmente breves preguntas y respuestas rítmicas utilizando cualidades del sonido.',
            'Improvisan variaciones simples de intensidad y timbre sobre patrones rítmicos folclóricos.',
            'Proponen acompañamientos con cotidiáfonos y voz para enriquecer canciones tradicionales.'
        ]],
        ['OA 07', [
            'Describen músicas y bailes presentes en celebraciones locales, familiares y escolares.',
            'Identifican qué instrumentos o canciones suelen escucharse en fiestas tradicionales de su región.',
            'Valoran la presencia de la música tradicional en la vida comunitaria.'
        ]]
    ]],
    [4, 'Unidad 4: Presentar y valorar nuestro quehacer musical', [
        ['OA 02', [
            'Comunican oralmente las emociones e ideas que les evocan sus obras favoritas escuchadas en el año.',
            'Expresan a través del cuerpo o del dibujo el mensaje musical del repertorio preparado para cierre.',
            'Explican por qué seleccionaron ciertas piezas o sonidos para compartir con su comunidad.'
        ]],
        ['OA 03', [
            'Distinguen auditivamente obras trabajadas en el año pertenecientes a tradición docta, oral y popular infantil.',
            'Reconocen secciones, timbres e instrumentos principales de piezas emblemáticas escuchadas en 2° Básico.',
            'Escuchan con atención y respeto las audiciones de repaso y las presentaciones de otros grupos.'
        ]],
        ['OA 04', [
            'Ajustan intensidad, tempo y entradas grupales al cantar al unísono y tocar instrumentos de percusión.',
            'Cantan el repertorio de cierre con afinación natural, claridad textual y expresividad.',
            'Coordinan con fluidez sus partes rítmicas dentro del conjunto del curso.'
        ]],
        ['OA 05', [
            'Elaboran creaciones sonoras breves con inicio, desarrollo y final claro usando voz y percusión.',
            'Aplican cualidades del sonido y patrones rítmicos aprendidos al diseñar una pieza colectiva.',
            'Ensayan y ajustan sus ideas musicales creativas a partir de las sugerencias del docente y pares.'
        ]],
        ['OA 06', [
            'Presentan su trabajo vocal e instrumental ante el curso y la comunidad escolar demostrando atención y cuidado colectivo.',
            'Asumen su rol individual o grupal con responsabilidad durante la muestra musical.',
            'Escuchan y valoran positivamente las presentaciones musicales de sus compañeros.'
        ]],
        ['OA 07', [
            'Relacionan lo aprendido en clases de Música con sus experiencias sonoras cotidianas.',
            'Comentan qué nuevas canciones, instrumentos o sonidos descubrieron durante el año escolar.',
            'Reconocen el valor de hacer música junto a su familia, curso y escuela.'
        ]]
    ]]
]);

// --- 3° BÁSICO (MU03: 8 OAs oficiales) ---
registrarPlan('3° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar cualidades del sonido (altura, timbre, intensidad, duración) y elementos del lenguaje musical (pulsos, acentos, patrones, reiteraciones, contrastes, variaciones, dinámica, tempo, preguntas-respuestas, secciones, formas A-AB-ABA) y representarlos de distintas formas.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Expresar, mostrando grados crecientes de elaboración, sensaciones, emociones e ideas que les sugiere la música escuchada usando diversos medios expresivos (verbal, corporal, musical, visual).'
    },
    'OA 03': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar música en forma abundante de diversos contextos y culturas poniendo énfasis en: tradición escrita (docta), música inspirada en raíces folclóricas de Chile y el mundo (por ejemplo, "Chile en cuatro cuerdas" de G. Soublette, "Danzas eslavas" de A. Dvorák), música descriptiva (por ejemplo, "El Carnaval de los Animales" de C. Saint-Saëns, extractos de "La Suite Gran Cañón" de F. Grofé); tradición oral (folclor, música de pueblos originarios), canciones, bailes, festividades, tradiciones de Chile y el mundo (por ejemplo, "El chuico y la damajuana" de V. Parra, música ceremonial y recreativa de pueblos originarios); popular (jazz, rock, fusión, etc.), fusión con raíces folclóricas (por ejemplo, Los Jaivas y Congreso). (Escuchar apreciativamente al menos 20 músicas variadas de corta duración al año).'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar (al unísono y cánones simples, entre otros) y tocar instrumentos de percusión y melódicos (metalófono, flauta dulce u otros).'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear ideas musicales con diversos medios sonoros con un dado propósito, utilizando las cualidades del sonido y elementos del lenguaje musical.'
    },
    'OA 06': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Presentar su trabajo musical al curso y la comunidad, en forma individual y grupal, con compromiso y responsabilidad.'
    },
    'OA 07': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Basal',
        descripcion: 'Identificar y describir experiencias musicales y sonoras en su propia vida y en la sociedad (celebraciones, reuniones, festividades, situaciones cotidianas, otros).'
    },
    'OA 08': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Complementario',
        descripcion: 'Reflexionar sobre sus fortalezas y áreas en que pueden mejorar su audición, su interpretación y su creación.'
    }
}, [
    [1, 'Unidad 1: Música descriptiva, forma musical e iniciación melódica', [
        ['OA 01', [
            'Identifican variaciones de dinámica, tempo y formas simples (A, AB, ABA) en obras descriptivas representándolas gráficamente.',
            'Distinguen alturas ascendentes y descendentes y timbres orquestales en audiciones programáticas.',
            'Representan mediante esquemas de color o símbolos las secciones contrastantes de una pieza escuchada.'
        ]],
        ['OA 02', [
            'Expresan con mayor detalle verbal, plástico y corporal las escenas sugeridas por "El Carnaval de los Animales" de Saint-Saëns.',
            'Explican cómo los cambios de velocidad y volumen evocan sensaciones de movimiento, calma o suspenso.',
            'Elaboran descripciones escritas o visuales fundamentadas en elementos sonoros de la música descriptiva.'
        ]],
        ['OA 03', [
            'Escuchan obras descriptivas de tradición docta y repertorio tradicional reconociendo instrumentos y carácter expresivo.',
            'Identifican familias instrumentales en extractos de "La Suite Gran Cañón" de Grofé y piezas breves de repertorio universal.',
            'Demuestran disposición atenta y curiosa frente a músicas descriptivas de distintos estilos.'
        ]],
        ['OA 04', [
            'Cantan al unísono y se inician en la ejecución de melodías breves en metalófono o flauta dulce junto a percusión.',
            'Adoptan postura, respiración y digitación adecuada al producir sus primeras notas en instrumentos melódicos.',
            'Mantienen el pulso estable al alternar frases cantadas y acompañamientos rítmicos.'
        ]],
        ['OA 07', [
            'Describen funciones que cumple la música en situaciones cotidianas, ceremonias y medios audiovisuales.',
            'Identifican cómo la música refuerza emociones en relatos, dibujos animados o actividades escolares.',
            'Comparten ejemplos de paisajes sonoros o músicas significativas de su entorno familiar.'
        ]]
    ]],
    [2, 'Unidad 2: Raíces folclóricas en el mundo, cánones y creación sonora', [
        ['OA 01', [
            'Reconocen preguntas-respuestas musicales, reiteraciones y contrastes en danzas y canciones escuchadas.',
            'Identifican entradas sucesivas de voces en cánones simples y representan su estructura.',
            'Describen variaciones de tempo y dinámica en obras de inspiración folclórica.'
        ]],
        ['OA 02', [
            'Representan mediante coreografías simples o relatos las emociones que sugieren músicas de distintas culturas.',
            'Comunican con detalle oral y escrito las ideas o imágenes que les evocan danzas europeas y americanas.',
            'Expresan musical o gráficamente contrastes de carácter alegre, nostálgico o enérgico.'
        ]],
        ['OA 03', [
            'Escuchan obras doctas inspiradas en el folclor ("Chile en cuatro cuerdas" de Soublette, "Danzas eslavas" de Dvorák).',
            'Comparan sonoridades folclóricas originales con sus recreaciones en obras de tradición escrita.',
            'Amplían su repertorio auditivo con danzas y canciones tradicionales de diferentes países.'
        ]],
        ['OA 04', [
            'Cantan cánones simples a dos entradas y tocan patrones melódicos y rítmicos cuidando afinación y pulso.',
            'Escuchan al otro grupo mientras mantienen su propia entrada al interpretar un canon vocal.',
            'Ejecutan melodías cortas en metalófono o flauta dulce con articulación limpia y control del aire o baquetas.'
        ]],
        ['OA 05', [
            'Crean breves motivos rítmicos y melódicos con un propósito expresivo dado (alegría, misterio, marcha).',
            'Improvisan respuestas musicales de igual duración ante preguntas rítmicas o melódicas propuestas.',
            'Organizan ideas sonoras en una forma simple (AB o ABA) empleando voz, percusión e instrumentos melódicos.'
        ]],
        ['OA 08', [
            'Identifican logros iniciales y dificultades en su postura, respiración y ejecución en instrumentos melódicos.',
            'Reconocen áreas de mejora en su escucha atenta durante la práctica de cánones a dos entradas.',
            'Proponen acciones simples (practicar lento, respirar antes de la frase) para perfeccionar su interpretación.'
        ]]
    ]],
    [3, 'Unidad 3: Folclor chileno, pueblos originarios y fusión latinoamericana', [
        ['OA 01', [
            'Distinguen timbres instrumentales autóctonos y patrones rítmicos característicos del folclor chileno.',
            'Identifican formas musicales (estrofa-estribillo, AB, ABA) y cambios dinámicos en canciones folclóricas y de fusión.',
            'Representan mediante grafías analógicas o rítmicas elementos del lenguaje musical en obras chilenas.'
        ]],
        ['OA 02', [
            'Expresan ideas y sensaciones frente a cantos y danzas tradicionales de Chile y de pueblos originarios.',
            'Relacionan el carácter expresivo de obras de fusión latinoamericana con paisajes o temáticas sociales y culturales.',
            'Comunican mediante medios corporales, plásticos o verbales el sentido de músicas ceremoniales y festivas.'
        ]],
        ['OA 03', [
            'Escuchan repertorio de Violeta Parra, música de pueblos originarios y fusión folclórica chilena (Los Jaivas, Congreso).',
            'Reconocen instrumentos tradicionales como kultrún, trutruca, quena, charango, guitarra y acordeón junto a instrumentos eléctricos.',
            'Valoran la convivencia entre tradición oral e innovación popular en el repertorio chileno.'
        ]],
        ['OA 04', [
            'Interpretan canciones de raíz folclórica chilena combinando canto, instrumentos melódicos y percusión.',
            'Entonan repertorio tradicional con afinación precisa y sentido rítmico acorde al estilo.',
            'Coordinan roles instrumentales diferenciados (melodía y acompañamiento rítmico) dentro de su equipo.'
        ]],
        ['OA 05', [
            'Improvisan acompañamientos rítmicos y ostinati sencillos para canciones tradicionales trabajadas.',
            'Crean breves interludios melódicos o sonoros inspirados en sonoridades de pueblos originarios y folclor.',
            'Ajustan sus ideas creativas considerando las cualidades del sonido y la forma de la canción.'
        ]],
        ['OA 07', [
            'Relacionan músicas tradicionales con festividades y celebraciones comunitarias de Chile.',
            'Describen el rol de cantores, agrupaciones folclóricas y músicos en encuentros sociales y culturales.',
            'Reconocen cómo las tradiciones musicales se transmiten y renuevan entre generaciones.'
        ]],
        ['OA 08', [
            'Comentan respetuosamente fortalezas y aspectos a mejorar en el ensamble grupal del curso.',
            'Identifican qué elementos rítmicos o melódicos dominan mejor y cuáles requieren más ensayo en el repertorio folclórico.',
            'Escuchan sugerencias de pares para mejorar la precisión y expresividad de sus creaciones.'
        ]]
    ]],
    [4, 'Unidad 4: Consolidar, presentar y reflexionar sobre nuestro trabajo musical', [
        ['OA 02', [
            'Integran expresión musical, visual o corporal para comunicar el sentido del repertorio anual seleccionado.',
            'Explican con vocabulario propio las emociones e ideas centrales de las piezas incluidas en la muestra final.',
            'Elaboran presentaciones visuales o reseñas breves para contextualizar al público sobre las obras escuchadas.'
        ]],
        ['OA 03', [
            'Reconocen y comparan obras escuchadas durante el año de tradición escrita, tradición oral y fusión popular.',
            'Identifican rasgos distintivos de las principales audiciones de 3° Básico comentando sus preferencias fundamentadas.',
            'Mantienen escucha respetuosa durante las muestras musicales de todos los grupos del curso.'
        ]],
        ['OA 04', [
            'Interpretan repertorio vocal (unísono y canon) e instrumental (melódico y percusión) con seguridad rítmica y expresiva.',
            'Aplican matices de intensidad y tempo acordados en los ensayos para dar expresividad al montaje.',
            'Demuestran coordinación y escucha mutua al cantar y tocar en conjunto.'
        ]],
        ['OA 06', [
            'Presentan su trabajo musical ante el curso y la comunidad escolar demostrando compromiso y responsabilidad.',
            'Cuidan el orden de los instrumentos, la concentración escénica y el respeto hacia los compañeros durante la presentación.',
            'Asumen activamente sus responsabilidades individuales en el logro del proyecto musical grupal.'
        ]],
        ['OA 07', [
            'Explican el aporte de la música en las celebraciones y encuentros de su comunidad escolar y familiar.',
            'Identifican distintas ocasiones sociales en que las personas comparten cantos, danzas y música en vivo.',
            'Valoran su participación como intérpretes y oyentes dentro de la vida cultural de la escuela.'
        ]],
        ['OA 08', [
            'Autoevalúan su progreso anual en audición, canto, ejecución instrumental y creación sonora.',
            'Señalan metas concretas para continuar desarrollando sus habilidades musicales en el siguiente nivel.',
            'Reconocen la importancia del ensayo perseverante y del trabajo colaborativo en sus logros.'
        ]]
    ]]
]);

// --- 4° BÁSICO (MU04: 8 OAs oficiales) ---
registrarPlan('4° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar cualidades del sonido (altura, timbre, intensidad, duración) y elementos del lenguaje musical (pulsos, acentos, patrones, reiteraciones, contrastes, variaciones, dinámica, tempo, preguntas-respuestas, secciones, formas A-AB-ABA) y representarlos de distintas formas.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Expresar, mostrando grados crecientes de elaboración, sensaciones, emociones e ideas que les sugiere la música escuchada usando diversos medios expresivos (verbal, corporal, musical, visual).'
    },
    'OA 03': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar música en forma abundante de diversos contextos y culturas poniendo énfasis en: tradición escrita (docta), música para variadas agrupaciones instrumentales (por ejemplo, "Entreacto" de la ópera "Carmen" de G. Bizet, extractos de la "Sinfonía N° 6 Pastoral" de L. v. Beethoven), música descriptiva (por ejemplo, "El tren del Caipira" de H. Villa-Lobos, "Cuadros de una exposición" de M. Mussorgsky); tradición oral (folclor, música de pueblos originarios); popular (jazz, rock, fusión, etc.), música de diversas agrupaciones instrumentales (por ejemplo, canciones como "El rock del Mundial", música de películas y de grupos como The Beatles). (Escuchar apreciativamente al menos 20 músicas variadas de corta duración en el transcurso del año).'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar al unísono y a más voces y tocar instrumentos de percusión, melódicos (metalófono, flauta dulce u otros) y/o armónicos (guitarra, teclado, otros).'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear ideas musicales con diversos medios sonoros con un dado propósito, utilizando las cualidades del sonido y elementos del lenguaje musical.'
    },
    'OA 06': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Presentar su trabajo musical al curso y la comunidad, en forma individual y grupal, con compromiso y responsabilidad.'
    },
    'OA 07': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Basal',
        descripcion: 'Identificar y describir experiencias musicales y sonoras en su propia vida y en la sociedad (celebraciones, reuniones, festividades, situaciones cotidianas, otros).'
    },
    'OA 08': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Complementario',
        descripcion: 'Reflexionar sobre sus fortalezas y las áreas en que pueden mejorar en su audición, su interpretación y su creación.'
    }
}, [
    [1, 'Unidad 1: Agrupaciones instrumentales, timbres y formas musicales', [
        ['OA 01', [
            'Representan secciones formales (A, AB, ABA), variaciones dinámicas y familias de instrumentos en obras orquestales.',
            'Distinguen timbres individuales y combinados en formatos de cámara, banda, coro y orquesta sinfónica.',
            'Identifican pulsos, acentos y reiteraciones temáticas en obras instrumentales escuchadas.'
        ]],
        ['OA 02', [
            'Expresan mediante relatos, esquemas visuales o movimiento el carácter de obras para distintas agrupaciones instrumentales.',
            'Describen con vocabulario preciso las sensaciones que les provocan distintos colores tímbricos orquestales.',
            'Relacionan el contraste entre secciones suaves y enérgicas con ideas o imágenes expresivas.'
        ]],
        ['OA 03', [
            'Escuchan obras sinfónicas y de cámara (Bizet, Beethoven) distinguiendo cuerdas, vientos y percusión.',
            'Reconocen diferencias sonoras entre agrupaciones doctas, bandas populares y conjuntos tradicionales.',
            'Muestran interés sostenido al escuchar abundantemente obras instrumentales variadas.'
        ]],
        ['OA 04', [
            'Cantan al unísono y cánones o quodlibets sencillos, tocando líneas melódicas en flauta dulce o metalófono.',
            'Inician la práctica de acompañamiento armónico básico con acordes o bordones en guitarra, teclado o metalófono.',
            'Mantienen afinación y estabilidad rítmica al sostener su voz frente a otra melodía simultánea.'
        ]],
        ['OA 07', [
            'Identifican distintas agrupaciones musicales presentes en su localidad (bandas, coros, conjuntos folclóricos, orquestas juveniles).',
            'Describen las ocasiones y espacios comunitarios donde participan estas agrupaciones musicales.',
            'Reconocen el valor del trabajo conjunto que realizan músicos en el entorno social cercano.'
        ]]
    ]],
    [2, 'Unidad 2: Música descriptiva e invención sonora con propósito expresivo', [
        ['OA 01', [
            'Reconocen aceleraciones, desaceleraciones, contrastes dinámicos y motivos reiterados en piezas descriptivas.',
            'Representan gráficamente mediante partituras no convencionales el desarrollo temporal y tímbrico de obras descriptivas.',
            'Identifican preguntas-respuestas y variaciones rítmico-melódicas en paisajes musicales escuchados.'
        ]],
        ['OA 02', [
            'Ilustran y explican cómo los compositores recrean paisajes o máquinas mediante sonidos.',
            'Comunican de manera elaborada (oral, escrita o plástica) las emociones e imágenes sugeridas por la música programática.',
            'Representan corporalmente escenas de viaje, naturaleza o cuadros pictóricos musicalizados.'
        ]],
        ['OA 03', [
            'Escuchan música descriptiva como "El tren del Caipira" de Villa-Lobos y "Cuadros de una exposición" de Mussorgsky.',
            'Identifican cómo instrumentos específicos imitan sonidos del entorno o atmósferas narrativas.',
            'Comparan diferentes versiones o piezas descriptivas de compositores americanos y europeos.'
        ]],
        ['OA 04', [
            'Interpretan piezas instrumentales y vocales aplicando matices de intensidad (forte, piano, crescendo) y articulación.',
            'Tocan melodías descriptivas en flauta dulce, metalófono o teclado cuidando la digitación y el fraseo.',
            'Integran percusión y efectos tímbricos para realzar el carácter narrativo del repertorio interpretado.'
        ]],
        ['OA 05', [
            'Crean grupalmente una pieza descriptiva breve estructurada en secciones (ABA) usando instrumentos melódicos y de percusión.',
            'Improvisan motivos sonoros con un propósito descriptivo específico aprovechando cualidades del sonido.',
            'Registran sus creaciones mediante grafías simples para poder repetirlas y ajustarlas en conjunto.'
        ]],
        ['OA 08', [
            'Evalúan la claridad formal y expresiva de las creaciones sonoras propias y de sus compañeros.',
            'Identifican fortalezas y dificultades en la ejecución de matices dinámicos y cambios de tempo.',
            'Formulan sugerencias concretas para mejorar la audición crítica y el ajuste del ensamble.'
        ]]
    ]],
    [3, 'Unidad 3: Tradición oral, música popular y práctica a más voces', [
        ['OA 01', [
            'Identifican patrones rítmicos y estructuras de pregunta-respuesta en repertorio folclórico y popular.',
            'Reconocen secciones (introducción, estrofa, estribillo, puente) y timbres propios del rock, pop y folclor.',
            'Distinguen variaciones melódicas y rítmicas en canciones populares y tradicionales escuchadas.'
        ]],
        ['OA 02', [
            'Comunican apreciaciones fundamentadas sobre canciones populares icónicas y músicas de pueblos originarios.',
            'Expresan ideas y sensaciones frente a música de películas y canciones populares mediante medios visuales o verbales.',
            'Relacionan el mensaje de letras o climas instrumentales con vivencias personales y colectivas.'
        ]],
        ['OA 03', [
            'Escuchan repertorio de tradición oral chilena y agrupaciones populares ("El rock del Mundial", The Beatles, bandas sonoras).',
            'Reconocen instrumentos eléctricos, acústicos y folclóricos en audiciones de música popular y tradicional.',
            'Valoran la diversidad de estilos musicales presentes en distintas generaciones y culturas.'
        ]],
        ['OA 04', [
            'Cantan repertorio a una y dos voces simples e integran instrumentos melódicos, percusión y acompañamiento armónico básico.',
            'Ejecutan rasgueos o acordes sencillos en guitarra o teclado para acompañar canciones populares y folclóricas.',
            'Escuchan las otras voces del grupo para equilibrar intensidades al cantar a dos voces.'
        ]],
        ['OA 05', [
            'Improvisan variaciones rítmicas o melódicas breves sobre bases propuestas en clases.',
            'Crean acompañamientos rítmicos o introducciones sencillas para canciones folclóricas o populares.',
            'Exploran combinaciones instrumentales originales respetando el pulso y carácter de la pieza.'
        ]],
        ['OA 07', [
            'Relacionan canciones populares y tradicionales con hitos sociales, deportivos o festivos de Chile y el mundo.',
            'Describen cómo la música de tradición oral y popular transmite memorias e identidades colectivas.',
            'Analizan el papel de la música en celebraciones familiares, barriales y mediáticas.'
        ]],
        ['OA 08', [
            'Reconocen fortalezas individuales y colectivas en la escucha mutua al cantar o tocar a más de una voz.',
            'Identifican qué habilidades rítmicas, armónicas o vocales necesitan reforzar en el repertorio popular.',
            'Aceptan y aplican retroalimentación constructiva durante los ensayos grupales.'
        ]]
    ]],
    [4, 'Unidad 4: Montaje musical, presentación a la comunidad y autoevaluación', [
        ['OA 02', [
            'Fundamentan expresivamente la presentación del repertorio preparado durante el semestre.',
            'Comunican al público ideas e imágenes representativas de las obras doctas, folclóricas y populares del programa.',
            'Integran recursos visuales o corporales breves que complementan la expresión musical del montaje.'
        ]],
        ['OA 03', [
            'Comparan auditivamente las sonoridades de agrupaciones doctas, folclóricas y populares trabajadas en el año.',
            'Reconocen elementos comunes y diferencias entre obras escuchadas en las cuatro unidades.',
            'Escuchan atentamente las interpretaciones de otros cursos o grupos valorando su diversidad.'
        ]],
        ['OA 04', [
            'Ejecutan con precisión rítmica, afinación y empaste el repertorio vocal e instrumental seleccionado para la muestra final.',
            'Articulan adecuadamente voces, instrumentos melódicos, percusión y base armónica siguiendo acuerdos del ensayo.',
            'Mantienen concentración y fluidez ante imprevistos durante la interpretación en vivo.'
        ]],
        ['OA 06', [
            'Presentan su trabajo musical ante la comunidad educativa demostrando preparación, respeto escénico y responsabilidad.',
            'Colaboran en la organización previa de instrumentos, partituras y disposición del escenario.',
            'Muestran compromiso solidario con sus compañeros para lograr una muestra musical cuidada.'
        ]],
        ['OA 07', [
            'Valoran el rol de las presentaciones musicales en vivo como espacio de encuentro comunitario.',
            'Describen experiencias significativas vividas al compartir música con sus familias y escuela.',
            'Reconocen el trabajo de quienes hacen posible los eventos musicales en su entorno.'
        ]],
        ['OA 08', [
            'Reflexionan con autocrítica sobre sus avances anuales en audición, interpretación y creación musical.',
            'Identifican sus principales fortalezas adquiridas en canto a más voces o ejecución melódica y armónica.',
            'Plantean desafíos personales para seguir creciendo musicalmente en 5° Básico.'
        ]]
    ]]
]);

// --- 5° BÁSICO (MU05: 8 OAs oficiales — énfasis en música americana) ---
registrarPlan('5° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Describir la música escuchada e interpretada, basándose en los elementos del lenguaje musical (reiteraciones, contrastes, pulsos, acentos, patrones rítmicos y melódicos, diseños melódicos, variaciones, dinámica, tempo, secciones A-AB-ABA-otras, preguntas-respuestas y texturas) y su propósito expresivo.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Expresar, mostrando grados crecientes de elaboración y detalle, las sensaciones, emociones e ideas que les sugiere la música escuchada usando diversos medios expresivos (verbal, corporal, musical, visual).'
    },
    'OA 03': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar música en forma abundante de diversos contextos y culturas, poniendo énfasis en: tradición escrita (docta), música de compositores americanos y del mundo (por ejemplo, "Cantos de México" de C. Chávez, " Malambo" de A. Ginastera, "El Moldava" de B. Smetana); tradición oral (folclor, música de pueblos originarios), música americana y sus orígenes (por ejemplo, música africana, huaynos, joropos, cuecas, cumbias tradicionales, cantos mapuches); popular (jazz, rock, fusión, etc.), música de América (spirituals, blues, jazz, bossa nova, salsa, tango, fusión latinoamericana).'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar al unísono y a más voces y tocar instrumentos de percusión, melódicos (metalófono, flauta dulce u otros) y/o armónicos (guitarra, teclado, otros).'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear ideas musicales con un propósito dado y un adecuado dominio del lenguaje musical.'
    },
    'OA 06': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Presentar su trabajo musical al curso y la comunidad, en forma individual y grupal, con responsabilidad, dominio y musicalidad.'
    },
    'OA 07': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Basal',
        descripcion: 'Explicar la relación entre las obras interpretadas y/o escuchadas, con elementos del contexto en que surgen.'
    },
    'OA 08': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Complementario',
        descripcion: 'Reflexionar sobre sus fortalezas y las áreas en que pueden mejorar en la audición, la interpretación y la creación, propia y de los otros, con respeto y autocrítica.'
    }
}, [
    [1, 'Unidad 1: Raíces y expresiones de la música americana', [
        ['OA 01', [
            'Describen patrones rítmicos, diseños melódicos y texturas en músicas indígenas, afroamericanas e hispanoamericanas.',
            'Identifican reiteraciones, contrastes, pulsos y acentos relacionándolos con el propósito expresivo de obras americanas.',
            'Reconocen timbres vocales e instrumentales originarios y mestizos presentes en repertorio de América.'
        ]],
        ['OA 02', [
            'Expresan con detalle verbal y visual las sensaciones e imágenes evocadas por sonoridades tradicionales de América.',
            'Elaboran relatos, dibujos o secuencias corporales que reflejan el carácter ritual, festivo o melancólico de la música americana.',
            'Fundamentan sus impresiones personales describiendo momentos específicos de las obras escuchadas.'
        ]],
        ['OA 03', [
            'Escuchan repertorio de raíces americanas (cantos originarios, percusión afroamericana, huaynos, espiritual negro y obras de Chávez o Ginastera).',
            'Comparan sonoridades de tradiciones indígena, africana y europea en piezas musicales americanas.',
            'Demuestran respeto e interés al conocer manifestaciones musicales diversas del continente.'
        ]],
        ['OA 04', [
            'Cantan y tocan melodías y ritmos tradicionales americanos utilizando flauta/metalófono, percusión y acompañamiento armónico.',
            'Ejecutan patrones rítmicos polirrítmicos simples con instrumentos de percusión manteniendo el pulso colectivo.',
            'Cantan al unísono y a dos voces cuidando afinación, dicción y carácter del repertorio americano.'
        ]],
        ['OA 07', [
            'Explican el aporte indígena, africano y europeo en el origen de las expresiones musicales de América.',
            'Relacionan cantos y danzas tradicionales americanas con celebraciones, oficios o rituales de sus comunidades de origen.',
            'Identifican elementos históricos y geográficos que explican la fusión de instrumentos y ritmos en América.'
        ]]
    ]],
    [2, 'Unidad 2: Audición, interpretación y reflexión de la música americana', [
        ['OA 01', [
            'Analizan secciones formales, variaciones de dinámica y tempo en géneros populares y folclóricos del continente.',
            'Describen preguntas-respuestas (como canto responsorial en blues o música afroamericana) y diseños melódicos característicos.',
            'Explican cómo la textura y el ritmo contribuyen al propósito expresivo de canciones y danzas americanas.'
        ]],
        ['OA 02', [
            'Representan corporal o gráficamente el carácter rítmico y expresivo del jazz, tango, bossa nova o cumbia tradicional.',
            'Comunican mediante textos breves o esquemas visuales sus ideas y emociones frente a músicas populares americanas.',
            'Contrastan expresivamente las atmósferas de géneros bailables, narrativos o introspectivos del continente.'
        ]],
        ['OA 03', [
            'Escuchan música popular y tradicional de Norte, Centro y Sudamérica identificando instrumentos característicos.',
            'Reconocen géneros como spirituals, blues, salsa, joropo, cueca y tango asociándolos a sus regiones culturales.',
            'Amplían su audición apreciativa reconociendo estilos diversos de tradición oral, escrita y popular americana.'
        ]],
        ['OA 04', [
            'Interpretan repertorio americano a una y dos voces coordinando líneas melódicas, bajo/acordes y percusión.',
            'Aplican matices dinámicos y articulaciones estilísticas al tocar en ensamble instrumentos melódicos y armónicos.',
            'Sostienen su parte vocal o instrumental con independencia rítmica dentro del grupo.'
        ]],
        ['OA 05', [
            'Improvisan y crean patrones rítmico-melódicos inspirados en géneros latinoamericanos o en el blues.',
            'Elaboran breves secuencias musicales con un propósito dado utilizando elementos del lenguaje musical (forma, dinámica, patrón rítmico).',
            'Experimentan respuestas vocales o instrumentales sobre progresiones armónicas o bases rítmicas americanas.'
        ]],
        ['OA 08', [
            'Evalúan respetuosamente la precisión rítmica y afinación lograda en los ensayos grupales.',
            'Identifican fortalezas y aspectos por mejorar en su capacidad de escucha e improvisación musical.',
            'Aceptan críticas constructivas de sus pares y proponen soluciones prácticas para afiatar el ensamble.'
        ]]
    ]],
    [3, 'Unidad 3: Ampliación del panorama musical', [
        ['OA 01', [
            'Describen procedimientos de reiteración, contraste y textura (monodía, melodía acompañada, polifonía simple) en obras doctas y populares.',
            'Comparan el uso de dinámica, tempo y diseño melódico entre obras americanas y repertorio universal.',
            'Identifican estructuras formales variadas (AB, ABA, rondó o tema con variaciones) relacionándolas con su sentido expresivo.'
        ]],
        ['OA 02', [
            'Elaboran reseñas o representaciones multimodales sobre el propósito expresivo de obras sinfónicas del mundo.',
            'Expresan con grados crecientes de detalle cómo distintos timbres orquestales o electrónicos evocan emociones e ideas.',
            'Dialogan respetuosamente sobre las diversas interpretaciones personales que despierta una misma obra.'
        ]],
        ['OA 03', [
            'Escuchan obras de compositores universales (como "El Moldava" de Smetana) junto a fusión latinoamericana contemporánea.',
            'Identifican influencias de músicas del mundo en creaciones actuales de tradición escrita y popular.',
            'Mantienen una escucha analítica y abierta frente a sonoridades poco habituales.'
        ]],
        ['OA 04', [
            'Ejecutan arreglos escolares cuidando fraseo, equilibrio entre voces e instrumentos melódicos/armónicos.',
            'Interpretan repertorio ampliado a más voces integrando lectura rítmico-melódica básica y escucha mutua.',
            'Demuestran control técnico creciente en flauta, metalófono, guitarra, teclado o percusión.'
        ]],
        ['OA 05', [
            'Crean arreglos o composiciones breves con secciones contrastantes aplicando elementos del lenguaje musical.',
            'Combinan texturas (solo y tutti, melodía con acompañamiento) para cumplir con un propósito expresivo definido.',
            'Revisan y perfeccionan sus creaciones musicales incorporando variaciones de dinámica y tempo.'
        ]],
        ['OA 07', [
            'Relacionan las obras escuchadas e interpretadas con su época histórica, geografía y función cultural.',
            'Explican cómo factores sociales o migratorios influyen en el surgimiento de géneros de fusión musical.',
            'Valoran el patrimonio musical de diversas culturas como testimonio de su identidad.'
        ]],
        ['OA 08', [
            'Formulan sugerencias constructivas para mejorar la interpretación y creación de sus equipos de trabajo.',
            'Analizan con autocrítica la claridad formal y musicalidad de las composiciones elaboradas en clases.',
            'Evalúan cómo su participación individual aporta al desempeño colectivo del curso.'
        ]]
    ]],
    [4, 'Unidad 4: Maduración y consolidación del trabajo del año', [
        ['OA 02', [
            'Comunican el sentido expresivo del repertorio americano y universal seleccionado para el cierre anual.',
            'Expresan con propiedad verbal o visual las ideas y emociones que desean transmitir en su presentación.',
            'Fundamentan la elección artística de los recursos expresivos aplicados en el programa musical.'
        ]],
        ['OA 03', [
            'Distinguen estilos, procedencias y agrupaciones del repertorio escuchado a lo largo del año.',
            'Relacionan obras de tradición oral, escrita y popular americana trabajadas en 5° Básico mediante audición comparada.',
            'Aprecian con respeto las diversas manifestaciones musicales interpretadas por otros grupos.'
        ]],
        ['OA 04', [
            'Consolidan la interpretación vocal a más voces e instrumental grupal con fluidez y expresividad.',
            'Mantienen precisión rítmica, afinación y ajuste dinámico durante la ejecución completa del repertorio de cierre.',
            'Resuelven con seguridad el paso entre secciones y los cierres musicales en vivo.'
        ]],
        ['OA 06', [
            'Presentan su muestra musical ante el curso y la comunidad escolar con responsabilidad, dominio técnico y musicalidad.',
            'Demuestran compromiso en la preparación logística, cuidado de instrumentos y disciplina escénica.',
            'Proyectan seguridad, disfrute y respeto hacia el público durante toda la presentación.'
        ]],
        ['OA 07', [
            'Contextualizan ante el público el origen cultural de las obras americanas presentadas.',
            'Explican brevemente la relación entre los instrumentos o ritmos interpretados y sus contextos históricos y sociales.',
            'Valoran el encuentro musical escolar como forma de difundir el patrimonio cultural americano.'
        ]],
        ['OA 08', [
            'Realizan una autoevaluación crítica y fundamentada de su crecimiento musical durante el año.',
            'Reconocen sus logros en audición analítica, interpretación grupal y creación musical.',
            'Identifican áreas específicas en las que continuarán mejorando en el siguiente nivel.'
        ]]
    ]]
]);

// --- 6° BÁSICO (MU06: 8 OAs oficiales — énfasis en música chilena y sus influencias) ---
registrarPlan('6° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Describir la música escuchada e interpretada, basándose en los elementos del lenguaje musical (reiteraciones, contrastes, pulsos, acentos, patrones rítmicos y melódicos, diseños melódicos, variaciones, dinámica, tempo, secciones A-AB-ABA-otras, preguntas-respuestas y texturas) y su propósito expresivo.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Expresar, mostrando grados crecientes de elaboración y detalle, las sensaciones, emociones e ideas que les sugiere la música escuchada usando diversos medios expresivos (verbal, corporal, musical, visual).'
    },
    'OA 03': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Escuchar música en forma abundante de diversos contextos y culturas, poniendo énfasis en: tradición escrita (docta), música de compositores chilenos y del mundo (por ejemplo, "La voz de las calles" de P. H. Allende, "Evocaciones Huilliches" de C. Isamitt, "Pequeña Serenata Nocturna" de W. A. Mozart); tradición oral (folclor, música de pueblos originarios), música chilena y sus orígenes (por ejemplo, música mapuche, aymara, rapa nui, tonadas, cuecas, parabienes, bailes chinos); popular (jazz, rock, fusión, etc.), música chilena y sus influencias (por ejemplo, Nueva Canción Chilena, rock y pop chileno, jazz y fusión en Chile).'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar al unísono y a más voces y tocar instrumentos de percusión, melódicos (metalófono, flauta dulce u otros) y/o armónicos (guitarra, teclado, otros).'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear ideas musicales con un propósito dado y un adecuado dominio del lenguaje musical.'
    },
    'OA 06': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Presentar su trabajo musical al curso y la comunidad, en forma individual y grupal, con responsabilidad, dominio y musicalidad.'
    },
    'OA 07': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Basal',
        descripcion: 'Explicar la relación entre las obras interpretadas y/o escuchadas, con elementos del contexto en que surgen.'
    },
    'OA 08': {
        eje: 'Reflexionar y Contextualizar',
        categoria: 'Complementario',
        descripcion: 'Reflexionar sobre sus fortalezas y las áreas en que pueden mejorar en la audición, la interpretación y la creación, propia y de los otros, con respeto y autocrítica.'
    }
}, [
    [1, 'Unidad 1: Descubrir la música chilena y sus influencias musicales', [
        ['OA 01', [
            'Describen métrica, patrones rítmicos (como 6/8), texturas y secciones en música tradicional y de pueblos originarios en Chile.',
            'Identifican instrumentos autóctonos y criollos junto al propósito expresivo de danzas y cantos chilenos.',
            'Representan mediante esquemas formales y rítmicos las variaciones de pulso, acento y dinámica en repertorio chileno.'
        ]],
        ['OA 02', [
            'Expresan mediante medios verbales, visuales o corporales el carácter ceremonial o festivo del patrimonio sonoro chileno.',
            'Elaboran comentarios detallados sobre sensaciones e ideas evocadas por cantos aymara, mapuche, rapa nui o tonadas.',
            'Relacionan elementos del lenguaje musical observados con imágenes y relatos territoriales de Chile.'
        ]],
        ['OA 03', [
            'Escuchan expresiones aymara, mapuche, rapa nui, bailes chinos, tonadas, cuecas y obras de Allende o Isamitt.',
            'Reconocen influencias originarias, hispanas y latinoamericanas presentes en la música tradicional chilena.',
            'Demuestran respeto y apertura estética al escuchar manifestaciones musicales de las distintas regiones del país.'
        ]],
        ['OA 04', [
            'Interpretan cantos y repertorio tradicional chileno combinando voces, instrumentos melódicos, guitarra/teclado y percusión.',
            'Ejecutan patrones rítmicos característicos (cueca, trote, sikuri, canto ceremonial) con precisión y fluidez.',
            'Cuidan la afinación, articulación vocal y equilibrio instrumental al cantar al unísono o a dos voces.'
        ]],
        ['OA 07', [
            'Explican el contexto geográfico, ritual y social en que surgen las músicas tradicionales de las zonas de Chile.',
            'Identifican festividades comunitarias y cultores relevantes vinculados al patrimonio musical chileno.',
            'Relacionan los textos y sonoridades de las obras interpretadas con costumbres y paisajes locales.'
        ]]
    ]],
    [2, 'Unidad 2: Profundizar en la interpretación y creación musical', [
        ['OA 01', [
            'Analizan diseños melódicos, acompañamientos armónicos, variaciones dinámicas y estructura formal en canciones chilenas.',
            'Describen procedimientos de pregunta-respuesta, contraste y reiteración en repertorio popular y docto escuchado.',
            'Identifican cómo la textura instrumental refuerza el mensaje poético o expresivo de las obras.'
        ]],
        ['OA 02', [
            'Comunican interpretaciones detalladas sobre obras de la Nueva Canción Chilena, fusión, pop-rock nacional y música docta.',
            'Expresan de forma oral, escrita o audiovisual ideas críticas y emociones sugeridas por canciones chilenas emblemáticas.',
            'Contrastan sensaciones producidas por obras clásicas universales y repertorio chileno contemporáneo.'
        ]],
        ['OA 03', [
            'Escuchan creadores chilenos (Violeta Parra, Víctor Jara, Inti-Illimani, Los Prisioneros, Los Tres) y clásicos universales (Mozart).',
            'Identifican el diálogo entre instrumentos folclóricos, sinfónicos y banda rock-pop en la música chilena.',
            'Muestran interés reflexivo al escuchar repertorio variado de distintos períodos de la historia musical.'
        ]],
        ['OA 04', [
            'Cantan a una y dos voces y tocan ensambles instrumentales cuidando afinación, articulación e independencia de partes.',
            'Aplican cambios de dinámica y tempo con solvencia en piezas de raíz folclórica, popular y docta.',
            'Coordinan líneas melódicas y secuencias de acordes en guitarra, teclado, metalófono o flauta dulce.'
        ]],
        ['OA 05', [
            'Crean canciones breves o piezas instrumentales aplicando ritmos o giros melódicos de raíz chilena.',
            'Improvisan variaciones melódicas o rítmicas con dominio del lenguaje musical sobre bases armónicas dadas.',
            'Organizan sus creaciones con estructura clara y propósito expresivo coherente.'
        ]],
        ['OA 08', [
            'Evalúan con autocrítica el dominio técnico individual y el acoplamiento sonoro del grupo.',
            'Identifican fortalezas y áreas por perfeccionar en la interpretación a más voces y en sus creaciones.',
            'Escuchan con respeto las apreciaciones de sus compañeros para mejorar la calidad musical del conjunto.'
        ]]
    ]],
    [3, 'Unidad 3: Profundizar habilidades musicales y comunicativas', [
        ['OA 01', [
            'Comparan texturas, timbres y recursos expresivos entre obras doctas chilenas, universales y populares contemporáneas.',
            'Describen con precisión el rol de cada elemento del lenguaje musical (ritmo, melodía, armonía, forma) en las piezas trabajadas.',
            'Identifican transformaciones estilísticas en géneros chilenos de fusión, jazz y rock.'
        ]],
        ['OA 02', [
            'Expresan juicios estéticos elaborados integrando vocabulario del lenguaje musical.',
            'Comunican mediante presentaciones creativas (corporales, visuales o multimedia) el sentido expresivo de obras escuchadas.',
            'Argumentan por qué determinadas elecciones compositivas generan impacto emocional en el oyente.'
        ]],
        ['OA 03', [
            'Amplían su audición de compositores chilenos de tradición escrita y movimientos populares del siglo XX y XXI.',
            'Reconocen rasgos estilísticos del jazz, la fusión latinoamericana y la música sinfónica nacional en audiciones guiadas.',
            'Valoran la diversidad de lenguajes sonoros presentes en la escena musical chilena y mundial.'
        ]],
        ['OA 04', [
            'Perfeccionan el repertorio vocal polifónico simple e instrumental aplicando matices expresivos y lectura musical básica.',
            'Mantienen estabilidad rítmica y afinación en ensambles con múltiples roles instrumentales y vocales.',
            'Demuestran fluidez técnica al ejecutar pasajes complejos del repertorio seleccionado.'
        ]],
        ['OA 05', [
            'Elaboran introducciones, interludios o arreglos instrumentales para obras del repertorio del curso.',
            'Improvisan frases musicales con intención estilística coherente con el género trabajado.',
            'Integran dinámicas, texturas y timbres variados para enriquecer arreglos grupales.'
        ]],
        ['OA 07', [
            'Relacionan los movimientos de la música popular y docta chilena con los procesos históricos y culturales del país.',
            'Explican cómo artistas chilenos han dialogado con influencias internacionales preservando identidad local.',
            'Analizan el aporte social y comunicativo de la música en la sociedad chilena contemporánea.'
        ]],
        ['OA 08', [
            'Proponen estrategias concretas para superar dificultades rítmicas, vocales o instrumentales en el ensayo colectivo.',
            'Evalúan objetivamente el avance en fluidez, musicalidad y trabajo en equipo propio y de pares.',
            'Demuestran apertura para ajustar su ejecución en beneficio del equilibrio sonoro grupal.'
        ]]
    ]],
    [4, 'Unidad 4: Compartir el trabajo musical y los aprendizajes adquiridos', [
        ['OA 02', [
            'Presentan reseñas expresivas y artísticas del programa musical preparado por el curso.',
            'Comunican con claridad verbal y escénica las emociones e ideas centrales de las obras seleccionadas.',
            'Articulan música e imagen o palabra para enriquecer la comprensión del público durante la muestra.'
        ]],
        ['OA 03', [
            'Integran en un panorama coherente el repertorio tradicional, popular y docto escuchado en el ciclo básico.',
            'Reconocen auditivamente características esenciales de obras chilenas y universales representativas del nivel.',
            'Demuestran escucha atenta, madura y respetuosa ante las interpretaciones de toda la comunidad escolar.'
        ]],
        ['OA 04', [
            'Demuestran dominio vocal e instrumental a más voces en la ejecución integral del repertorio anual.',
            'Aplican fraseo, dinámica, afinación y precisión rítmica consolidados al interpretar en conjunto.',
            'Mantienen coordinación fluida entre voces e instrumentos durante todo el concierto escolar.'
        ]],
        ['OA 06', [
            'Presentan su concierto o muestra musical ante la comunidad escolar con musicalidad, compromiso y autonomía escénica.',
            'Organizan responsablemente el montaje, secuencia de obras e instrumentos necesarios para la presentación.',
            'Transmiten seguridad y respeto en su rol como intérpretes frente al público.'
        ]],
        ['OA 07', [
            'Explican al público el valor patrimonial e identitario de las obras chilenas interpretadas.',
            'Contextualizan históricamente los estilos y autores incluidos en el programa de cierre.',
            'Valoran la música compartida en comunidad como vínculo cultural significativo.'
        ]],
        ['OA 08', [
            'Sistematizan sus fortalezas y desafíos musicales al cierre de la Educación Básica con respeto y sentido autocrítico.',
            'Reconocen la evolución de sus capacidades de audición, interpretación y creación desde inicios del año.',
            'Plantean metas personales para su continuidad musical en 7° Básico.'
        ]]
    ]]
]);

// --- 7° BÁSICO (MU07: 7 OAs oficiales) ---
registrarPlan('7° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Reconocer sentimientos, sensaciones e ideas al escuchar manifestaciones y obras musicales de Chile y el mundo, presentes en la tradición oral, escrita y popular, manifestándolos a través de medios verbales, visuales, sonoros y corporales.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Identificar conscientemente los elementos del lenguaje musical y los procedimientos compositivos evidentes en la música escuchada, interpretada y creada.'
    },
    'OA 03': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar y tocar repertorio diverso, desarrollando habilidades tales como precisión rítmica y melódica, expresividad, conciencia de fraseo y dinámica, entre otros, fortaleciendo el interés por el hacer musical individual y grupal.'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Interpretar a una y más voces repertorio diverso, incorporando como apoyo el uso de medios de registro y transmisión.'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear música dando énfasis a ambientaciones sonoras libres, acompañamientos rítmicos, melódicos y/o armónicos simples.'
    },
    'OA 06': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Complementario',
        descripcion: 'Reconocer fortalezas y áreas de crecimiento personal en la audición, interpretación, creación y reflexión.'
    },
    'OA 07': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Basal',
        descripcion: 'Reconocer el rol de la música en la sociedad, considerando sus propias experiencias musicales, contextos en que surge y las personas que la cultivan.'
    }
}, [
    [1, 'Unidad 1: Conociendo nuestra herencia musical', [
        ['OA 01', [
            'Manifiestan por medios verbales y visuales sensaciones e ideas al escuchar repertorio latinoamericano de tradición oral, escrita y popular.',
            'Expresan mediante respuestas sonoras o corporales el carácter emotivo de cantos y danzas patrimoniales de Chile y el mundo.',
            'Explican con ejemplos auditivos qué sentimientos o imágenes evocan las músicas de herencia cultural trabajadas.'
        ]],
        ['OA 02', [
            'Identifican patrones rítmicos, texturas e instrumentos en músicas de herencia indígena, africana y europea en Chile y América.',
            'Reconocen procedimientos compositivos básicos como repetición, variación y contraste en repertorio de raíz tradicional.',
            'Distinguen elementos del lenguaje musical (pulso, métrica, timbre, forma) en las piezas escuchadas e interpretadas.'
        ]],
        ['OA 03', [
            'Cantan y tocan repertorio de raíz folclórica y popular con precisión rítmica, melódica y conciencia de fraseo.',
            'Aplican matices dinámicos coherentes con el carácter de la música heredada que interpretan en conjunto.',
            'Demuestran disposición, escucha activa e interés por perfeccionar su ejecución individual y grupal.'
        ]],
        ['OA 07', [
            'Reconocen el rol social y comunitario de cultores, cantoras y músicos tradicionales en Chile y Latinoamérica.',
            'Relacionan el repertorio de herencia musical con sus contextos históricos, festivos o rituales de origen.',
            'Vinculan sus propias experiencias musicales familiares o locales con las tradiciones culturales estudiadas.'
        ]]
    ]],
    [2, 'Unidad 2: Polifonía y creaciones', [
        ['OA 01', [
            'Expresan percepciones frente a obras vocales e instrumentales polifónicas de diversas épocas y estilos.',
            'Comunican mediante esquemas visuales o relatos las sensaciones que produce el entramado de múltiples voces.',
            'Comparan el impacto expresivo entre texturas monofónicas y polifónicas escuchadas en clases.'
        ]],
        ['OA 02', [
            'Reconocen procedimientos compositivos como imitación, canon, ostinato, repetición y contraste en obras escuchadas e interpretadas.',
            'Identifican conscientemente la relación entre melodía principal, contramelodía y acompañamiento armónico.',
            'Analizan cómo los recursos polifónicos enriquecen sus propias creaciones musicales.'
        ]],
        ['OA 03', [
            'Desarrollan control de dinámica y fraseo al cantar y ejecutar instrumentos melódicos, armónicos y de percusión.',
            'Mantienen independencia rítmico-melódica y afinación precisa al interpretar obras polifónicas simples en grupo.',
            'Ajustan la intensidad de su voz o instrumento para lograr equilibrio sonoro en el ensamble.'
        ]],
        ['OA 04', [
            'Interpretan repertorio a dos o más voces apoyándose en partituras, grabaciones de referencia y registros de audio.',
            'Utilizan aplicaciones o grabadoras de audio para revisar afinación y empaste durante los ensayos a más voces.',
            'Comparten avances de su interpretación vocal o instrumental mediante medios digitales de registro y transmisión.'
        ]],
        ['OA 05', [
            'Crean acompañamientos rítmicos, melódicos o armónicos simples (bordones, ostinati) para piezas trabajadas.',
            'Improvisan líneas polifónicas breves que dialogan con una melodía principal dada.',
            'Combinan timbres vocales e instrumentales en pequeñas piezas originales con superposición de capas sonoras.'
        ]]
    ]],
    [3, 'Unidad 3: Los sonidos expresan', [
        ['OA 01', [
            'Comunican emociones e ideas sugeridas por músicas contemporáneas, descriptivas y audiovisuales mediante medios sonoros y corporales.',
            'Describen verbal o gráficamente atmósferas, tensiones y climas expresivos percibidos en audiciones variadas.',
            'Relacionan gestos sonoros escuchados con narrativas visuales, literarias o cotidianas.'
        ]],
        ['OA 02', [
            'Identifican cómo el timbre, la dinámica y los procedimientos compositivos construyen atmósferas expresivas.',
            'Reconocen recursos de variación de tempo, articulación y textura en obras escuchadas, interpretadas y creadas.',
            'Explican conscientemente qué elementos del lenguaje musical sustentan el efecto expresivo de sus ambientaciones.'
        ]],
        ['OA 03', [
            'Ejecutan repertorio diverso aplicando matices dinámicos y articulaciones coherentes con el carácter de la obra.',
            'Transmiten expresividad y intención interpretativa al cantar y tocar en ensambles escolares.',
            'Demuestran compromiso y precisión rítmico-melódica en el montaje de piezas de carácter contrastante.'
        ]],
        ['OA 05', [
            'Improvisan y crean ambientaciones sonoras libres para escenas, poemas o relatos breves.',
            'Exploran sonoridades no convencionales de la voz, el cuerpo e instrumentos para construir climas expresivos.',
            'Estructuran sus creaciones sonoras libres atendiendo a contrastes de densidad, altura e intensidad.'
        ]],
        ['OA 06', [
            'Reconocen sus fortalezas y desafíos personales en la escucha activa, la improvisación y la práctica instrumental.',
            'Identifican avances concretos en su capacidad de expresar ideas a través del sonido y la interpretación.',
            'Reflexionan con respeto sobre los aspectos que deben seguir practicando para crecer musicalmente.'
        ]],
        ['OA 07', [
            'Relacionan sus experiencias musicales cotidianas con las funciones expresivas y comunicativas de la música en la sociedad.',
            'Identifican cómo cine, videojuegos, publicidad y artes escénicas emplean el sonido para comunicar emociones.',
            'Valoran el aporte de compositores e intérpretes contemporáneos en la creación de lenguajes expresivos.'
        ]]
    ]],
    [4, 'Unidad 4: Compartiendo experiencias', [
        ['OA 02', [
            'Aplican sus conocimientos de forma, textura y lenguaje musical en el montaje final del repertorio anual.',
            'Identifican procedimientos compositivos presentes tanto en el repertorio interpretado como en sus creaciones propias.',
            'Explican con terminología musical adecuada las características del programa preparado para compartir.'
        ]],
        ['OA 03', [
            'Cantan y tocan en ensamble demostrando precisión rítmica, afinación, fraseo y compromiso con el grupo.',
            'Mantienen expresividad y atención musical durante la interpretación completa de la muestra de fin de año.',
            'Asumen con responsabilidad su rol individual para fortalecer el hacer musical colectivo.'
        ]],
        ['OA 04', [
            'Registran en audio o video sus ensayos y presentaciones a una y más voces para apoyar la difusión del trabajo del curso.',
            'Evalúan su interpretación a más voces escuchando sus propias grabaciones de ensayo.',
            'Utilizan medios de registro y transmisión escolar para compartir su repertorio con la comunidad.'
        ]],
        ['OA 05', [
            'Integran introducciones, acompañamientos o interludios creados por el grupo en las obras presentadas.',
            'Ajustan sus ambientaciones y arreglos simples al carácter y estructura del montaje final.',
            'Improvisan cierres o transiciones musicales breves acordadas colectivamente.'
        ]],
        ['OA 06', [
            'Evalúan sus avances personales y grupales durante el año en audición, interpretación, creación y reflexión.',
            'Reconocen con honestidad qué habilidades musicales consolidaron y qué áreas proyectan fortalecer en 8° Básico.',
            'Valoran la escucha respetuosa y el aprendizaje mutuo surgido en el trabajo artístico compartido.'
        ]],
        ['OA 07', [
            'Explican el sentido cultural y social del repertorio compartido con la comunidad escolar.',
            'Reconocen la importancia de las presentaciones musicales como instancias de encuentro y expresión comunitaria.',
            'Relacionan las obras interpretadas en el cierre anual con los contextos y cultores estudiados.'
        ]]
    ]]
]);

// --- 8° BÁSICO (MU08: 7 OAs oficiales) ---
registrarPlan('8° BASICO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Comunicar sentimientos, sensaciones e ideas al escuchar manifestaciones y obras musicales de Chile y el mundo, presentes en la tradición oral, escrita y popular, integrando sus conocimientos en expresiones verbales, visuales, sonoras y corporales.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Describir analíticamente los elementos del lenguaje musical y los procedimientos compositivos evidentes en la música escuchada, interpretada y creada, y su relación con el propósito expresivo.'
    },
    'OA 03': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar y tocar repertorio relacionado con la música escuchada, desarrollando habilidades tales como comprensión rítmica, melódica, conciencia de textura y estilo, expresividad, rigurosidad, fluidez de fraseo y dinámica, entre otros.'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Interpretar repertorio diverso a una y más voces, con precisión rítmica y melódica, incorporando como guía el uso de medios de registro y transmisión, en la presentación de su quehacer musical.'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear música aplicando experiencias y conocimientos a partir de indicaciones determinadas, dando énfasis a acompañamientos y variaciones rítmicas, melódicas y/o armónicas.'
    },
    'OA 06': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Complementario',
        descripcion: 'Explicar fortalezas y áreas de crecimiento personal en la audición, interpretación, creación y reflexión, y su influencia en el trabajo musical propio y colectivo.'
    },
    'OA 07': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Basal',
        descripcion: 'Apreciar el rol de la música en la sociedad a partir del repertorio trabajado, respetando la diversidad y riqueza de los contextos socioculturales.'
    }
}, [
    [1, 'Unidad 1: Escuchando, cantando y tocando', [
        ['OA 01', [
            'Comunican apreciaciones integrando vocabulario musical al escuchar obras de Chile y del mundo de tradición oral, escrita y popular.',
            'Expresan sensaciones, sentimientos e ideas evocadas por el repertorio inicial usando medios verbales, visuales o corporales.',
            'Justifican sus impresiones auditivas señalando rasgos sonoros concretos de las piezas escuchadas.'
        ]],
        ['OA 02', [
            'Describen analíticamente textura, forma, ritmo y melodía relacionándolos con el propósito expresivo de las obras escuchadas.',
            'Identifican procedimientos compositivos (reiteración, contraste, modulación o cambio tímbrico) en músicas interpretadas.',
            'Explican cómo el tratamiento del pulso, la armonía y la dinámica refuerza el mensaje musical.'
        ]],
        ['OA 03', [
            'Cantan y tocan repertorio vinculado a las audiciones cuidando comprensión rítmico-melódica, estilo y fluidez de fraseo.',
            'Mantienen rigurosidad técnica y conciencia de textura al integrarse en ensambles vocales e instrumentales.',
            'Aplican matices dinámicos acordes al estilo de cada obra interpretada.'
        ]],
        ['OA 07', [
            'Valoran la diversidad sociocultural reflejada en manifestaciones musicales rituales, folclóricas, doctas y urbanas.',
            'Explican el papel que desempeña la música en la vida cotidiana, festiva o histórica de distintas comunidades.',
            'Demuestran respeto por tradiciones musicales ajenas a su propio consumo habitual.'
        ]]
    ]],
    [2, 'Unidad 2: Experimentando y construyendo', [
        ['OA 01', [
            'Expresan mediante recursos sonoros, visuales o corporales ideas surgidas de la audición de músicas de distintas épocas.',
            'Integran conocimientos previos de lenguaje musical al comunicar el sentido de obras experimentales o tradicionales.',
            'Comparten reflexiones personales sobre las emociones que generan distintas sonoridades escuchadas.'
        ]],
        ['OA 02', [
            'Analizan procedimientos de variación, secuenciación y acompañamiento en obras escuchadas y propias.',
            'Describen con precisión analítica la estructura formal y la interacción tímbrica en las construcciones musicales del curso.',
            'Relacionan las decisiones compositivas empleadas en sus creaciones con el propósito expresivo propuesto.'
        ]],
        ['OA 03', [
            'Ejecutan piezas vocales e instrumentales manteniendo conciencia de la textura grupal y rigurosidad técnica.',
            'Demuestran fluidez de fraseo y comprensión melódico-rítmica al ensayar arreglos construidos en clases.',
            'Ajustan articulación e intensidad según la función de su parte dentro de la agrupación.'
        ]],
        ['OA 04', [
            'Utilizan grabaciones de ensayo y guías digitales para ajustar la precisión rítmica y melódica a más de una voz.',
            'Interpretan repertorio variado a una y más voces apoyándose en registros sonoros o partituras digitales.',
            'Emplean medios de registro y transmisión para documentar el proceso de montaje de sus piezas.'
        ]],
        ['OA 05', [
            'Crean variaciones rítmicas, melódicas y acompañamientos armónicos a partir de pautas formales dadas.',
            'Improvisan respuestas y motivos musicales aplicando experiencias previas y criterios estilísticos acordados.',
            'Experimentan combinaciones armónicas y rítmicas para construir secciones musicales coherentes.'
        ]]
    ]],
    [3, 'Unidad 3: Expresando y mejorando', [
        ['OA 01', [
            'Integran conocimientos estilísticos e históricos al comunicar el impacto estético de obras escuchadas.',
            'Traducen en expresiones verbales, visuales o sonoras las sensaciones e ideas que despiertan repertorios diversos.',
            'Dialogan respetuosamente contrastando distintas lecturas expresivas frente a una misma pieza musical.'
        ]],
        ['OA 02', [
            'Relacionan decisiones compositivas (instrumentación, dinámica, armonía, forma) con el carácter expresivo logrado.',
            'Describen analíticamente transformaciones de motivo, textura y timbre en obras de Chile y el mundo.',
            'Identifican áreas de mejora compositiva en los arreglos y variaciones elaborados por los grupos.'
        ]],
        ['OA 03', [
            'Perfeccionan fluidez de fraseo, dinámica y adecuación estilística en la interpretación vocal e instrumental.',
            'Demuestran rigurosidad en la lectura o memorización de partes rítmicas, melódicas y armónicas.',
            'Proyectan intencionalidad expresiva clara al interpretar repertorio relacionado con las audiciones.'
        ]],
        ['OA 05', [
            'Improvisan y elaboran arreglos sencillos incorporando variaciones sobre temas del repertorio del curso.',
            'Aplican criterios determinados de forma, textura y acompañamiento para enriquecer sus creaciones.',
            'Ajustan sus improvisaciones y variaciones a partir de la escucha atenta del ensamble.'
        ]],
        ['OA 06', [
            'Explican cómo sus fortalezas y aspectos por mejorar inciden directamente en el resultado sonoro del conjunto.',
            'Analizan su desempeño individual en audición, interpretación, creación y reflexión con actitud autocrítica.',
            'Proponen prácticas específicas para superar dificultades técnicas o expresivas detectadas en ensayo.'
        ]],
        ['OA 07', [
            'Analizan la función identitaria y comunicativa de distintos géneros musicales en contextos juveniles y comunitarios.',
            'Aprecian el valor cultural del repertorio trabajado reconociendo los procesos sociales que le dan sentido.',
            'Respetan la diversidad de prácticas musicales presentes en su entorno escolar y global.'
        ]]
    ]],
    [4, 'Unidad 4: Compartiendo y reflexionando', [
        ['OA 02', [
            'Fundamentan analíticamente las características formales y expresivas del repertorio preparado para presentación.',
            'Explican los procedimientos compositivos aplicados en las obras interpretadas y creadas durante la unidad final.',
            'Utilizan vocabulario técnico preciso al presentar o comentar las obras del programa.'
        ]],
        ['OA 03', [
            'Interpretan con rigurosidad, expresividad y dominio estilístico el programa musical del semestre.',
            'Mantienen fluidez de fraseo, dinámica y conciencia de textura durante toda la presentación en vivo.',
            'Responden con flexibilidad y escucha grupal ante el desempeño colectivo en escena.'
        ]],
        ['OA 04', [
            'Presentan repertorio a una y más voces utilizando medios tecnológicos de registro, amplificación o difusión escolar.',
            'Demuestran precisión rítmica y melódica al ejecutar arreglos vocales e instrumentales para la comunidad.',
            'Revisan las grabaciones de su muestra final utilizando medios de transmisión para evaluar el resultado.'
        ]],
        ['OA 05', [
            'Presentan creaciones y variaciones originales integradas al proyecto musical colectivo.',
            'Aplican acompañamientos y variaciones rítmicas, melódicas o armónicas con sentido formal definido.',
            'Combinan recursos improvisados y fijados con coherencia estilística dentro de la muestra.'
        ]],
        ['OA 06', [
            'Evalúan fundamentadamente el desempeño propio y colectivo proponiendo mejoras para la Educación Media.',
            'Reconocen la influencia positiva del compromiso individual en los logros musicales del curso.',
            'Sintetizan sus áreas de crecimiento en audición, interpretación, creación y reflexión al cerrar 8° Básico.'
        ]],
        ['OA 07', [
            'Promueven el respeto por la riqueza multicultural a través de la muestra musical compartida con la comunidad.',
            'Contextualizan ante la audiencia la diversidad de orígenes y funciones sociales de las obras presentadas.',
            'Valoran el quehacer musical escolar como un aporte significativo a la vida cultural de su entorno.'
        ]]
    ]]
]);

// --- I° MEDIO (MU1M: 7 OAs oficiales) ---
registrarPlan('I° MEDIO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Apreciar musicalmente manifestaciones y obras musicales de Chile y el mundo presentes en la tradición oral, escrita y popular, expresándose mediante medios verbales, visuales, sonoros y corporales.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Comparar músicas con características diferentes, basándose tanto en elementos del lenguaje musical y en los procedimientos compositivos, como en su relación con el propósito expresivo.'
    },
    'OA 03': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar y tocar repertorio diverso y relacionado con la música escuchada, desarrollando habilidades tales como conocimiento de estilo, identificación de voces en un grupo, transmisión del propósito expresivo, laboriosidad y compromiso, entre otras.'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Interpretar repertorio diverso a una y más voces, con precisión técnica y fluidez, utilizando diversos medios de registro y transmisión en la gestión y presentación de su quehacer musical.'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear música dando énfasis a la experimentación con el material sonoro, arreglos de canciones y secciones musicales, basándose en ideas musicales y extramusicales.'
    },
    'OA 06': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Complementario',
        descripcion: 'Analizar fortalezas y áreas de crecimiento personal en la audición, interpretación, creación y reflexión, y su influencia en el trabajo musical propio y colectivo, proponiendo alternativas de desarrollo.'
    },
    'OA 07': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Basal',
        descripcion: 'Evaluar la relevancia de la música, destacando el singular sentido que esta cumple en la construcción y preservación de identidades y culturas.'
    }
}, [
    [1, 'Unidad 1: El paisaje sonoro y la creación', [
        ['OA 01', [
            'Expresan apreciaciones estéticas frente a paisajes sonoros, músicas electroacústicas, tradicionales y populares de Chile y el mundo.',
            'Comunican ideas e imágenes evocadas por entornos acústicos reales o recreados mediante medios verbales, visuales o sonoros.',
            'Demuestran sensibilidad auditiva y apertura estética al explorar manifestaciones sonoras no convencionales.'
        ]],
        ['OA 02', [
            'Comparan obras de características sonoras contrastantes según timbre, textura, espacialidad y procedimientos compositivos.',
            'Establecen relaciones entre el uso de silencio, densidad sonora y propósito expresivo en músicas acústicas y electroacústicas.',
            'Utilizan categorías precisas del lenguaje musical para fundamentar diferencias estructurales entre piezas escuchadas.'
        ]],
        ['OA 03', [
            'Cantan y tocan repertorio diverso identificando su rol vocal o instrumental dentro del ensamble con compromiso.',
            'Muestran laboriosidad y atención estilística al incorporar sonoridades ambientales o instrumentación variada.',
            'Transmiten el carácter expresivo de las obras interpretadas en conjunto.'
        ]],
        ['OA 05', [
            'Experimentan con materiales sonoros acústicos y digitales para crear composiciones basadas en el paisaje sonoro.',
            'Improvisan y estructuran secciones musicales a partir de ideas extramusicales (entornos naturales, urbanos o relatos).',
            'Aplican criterios compositivos básicos (contraste, superposición, plano sonoro) en sus primeras creaciones.'
        ]],
        ['OA 07', [
            'Evalúan cómo el entorno sonoro y las expresiones musicales reflejan y preservan la identidad de una comunidad.',
            'Reflexionan sobre el impacto de la contaminación acústica y el patrimonio sonoro en la cultura local.',
            'Explican la relevancia de la música en la construcción de memoria territorial.'
        ]]
    ]],
    [2, 'Unidad 2: Lo que la música nos cuenta', [
        ['OA 01', [
            'Comunican interpretaciones críticas sobre canciones, obras programáticas y escénicas mediante reseñas o medios multimodales.',
            'Expresan con medios corporales, visuales o verbales el contenido narrativo y emocional de obras de tradición oral, escrita y popular.',
            'Fundamentan sus apreciaciones considerando la interacción entre música, texto o imagen.'
        ]],
        ['OA 02', [
            'Comparan cómo distintos estilos (trova, lied, ópera, rock, hip-hop, folclor) articulan texto, lenguaje musical y propósito expresivo.',
            'Analizan contrastes en procedimientos compositivos (leitmotiv, prosodia, armonía, forma narrativa) entre géneros dispares.',
            'Identifican recursos musicales que subrayan tensión dramática o sentido poético en obras escuchadas.'
        ]],
        ['OA 03', [
            'Interpretan canciones y piezas instrumentales transmitiendo el sentido expresivo y estilístico del repertorio.',
            'Reconocen y equilibran las distintas voces e instrumentos de su agrupación para destacar la línea narrativa.',
            'Demuestran conocimiento del estilo y compromiso durante la preparación de repertorio programático o vocal.'
        ]],
        ['OA 04', [
            'Ejecutan repertorio a una y más voces con fluidez técnica empleando partituras, cifrados y registros de audio en sus ensayos.',
            'Utilizan herramientas de grabación y edición básica para gestionar y revisar la precisión de sus interpretaciones.',
            'Coordinan entradas, matices y balance sonoro a partir de guías digitales o registros compartidos.'
        ]],
        ['OA 05', [
            'Crean secciones musicales o arreglos de canciones a partir de poemas, crónicas o ideas extramusicales.',
            'Experimentan con el material sonoro para musicalizar narrativas atendiendo a forma, ritmo y clima expresivo.',
            'Improvisan transiciones y acompañamientos instrumentales coherentes con el relato propuesto.'
        ]]
    ]],
    [3, 'Unidad 3: La música nos identifica', [
        ['OA 01', [
            'Aprecian manifestaciones musicales patrimoniales, migrantes y juveniles en Chile expresando juicios fundamentados.',
            'Comunican mediante medios verbales, visuales o sonoros el sentido estético de obras ligadas a identidades culturales.',
            'Valoran la riqueza expresiva de repertorios locales y globales sin prejuicios estilísticos.'
        ]],
        ['OA 02', [
            'Comparan procedimientos rítmicos, armónicos y formales entre músicas tradicionales y fusiones urbanas contemporáneas.',
            'Explican cómo elementos del lenguaje musical característicos distinguen estilos identitarios contrastantes.',
            'Relacionan las diferencias compositivas encontradas con las intenciones expresivas de cada obra.'
        ]],
        ['OA 03', [
            'Desarrollan dominio estilístico, empaste de voces y laboriosidad en el montaje de repertorio identitario latinoamericano y mundial.',
            'Identifican las funciones de cada voz e instrumento en agrupaciones diversas para lograr cohesión interpretativa.',
            'Transmiten con convicción el propósito expresivo de canciones y piezas de raíz cultural.'
        ]],
        ['OA 06', [
            'Analizan fortalezas y dificultades técnicas o colaborativas del grupo proponiendo estrategias concretas de mejora.',
            'Evalúan cómo sus habilidades personales de audición, interpretación y creación influyen en el desempeño colectivo.',
            'Plantean alternativas prácticas de ensayo y estudio individual para superar obstáculos musicales.'
        ]],
        ['OA 07', [
            'Evalúan críticamente el papel de la música en la construcción de memoria, pertenencia e identidad cultural.',
            'Argumentan cómo músicas de tradición oral, escrita y popular preservan lenguas, historias y cosmovisiones.',
            'Relacionan sus propias preferencias musicales con procesos identitarios juveniles y comunitarios.'
        ]]
    ]],
    [4, 'Unidad 4: Compartiendo nuestras músicas', [
        ['OA 03', [
            'Consolidan la interpretación grupal transmitiendo con solvencia el estilo y propósito expresivo de cada obra.',
            'Demuestran laboriosidad, compromiso y dominio de su rol vocal o instrumental dentro del ensamble.',
            'Mantienen concentración y escucha activa durante toda la ejecución del repertorio de cierre.'
        ]],
        ['OA 04', [
            'Gestionan y presentan su muestra musical a una y más voces utilizando medios de grabación, edición o transmisión sonora.',
            'Interpretan con precisión técnica y fluidez el programa seleccionado para compartir con la comunidad educativa.',
            'Emplean plataformas o dispositivos de registro para difundir responsablemente el quehacer musical del curso.'
        ]],
        ['OA 05', [
            'Presentan arreglos y creaciones originales desarrollados colaborativamente durante el año.',
            'Integran experimentación sonora, secciones contrastantes e ideas musicales propias en las piezas exhibidas.',
            'Ajustan detalles formales y tímbricos de sus arreglos para optimizar su impacto en vivo o grabado.'
        ]],
        ['OA 06', [
            'Evalúan el proceso anual individual y colectivo planteando metas concretas de desarrollo musical.',
            'Identifican aprendizajes consolidados en audición comparada, interpretación grupal y creación sonora.',
            'Proponen estrategias de crecimiento autónomo para proyectar su práctica musical en II° Medio.'
        ]],
        ['OA 07', [
            'Fundamentan ante la comunidad escolar el valor cultural e identitario del repertorio interpretado y creado.',
            'Explican cómo la música compartida fortalece los lazos de identidad y diálogo intercultural en la escuela.',
            'Reflexionan críticamente sobre el rol que desean cumplir como oyentes, creadores o intérpretes en su comunidad.'
        ]]
    ]]
]);

// --- II° MEDIO (MU2M: 7 OAs oficiales) ---
registrarPlan('II° MEDIO', 'MUSICA', {
    'OA 01': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Basal',
        descripcion: 'Valorar críticamente manifestaciones y obras musicales de Chile y el mundo presentes en la tradición oral, escrita y popular, comunicando sus fundamentos mediante medios verbales, visuales, sonoros y corporales.'
    },
    'OA 02': {
        eje: 'Escuchar y Apreciar',
        categoria: 'Complementario',
        descripcion: 'Contrastar músicas con características similares, basándose tanto en elementos del lenguaje musical y en los procedimientos compositivos y contextos como en su relación con el propósito expresivo.'
    },
    'OA 03': {
        eje: 'Interpretar y Crear',
        categoria: 'Basal',
        descripcion: 'Cantar y tocar repertorio diverso sobre la base de una selección personal, desarrollando habilidades tales como manejo de estilo, fluidez, capacidad de proponer y dirigir, identificación de voces y funciones en un grupo, entre otras.'
    },
    'OA 04': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Interpretar repertorio diverso a una y más voces, con conciencia estilística, aplicando medios de registro y transmisión en la gestión y difusión de su quehacer musical.'
    },
    'OA 05': {
        eje: 'Interpretar y Crear',
        categoria: 'Complementario',
        descripcion: 'Improvisar y crear música con fluidez e innovación, dando énfasis a arreglos de canciones y secciones musicales, sobre la base de proposiciones dadas o rasgos estilísticos y formales acordados.'
    },
    'OA 06': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Complementario',
        descripcion: 'Evaluar críticamente fortalezas y áreas de crecimiento personal en la audición, interpretación, creación y reflexión, propia y de otros, diseñando un plan de mejora.'
    },
    'OA 07': {
        eje: 'Reflexionar y Relacionar',
        categoria: 'Basal',
        descripcion: 'Valorar críticamente el rol de los medios de registro y transmisión en la evolución de la música en diferentes períodos y espacios históricos.'
    }
}, [
    [1, 'Unidad 1: Música y tradición', [
        ['OA 01', [
            'Valoran críticamente obras de tradición oral, escrita y popular argumentando con criterios estéticos y musicales.',
            'Comunican sus fundamentos críticos mediante reseñas verbales, recursos visuales, sonoros o corporales.',
            'Justifican la relevancia artística y patrimonial de repertorios tradicionales estudiados.'
        ]],
        ['OA 02', [
            'Contrastan versiones o géneros afines (por ejemplo, distintas vertientes de una misma raíz tradicional) según lenguaje musical y contexto.',
            'Identifican matices sutiles en forma, ritmo, ornamentación melódica y propósito expresivo entre obras similares.',
            'Explican cómo variaciones contextuales modifican la interpretación de una misma tradición musical.'
        ]],
        ['OA 03', [
            'Seleccionan e interpretan repertorio tradicional o de raíz proponiendo arreglos, roles instrumentales y dirección de ensayo.',
            'Asumen liderazgo colaborativo para coordinar entradas, tempos y matices estilísticos en su agrupación.',
            'Cantan y tocan con fluidez demostrando conocimiento profundo del estilo tradicional elegido.'
        ]],
        ['OA 07', [
            'Analizan cómo la notación musical, la fonografía y la radio transformaron la preservación y circulación de las tradiciones musicales.',
            'Evalúan tensiones y aportes entre transmisión oral directa y registro sonoro en distintas épocas históricas.',
            'Ejemplifican el papel de archivos sonoros y grabaciones históricas en la recuperación de repertorios locales.'
        ]]
    ]],
    [2, 'Unidad 2: Música y cultura', [
        ['OA 01', [
            'Comunican críticas musicales fundamentadas sobre obras representativas de diversas escenas culturales de Chile y el mundo.',
            'Articulan argumentos estéticos, técnicos y contextuales al valorar producciones de tradición oral, escrita y popular.',
            'Utilizan medios diversos (ensayo, pódcast, presentación visual o sonora) para sustentar sus juicios críticos.'
        ]],
        ['OA 02', [
            'Contrastan obras de estilos cercanos identificando sutilezas en armonía, instrumentación, procedimientos compositivos y propósito expresivo.',
            'Analizan cómo contextos culturales próximos dan origen a soluciones musicales diferenciadas.',
            'Fundamentan comparaciones estilísticas precisas empleando terminología musical avanzada.'
        ]],
        ['OA 03', [
            'Ejecutan repertorio vocal e instrumental con fluidez, manejo estilístico y coordinación autónoma de voces y funciones.',
            'Proponen interpretaciones propias fundamentadas en la selección personal de repertorio culturalmente diverso.',
            'Dirigen ensayos parciales atendiendo a equilibrio sonoro, afinación y expresión grupal.'
        ]],
        ['OA 04', [
            'Registran maquetas multipista o grabaciones de ensayo para perfeccionar la conciencia estilística a una y más voces.',
            'Aplican criterios técnicos de microfonía, mezcla básica o edición en la gestión de su quehacer musical.',
            'Evalúan la fidelidad rítmica, armónica y estilística de sus interpretaciones a partir de registros propios.'
        ]],
        ['OA 05', [
            'Elaboran arreglos innovadores de canciones acordando rasgos formales y estilísticos en equipo.',
            'Improvisan secciones solistas o acompañamientos con fluidez respetando proposiciones armónicas y rítmicas dadas.',
            'Experimentan rearmonizaciones, cambios métricos o contrastes tímbricos con coherencia formal.'
        ]]
    ]],
    [3, 'Unidad 3: Música y otras artes', [
        ['OA 01', [
            'Valoran críticamente el diálogo entre música, cine, danza, teatro, literatura y artes mediales en obras contemporáneas y clásicas.',
            'Comunican mediante análisis multimodales los fundamentos estéticos de la integración interdisciplinaria.',
            'Evalúan el aporte específico del sonido y la música en la construcción de sentido en obras escénicas o audiovisuales.'
        ]],
        ['OA 02', [
            'Contrastan bandas sonoras, óperas, musicales o videoclips de temáticas similares según sus procedimientos compositivos.',
            'Comparan estrategias de sincronización, leitmotiv, textura y contexto entre obras interdisciplinarias afines.',
            'Explican cómo pequeñas diferencias compositivas transforman la lectura dramática o visual de una escena.'
        ]],
        ['OA 03', [
            'Dirigen y ejecutan ensambles musicales vinculados a propuestas escénicas o audiovisuales con autonomía expresiva.',
            'Seleccionan repertorio y organizan funciones instrumentales o vocales respondiendo a requerimientos dramáticos.',
            'Demuestran precisión estilística, fluidez y capacidad propositiva en proyectos artísticos integrados.'
        ]],
        ['OA 05', [
            'Crean e improvisan música original o arreglos para musicalizar secuencias audiovisuales, teatrales o poéticas.',
            'Innovan en la combinación de instrumentos acústicos, electrónicos y diseño sonoro respetando pautas formales acordadas.',
            'Ajustan sus creaciones con fluidez atendiendo a tiempos escénicos o montaje audiovisual.'
        ]],
        ['OA 06', [
            'Evalúan críticamente el desempeño musical propio y de sus pares diseñando un plan concreto de mejora técnica y expresiva.',
            'Identifican fortalezas y brechas específicas en audición crítica, interpretación autónoma, creación y reflexión.',
            'Establecen metas realistas, plazos y estrategias de estudio en su plan de crecimiento musical.'
        ]],
        ['OA 07', [
            'Evalúan el impacto del cine sonoro, el videoclip, el software DAW y las plataformas de streaming en la creación y recepción musical.',
            'Analizan cómo los medios de registro y transmisión audiovisual han redefinido industrias, formatos y hábitos de escucha.',
            'Argumentan posturas críticas sobre oportunidades y desafíos éticos o estéticos de la música digital contemporánea.'
        ]]
    ]],
    [4, 'Unidad 4: Compartiendo nuestras músicas', [
        ['OA 03', [
            'Lideran la preparación y dirección musical de un repertorio seleccionado autónomamente por las agrupaciones del curso.',
            'Ejecutan obras diversas con solvencia estilística, fluidez y clara articulación de voces y funciones.',
            'Demuestran autonomía interpretativa y capacidad de resolver ajustes musicales en vivo.'
        ]],
        ['OA 04', [
            'Gestionan la producción técnica, registro y difusión presencial o digital de un concierto escolar con conciencia estilística.',
            'Interpretan a una y más voces manteniendo calidad sonora tanto en directo como en la grabación o transmisión.',
            'Utilizan medios de registro y difusión para proyectar el trabajo musical del curso hacia la comunidad local.'
        ]],
        ['OA 05', [
            'Estrenan arreglos y creaciones originales demostrando fluidez formal e innovación sonora.',
            'Integran improvisaciones o secciones musicales diseñadas sobre rasgos estilísticos acordados por el grupo.',
            'Consolidan un sello creativo propio en las propuestas musicales presentadas al cierre.'
        ]],
        ['OA 06', [
            'Verifican los resultados del plan de mejora aplicado en audición, interpretación, creación y trabajo colaborativo.',
            'Evalúan críticamente los avances alcanzados propios y de sus pares al término de la formación musical obligatoria.',
            'Proyectan formas autónomas de participación musical y cultural más allá de la etapa escolar.'
        ]],
        ['OA 07', [
            'Reflexionan críticamente sobre el uso ético y creativo de tecnologías de registro y difusión en su proyecto musical final.',
            'Valoran históricamente cómo la evolución de los medios de transmisión permite hoy preservar y compartir sus propias creaciones.',
            'Sustentan una mirada informada y crítica sobre su rol como oyentes y productores culturales en la era digital.'
        ]]
    ]]
]);

module.exports = oas;
