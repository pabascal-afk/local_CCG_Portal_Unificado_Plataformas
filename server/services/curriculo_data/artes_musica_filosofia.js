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
    }
}, [
    [1, 'Unidad 1: La filosofía nos permite cuestionar la realidad y a nosotros mismos', [
        ['OA 01', ['Explican el origen del filosofar a partir del asombro, la duda y las situaciones límite.', 'Distinguen las preguntas filosóficas de las preguntas empíricas, formales o de sentido común.']],
        ['OA 02', ['Relacionan perspectivas filosóficas clásicas y modernas con sus contextos históricos y con experiencias cotidianas.']],
        ['OA 06', ['Identifican premisas, conclusiones y falacias informales en textos breves y discusiones filosóficas iniciales.']]
    ]],
    [2, 'Unidad 2: La realidad, el cambio y el sentido de la existencia', [
        ['OA 02', ['Contrastan perspectivas metafísicas sobre el ser, la sustancia y el devenir en autores clásicos y modernos.']],
        ['OA 03', ['Formulan preguntas ontológicas significativas sobre la existencia, el tiempo, la relación mente-cuerpo y la libertad humana.']],
        ['OA 05', ['Participan en diálogos filosóficos sobre problemas ontológicos confrontando posturas con fundamentos conceptuales.']]
    ]],
    [3, 'Unidad 3: El conocimiento, la ciencia y la verdad', [
        ['OA 02', ['Analizan los supuestos históricos y culturales de distintas teorías sobre el conocimiento humano y el saber científico.']],
        ['OA 04', ['Comparan corrientes epistemológicas (racionalismo, empirismo, criticismo, escepticismo) y concepciones de la verdad.']],
        ['OA 06', ['Construyen y evalúan argumentos epistemológicos aplicando criterios de validez, consistencia lógica y rigor conceptual.']]
    ]],
    [4, 'Unidad 4: El diálogo filosófico y la construcción de visiones personales sobre la realidad y el conocimiento', [
        ['OA 03', ['Problematizan concepciones contemporáneas de lo real, la técnica y la identidad personal desde teorías ontológicas.']],
        ['OA 04', ['Evalúan alcances y límites de la ciencia y de la certeza del conocimiento frente a problemáticas actuales.']],
        ['OA 05', ['Fundamentan una postura personal en seminarios o coloquios confrontando perspectivas ontológicas y epistemológicas.']],
        ['OA 06', ['Redactan ensayos filosóficos aplicando métodos de razonamiento filosófico y evitando razonamientos inválidos o falaces.']]
    ]]
]);

registrarPlan('IV° MEDIO', 'FILOSOFIA', {
    'OA 01': {
        eje: 'Filosofía',
        categoria: 'Basal',
        descripcion: 'Explicar los alcances, límites y fines del quehacer filosófico, considerando sus aportes al conocimiento y la acción, así como su relación con otras disciplinas y formas del saber.'
    },
    'OA 02': {
        eje: 'Filosofía',
        categoria: 'Basal',
        descripcion: 'Formular preguntas filosóficas referidas a la praxis que sean significativas para su vida, considerando diversas teorías éticas fundamentales y conceptos como la justicia, la libertad y la igualdad.'
    },
    'OA 03': {
        eje: 'Métodos de la Filosofía',
        categoria: 'Basal',
        descripcion: 'Dialogar sobre problemas contemporáneos de la ética y la política, confrontando diversas perspectivas filosóficas y fundamentando visiones personales.'
    },
    'OA 04': {
        eje: 'Métodos de la Filosofía',
        categoria: 'Basal',
        descripcion: 'Evaluar diferentes tipos de argumentos presentes en textos filosóficos y fundamentar su validez o carácter falaz, considerando referentes teóricos, empíricos y del sentido común para apoyar o refutar una tesis.'
    },
    'OA 05': {
        eje: 'Filosofía',
        categoria: 'Basal',
        descripcion: 'Evaluar el impacto de ideas filosóficas relacionadas con la ontología, la epistemología y la ética en cuestiones actuales de la cultura, el mundo laboral, la tecnología, la política, las artes, entre otras posibilidades, utilizando diferentes formas de expresión y representación de ideas.'
    }
}, [
    [1, 'Unidad 1: La filosofía permite cuestionar el conocimiento y las acciones del ser humano', [
        ['OA 01', ['Explican la especificidad del saber filosófico, sus límites y su vínculo con las ciencias, las artes y la acción humana.']],
        ['OA 04', ['Reconstruyen y evalúan argumentos en textos filosóficos identificando tesis, supuestos y posibles falacias.']]
    ]],
    [2, 'Unidad 2: La ética permite evaluar y mejorar los supuestos de nuestros actos', [
        ['OA 02', ['Formulan preguntas éticas sobre el deber, la felicidad, la libertad y la justicia a partir de Aristóteles, Kant, Mill y éticas contemporáneas.']],
        ['OA 04', ['Fundamentan o refutan tesis morales utilizando referentes teóricos, empíricos y criterios de validez argumentativa.']]
    ]],
    [3, 'Unidad 3: Dialogar sobre problemas contemporáneos de la ética y la política', [
        ['OA 02', ['Problematizan las nociones de justicia, igualdad, poder y derechos en teorías políticas clásicas y contemporáneas.']],
        ['OA 03', ['Dialogan rigurosamente sobre dilemas bioéticos, socioambientales, tecnológicos y de convivencia democrática.']]
    ]],
    [4, 'Unidad 4: Argumentación y el impacto de las grandes ideas filosóficas', [
        ['OA 03', ['Confrontan perspectivas éticas y políticas en debates públicos fundamentando visiones autónomas.']],
        ['OA 04', ['Evalúan críticamente la solidez argumentativa de textos y discursos filosóficos complejos.']],
        ['OA 05', ['Comunican mediante ensayos o formatos diversos el impacto de ideas ontológicas, epistemológicas y éticas en la cultura, el trabajo, el arte y la tecnología actual.']]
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
        ['OA 01', ['Crean dibujos y pinturas a partir de la observación directa de su entorno familiar, escolar y natural cercano.']],
        ['OA 02', ['Experimentan con tipos de líneas (gruesas, delgadas, rectas, onduladas e irregulares) en dibujos libres y guiados.']],
        ['OA 03', ['Exploran el uso seguro de lápices, pinturas, papeles, tijeras y pegamentos en ejercicios de dibujo y collage.']],
        ['OA 04', ['Comunican oralmente lo que sienten e imaginan al observar obras de arte figurativas de animales, niños y familias.']]
    ]],
    [2, 'Unidad 2: Las emociones y la vida cotidiana', [
        ['OA 01', ['Representan escenas de su vida cotidiana, juegos y celebraciones familiares a partir de la observación de obras chilenas.']],
        ['OA 02', ['Aplican colores puros y mezclados para expresar distintas emociones en autorretratos y escenas familiares.']],
        ['OA 03', ['Modelan figuras humanas y animales expresando emociones con plasticina, greda o materiales reciclados.']],
        ['OA 04', ['Describen oralmente emociones, personajes y colores observados en pinturas chilenas y latinoamericanas.']],
        ['OA 05', ['Mencionan qué les gusta de sus trabajos y los de sus compañeros refiriéndose a líneas y colores utilizados.']]
    ]],
    [3, 'Unidad 3: Diversos procedimientos, materiales y formas de expresión', [
        ['OA 01', ['Crean trabajos visuales inspirados en paisajes, plantas e insectos de su entorno natural y en obras del arte universal.']],
        ['OA 02', ['Distinguen y aplican colores cálidos y fríos en composiciones pictóricas y collages sobre el paisaje.']],
        ['OA 03', ['Combinan procedimientos de pintura, corte, plegado, collage y dibujo digital simple para expresar ideas propias.']],
        ['OA 04', ['Expresan impresiones personales frente a paisajes y esculturas de artistas locales y del resto del mundo.']],
        ['OA 05', ['Explican sus preferencias en exposiciones de aula usando términos simples de color y línea.']]
    ]],
    [4, 'Unidad 4: Temáticas diversas; texturas visuales y táctiles', [
        ['OA 01', ['Desarrollan trabajos de arte integrando observaciones de animales marinos, aves, flora y obras de artesanía local.']],
        ['OA 02', ['Experimentan y aplican texturas táctiles y visuales con materiales naturales, textiles, papeles y frottage.']],
        ['OA 03', ['Elaboran relieves y pequeñas esculturas combinando materiales de reciclaje, elementos naturales y pintura.']],
        ['OA 04', ['Comunican sensaciones e ideas que les provocan obras artísticas con ricas texturas visuales y táctiles.']],
        ['OA 05', ['Justifican sus preferencias frente a trabajos propios y de pares identificando líneas, colores y texturas.']]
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
    [1, 'Unidad 1: El entorno natural y la fantasía', [
        ['OA 01', ['Crean pinturas y dibujos inspirados en paisajes chilenos (norte, centro, sur) y en la figura humana en movimiento.']],
        ['OA 02', ['Aplican líneas verticales, horizontales, diagonales, espirales y quebradas en composiciones del entorno natural.']],
        ['OA 03', ['Experimentan con témpera, acuarela, papeles y herramientas de corte en representaciones de paisajes reales e imaginarios.']],
        ['OA 04', ['Explican oralmente o mediante dibujos las sensaciones que les producen paisajes de pintores chilenos.']]
    ]],
    [2, 'Unidad 2: Las emociones y la vida cotidiana', [
        ['OA 01', ['Representan personajes típicos, oficios y escenas cotidianas de Chile en trabajos bidimensionales y tridimensionales.']],
        ['OA 02', ['Obtienen colores secundarios a partir de la mezcla de primarios y los aplican con intención expresiva.']],
        ['OA 03', ['Modelan figuras humanas expresivas utilizando greda, pastas de modelar y herramientas como estecas o miretes.']],
        ['OA 04', ['Comunican lo que sienten y piensan frente a retratos y escenas costumbristas del arte chileno y latinoamericano.']],
        ['OA 05', ['Explican qué trabajos propios o de sus pares logran mayor expresividad según el uso de colores primarios y secundarios.']]
    ]],
    [3, 'Unidad 3: Diversos procedimientos, materiales y formas de expresión', [
        ['OA 01', ['Crean obras visuales basadas en fiestas tradicionales, artesanías y patrimonio cultural de las regiones de Chile.']],
        ['OA 02', ['Integran formas geométricas, líneas quebradas y espirales en diseños inspirados en artesanía tradicional chilena.']],
        ['OA 03', ['Construyen objetos y relieves combinando collage textil, cartones, materiales reciclados y dibujo digital.']],
        ['OA 04', ['Describen y explican sus impresiones sobre piezas de patrimonio cultural y artístico chileno (cerámica, cestería, textil).']],
        ['OA 05', ['Comparan respetuosamente trabajos del curso utilizando criterios de forma geométrica, línea y colorido.']]
    ]],
    [4, 'Unidad 4: Temáticas diversas; texturas visuales y táctiles', [
        ['OA 01', ['Elaboran proyectos visuales combinando la observación de fauna chilena y obras de arte universal.']],
        ['OA 02', ['Combinan formas geométricas, tipos de líneas, colores primarios/secundarios y texturas del nivel anterior.']],
        ['OA 03', ['Realizan esculturas y ensamblajes con materiales naturales y de reciclaje demostrando manejo de unión y acabado.']],
        ['OA 04', ['Comunican sus interpretaciones frente a esculturas y pinturas de diversas épocas y culturas.']],
        ['OA 05', ['Fundamentan sus preferencias frente a sus creaciones y las de sus pares empleando vocabulario visual del nivel.']]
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
        ['OA 01', ['Crean pinturas y grabados simples con propósito expresivo basados en fenómenos naturales (tormentas, erupciones, estaciones) y flora/fauna.']],
        ['OA 02', ['Aplican gamas de colores cálidos, fríos y expresivos junto a texturas en plano para representar fenómenos de la naturaleza.']],
        ['OA 03', ['Demuestran manejo de procedimientos de pintura, frottage y monocopia utilizando pinceles, esponjas y soportes variados.']],
        ['OA 04', ['Describen obras pictóricas sobre la naturaleza identificando colores, formas reales o recreadas y sensaciones evocadas.']],
        ['OA 05', ['Identifican logros y aspectos a mejorar en el manejo de materiales pictóricos en sus trabajos y los de sus compañeros.']]
    ]],
    [2, 'Unidad 2: Creencias de distintas culturas: mitos, seres imaginarios, dioses y fiestas', [
        ['OA 01', ['Diseñan y modelan seres mitológicos, máscaras festivas y dioses inspirados en relatos y tradiciones de diversas culturas.']],
        ['OA 02', ['Recrean formas reales e imaginarias incorporando texturas táctiles en volumen tridimensional.']],
        ['OA 03', ['Elaboran esculturas, máscaras o títeres mediante modelado, papel maché y ensamblaje de materiales reciclados y textiles.']],
        ['OA 04', ['Observan y describen objetos rituales, máscaras y representaciones mitológicas usando vocabulario de forma y textura.']],
        ['OA 05', ['Evalúan fortalezas en la construcción tridimensional y el logro del propósito expresivo propio y de sus pares.']]
    ]],
    [3, 'Unidad 3: Arte de la Antigüedad y movimientos artísticos', [
        ['OA 01', ['Crean trabajos visuales inspirados en la pintura mural, cerámica, mosaicos y escultura del arte de la Antigüedad (Egipto, Grecia, Roma).']],
        ['OA 02', ['Aplican formas reales y recreadas, líneas de contorno y contrastes de color en relieves y mosaicos escolares.']],
        ['OA 03', ['Combinan técnicas mixtas de relieve, mosaico en papel/cartón, cerámica en frío y registro fotográfico básico.']],
        ['OA 04', ['Describen características visuales, temas y sensaciones frente a obras emblemáticas de la Antigüedad clásica.']],
        ['OA 05', ['Comentan constructivamente la prolijidad técnica y el uso de procedimientos en las obras del curso.']]
    ]],
    [4, 'Unidad 4: Fauvismo, expresionismo y art nouveau', [
        ['OA 01', ['Crean pinturas y diseños decorativos con sello personal inspirados en obras del fauvismo, expresionismo y art nouveau.']],
        ['OA 02', ['Utilizan color expresivo no naturalista, líneas onduladas orgánicas y formas recreadas con intención estética.']],
        ['OA 03', ['Ejecutan proyectos de pintura, grabado escolar y fotografía o imagen digital aplicando los procedimientos aprendidos en el año.']],
        ['OA 04', ['Comparan obras fauvistas, expresionistas y modernistas describiendo el uso expresivo del color, la línea y la forma.']],
        ['OA 05', ['Autoevalúan y coevalúan los trabajos expuestos considerando materiales, técnica y claridad del propósito expresivo.']]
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
        ['OA 01', ['Crean pinturas y paisajes tridimensionales basados en selvas, altiplanos, cordilleras y costas del continente americano.']],
        ['OA 02', ['Experimentan variaciones de tono y matiz del color y líneas de contorno para dar profundidad al paisaje americano.']],
        ['OA 03', ['Aplican procedimientos de pintura acrílica/témpera, pastel graso y fotografía de elementos naturales con dominio técnico.']],
        ['OA 04', ['Describen tonos, matices y formas en pinturas de paisajes latinoamericanos comunicando sus impresiones personales.']],
        ['OA 05', ['Evalúan el manejo del color (tonos y matices) y de las herramientas pictóricas en sus obras y las de sus pares.']]
    ]],
    [2, 'Unidad 2: Culturas precolombinas y artesanías americanas', [
        ['OA 01', ['Elaboran piezas inspiradas en textiles, cerámicas y orfebrería de culturas precolombinas (maya, azteca, inca y pueblos originarios en Chile).']],
        ['OA 02', ['Combinan formas figurativas y no figurativas (geométricas/simbólicas) y líneas de contorno definidas en diseños precolombinos.']],
        ['OA 03', ['Demuestran manejo en procedimientos de artesanía textil simple, grabado en relieve y modelado cerámico.']],
        ['OA 04', ['Describen objetos de arte precolombino y artesanía americana identificando simetrías, formas, colores y función simbólica.']],
        ['OA 05', ['Identifican fortalezas y mejoras posibles en el acabado técnico de los objetos artesanales elaborados en clases.']]
    ]],
    [3, 'Unidad 3: Pintura y escultura de culturas precolombinas y americanas', [
        ['OA 01', ['Crean relieves, tótems o esculturas inspirados en la cosmovisión y tradiciones festivas de los pueblos de América.']],
        ['OA 02', ['Utilizan contrastes de tonos y matices junto a formas figurativas estilizadas y abstractas en volumen.']],
        ['OA 03', ['Construyen esculturas y ensamblajes con cartón, greda, madera o reciclaje asegurando estabilidad y unión firme.']],
        ['OA 04', ['Analizan oralmente esculturas monolíticas, murales antiguos y fiestas tradicionales americanas usando lenguaje visual.']],
        ['OA 05', ['Revisan críticamente sus esculturas y las de sus compañeros considerando uso de materiales y propósito expresivo.']]
    ]],
    [4, 'Unidad 4: Muralismo mexicano, arte naif y surrealismo', [
        ['OA 01', ['Realizan proyectos pictóricos colectivos e individuales inspirados en el muralismo mexicano, el arte naif y el surrealismo.']],
        ['OA 02', ['Integran líneas de contorno expresivas, riqueza de matices y formas figurativas/oníricas o no figurativas.']],
        ['OA 03', ['Ejecutan murales en papel/cartón, técnicas mixtas y fotomontajes o imágenes digitales creativas.']],
        ['OA 04', ['Comparan obras de Rivera, Siqueiros, Rousseau, Kahlo, Matta o Miró describiendo sus elementos visuales e ideas.']],
        ['OA 05', ['Fundamentan fortalezas y aspectos a mejorar del proyecto anual considerando técnica, materiales y originalidad expresiva.']]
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
        ['OA 01', ['Crean pinturas al aire libre o de taller sobre paisajes y costumbres chilenas dialogando con el impresionismo y postimpresionismo.']],
        ['OA 02', ['Aplican pares de colores complementarios y efectos de luz y sombra mediante pincelada yuxtapuesta.']],
        ['OA 03', ['Demuestran dominio de procedimientos pictóricos (témpera, acrílico, pastel) y registro fotográfico de efectos lumínicos.']],
        ['OA 04', ['Analizan obras impresionistas, postimpresionistas y de maestros chilenos (Lira, Valenzuela Llanos, Burchard) según luz, color y contexto.']],
        ['OA 05', ['Comparan trabajos propios y de pares evaluando la aplicación de colores complementarios, luz y sombra.']]
    ]],
    [2, 'Unidad 2: El lenguaje visual, escultura y arquitectura patrimonial', [
        ['OA 01', ['Desarrollan trabajos tridimensionales y maquetas inspirados en la arquitectura y costumbres de Chile en el pasado y presente.']],
        ['OA 02', ['Combinan formas abiertas y cerradas y proyectan luces y sombras en volúmenes escultóricos y relieves.']],
        ['OA 03', ['Construyen esculturas y estructuras con cartones, maderas, alambres o greda utilizando herramientas de corte y unión con seguridad.']],
        ['OA 04', ['Interpretan obras escultóricas y patrimoniales chilenas relacionando su materialidad, estilo y contexto histórico.']],
        ['OA 05', ['Evalúan fortalezas técnicas y expresivas en los volúmenes construidos considerando estabilidad, formas abiertas/cerradas y acabado.']]
    ]],
    [3, 'Unidad 3: El diseño y las artes visuales', [
        ['OA 01', ['Crean proyectos de diseño gráfico, industrial o de objetos cotidianos inspirados en referentes de Chile, Latinoamérica y el mundo.']],
        ['OA 02', ['Integran contrastes de colores complementarios, formas abiertas/cerradas y jerarquía visual en afiches, envases o mobiliario a escala.']],
        ['OA 03', ['Utilizan procedimientos de construcción, fotografía y diseño gráfico digital para presentar prototipos funcionales y estéticos.']],
        ['OA 04', ['Analizan piezas de diseño gráfico, textil e industrial identificando relación entre forma, función, materialidad y lenguaje visual.']],
        ['OA 05', ['Comparan propuestas de diseño del curso según creatividad, funcionalidad, manejo digital/manual y propósito comunicativo.']]
    ]],
    [4, 'Unidad 4: Celebraciones de Chile y del mundo, diseño y artes escénicas', [
        ['OA 01', ['Diseñan vestuarios, máscaras o escenografías inspirados en fiestas patrimoniales de Chile (La Tirana, Chiloé, Rapa Nui) y del mundo.']],
        ['OA 02', ['Combinan intencionadamente efectos de luz y sombra, color complementario y formas expresivas en propuestas escenográficas.']],
        ['OA 03', ['Integran construcción tridimensional, textiles, iluminación, fotografía o video breve para registrar sus proyectos visuales.']],
        ['OA 04', ['Interpretan manifestaciones visuales de festividades y artes escénicas considerando su contexto cultural y simbólico.']],
        ['OA 05', ['Realizan balance crítico de los proyectos anuales comparando dominio de procedimientos, lenguaje visual y logro expresivo.']]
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
        ['OA 01', ['Crean pinturas y esculturas expresando visiones propias sobre el ser humano contemporáneo y la vida en la ciudad.']],
        ['OA 02', ['Aplican gamas y contrastes cromáticos en pintura y relaciones de volumen lleno y vacío en escultura contemporánea.']],
        ['OA 03', ['Demuestran dominio técnico en procedimientos pictóricos, técnicas mixtas y construcción escultórica con materiales diversos.']],
        ['OA 04', ['Analizan obras de arte moderno y contemporáneo (pop art, arte óptico, expresionismo abstracto, nueva figuración) según estilo y contexto.']],
        ['OA 05', ['Evalúan críticamente obras propias y de pares considerando cómo comunican emociones o temáticas urbanas contemporáneas.']]
    ]],
    [2, 'Unidad 2: Grabado y diseño contemporáneo', [
        ['OA 01', ['Desarrollan series de grabado y diseños gráficos inspirados en problemáticas e imaginarios de la cultura urbana actual.']],
        ['OA 02', ['Utilizan contrastes de valor y gamas de color para potenciar el impacto visual de matrices impresas y piezas gráficas.']],
        ['OA 03', ['Manejan herramientas y procedimientos de grabado escolar (xilografía en bandeja/goma, esténcil, monotipia) y diseño digital.']],
        ['OA 04', ['Interpretan grabados patrimoniales y contemporáneos chilenos (Lira, Nemesio Antúnez, Santos Chávez) analizando técnica y lenguaje visual.']],
        ['OA 05', ['Juzgan constructivamente la factura de impresión, originalidad y propósito expresivo en los grabados del curso.']]
    ]],
    [3, 'Unidad 3: Arte en el espacio público: murales y esculturas urbanas', [
        ['OA 01', ['Diseñan propuestas de murales y maquetas de escultura pública pensadas para espacios concretos de su escuela o barrio.']],
        ['OA 02', ['Articulan el volumen lleno y vacío con el espacio circundante y aplican contrastes cromáticos visibles a escala urbana.']],
        ['OA 03', ['Ejecutan bocetos murales, pintura colectiva a gran formato y maquetas tridimensionales con uso seguro de herramientas.']],
        ['OA 04', ['Analizan murales (Brigada Ramona Parra, Inti, Lira, Latuff) y esculturas públicas en Chile en relación con su entorno social.']],
        ['OA 05', ['Evalúan el aporte social, estético y técnico de las propuestas de intervención en espacio público creadas en equipo.']]
    ]],
    [4, 'Unidad 4: Instalación y arte contemporáneo multimedial', [
        ['OA 01', ['Crean instalaciones o proyectos de arte contemporáneo abordando problemáticas actuales de la ciudad y la convivencia.']],
        ['OA 02', ['Integran recorrido espacial, llenos y vacíos, iluminación y gamas cromáticas con sentido conceptual y expresivo.']],
        ['OA 03', ['Combinan instalación espacial, objetos intervenidos, fotografía, video o proyección multimedia para concretar su proyecto.']],
        ['OA 04', ['Interpretan instalaciones, land art y obras multimediales contemporáneas identificando sus soportes, conceptos y contextos.']],
        ['OA 05', ['Evalúan críticamente el montaje final propio y de sus pares considerando reflexión social, materialidad y lenguaje visual.']]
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
        ['OA 01', ['Crean dibujos y pinturas expresando percepciones e ideas sobre la diversidad cultural en Chile y el mundo actual.']],
        ['OA 02', ['Experimentan con pigmentos naturales, soportes reciclados y materiales sustentables en procedimientos de dibujo y pintura.']],
        ['OA 04', ['Interpretan obras patrimoniales y contemporáneas referidas a identidad y diversidad cultural según su materialidad y lenguaje visual.']],
        ['OA 05', ['Explican cómo el uso de colores, formas y composición aporta al propósito expresivo en sus trabajos y los de sus pares.']]
    ]],
    [2, 'Unidad 2: El lenguaje fotográfico', [
        ['OA 01', ['Desarrollan series visuales inspiradas en manifestaciones estéticas contemporáneas vinculadas a identidad cultural y juvenil.']],
        ['OA 03', ['Crean relatos fotográficos y fotomontajes aplicando planos, ángulos, encuadres, iluminación y edición digital de imágenes.']],
        ['OA 04', ['Analizan fotografías patrimoniales, documentales y artísticas identificando características del medio fotográfico y su lenguaje visual.']],
        ['OA 05', ['Interpretan la coherencia entre las decisiones de encuadre/edición digital y el mensaje expresivo buscado.']]
    ]],
    [3, 'Unidad 3: Creación en el volumen y género', [
        ['OA 01', ['Crean esculturas o relieves reflexionando sobre roles de género en distintas épocas y manifestaciones estéticas.']],
        ['OA 02', ['Construyen volúmenes escultóricos utilizando materiales reutilizados y sustentables con dominio de técnicas de unión y modelado.']],
        ['OA 04', ['Interpretan esculturas históricas y contemporáneas sobre figura humana y género atendiendo a volumen, materialidad y contexto.']],
        ['OA 05', ['Relacionan la elección de materiales sustentables y formas tridimensionales con el propósito expresivo logrado en el curso.']]
    ]],
    [4, 'Unidad 4: Íconos sociales de diversas épocas y culturas', [
        ['OA 01', ['Reinterpretan visualmente íconos sociales, culturales y patrimoniales mediante propuestas gráficas y digitales propias.']],
        ['OA 03', ['Experimentan con intervención fotográfica y edición digital para resignificar íconos culturales contemporáneos.']],
        ['OA 05', ['Evalúan e interpretan las relaciones entre referente icónico, lenguaje visual empleado y propósito expresivo.']],
        ['OA 06', ['Caracterizan museos, galerías, centros culturales y plataformas virtuales analizando espacio, criterios de montaje y público.']]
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
        ['OA 01', ['Crean obras visuales a partir del análisis de cómo distintas épocas y culturas han representado el vínculo entre ser humano y paisaje.']],
        ['OA 02', ['Experimentan con técnicas de impresión (grabado verde, frottage, esténcil) sobre papeles artesanales o reciclados.']],
        ['OA 04', ['Analizan pinturas y grabados de paisaje patrimoniales y contemporáneos considerando contexto histórico, materialidad y lenguaje visual.']],
        ['OA 05', ['Evalúan sus grabados y representaciones del paisaje según calidad de impresión, composición y propósito expresivo.']]
    ]],
    [2, 'Unidad 2: Las personas y el medioambiente', [
        ['OA 01', ['Desarrollan proyectos visuales críticos sobre crisis ecológica, conservación y relación sustentable con el medioambiente.']],
        ['OA 02', ['Crean obras textiles, ensamblajes de papel y tintes o soportes sustentables investigando sus posibilidades expresivas.']],
        ['OA 04', ['Analizan obras de land art, arte ecológico y arte textil contemporáneo relacionando materialidad, contexto y mensaje ambiental.']],
        ['OA 05', ['Evalúan trabajos propios y de pares considerando la coherencia entre el uso de materiales sustentables y el discurso ecológico.']]
    ]],
    [3, 'Unidad 3: Instalación y arte contemporáneo', [
        ['OA 01', ['Proyectan y montan obras espaciales abordando problemáticas socioambientales o vínculos entre comunidad y territorio.']],
        ['OA 03', ['Crean instalaciones en el espacio escolar integrando objetos, iluminación, sonido o recorrido del espectador.']],
        ['OA 04', ['Analizan instalaciones de artistas chilenos e internacionales identificando uso del espacio, materialidad y propósito conceptual.']],
        ['OA 05', ['Evalúan colaborativamente el impacto espacial, visual y conceptual de las instalaciones montadas por el curso.']]
    ]],
    [4, 'Unidad 4: Espacios de difusión, diseño y naturaleza', [
        ['OA 02', ['Elaboran piezas gráficas impresas o textiles sustentables orientadas a la mediación y difusión cultural.']],
        ['OA 04', ['Analizan propuestas curatoriales y de diseño biomimético o sustentable según contexto, lenguaje visual y público destinatario.']],
        ['OA 05', ['Evalúan el portafolio anual propio y de sus pares aplicando criterios técnicos, estéticos y expresivos.']],
        ['OA 06', ['Implementan una muestra presencial o galería virtual escolar organizando curaduría, cédulas, montaje espacial y mediación al público.']]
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
        ['OA 02', ['Crean series de grabado (linografía, xilografía, punta seca sobre tetrapak o serigrafía) empleando insumos sustentables.']],
        ['OA 03', ['Diseñan y construyen un libro de artista articulando secuencia narrativa, plegados, tipografía e imagen a partir de su imaginario personal.']],
        ['OA 04', ['Formulan juicios críticos sobre obras gráficas y libros de artista considerando el contexto histórico-cultural de sus autores.']],
        ['OA 05', ['Argumentan apreciaciones críticas sobre los grabados y libros de artista del curso según materialidad, composición y propósito expresivo.']]
    ]],
    [2, 'Unidad 2: Arquitectura', [
        ['OA 01', ['Desarrollan proyectos visuales (maquetas, intervenciones, bocetos perspectivos) reflexionando sobre arquitectura patrimonial y contemporánea.']],
        ['OA 04', ['Emiten juicios estéticos fundamentados sobre obras arquitectónicas chilenas y mundiales vinculando forma, función, sustentabilidad y contexto.']],
        ['OA 05', ['Evalúan críticamente proyectos arquitectónicos propios y de pares atendiendo a escala, espacialidad, materialidad y sentido habitable.']],
        ['OA 06', ['Diseñan una propuesta de mediación o exposición sobre patrimonio arquitectónico local dirigida a la comunidad educativa.']]
    ]],
    [3, 'Unidad 3: Diseño urbano y pintura mural', [
        ['OA 01', ['Crean propuestas de diseño urbano y mejoramiento estético-funcional del espacio público barrial o escolar.']],
        ['OA 02', ['Proyectan y ejecutan pintura mural individual o colectiva investigando soportes y materiales de bajo impacto ambiental.']],
        ['OA 04', ['Juzgan críticamente murales urbanos e intervenciones de diseño cívico analizando el contexto social de sus creadores.']],
        ['OA 05', ['Fundamentan juicios críticos sobre los proyectos murales y urbanos del curso según impacto espacial, lenguaje visual y mensaje.']]
    ]],
    [4, 'Unidad 4: Arte digital', [
        ['OA 03', ['Crean proyectos de arte digital (ilustración vectorial/bitmap, collage digital, GIF o animación breve) basados en imaginarios propios.']],
        ['OA 04', ['Analizan críticamente obras de arte digital y medial contemporáneo empleando criterios estéticos y contextuales pertinentes.']],
        ['OA 05', ['Evalúan proyectos digitales propios y de pares fundamentando en el dominio técnico del medio, lenguaje visual y expresividad.']],
        ['OA 06', ['Diseñan una plataforma virtual o muestra escolar abierta para difundir los proyectos visuales del año considerando público y aporte comunitario.']]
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
        ['OA 01', ['Diseñan proyectos visuales críticos en torno a identidad juvenil, cultura digital y problemáticas sociales actuales.']],
        ['OA 03', ['Producen piezas de videoarte, microdocumental creativo o narrativa audiovisual aplicando guion visual, montaje y sonido.']],
        ['OA 04', ['Argumentan juicios críticos sobre obras audiovisuales y urbanas contemporáneas definiendo criterios estéticos propios.']],
        ['OA 05', ['Evalúan con criterios pertinentes al lenguaje audiovisual los proyectos de video propios y de sus pares.']]
    ]],
    [2, 'Unidad 2: Problemáticas sociales y escultura', [
        ['OA 01', ['Crean proyectos escultóricos o intervenciones de objeto que interpelan problemáticas sociales, de memoria o derechos humanos.']],
        ['OA 02', ['Investigan y aplican materiales reciclados, orgánicos o sustentables en procedimientos de escultura, ensamblaje y construcción.']],
        ['OA 04', ['Argumentan valoraciones estéticas sobre escultura contemporánea y arte público seleccionando criterios formales, simbólicos y contextuales.']],
        ['OA 05', ['Fundamentan coevaluaciones sobre obras escultóricas del curso atendiendo a volumen, sustentabilidad material y potencia expresiva.']]
    ]],
    [3, 'Unidad 3: Instalación multimedial', [
        ['OA 01', ['Desarrollan instalaciones colectivas en espacios escolares abordando inquietudes juveniles y contingencia sociocultural.']],
        ['OA 03', ['Integran proyección de video, audio, iluminación y soportes físicos en un proyecto de instalación multimedial.']],
        ['OA 04', ['Contrastan y argumentan juicios críticos frente a instalaciones multimediales chilenas e internacionales.']],
        ['OA 05', ['Seleccionan criterios específicos de espacialidad e integración medial para evaluar las instalaciones realizadas.']]
    ]],
    [4, 'Unidad 4: Diseño y difusión', [
        ['OA 02', ['Crean objetos o sistemas de diseño sustentable (ecodiseño, afiche social, identidad visual) frente a desafíos comunitarios.']],
        ['OA 04', ['Argumentan críticamente el valor estético, ético y funcional de referentes de diseño contemporáneo.']],
        ['OA 05', ['Evalúan integralmente los proyectos de diseño y el proceso anual propio y colectivo con criterios fundamentados.']],
        ['OA 06', ['Ejecutan y gestionan una exposición presencial o virtual abierta a la comunidad local, liderando curaduría, montaje, difusión y mediación.']]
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
        ['OA 01', ['Distinguen sonidos agudos/graves, fuertes/suaves y largos/cortos del entorno escolar y los representan con gestos o dibujos.']],
        ['OA 02', ['Expresan mediante movimientos corporales libres y dibujos lo que sienten al escuchar paisajes sonoros y piezas breves.']],
        ['OA 03', ['Escuchan atentamente rondas infantiles, versos rítmicos y piezas breves de tradición oral y escrita adecuadas a su edad.']],
        ['OA 04', ['Cantan al unísono canciones breves y acompañan el pulso con percusión corporal y claves o sonajeros.']],
        ['OA 07', ['Comentan sonidos y canciones que escuchan habitualmente en su hogar, barrio y familia.']]
    ]],
    [2, 'Unidad 2: Desarrollar la imaginación sonora, el pulso y la voz', [
        ['OA 01', ['Reconocen pulso, acentos y patrones rítmicos simples representándolos con palmas, pasos y grafías no convencionales.']],
        ['OA 02', ['Relacionan timbres y cambios de intensidad de obras escuchadas con personajes, animales o emociones.']],
        ['OA 03', ['Escuchan piezas breves como "Álbum para la juventud" de Schumann o canciones infantiles chilenas identificando sus contrastes.']],
        ['OA 04', ['Cantan al unísono cuidando respiración y articulación, acompañando con instrumentos de percusión convencionales y cotidianos.']],
        ['OA 05', ['Exploran sonidos vocales y de objetos cotidianos para sonorizar cuentos breves, rimas y adivinanzas.']]
    ]],
    [3, 'Unidad 3: Cantar, jugar y tocar con tradiciones musicales de Chile', [
        ['OA 01', ['Identifican secciones contrastantes (inicio, repetición, final) en canciones y danzas tradicionales escuchadas.']],
        ['OA 02', ['Representan corporalmente rondas, juegos musicales y bailes infantiles del folclor chileno y de pueblos originarios.']],
        ['OA 03', ['Disfrutan y reconocen repertorio de tradición oral, pueblos originarios y música infantil chilena (como Tikitiklip).']],
        ['OA 04', ['Interpretan al unísono canciones folclóricas infantiles manteniendo el pulso grupal con instrumentos de percusión.']],
        ['OA 05', ['Improvisan ecos y patrones rítmicos sencillos usando percusión corporal e instrumentos no convencionales.']],
        ['OA 07', ['Describen la música presente en fiestas, juegos y celebraciones tradicionales de su familia y escuela.']]
    ]],
    [4, 'Unidad 4: Compartir nuestro trabajo musical y experiencias sonoras', [
        ['OA 02', ['Expresan oral y visualmente lo que más les gustó del repertorio escuchado durante el año.']],
        ['OA 03', ['Reconocen obras escuchadas en el año de tradición docta ("Juguetería" de Bisquert), folclórica y popular infantil.']],
        ['OA 04', ['Cantan al unísono y tocan acompañamientos de percusión siguiendo las entradas y cierres indicados por el docente.']],
        ['OA 05', ['Crean grupalmente una breve ambientación sonora aplicando contrastes de intensidad, altura y timbre.']],
        ['OA 06', ['Presentan con entusiasmo y respeto su repertorio vocal y rítmico ante sus compañeros y familias.']],
        ['OA 07', ['Relatan sus experiencias musicales favoritas vividas en clases y en su entorno cotidiano.']]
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
        ['OA 01', ['Representan mediante musicogramas simples y movimiento corporal cambios de altura, timbre, intensidad y pulso.']],
        ['OA 02', ['Expresan corporal, verbal y plásticamente imágenes e ideas sugeridas por piezas instrumentales breves.']],
        ['OA 03', ['Escuchan danzas medievales, selecciones del "Cuaderno de Ana Magdalena Bach" y rondas tradicionales chilenas.']],
        ['OA 04', ['Cantan al unísono repertorio infantil marcando pulso y acento con instrumentos de percusión menor.']],
        ['OA 07', ['Identifican y comparan entornos sonoros de su casa, escuela, naturaleza y ciudad.']]
    ]],
    [2, 'Unidad 2: Historias, personajes y fantasía a través de la música', [
        ['OA 01', ['Identifican patrones rítmicos repetitivos (ostinati simples) y cambios de sección en obras descriptivas.']],
        ['OA 02', ['Dramatizan escenas y personajes sugeridos por fragmentos del ballet "Cascanueces" de Tchaikovsky o bandas sonoras.']],
        ['OA 03', ['Escuchan apreciativamente repertorio infantil ("La Elefanta Fresia") y música de películas ("El Libro de la Selva", "El Rey León").']],
        ['OA 04', ['Cantan con expresividad y acompañan canciones con patrones rítmicos en pandero, triángulo, cajas chinas y cotidiáfonos.']],
        ['OA 05', ['Improvisan secuencias sonoras vocales e instrumentales para acompañar relatos e historias imaginadas.']]
    ]],
    [3, 'Unidad 3: Folclor, pueblos originarios y juego musical colectivo', [
        ['OA 01', ['Reconocen timbres de instrumentos tradicionales y secciones (estrofa y estribillo) en canciones folclóricas.']],
        ['OA 02', ['Expresan mediante danza y dibujo el carácter festivo o ceremonial de músicas tradicionales escuchadas.']],
        ['OA 03', ['Escuchan y valoran cantos, rondas y ritmos de pueblos originarios y del folclor de distintas zonas de Chile.']],
        ['OA 04', ['Interpretan al unísono canciones folclóricas combinando canto y acompañamiento de percusión convencional y no convencional.']],
        ['OA 05', ['Crean grupalmente breves preguntas y respuestas rítmicas utilizando cualidades del sonido.']],
        ['OA 07', ['Describen músicas y bailes presentes en celebraciones locales, familiares y escolares.']]
    ]],
    [4, 'Unidad 4: Presentar y valorar nuestro quehacer musical', [
        ['OA 02', ['Comunican oralmente las emociones e ideas que les evocan sus obras favoritas escuchadas en el año.']],
        ['OA 03', ['Distinguen auditivamente obras trabajadas en el año pertenecientes a tradición docta, oral y popular infantil.']],
        ['OA 04', ['Ajustan intensidad, tempo y entradas grupales al cantar al unísono y tocar instrumentos de percusión.']],
        ['OA 05', ['Elaboran creaciones sonoras breves con inicio, desarrollo y final claro usando voz y percusión.']],
        ['OA 06', ['Presentan su trabajo vocal e instrumental ante el curso y la comunidad escolar demostrando atención y cuidado colectivo.']],
        ['OA 07', ['Relacionan lo aprendido en clases de Música con sus experiencias sonoras cotidianas.']]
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
        ['OA 01', ['Identifican variaciones de dinámica, tempo y formas simples (A, AB, ABA) en obras descriptivas representándolas gráficamente.']],
        ['OA 02', ['Expresan con mayor detalle verbal, plástico y corporal las escenas sugeridas por "El Carnaval de los Animales" de Saint-Saëns.']],
        ['OA 03', ['Escuchan obras descriptivas de tradición docta y repertorio tradicional reconociendo instrumentos y carácter expresivo.']],
        ['OA 04', ['Cantan al unísono y se inician en la ejecución de melodías breves en metalófono o flauta dulce junto a percusión.']],
        ['OA 07', ['Describen funciones que cumple la música en situaciones cotidianas, ceremonias y medios audiovisuales.']]
    ]],
    [2, 'Unidad 2: Raíces folclóricas en el mundo, cánones y creación sonora', [
        ['OA 01', ['Reconocen preguntas-respuestas musicales, reiteraciones y contrastes en danzas y canciones escuchadas.']],
        ['OA 02', ['Representan mediante coreografías simples o relatos las emociones que sugieren músicas de distintas culturas.']],
        ['OA 03', ['Escuchan obras doctas inspiradas en el folclor ("Chile en cuatro cuerdas" de Soublette, "Danzas eslavas" de Dvorák).']],
        ['OA 04', ['Cantan cánones simples a dos entradas y tocan patrones melódicos y rítmicos cuidando afinación y pulso.']],
        ['OA 05', ['Crean breves motivos rítmicos y melódicos con un propósito expresivo dado (alegría, misterio, marcha).']],
        ['OA 08', ['Identifican logros iniciales y dificultades en su postura, respiración y ejecución en instrumentos melódicos.']]
    ]],
    [3, 'Unidad 3: Folclor chileno, pueblos originarios y fusión latinoamericana', [
        ['OA 01', ['Distinguen timbres instrumentales autóctonos y patrones rítmicos característicos del folclor chileno.']],
        ['OA 02', ['Expresan ideas y sensaciones frente a cantos y danzas tradicionales de Chile y de pueblos originarios.']],
        ['OA 03', ['Escuchan repertorio de Violeta Parra, música de pueblos originarios y fusión folclórica chilena (Los Jaivas, Congreso).']],
        ['OA 04', ['Interpretan canciones de raíz folclórica chilena combinando canto, instrumentos melódicos y percusión.']],
        ['OA 05', ['Improvisan acompañamientos rítmicos y ostinati sencillos para canciones tradicionales trabajadas.']],
        ['OA 07', ['Relacionan músicas tradicionales con festividades y celebraciones comunitarias de Chile.']],
        ['OA 08', ['Comentan respetuosamente fortalezas y aspectos a mejorar en el ensamble grupal del curso.']]
    ]],
    [4, 'Unidad 4: Consolidar, presentar y reflexionar sobre nuestro trabajo musical', [
        ['OA 02', ['Integran expresión musical, visual o corporal para comunicar el sentido del repertorio anual seleccionado.']],
        ['OA 03', ['Reconocen y comparan obras escuchadas durante el año de tradición escrita, tradición oral y fusión popular.']],
        ['OA 04', ['Interpretan repertorio vocal (unísono y canon) e instrumental (melódico y percusión) con seguridad rítmica y expresiva.']],
        ['OA 06', ['Presentan su trabajo musical ante el curso y la comunidad escolar demostrando compromiso y responsabilidad.']],
        ['OA 07', ['Explican el aporte de la música en las celebraciones y encuentros de su comunidad escolar y familiar.']],
        ['OA 08', ['Autoevalúan su progreso anual en audición, canto, ejecución instrumental y creación sonora.']]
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
        ['OA 01', ['Representan secciones formales (A, AB, ABA), variaciones dinámicas y familias de instrumentos en obras orquestales.']],
        ['OA 02', ['Expresan mediante relatos, esquemas visuales o movimiento el carácter de obras para distintas agrupaciones instrumentales.']],
        ['OA 03', ['Escuchan obras sinfónicas y de cámara (Bizet, Beethoven) distinguiendo cuerdas, vientos y percusión.']],
        ['OA 04', ['Cantan al unísono y cánones o quodlibets sencillos, tocando líneas melódicas en flauta dulce o metalófono.']],
        ['OA 07', ['Identifican distintas agrupaciones musicales presentes en su localidad (bandas, coros, conjuntos folclóricos, orquestas juveniles).']]
    ]],
    [2, 'Unidad 2: Música descriptiva e invención sonora con propósito expresivo', [
        ['OA 01', ['Reconocen aceleraciones, desaceleraciones, contrastes dinámicos y motivos reiterados en piezas descriptivas.']],
        ['OA 02', ['Ilustran y explican cómo los compositores recrean paisajes o máquinas mediante sonidos.']],
        ['OA 03', ['Escuchan música descriptiva como "El tren del Caipira" de Villa-Lobos y "Cuadros de una exposición" de Mussorgsky.']],
        ['OA 04', ['Interpretan piezas instrumentales y vocales aplicando matices de intensidad (forte, piano, crescendo) y articulación.']],
        ['OA 05', ['Crean grupalmente una pieza descriptiva breve estructurada en secciones (ABA) usando instrumentos melódicos y de percusión.']],
        ['OA 08', ['Evalúan la claridad formal y expresiva de las creaciones sonoras propias y de sus compañeros.']]
    ]],
    [3, 'Unidad 3: Tradición oral, música popular y práctica a más voces', [
        ['OA 01', ['Identifican patrones rítmicos y estructuras de pregunta-respuesta en repertorio folclórico y popular.']],
        ['OA 02', ['Comunican apreciaciones fundamentadas sobre canciones populares icónicas y músicas de pueblos originarios.']],
        ['OA 03', ['Escuchan repertorio de tradición oral chilena y agrupaciones populares ("El rock del Mundial", The Beatles, bandas sonoras).']],
        ['OA 04', ['Cantan repertorio a una y dos voces simples e integran instrumentos melódicos, percusión y acompañamiento armónico básico.']],
        ['OA 05', ['Improvisan variaciones rítmicas o melódicas breves sobre bases propuestas en clases.']],
        ['OA 07', ['Relacionan canciones populares y tradicionales con hitos sociales, deportivos o festivos de Chile y el mundo.']],
        ['OA 08', ['Reconocen fortalezas individuales y colectivas en la escucha mutua al cantar o tocar a más de una voz.']]
    ]],
    [4, 'Unidad 4: Montaje musical, presentación a la comunidad y autoevaluación', [
        ['OA 02', ['Fundamentan expresivamente la presentación del repertorio preparado durante el semestre.']],
        ['OA 03', ['Comparan auditivamente las sonoridades de agrupaciones doctas, folclóricas y populares trabajadas en el año.']],
        ['OA 04', ['Ejecutan con precisión rítmica, afinación y empaste el repertorio vocal e instrumental seleccionado para la muestra final.']],
        ['OA 06', ['Presentan su trabajo musical ante la comunidad educativa demostrando preparación, respeto escénico y responsabilidad.']],
        ['OA 07', ['Valoran el rol de las presentaciones musicales en vivo como espacio de encuentro comunitario.']],
        ['OA 08', ['Reflexionan con autocrítica sobre sus avances anuales en audición, interpretación y creación musical.']]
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
        ['OA 01', ['Describen patrones rítmicos, diseños melódicos y texturas en músicas indígenas, afroamericanas e hispanoamericanas.']],
        ['OA 02', ['Expresan con detalle verbal y visual las sensaciones e imágenes evocadas por sonoridades tradicionales de América.']],
        ['OA 03', ['Escuchan repertorio de raíces americanas (cantos originarios, percusión afroamericana, huaynos, espiritual negro y obras de Chávez o Ginastera).']],
        ['OA 04', ['Cantan y tocan melodías y ritmos tradicionales americanos utilizando flauta/metalófono, percusión y acompañamiento armónico.']],
        ['OA 07', ['Explican el aporte indígena, africano y europeo en el origen de las expresiones musicales de América.']]
    ]],
    [2, 'Unidad 2: Audición, interpretación y reflexión de la música americana', [
        ['OA 01', ['Analizan secciones formales, variaciones de dinámica y tempo en géneros populares y folclóricos del continente.']],
        ['OA 02', ['Representan corporal o gráficamente el carácter rítmico y expresivo del jazz, tango, bossa nova o cumbia tradicional.']],
        ['OA 03', ['Escuchan música popular y tradicional de Norte, Centro y Sudamérica identificando instrumentos característicos.']],
        ['OA 04', ['Interpretan repertorio americano a una y dos voces coordinando líneas melódicas, bajo/acordes y percusión.']],
        ['OA 05', ['Improvisan y crean patrones rítmico-melódicos inspirados en géneros latinoamericanos o en el blues.']],
        ['OA 08', ['Evalúan respetuosamente la precisión rítmica y afinación lograda en los ensayos grupales.']]
    ]],
    [3, 'Unidad 3: Ampliación del panorama musical', [
        ['OA 01', ['Describen procedimientos de reiteración, contraste y textura (monodía, melodía acompañada, polifonía simple) en obras doctas y populares.']],
        ['OA 02', ['Elaboran reseñas o representaciones multimodales sobre el propósito expresivo de obras sinfónicas del mundo.']],
        ['OA 03', ['Escuchan obras de compositores universales (como "El Moldava" de Smetana) junto a fusión latinoamericana contemporánea.']],
        ['OA 04', ['Ejecutan arreglos escolares cuidando fraseo, equilibrio entre voces e instrumentos melódicos/armónicos.']],
        ['OA 05', ['Crean arreglos o composiciones breves con secciones contrastantes aplicando elementos del lenguaje musical.']],
        ['OA 07', ['Relacionan las obras escuchadas e interpretadas con su época histórica, geografía y función cultural.']],
        ['OA 08', ['Formulan sugerencias constructivas para mejorar la interpretación y creación de sus equipos de trabajo.']]
    ]],
    [4, 'Unidad 4: Maduración y consolidación del trabajo del año', [
        ['OA 02', ['Comunican el sentido expresivo del repertorio americano y universal seleccionado para el cierre anual.']],
        ['OA 03', ['Distinguen estilos, procedencias y agrupaciones del repertorio escuchado a lo largo del año.']],
        ['OA 04', ['Consolidan la interpretación vocal a más voces e instrumental grupal con fluidez y expresividad.']],
        ['OA 06', ['Presentan su muestra musical ante el curso y la comunidad escolar con responsabilidad, dominio técnico y musicalidad.']],
        ['OA 07', ['Contextualizan ante el público el origen cultural de las obras americanas presentadas.']],
        ['OA 08', ['Realizan una autoevaluación crítica y fundamentada de su crecimiento musical durante el año.']]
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
        ['OA 01', ['Describen métrica, patrones rítmicos (como 6/8), texturas y secciones en música tradicional y de pueblos originarios en Chile.']],
        ['OA 02', ['Expresan mediante medios verbales, visuales o corporales el carácter ceremonial o festivo del patrimonio sonoro chileno.']],
        ['OA 03', ['Escuchan expresiones aymara, mapuche, rapa nui, bailes chinos, tonadas, cuecas y obras de Allende o Isamitt.']],
        ['OA 04', ['Interpretan cantos y repertorio tradicional chileno combinando voces, instrumentos melódicos, guitarra/teclado y percusión.']],
        ['OA 07', ['Explican el contexto geográfico, ritual y social en que surgen las músicas tradicionales de las zonas de Chile.']]
    ]],
    [2, 'Unidad 2: Profundizar en la interpretación y creación musical', [
        ['OA 01', ['Analizan diseños melódicos, acompañamientos armónicos, variaciones dinámicas y estructura formal en canciones chilenas.']],
        ['OA 02', ['Comunican interpretaciones detalladas sobre obras de la Nueva Canción Chilena, fusión, pop-rock nacional y música docta.']],
        ['OA 03', ['Escuchan creadores chilenos (Violeta Parra, Víctor Jara, Inti-Illimani, Los Prisioneros, Los Tres) y clásicos universales (Mozart).']],
        ['OA 04', ['Cantan a una y dos voces y tocan ensambles instrumentales cuidando afinación, articulación e independencia de partes.']],
        ['OA 05', ['Crean canciones breves o piezas instrumentales aplicando ritmos o giros melódicos de raíz chilena.']],
        ['OA 08', ['Evalúan con autocrítica el dominio técnico individual y el acoplamiento sonoro del grupo.']]
    ]],
    [3, 'Unidad 3: Profundizar habilidades musicales y comunicativas', [
        ['OA 01', ['Comparan texturas, timbres y recursos expresivos entre obras doctas chilenas, universales y populares contemporáneas.']],
        ['OA 02', ['Expresan juicios estéticos elaborados integrando vocabulario del lenguaje musical.']],
        ['OA 03', ['Amplían su audición de compositores chilenos de tradición escrita y movimientos populares del siglo XX y XXI.']],
        ['OA 04', ['Perfeccionan el repertorio vocal polifónico simple e instrumental aplicando matices expresivos y lectura musical básica.']],
        ['OA 05', ['Elaboran introducciones, interludios o arreglos instrumentales para obras del repertorio del curso.']],
        ['OA 07', ['Relacionan los movimientos de la música popular y docta chilena con los procesos históricos y culturales del país.']],
        ['OA 08', ['Proponen estrategias concretas para superar dificultades rítmicas, vocales o instrumentales en el ensayo colectivo.']]
    ]],
    [4, 'Unidad 4: Compartir el trabajo musical y los aprendizajes adquiridos', [
        ['OA 02', ['Presentan reseñas expresivas y artísticas del programa musical preparado por el curso.']],
        ['OA 03', ['Integran en un panorama coherente el repertorio tradicional, popular y docto escuchado en el ciclo básico.']],
        ['OA 04', ['Demuestran dominio vocal e instrumental a más voces en la ejecución integral del repertorio anual.']],
        ['OA 06', ['Presentan su concierto o muestra musical ante la comunidad escolar con musicalidad, compromiso y autonomía escénica.']],
        ['OA 07', ['Explican al público el valor patrimonial e identitario de las obras chilenas interpretadas.']],
        ['OA 08', ['Sistematizan sus fortalezas y desafíos musicales al cierre de la Educación Básica con respeto y sentido autocrítico.']]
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
        ['OA 01', ['Manifiestan por medios verbales y visuales sensaciones e ideas al escuchar repertorio latinoamericano de tradición oral, escrita y popular.']],
        ['OA 02', ['Identifican patrones rítmicos, texturas e instrumentos en músicas de herencia indígena, africana y europea en Chile y América.']],
        ['OA 03', ['Cantan y tocan repertorio de raíz folclórica y popular con precisión rítmica, melódica y conciencia de fraseo.']],
        ['OA 07', ['Reconocen el rol social y comunitario de cultores, cantoras y músicos tradicionales en Chile y Latinoamérica.']]
    ]],
    [2, 'Unidad 2: Polifonía y creaciones', [
        ['OA 01', ['Expresan percepciones frente a obras vocales e instrumentales polifónicas de diversas épocas y estilos.']],
        ['OA 02', ['Reconocen procedimientos compositivos como imitación, canon, ostinato, repetición y contraste en obras escuchadas e interpretadas.']],
        ['OA 03', ['Desarrollan control de dinámica y fraseo al cantar y ejecutar instrumentos melódicos, armónicos y de percusión.']],
        ['OA 04', ['Interpretan repertorio a dos o más voces apoyándose en partituras, grabaciones de referencia y registros de audio.']],
        ['OA 05', ['Crean acompañamientos rítmicos, melódicos o armónicos simples (bordones, ostinati) para piezas trabajadas.']]
    ]],
    [3, 'Unidad 3: Los sonidos expresan', [
        ['OA 01', ['Comunican emociones e ideas sugeridas por músicas contemporáneas, descriptivas y audiovisuales mediante medios sonoros y corporales.']],
        ['OA 02', ['Identifican cómo el timbre, la dinámica y los procedimientos compositivos construyen atmósferas expresivas.']],
        ['OA 03', ['Ejecutan repertorio diverso aplicando matices dinámicos y articulaciones coherentes con el carácter de la obra.']],
        ['OA 05', ['Improvisan y crean ambientaciones sonoras libres para escenas, poemas o relatos breves.']],
        ['OA 06', ['Reconocen sus fortalezas y desafíos personales en la escucha activa, la improvisación y la práctica instrumental.']],
        ['OA 07', ['Relacionan sus experiencias musicales cotidianas con las funciones expresivas y comunicativas de la música en la sociedad.']]
    ]],
    [4, 'Unidad 4: Compartiendo experiencias', [
        ['OA 02', ['Aplican sus conocimientos de forma, textura y lenguaje musical en el montaje final del repertorio anual.']],
        ['OA 03', ['Cantan y tocan en ensamble demostrando precisión rítmica, afinación, fraseo y compromiso con el grupo.']],
        ['OA 04', ['Registran en audio o video sus ensayos y presentaciones a una y más voces para apoyar la difusión del trabajo del curso.']],
        ['OA 05', ['Integran introducciones, acompañamientos o interludios creados por el grupo en las obras presentadas.']],
        ['OA 06', ['Evalúan sus avances personales y grupales durante el año en audición, interpretación, creación y reflexión.']],
        ['OA 07', ['Explican el sentido cultural y social del repertorio compartido con la comunidad escolar.']]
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
        ['OA 01', ['Comunican apreciaciones integrando vocabulario musical al escuchar obras de Chile y del mundo de tradición oral, escrita y popular.']],
        ['OA 02', ['Describen analíticamente textura, forma, ritmo y melodía relacionándolos con el propósito expresivo de las obras escuchadas.']],
        ['OA 03', ['Cantan y tocan repertorio vinculado a las audiciones cuidando comprensión rítmico-melódica, estilo y fluidez de fraseo.']],
        ['OA 07', ['Valoran la diversidad sociocultural reflejada en manifestaciones musicales rituales, folclóricas, doctas y urbanas.']]
    ]],
    [2, 'Unidad 2: Experimentando y construyendo', [
        ['OA 01', ['Expresan mediante recursos sonoros, visuales o corporales ideas surgidas de la audición de músicas de distintas épocas.']],
        ['OA 02', ['Analizan procedimientos de variación, secuenciación y acompañamiento en obras escuchadas y propias.']],
        ['OA 03', ['Ejecutan piezas vocales e instrumentales manteniendo conciencia de la textura grupal y rigurosidad técnica.']],
        ['OA 04', ['Utilizan grabaciones de ensayo y guías digitales para ajustar la precisión rítmica y melódica a más de una voz.']],
        ['OA 05', ['Crean variaciones rítmicas, melódicas y acompañamientos armónicos a partir de pautas formales dadas.']]
    ]],
    [3, 'Unidad 3: Expresando y mejorando', [
        ['OA 01', ['Integran conocimientos estilísticos e históricos al comunicar el impacto estético de obras escuchadas.']],
        ['OA 02', ['Relacionan decisiones compositivas (instrumentación, dinámica, armonía, forma) con el carácter expresivo logrado.']],
        ['OA 03', ['Perfeccionan fluidez de fraseo, dinámica y adecuación estilística en la interpretación vocal e instrumental.']],
        ['OA 05', ['Improvisan y elaboran arreglos sencillos incorporando variaciones sobre temas del repertorio del curso.']],
        ['OA 06', ['Explican cómo sus fortalezas y aspectos por mejorar inciden directamente en el resultado sonoro del conjunto.']],
        ['OA 07', ['Analizan la función identitaria y comunicativa de distintos géneros musicales en contextos juveniles y comunitarios.']]
    ]],
    [4, 'Unidad 4: Compartiendo y reflexionando', [
        ['OA 02', ['Fundamentan analíticamente las características formales y expresivas del repertorio preparado para presentación.']],
        ['OA 03', ['Interpretan con rigurosidad, expresividad y dominio estilístico el programa musical del semestre.']],
        ['OA 04', ['Presentan repertorio a una y más voces utilizando medios tecnológicos de registro, amplificación o difusión escolar.']],
        ['OA 05', ['Presentan creaciones y variaciones originales integradas al proyecto musical colectivo.']],
        ['OA 06', ['Evalúan fundamentadamente el desempeño propio y colectivo proponiendo mejoras para la Educación Media.']],
        ['OA 07', ['Promueven el respeto por la riqueza multicultural a través de la muestra musical compartida con la comunidad.']]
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
        ['OA 01', ['Expresan apreciaciones estéticas frente a paisajes sonoros, músicas electroacústicas, tradicionales y populares de Chile y el mundo.']],
        ['OA 02', ['Comparan obras de características sonoras contrastantes según timbre, textura, espacialidad y procedimientos compositivos.']],
        ['OA 03', ['Cantan y tocan repertorio diverso identificando su rol vocal o instrumental dentro del ensamble con compromiso.']],
        ['OA 05', ['Experimentan con materiales sonoros acústicos y digitales para crear composiciones basadas en el paisaje sonoro.']],
        ['OA 07', ['Evalúan cómo el entorno sonoro y las expresiones musicales reflejan y preservan la identidad de una comunidad.']]
    ]],
    [2, 'Unidad 2: Lo que la música nos cuenta', [
        ['OA 01', ['Comunican interpretaciones críticas sobre canciones, obras programáticas y escénicas mediante reseñas o medios multimodales.']],
        ['OA 02', ['Comparan cómo distintos estilos (trova, lied, ópera, rock, hip-hop, folclor) articulan texto, lenguaje musical y propósito expresivo.']],
        ['OA 03', ['Interpretan canciones y piezas instrumentales transmitiendo el sentido expresivo y estilístico del repertorio.']],
        ['OA 04', ['Ejecutan repertorio a una y más voces con fluidez técnica empleando partituras, cifrados y registros de audio en sus ensayos.']],
        ['OA 05', ['Crean secciones musicales o arreglos de canciones a partir de poemas, crónicas o ideas extramusicales.']]
    ]],
    [3, 'Unidad 3: La música nos identifica', [
        ['OA 01', ['Aprecian manifestaciones musicales patrimoniales, migrantes y juveniles en Chile expresando juicios fundamentados.']],
        ['OA 02', ['Comparan procedimientos rítmicos, armónicos y formales entre músicas tradicionales y fusiones urbanas contemporáneas.']],
        ['OA 03', ['Desarrollan dominio estilístico, empaste de voces y laboriosidad en el montaje de repertorio identitario latinoamericano y mundial.']],
        ['OA 06', ['Analizan fortalezas y dificultades técnicas o colaborativas del grupo proponiendo estrategias concretas de mejora.']],
        ['OA 07', ['Evalúan críticamente el papel de la música en la construcción de memoria, pertenencia e identidad cultural.']]
    ]],
    [4, 'Unidad 4: Compartiendo nuestras músicas', [
        ['OA 03', ['Consolidan la interpretación grupal transmitiendo con solvencia el estilo y propósito expresivo de cada obra.']],
        ['OA 04', ['Gestionan y presentan su muestra musical a una y más voces utilizando medios de grabación, edición o transmisión sonora.']],
        ['OA 05', ['Presentan arreglos y creaciones originales desarrollados colaborativamente durante el año.']],
        ['OA 06', ['Evalúan el proceso anual individual y colectivo planteando metas concretas de desarrollo musical.']],
        ['OA 07', ['Fundamentan ante la comunidad escolar el valor cultural e identitario del repertorio interpretado y creado.']]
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
        ['OA 01', ['Valoran críticamente obras de tradición oral, escrita y popular argumentando con criterios estéticos y musicales.']],
        ['OA 02', ['Contrastan versiones o géneros afines (por ejemplo, distintas vertientes de una misma raíz tradicional) según lenguaje musical y contexto.']],
        ['OA 03', ['Seleccionan e interpretan repertorio tradicional o de raíz proponiendo arreglos, roles instrumentales y dirección de ensayo.']],
        ['OA 07', ['Analizan cómo la notación musical, la fonografía y la radio transformaron la preservación y circulación de las tradiciones musicales.']]
    ]],
    [2, 'Unidad 2: Música y cultura', [
        ['OA 01', ['Comunican críticas musicales fundamentadas sobre obras representativas de diversas escenas culturales de Chile y el mundo.']],
        ['OA 02', ['Contrastan obras de estilos cercanos identificando sutilezas en armonía, instrumentación, procedimientos compositivos y propósito expresivo.']],
        ['OA 03', ['Ejecutan repertorio vocal e instrumental con fluidez, manejo estilístico y coordinación autónoma de voces y funciones.']],
        ['OA 04', ['Registran maquetas multipista o grabaciones de ensayo para perfeccionar la conciencia estilística a una y más voces.']],
        ['OA 05', ['Elaboran arreglos innovadores de canciones acordando rasgos formales y estilísticos en equipo.']]
    ]],
    [3, 'Unidad 3: Música y otras artes', [
        ['OA 01', ['Valoran críticamente el diálogo entre música, cine, danza, teatro, literatura y artes mediales en obras contemporáneas y clásicas.']],
        ['OA 02', ['Contrastan bandas sonoras, óperas, musicales o videoclips de temáticas similares según sus procedimientos compositivos.']],
        ['OA 03', ['Dirigen y ejecutan ensambles musicales vinculados a propuestas escénicas o audiovisuales con autonomía expresiva.']],
        ['OA 05', ['Crean e improvisan música original o arreglos para musicalizar secuencias audiovisuales, teatrales o poéticas.']],
        ['OA 06', ['Evalúan críticamente el desempeño musical propio y de sus pares diseñando un plan concreto de mejora técnica y expresiva.']],
        ['OA 07', ['Evalúan el impacto del cine sonoro, el videoclip, el software DAW y las plataformas de streaming en la creación y recepción musical.']]
    ]],
    [4, 'Unidad 4: Compartiendo nuestras músicas', [
        ['OA 03', ['Lideran la preparación y dirección musical de un repertorio seleccionado autónomamente por las agrupaciones del curso.']],
        ['OA 04', ['Gestionan la producción técnica, registro y difusión presencial o digital de un concierto escolar con conciencia estilística.']],
        ['OA 05', ['Estrenan arreglos y creaciones originales demostrando fluidez formal e innovación sonora.']],
        ['OA 06', ['Verifican los resultados del plan de mejora aplicado en audición, interpretación, creación y trabajo colaborativo.']],
        ['OA 07', ['Reflexionan críticamente sobre el uso ético y creativo de tecnologías de registro y difusión en su proyecto musical final.']]
    ]]
]);

module.exports = oas;
