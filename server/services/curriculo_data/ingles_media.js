/**
 * Catálogo Curricular Oficial MINEDUC — Idioma Extranjero: Inglés (I° a IV° Medio)
 * - I° y II° Medio: 16 OAs oficiales por nivel (OA 01 a OA 16 — Decreto 369/2015)
 *   Ejes: Comprensión Auditiva (OA 01-04), Expresión Oral (OA 05-08),
 *         Comprensión de Lectura (OA 09-12), Expresión Escrita (OA 13-16).
 * - III° y IV° Medio: 4 OAs oficiales por nivel (OA 01 a OA 04 — Decreto 193/2019),
 *   con redacción y unidades diferenciadas entre III° y IV° Medio.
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

const ING = 'INGLES';
const EJE_CA = 'Comprensión Auditiva';
const EJE_EO = 'Expresión Oral';
const EJE_CL = 'Comprensión de Lectura';
const EJE_EE = 'Expresión Escrita';

// --- I° MEDIO (IN1M: 16 OAs oficiales) ---
registrarPlan('I° MEDIO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos orales adaptados y auténticos simples, literarios y no literarios, en diversos formatos audiovisuales (como exposiciones orales, conversaciones, entrevistas, descripciones, instrucciones, procedimientos, anécdotas, narraciones, rimas, juegos de palabras y canciones), acerca de temas variados (experiencias personales, temas de otras asignaturas, del contexto inmediato, de actualidad e interés global o de otras culturas) y que contienen las funciones del año.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar palabras, frases y expresiones clave, expresiones de uso frecuente, vocabulario temático, conectores (so, then, until, also, maybe y los del año anterior), sonidos /tʃ/ y /ʃ/ (cheap/sheep), sonidos /ð/ y /θ/, y elementos prosódicos (entonación y acentuación) en textos orales en diversos formatos o al participar en interacciones cotidianas y conversaciones en la clase.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar en los textos escuchados: propósito o finalidad del texto, tema e ideas relevantes; ideas generales en textos sobre temas menos conocidos; información específica y detalles clave asociados a personas, sus acciones y opiniones, lugares, tiempo, hablantes y situaciones; relaciones de contraste y problema-solución entre ideas.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Seleccionar y usar estrategias para apoyar la comprensión de los textos escuchados: hacer predicciones; usar conocimientos previos; escuchar con un propósito; focalizar la atención en palabras y/o expresiones clave; utilizar apoyos como gestos del hablante e imágenes; preguntar para clarificar o corroborar información en interacciones; confirmar predicciones; resumir alguna idea con apoyo.' },
    'OA 05': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Presentar información en forma oral, usando recursos multimodales que refuercen el mensaje en forma creativa acerca de temas variados (como experiencias personales, temas de otras asignaturas, otras culturas, problemas globales y textos leídos o escuchados), demostrando: conocimiento del contenido y coherencia en la organización de ideas; uso apropiado de las funciones del lenguaje y vocabulario del nivel; uso apropiado de sonidos del idioma como /tʃ/ y /ʃ/, y conciencia de entonación y acentuación.' },
    'OA 06': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Participar en interacciones y exposiciones recurriendo a las siguientes estrategias para expresarse con claridad y fluidez: antes de hablar: practicar presentación, repetir, predecir vocabulario clave y expresiones de uso común (chunks) y preparar apoyo organizacional y visual; al hablar: usar gestos y rellenos temporales (por ejemplo: anyway, of course), parafrasear y usar sinónimos, activar uso de conectores, solicitar ayuda y autocorregirse; después de hablar: registrar errores y corregirlos con ayuda del docente y recursos.' },
    'OA 07': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reaccionar a textos leídos o escuchados por medio de exposiciones orales o en discusiones y conversaciones grupales en las que: hacen conexiones con otras asignaturas, la lengua materna y su cultura, la vida cotidiana, experiencias personales y otras culturas con apoyo; evalúan ideas e información; expresan sentimientos, interpretaciones o puntos de vista (por ejemplo: I agree/disagree, in my opinion); generan preguntas o hipótesis en forma generalmente correcta.' },
    'OA 08': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en conversaciones, discusiones y exposiciones por medio de las siguientes funciones: expresar cantidades, contar y enumerar; describir frecuencia, tiempo, grado de acciones; expresarse con claridad usando palabras y expresiones de uso común, sinónimos y palabras compuestas; solicitar información sobre frecuencia de actividades; describir acciones que comenzaron en el pasado y que aún continúan o acaban de terminar (present perfect); expresar acuerdo o desacuerdo y opinión; unir ideas (so, until, also, maybe); describir procesos y acciones realizadas en las que el agente es desconocido o no es importante (passive voice en presente); describir hábitos pasados (used to).' },
    'OA 09': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos simples, en formato impreso o digital, acerca de temas variados (como temas de interés de los alumnos, temas de otras asignaturas, del contexto inmediato, de actualidad e interés global, de otras culturas y algunos temas menos conocidos) y que contienen las funciones del año.' },
    'OA 10': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de textos no literarios (como descripciones, artículos de revista, procedimientos, catálogos, avisos publicitarios, emails, diálogos, páginas web, biografías, gráficos, reseñas, noticias, discursos) al identificar: propósito o finalidad del texto; ideas generales, información específica y detalles; relaciones de contraste y problema-solución entre ideas; palabras y frases clave, expresiones de uso frecuente y vocabulario temático; conectores y palabras derivadas comunes por medio de sufijos.' },
    'OA 11': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos literarios (como canciones o poemas, tiras cómicas, cuentos breves y simples y novelas adaptadas) al identificar: el tema como idea general, personajes, su caracterización y acciones, entorno (tiempo, lugar), trama (inicio, desarrollo, final), problema-solución; palabras y frases clave, expresiones de uso frecuente y vocabulario temático.' },
    'OA 12': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Seleccionar y usar estrategias para apoyar la comprensión de los textos leídos: prelectura: leer con un propósito, hacer predicciones, usar conocimientos previos; lectura: hacer lectura rápida y lectura focalizada, hacer inferencias con la ayuda de claves contextuales y pistas fonológicas, visualizar, identificar elementos organizacionales del texto (título, subtítulo, imágenes); poslectura: confirmar predicciones, usar organizadores gráficos, releer, recontar con apoyo, preguntar para confirmar información.' },
    'OA 13': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir historias e información relevante, usando recursos multimodales en forma atractiva, acerca de temas variados (como experiencias personales, contenidos interdisciplinarios, problemas globales, cultura de otros países y textos leídos o escuchados).' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir una variedad de textos breves, como cuentos, correos electrónicos, folletos, rimas, descripciones, biografías, instrucciones, artículos, cartas, resúmenes y diario personal (journal), utilizando los pasos del proceso de escritura (organizar ideas, redactar, revisar, editar, publicar), ocasionalmente con apoyo de acuerdo a un criterio de evaluación, recurriendo a herramientas como el procesador de textos y diccionario en línea.' },
    'OA 15': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir para analizar, expresar opiniones y narrar, usando: variedad de palabras, oraciones y estructuras aprendidas y de otros contextos; conectores variados; correcta ortografía de palabras de uso frecuente en forma consistente; puntuación apropiada (por ejemplo: apóstrofe).' },
    'OA 16': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las siguientes funciones: expresar cantidades, contar y enumerar; describir frecuencia, tiempo y grado de acciones; describir personas, objetos y lugares; solicitar y dar información sobre duración de actividades (how long, for, since); describir acciones que comenzaron en el pasado y continúan (present perfect); describir hábitos pasados (used to); describir procesos en voz pasiva presente; unir ideas con conectores del nivel.' }
}, [
    [1, 'Unit 1: Jobs (Work world, youth employment, interviews, skills and personal goals)', [
        ['OA 01', [
            'Comprenden ideas generales y detalles explícitos en entrevistas laborales simuladas y testimonios sobre oficios y profesiones.',
            'Identifican funciones comunicativas del nivel en exposiciones orales y podcasts sobre empleabilidad juvenil y metas personales.',
            'Siguen descripciones orales e instrucciones breves vinculadas a procesos de postulación y ambiente laboral.'
        ]],
        ['OA 02', [
            'Reconocen vocabulario del mundo laboral, conectores (so, also, maybe) y distinción fonética /tʃ/ vs /ʃ/ en audios.',
            'Identifican expresiones de uso frecuente, sonidos /ð/-/θ/ y patrones de entonación en entrevistas de trabajo.',
            'Distinguen frases clave asociadas a habilidades, requisitos y ocupaciones en conversaciones grabadas.'
        ]],
        ['OA 06', [
            'Preparan y sostienen un juego de rol de entrevista de trabajo usando expresiones frecuentes (chunks) y autocorrección.',
            'Planifican vocabulario clave y apoyo visual antes de exponer sobre metas laborales y habilidades personales.',
            'Emplean gestos, paráfrasis y rellenos temporales (anyway, of course) al dialogar sobre oportunidades de empleo, corrigiendo errores tras hablar.'
        ]],
        ['OA 08', [
            'Expresan habilidades, cualidades personales y experiencias laborales o escolares previas en diálogos y exposiciones.',
            'Solicitan y entregan información sobre frecuencia de actividades y trayectoria previa usando present perfect en conversaciones.',
            'Expresan acuerdo o desacuerdo sobre perfiles ocupacionales y unen ideas mediante conectores como so, also y maybe.'
        ]],
        ['OA 09', [
            'Identifican ideas centrales en avisos de empleo, perfiles ocupacionales y artículos sobre trabajo juvenil.',
            'Demuestran comprensión de información explícita en textos digitales o impresos sobre carreras y emprendimiento.',
            'Reconocen funciones comunicativas del nivel en testimonios escritos de jóvenes trabajadores de diversas culturas.'
        ]],
        ['OA 10', [
            'Extraen propósito, requisitos específicos y palabras derivadas con sufijos (-er, -or, -ist) en ofertas laborales y catálogos.',
            'Identifican relaciones de contraste y problema-solución en artículos informativos sobre el futuro del trabajo.',
            'Reconocen conectores y expresiones de uso frecuente en correos formales y biografías laborales breves.'
        ]],
        ['OA 14', [
            'Redactan y editan un correo formal de postulación y un perfil breve siguiendo los pasos del proceso de escritura.',
            'Organizan ideas en un esquema previo y redactan una descripción de metas laborales apoyándose en diccionario en línea.',
            'Revisan y publican sus textos funcionales de postulación en procesador de textos conforme a criterios de evaluación.'
        ]],
        ['OA 16', [
            'Aplican conectores, vocabulario ocupacional y estructuras descriptivas precisas en textos funcionales del ámbito laboral.',
            'Describen experiencias previas y duración de actividades (how long, for, since, present perfect) en perfiles escritos.',
            'Expresan frecuencia, grado y enumeración de competencias laborales con precisión gramatical en sus escritos.'
        ]]
    ]],
    [2, 'Unit 2: Education and lifelong learning (Study habits, school challenges, learning styles and technology)', [
        ['OA 01', [
            'Comprenden exposiciones breves y conversaciones sobre experiencias escolares, estilos de aprendizaje y educación en el mundo.',
            'Identifican información explícita en entrevistas y relatos audiovisuales sobre hábitos de estudio y aprendizaje continuo.',
            'Siguen instrucciones y procedimientos orales sobre el uso educativo de plataformas digitales.'
        ]],
        ['OA 03', [
            'Identifican problema-solución y detalles asociados a hablantes en podcasts educativos.',
            'Reconocen el propósito del texto, tema e ideas relevantes en exposiciones sobre desafíos escolares.',
            'Distinguen relaciones de contraste y opiniones de los hablantes en diálogos sobre metodologías de estudio.'
        ]],
        ['OA 04', [
            'Aplican predicciones, escucha focalizada y toma de notas guiada durante audiciones académicas.',
            'Activan conocimientos previos y formulan preguntas para clarificar información en discusiones sobre aprendizaje.',
            'Confirman sus predicciones iniciales y resumen con apoyo las ideas centrales de charlas educativas.'
        ]],
        ['OA 07', [
            'Debaten grupalmente sobre desafíos de aprendizaje expresando acuerdo o desacuerdo (I agree/disagree, in my opinion).',
            'Establecen conexiones entre hábitos de estudio leídos o escuchados y otras asignaturas de su formación escolar.',
            'Evalúan estrategias educativas y formulan preguntas o hipótesis en conversaciones colaborativas.'
        ]],
        ['OA 08', [
            'Describen acciones que comenzaron en el pasado y continúan en el presente utilizando present perfect (for/since).',
            'Describen frecuencia de hábitos de estudio y comparan técnicas escolares usando sinónimos y palabras compuestas.',
            'Relatan hábitos escolares pasados (used to) y conectan sus ideas con so, until y also en exposiciones.'
        ]],
        ['OA 10', [
            'Analizan artículos, gráficos y páginas web sobre tecnología educativa identificando relaciones de contraste y problema-solución.',
            'Extraen propósito, información específica y vocabulario derivado con sufijos en reseñas de herramientas de estudio.',
            'Identifican conectores y expresiones clave en entrevistas escritas sobre estilos de aprendizaje.'
        ]],
        ['OA 12', [
            'Aplican skimming, scanning y organizadores gráficos para sintetizar textos informativos sobre educación.',
            'Formulan predicciones en prelectura a partir de títulos y subtítulos de artículos académicos adaptados.',
            'Infieren vocabulario educativo mediante claves contextuales y verifican la comprensión recontando con apoyo.'
        ]],
        ['OA 15', [
            'Escriben un artículo de opinión breve sobre hábitos de estudio empleando puntuación y ortografía consistentes.',
            'Redactan textos breves para analizar desafíos escolares utilizando conectores variados y léxico aprendido.',
            'Narran experiencias de aprendizaje cuidando el uso correcto del apóstrofe y la variedad de estructuras oracionales.'
        ]],
        ['OA 16', [
            'Usan present perfect (how long, for, since) y adverbios de frecuencia/grado en textos escritos sobre su trayectoria escolar.',
            'Contrastan métodos de estudio anteriores y actuales mediante used to y conectores del nivel en sus párrafos.',
            'Describen procesos de aprendizaje autónomo empleando voz pasiva en presente y expresiones de cantidad.'
        ]]
    ]],
    [3, 'Unit 3: The Arts (Music, visual arts, literature, cinema, cultural expressions and reviews)', [
        ['OA 01', [
            'Comprenden reseñas audiovisuales, canciones y biografías orales de artistas de diversas disciplinas.',
            'Identifican ideas generales e información explícita en entrevistas sobre cine, música y artes visuales.',
            'Siguen narraciones y anécdotas orales vinculadas a obras literarias o manifestaciones artísticas.'
        ]],
        ['OA 05', [
            'Presentan oralmente con apoyo multimodal una obra artística o musical cuidando coherencia, pronunciación y entonación.',
            'Exponen creativamente sobre un movimiento artístico o película demostrando uso apropiado de funciones y vocabulario del nivel.',
            'Articulan claramente sonidos /tʃ/ y /ʃ/ junto con acentuación adecuada durante presentaciones culturales.'
        ]],
        ['OA 07', [
            'Reaccionan oralmente a canciones, cuentos o muestras artísticas estableciendo conexiones culturales y personales.',
            'Expresan sentimientos, interpretaciones y puntos de vista críticos sobre obras escuchadas o leídas en clase.',
            'Evalúan propuestas artísticas en discusiones grupales formulando preguntas e hipótesis pertinentes.'
        ]],
        ['OA 08', [
            'Describen procesos artísticos y obras utilizando voz pasiva en presente (is painted, is composed, is made of).',
            'Comparten preferencias culturales y experiencias estéticas recientes mediante present perfect en diálogos.',
            'Enumeran características de estilos musicales o cinematográficos usando sinónimos y conectores del nivel.'
        ]],
        ['OA 09', [
            'Comprenden biografías de creadores y reseñas culturales en formato digital e impreso.',
            'Identifican ideas generales e información explícita en artículos sobre expresiones artísticas de otras culturas.',
            'Reconocen funciones de descripción en voz pasiva y valoración crítica en textos culturales adaptados.'
        ]],
        ['OA 11', [
            'Identifican tema, personajes, ambiente y trama en cuentos breves adaptados, poemas, letras de canciones y cómics.',
            'Analizan relaciones de problema-solución y caracterización de personajes en narraciones literarias breves.',
            'Reconocen vocabulario temático y expresiones clave que aportan sentido en textos poéticos o dramáticos simples.'
        ]],
        ['OA 13', [
            'Crean una reseña ilustrada o historia multimodal atractiva inspirada en una expresión artística o literaria.',
            'Integran recursos visuales y texto escrito para comunicar su apreciación sobre música, cine o literatura.',
            'Elaboran una presentación escrita multimodal sobre un creador artístico de su interés o de otra cultura.'
        ]],
        ['OA 14', [
            'Escriben y revisan una biografía o reseña artística apoyándose en diccionarios en línea y criterios de edición.',
            'Planifican, redactan y publican un resumen o comentario cultural siguiendo las etapas del proceso de escritura.',
            'Editan borradores de cuentos breves o poemas usando procesador de textos y retroalimentación docente.'
        ]],
        ['OA 16', [
            'Emplean voz pasiva simple, palabras compuestas y adjetivos descriptivos al escribir sobre obras de arte.',
            'Describen la trayectoria de artistas y obras vigentes usando present perfect (for, since) en textos escritos.',
            'Unen apreciaciones estéticas y secuencias biográficas mediante conectores variados (also, so, until).'
        ]]
    ]],
    [4, 'Unit 4: Traditions and festivities (Celebrations around the world, heritage, myths and cultural identity)', [
        ['OA 01', [
            'Comprenden relatos, documentales breves y anécdotas sobre festividades, mitos y tradiciones de Chile y otras culturas.',
            'Identifican ideas generales e información explícita en entrevistas y canciones asociadas a celebraciones tradicionales.',
            'Siguen descripciones orales claras sobre rituales, vestimentas y comidas típicas de distintas regiones.'
        ]],
        ['OA 03', [
            'Distinguen contrastes culturales e ideas relevantes en relatos orales sobre patrimonio y costumbres.',
            'Identifican el propósito del texto y detalles específicos sobre lugares, fechas y participantes en audios culturales.',
            'Reconocen relaciones de problema-solución en exposiciones sobre preservación de tradiciones locales.'
        ]],
        ['OA 05', [
            'Exponen creativamente con recursos digitales una tradición local o mundial ante el curso.',
            'Presentan información coherente sobre un mito o festividad demostrando dominio del vocabulario cultural del nivel.',
            'Cuidan la entonación, acentuación y sonidos /tʃ/-/ʃ/ al exponer relatos patrimoniales con apoyo multimodal.'
        ]],
        ['OA 08', [
            'Contrastan costumbres del pasado y del presente utilizando used to y conectores (until, so, then).',
            'Describen celebraciones actuales mediante voz pasiva en presente (is celebrated, is prepared) en exposiciones.',
            'Expresan opiniones sobre la vigencia de tradiciones locales empleando I agree/disagree y expresiones frecuentes.'
        ]],
        ['OA 09', [
            'Comprenden artículos y crónicas sobre patrimonio cultural y celebraciones alrededor del mundo.',
            'Identifican ideas generales y datos explícitos en textos impresos o digitales sobre identidad y costumbres.',
            'Reconocen funciones de contraste temporal (used to) y voz pasiva en lecturas informativas culturales.'
        ]],
        ['OA 11', [
            'Analizan leyendas y relatos tradicionales breves en inglés identificando conflicto, desenlace y vocabulario clave.',
            'Determinan el tema general, caracterización de personajes y entorno espacio-temporal en mitos adaptados.',
            'Reconocen la estructura narrativa (inicio, desarrollo y final) en cuentos folclóricos y poemas culturales.'
        ]],
        ['OA 12', [
            'Infieren vocabulario cultural por contexto y resumen leyendas mediante esquemas de poslectura.',
            'Leen con un propósito definido y aplican lectura rápida y focalizada en crónicas sobre festividades.',
            'Confirman sus predicciones y formulan preguntas de verificación tras leer textos patrimoniales.'
        ]],
        ['OA 14', [
            'Elaboran y publican un folleto cultural o entrada de diario (journal) aplicando revisión y edición colaborativa.',
            'Organizan ideas, redactan y revisan una descripción o artículo sobre una festividad utilizando procesador de textos.',
            'Editan mitos o relatos tradicionales breves apoyándose en diccionario en línea según criterios de evaluación.'
        ]],
        ['OA 16', [
            'Integran used to, present perfect y conectores variados al narrar tradiciones familiares y comunitarias por escrito.',
            'Describen cómo se preparan comidas o ritos festivos usando voz pasiva presente en textos informativos.',
            'Especifican duración histórica y continuidad de costumbres locales mediante how long, for y since.'
        ]]
    ]]
]);

// --- II° MEDIO (IN2M: 16 OAs oficiales) ---
registrarPlan('II° MEDIO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos orales adaptados y auténticos simples, literarios y no literarios, en diversos formatos audiovisuales (como exposiciones orales, conversaciones, entrevistas, descripciones, instrucciones, procedimientos, noticias, documentales y películas), acerca de temas variados (experiencias personales, temas de otras asignaturas, del contexto inmediato, de actualidad e interés global o de otras culturas) y que contienen las funciones del año.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar palabras, frases y expresiones clave, expresiones idiomáticas recurrentes, vocabulario temático, conectores (neither...nor, either...or, though, unless, as soon as, as a result y los del año anterior), sonidos iniciales /t/ y /d/ o clusters consonánticos y elementos prosódicos de entonación y acentuación en textos orales en diversos formatos o en interacciones de clase.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar en los textos escuchados: propósito o finalidad del texto, tema e ideas relevantes; ideas generales en textos sobre temas menos conocidos; información específica y detalles clave asociados a personas, sus acciones, opiniones y actitudes, lugares, tiempo, hablantes y situaciones; relaciones de causa-efecto, condición y contraste entre ideas.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Seleccionar y usar estrategias para apoyar la comprensión de los textos escuchados: hacer predicciones; usar conocimientos previos; escuchar con un propósito; focalizar la atención en expresiones clave; utilizar apoyos visuales y gestuales; preguntar para clarificar o corroborar información; confirmar predicciones; tomar notas y resumir ideas principales.' },
    'OA 05': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Presentar información en forma oral, usando recursos multimodales que refuercen el mensaje en forma creativa acerca de temas variados (actualidad global, tecnología, líderes destacados, desarrollo sustentable y textos leídos o escuchados), demostrando coherencia en la organización de ideas, uso apropiado de funciones y vocabulario del nivel, y pronunciación e entonación inteligibles.' },
    'OA 06': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Participar en interacciones y exposiciones recurriendo a estrategias para expresarse con claridad y fluidez: planificar ideas y apoyo visual antes de hablar; usar conectores, paráfrasis, sinónimos, expresiones frecuentes y autocorrección al hablar; y registrar y corregir errores recurrentes después de hablar.' },
    'OA 07': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reaccionar a textos leídos o escuchados por medio de exposiciones orales o en discusiones y conversaciones grupales en las que: establecen conexiones interdisciplinarias, interculturales y personales; evalúan críticamente ideas e información; fundamentan puntos de vista y formulan preguntas o hipótesis.' },
    'OA 08': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en conversaciones, discusiones y exposiciones por medio de las siguientes funciones: expresar cantidades y porcentajes; describir frecuencia, grado y modo; expresar situaciones hipotéticas y dar consejos (second conditional: If I were you...); reportar lo dicho por otros (reported speech básico); describir acciones pasadas anteriores a otras (past perfect) o procesos continuos (present perfect continuous); usar pronombres relativos y reflexivos; unir ideas con conectores del nivel (neither...nor, either...or, unless, though, as a result).' },
    'OA 09': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos simples, en formato impreso o digital, acerca de temas variados de interés juvenil, interdisciplinarios, de actualidad e interés global y de otras culturas, que contienen las funciones del año.' },
    'OA 10': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de textos no literarios (artículos informativos y de opinión, reportajes, biografías, infografías, páginas web, correos formales, discursos, reseñas) al identificar propósito, ideas generales, detalles, distinción entre hecho y opinión, relaciones de causa-efecto y condición, vocabulario temático, afijos y conectores del nivel.' },
    'OA 11': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos literarios (poemas, canciones, cuentos, extractos dramáticos o novelas adaptadas) al identificar tema, motivación y evolución de personajes, ambiente sociocultural, conflicto dramático y recursos expresivos simples.' },
    'OA 12': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Seleccionar y usar estrategias para apoyar la comprensión de los textos leídos en etapas de prelectura (propósito, predicciones), lectura (skimming, scanning, inferencia contextual y morfológica) y poslectura (síntesis en organizadores gráficos, resumen y evaluación crítica).' },
    'OA 13': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir historias e información relevante usando recursos multimodales de manera creativa y persuasiva acerca de problemáticas globales, ciencia y tecnología, figuras destacadas y sustentabilidad.' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir una variedad de textos breves y estructurados (correos formales, artículos de opinión, biografías, informes breves, cartas, resúmenes y folletos) utilizando los pasos del proceso de escritura (planificar, redactar, revisar, editar y publicar), recurriendo a procesador de textos y diccionarios en línea.' },
    'OA 15': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir para informar, analizar, argumentar opiniones y narrar, empleando vocabulario variado y preciso, estructuras del nivel, conectores de causa-efecto, contraste y condición, ortografía consistente y puntuación adecuada.' },
    'OA 16': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las funciones del nivel: expresar hipótesis y recomendaciones (second conditional), reportar declaraciones (reported speech), relatar eventos pasados secuenciados (past perfect) y procesos recientes (present perfect continuous), emplear cláusulas relativas y voz pasiva en pasado/presente, y conectar ideas con neither...nor, either...or, unless, though, as soon as, as a result.' }
}, [
    [1, 'Unit 1: Globalization and communication (Global issues, intercultural communication, media and stereotypes)', [
        ['OA 01', [
            'Comprenden ideas centrales y posturas en noticieros, entrevistas y reportajes audiovisuales sobre globalización.',
            'Identifican información explícita en conversaciones y documentales breves sobre comunicación intercultural y estereotipos.',
            'Siguen exposiciones orales sobre fenómenos mediáticos globales reconociendo funciones lingüísticas del nivel.'
        ]],
        ['OA 02', [
            'Identifican conectores correlativos (either...or, neither...nor) y expresiones idiomáticas frecuentes en debates orales.',
            'Reconocen vocabulario temático sobre globalización, conectores (though, unless, as a result) y clusters consonánticos en audios.',
            'Distinguen elementos prosódicos de entonación y acentuación en entrevistas sobre diversidad cultural.'
        ]],
        ['OA 07', [
            'Discuten grupalmente ventajas y desafíos de la globalización conectando con su realidad local y cultural.',
            'Evalúan críticamente información mediática y estereotipos culturales fundamentando sus puntos de vista.',
            'Establecen conexiones interdisciplinarias y formulan preguntas pertinentes en conversaciones sobre comunicación global.'
        ]],
        ['OA 08', [
            'Expresan opiniones, acuerdos y procesos continuos recientes (present perfect continuous) en conversaciones sobre comunicación global.',
            'Reportan declaraciones sobre fenómenos interculturales y emplean conectores como neither...nor, either...or y though.',
            'Expresan condiciones e hipótesis sobre integración cultural usando second conditional en discusiones de clase.'
        ]],
        ['OA 09', [
            'Analizan artículos digitales e infografías sobre diversidad cultural, medios globales e interconexión.',
            'Comprenden ideas generales e información explícita en textos adaptados y auténticos sobre estereotipos y medios.',
            'Reconocen funciones de contraste, causa-efecto y opinión en lecturas sobre ciudadanía global.'
        ]],
        ['OA 10', [
            'Distinguen hechos de opiniones y relaciones causa-efecto en columnas y reportajes sobre fenómenos globales.',
            'Identifican el propósito comunicativo, detalles clave y afijos en artículos informativos sobre comunicación intercultural.',
            'Reconocen conectores de condición y contraste (unless, though, as a result) en discursos y reseñas mediáticas.'
        ]],
        ['OA 14', [
            'Planifican, redactan y editan un artículo breve o correo formal sobre intercambio intercultural.',
            'Escriben un resumen o informe breve sobre medios globales siguiendo las etapas del proceso de escritura.',
            'Revisan y publican sus textos argumentativos utilizando procesador de textos y diccionarios en línea.'
        ]],
        ['OA 16', [
            'Aplican present perfect continuous y conectores de contraste/resultado (though, as a result) en textos escritos.',
            'Integran cláusulas relativas y conectores correlativos (neither...nor, either...or) al analizar dinámicas globales.',
            'Expresan hipótesis sobre convivencia intercultural empleando second conditional con corrección gramatical.'
        ]]
    ]],
    [2, 'Unit 2: Technology and its effects (Inventions, digital footprint, artificial intelligence and daily life impact)', [
        ['OA 01', [
            'Comprenden documentales breves y charlas explicativas sobre innovaciones tecnológicas y huella digital.',
            'Identifican ideas generales e información explícita en entrevistas sobre inteligencia artificial y vida cotidiana.',
            'Siguen instrucciones y procedimientos orales sobre configuración de privacidad y uso ético de tecnologías.'
        ]],
        ['OA 03', [
            'Identifican relaciones de condición y causa-efecto en audios sobre uso responsable de tecnologías.',
            'Reconocen el propósito del texto y actitudes de los hablantes en debates sobre el impacto de la automatización.',
            'Distinguen detalles asociados a innovaciones científicas y contrastes entre ventajas y riesgos en podcasts.'
        ]],
        ['OA 04', [
            'Toman apuntes estructurados y confirman hipótesis al escuchar exposiciones sobre ciencia y tecnología.',
            'Formulan predicciones y escuchan con un propósito específico en videos informativos sobre huella digital.',
            'Focalizan expresiones clave y preguntan para clarificar información técnica durante audiciones en clase.'
        ]],
        ['OA 06', [
            'Exponen con fluidez usando paráfrasis, conectores y apoyo visual sobre el impacto de un avance tecnológico.',
            'Planifican ideas previas y organizan recursos visuales antes de debatir sobre inteligencia artificial.',
            'Se autocorrijen al hablar y registran errores frecuentes para mejorar su desempeño oral posterior.'
        ]],
        ['OA 08', [
            'Plantean escenarios hipotéticos y recomendaciones de seguridad digital usando second conditional y unless.',
            'Expresan cantidades, porcentajes y frecuencia de uso tecnológico en exposiciones sobre hábitos digitales.',
            'Describen inventos y transformaciones recientes empleando present perfect continuous y conectores (as soon as, as a result).'
        ]],
        ['OA 10', [
            'Comprenden manuales, reseñas tecnológicas y artículos identificando vocabulario técnico, prefijos y sufijos.',
            'Distinguen hechos de opiniones y relaciones condicionales en reportajes sobre inteligencia artificial y privacidad.',
            'Extraen el propósito del texto y detalles específicos en infografías y páginas web de divulgación tecnológica.'
        ]],
        ['OA 12', [
            'Infieren términos tecnológicos por contexto y sintetizan textos expositivos mediante mapas conceptuales.',
            'Aplican skimming, scanning e inferencia morfológica al leer artículos sobre innovación digital.',
            'Evalúan críticamente los efectos de la tecnología en poslectura mediante resúmenes estructurados.'
        ]],
        ['OA 15', [
            'Redactan un texto argumentativo evaluando pros y contras de las tecnologías digitales con conectores variados.',
            'Escriben para informar y analizar el impacto de la IA utilizando vocabulario preciso y ortografía consistente.',
            'Mantienen puntuación adecuada y cohesión mediante conectores de causa-efecto, contraste y condición.'
        ]],
        ['OA 16', [
            'Escriben oraciones condicionales (second conditional, unless, as soon as) y voz pasiva para describir inventos.',
            'Integran cláusulas relativas y present perfect continuous al redactar informes sobre evolución tecnológica.',
            'Conectan consecuencias de la huella digital mediante as a result, though y neither...nor.'
        ]]
    ]],
    [3, 'Unit 3: Outstanding people (Leaders, scientists, artists, role models, biographies and human rights)', [
        ['OA 01', [
            'Comprenden discursos breves, biografías orales y entrevistas sobre figuras históricas y contemporáneas destacadas.',
            'Identifican ideas generales e información explícita en documentales sobre científicos, artistas y defensores de derechos.',
            'Siguen anécdotas y testimonios audiovisuales sobre modelos positivos y aportes sociales.'
        ]],
        ['OA 05', [
            'Realizan una presentación multimodal sobre el legado de un líder científico, social o artístico con pronunciación clara.',
            'Organizan coherentemente hitos biográficos y valores de un referente destacado usando funciones del nivel.',
            'Mantienen entonación y pronunciación inteligibles al exponer aportes históricos y contemporáneos ante el curso.'
        ]],
        ['OA 07', [
            'Reflexionan oralmente sobre liderazgo, ética y derechos humanos a partir de testimonios leídos o escuchados.',
            'Establecen conexiones interculturales e interdisciplinarias evaluando críticamente el legado de figuras públicas.',
            'Formulan preguntas e hipótesis en conversaciones grupales sobre el rol social de científicos y artistas.'
        ]],
        ['OA 08', [
            'Reportan citas y declaraciones de personajes destacados utilizando reported speech y cláusulas relativas (who, whose, which).',
            'Relatan hechos biográficos anteriores a otros acontecimientos mediante past perfect en exposiciones orales.',
            'Expresan situaciones hipotéticas (If I were...) valorando decisiones éticas de líderes históricos.'
        ]],
        ['OA 09', [
            'Leen comprensivamente biografías, discursos emblemáticos y relatos históricos en inglés.',
            'Identifican ideas centrales e información explícita en artículos impresos o digitales sobre derechos humanos y ciencia.',
            'Reconocen secuencias temporales (past perfect) y discurso indirecto en textos sobre referentes culturales.'
        ]],
        ['OA 11', [
            'Interpretan poemas, canciones o extractos narrativos vinculados a superación humana, identidad y justicia social.',
            'Analizan la motivación, evolución de personajes y conflicto dramático en relatos literarios adaptados.',
            'Identifican el tema, ambiente sociocultural y recursos expresivos simples en textos poéticos o dramáticos.'
        ]],
        ['OA 14', [
            'Escriben, revisan y publican una biografía estructurada cronológicamente usando herramientas digitales.',
            'Planifican y redactan un artículo o carta formal reconociendo el aporte de una figura destacada a la comunidad.',
            'Editan borradores biográficos cuidando coherencia y precisión léxica con diccionario en línea.'
        ]],
        ['OA 16', [
            'Integran past perfect, voz pasiva en pasado y reported speech al redactar reseñas biográficas.',
            'Emplean cláusulas relativas y pronombres reflexivos con precisión al describir logros científicos o artísticos.',
            'Conectan acontecimientos relevantes de una trayectoria humana usando as soon as, though y as a result.'
        ]]
    ]],
    [4, 'Unit 4: Sustainable development (Renewable energies, environmental protection, eco-friendly actions and future)', [
        ['OA 01', [
            'Comprenden reportajes y paneles sobre cambio climático, energías limpias y proyectos juveniles sustentables.',
            'Identifican ideas generales e información explícita en documentales y entrevistas sobre protección ambiental.',
            'Siguen instrucciones y exposiciones audiovisuales sobre hábitos ecoamigables y transición energética.'
        ]],
        ['OA 03', [
            'Reconocen actitudes de los hablantes, propósito persuasivo y argumentos clave en campañas ambientales.',
            'Identifican relaciones de causa-efecto, condición y contraste en debates orales sobre desarrollo sustentable.',
            'Extraen detalles específicos asociados a cifras, tecnologías limpias y acciones comunitarias en audios.'
        ]],
        ['OA 05', [
            'Presentan oralmente una propuesta escolar de desarrollo sustentable apoyada en recursos multimodales persuasivos.',
            'Exponen con coherencia y vocabulario especializado del nivel sobre energías renovables y cuidado ecológico.',
            'Demuestran pronunciación y entonación inteligibles al presentar proyectos ambientales frente a sus pares.'
        ]],
        ['OA 08', [
            'Debaten soluciones ambientales expresando hipótesis, condiciones, cantidades/porcentajes y conectores causales.',
            'Reportan opiniones de expertos y describen procesos ecológicos continuos (present perfect continuous) en diálogos.',
            'Formulan recomendaciones con second conditional y conectores (unless, though, as a result) en paneles orales.'
        ]],
        ['OA 10', [
            'Evalúan gráficos, reportes ambientales y páginas web distinguiendo evidencia científica de opinión.',
            'Identifican propósito persuasivo, relaciones de causa-efecto y condición en artículos sobre energías limpias.',
            'Reconocen vocabulario temático ambiental, afijos y conectores del nivel en documentos informativos.'
        ]],
        ['OA 12', [
            'Resumen y evalúan críticamente textos sobre crisis climática aplicando estrategias autónomas de poslectura.',
            'Formulan predicciones en prelectura y localizan cifras clave mediante scanning en informes ecológicos.',
            'Infieren significados técnicos por contexto y organizan soluciones sustentables en diagramas de síntesis.'
        ]],
        ['OA 13', [
            'Diseñan una campaña o infografía multimodal persuasiva en inglés para promover acciones sustentables en su comunidad.',
            'Redactan narrativas o piezas informativas multimodales creativas sobre desafíos climáticos globales.',
            'Combinan gráficos, imágenes y mensajes breves persuasivos para concientizar sobre energías renovables.'
        ]],
        ['OA 14', [
            'Redactan un informe breve o carta formal con propuestas ecológicas aplicando edición rigurosa.',
            'Planifican y escriben un artículo de opinión o folleto sobre desarrollo sustentable siguiendo las etapas de escritura.',
            'Publican versiones finales revisadas con procesador de textos y diccionarios digitales.'
        ]],
        ['OA 16', [
            'Demuestran dominio integrado de condicionales, conectores (as a result, unless, neither...nor) y estructuras del nivel.',
            'Emplean voz pasiva presente/pasada y cláusulas relativas al explicar procesos de energías limpias por escrito.',
            'Integran reported speech y present perfect continuous al documentar iniciativas ambientales escolares.'
        ]]
    ]]
]);

// --- III° MEDIO (FG-INGL-3M — Decreto 193/2019: 4 OAs oficiales) ---
registrarPlan('III° MEDIO', ING, {
    'OA 01': { eje: 'Comprensión (Oral y Escrita)', categoria: 'Basal', descripcion: 'Comprender información central de textos orales y escritos en contextos relacionados con sus intereses e inquietudes, con el fin de conocer las maneras en que otras culturas abordan dichos contextos.' },
    'OA 02': { eje: 'Producción (Oral y Escrita)', categoria: 'Complementario', descripcion: 'Producir textos orales y escritos breves y claros en contextos relacionados con sus intereses e inquietudes, con el fin de expresar una postura personal crítica que respeta otras posturas.' },
    'OA 03': { eje: 'Comprensión y Producción Integrada', categoria: 'Basal', descripcion: 'Utilizar su conocimiento del inglés en la comprensión y producción de textos orales y escritos breves y claros, con el fin de construir una postura personal crítica en contextos relacionados con sus intereses e inquietudes.' },
    'OA 04': { eje: 'Interacción e Identidad Intercultural', categoria: 'Basal', descripcion: 'Producir y comprender con fluidez textos orales y escritos breves y claros en situaciones comunicativas que involucren otras visiones de mundo y la propia, con el fin de interactuar y tomar conciencia de su propia identidad.' }
}, [
    [1, 'Unit 1: My skills and achievements contribute to the society itself', [
        ['OA 01', [
            'Extraen información central en entrevistas, perfiles profesionales y charlas breves sobre el aporte juvenil y laboral en distintas culturas.',
            'Comprenden ideas principales en relatos orales y escritos acerca de habilidades, logros personales y servicio comunitario en otros países.',
            'Identifican cómo distintas culturas valoran las competencias juveniles y el trabajo colaborativo en textos breves.'
        ]],
        ['OA 03', [
            'Aplican vocabulario laboral, tiempos perfectos y registro formal al analizar anuncios y redactar un CV o carta de presentación breve.',
            'Integran comprensión y producción oral o escrita para argumentar críticamente cómo sus talentos aportan a la sociedad.',
            'Utilizan estructuras gramaticales y conectores del inglés con claridad al responder a contextos vocacionales y laborales.'
        ]],
        ['OA 04', [
            'Interactúan con fluidez en simulaciones de entrevistas y diálogos sobre fortalezas personales, vocación e identidad.',
            'Comprenden y producen textos breves claros en intercambios sobre proyectos juveniles comparando visiones de mundo.',
            'Toman conciencia de su identidad personal y cultural al dialogar sobre metas y aportes comunitarios en inglés.'
        ]]
    ]],
    [2, 'Unit 2: My reflections on global issues', [
        ['OA 01', [
            'Comprenden ideas centrales y enfoques culturales diversos en artículos y podcasts sobre problemáticas globales y ciudadanas.',
            'Identifican información medular en textos orales y escritos que abordan desigualdad, migración y medioambiente en el mundo.',
            'Reconocen maneras diversas en que otras sociedades enfrentan problemáticas contemporáneas de interés juvenil.'
        ]],
        ['OA 02', [
            'Producen columnas de opinión e intervenciones orales breves expresando una postura crítica respetuosa frente a desafíos globales.',
            'Redactan mensajes breves y claros fundamentando su punto de vista personal ante problemas ciudadanos con respeto por otras opiniones.',
            'Exponen oralmente reflexiones críticas sobre inquietudes globales demostrando apertura hacia posturas divergentes.'
        ]],
        ['OA 03', [
            'Utilizan conectores argumentativos, verbos modales y condicionales para fundamentar posturas sobre sustentabilidad y derechos.',
            'Integran información comprendida de fuentes orales y escritas para construir argumentos propios claros en inglés.',
            'Demuestran dominio léxico y gramatical al producir textos breves críticos sobre problemáticas sociales globales.'
        ]],
        ['OA 04', [
            'Contrastan en discusiones grupales visiones de otras culturas con su propia perspectiva local y juvenil.',
            'Interactúan con fluidez en mesas redondas o foros escritos sobre temas globales reconociendo su propia identidad cultural.',
            'Comprenden y responden con claridad a interlocutores de contextos diversos en torno a desafíos compartidos.'
        ]]
    ]],
    [3, 'Unit 3: The importance of the evolution of languages', [
        ['OA 01', [
            'Comprenden textos orales y escritos sobre la evolución de las lenguas, variedades del inglés, neologismos y comunicación intercultural.',
            'Extraen información central en charlas y artículos sobre cómo otras culturas preservan e innovan sus idiomas.',
            'Reconocen ideas principales en fuentes sobre el contacto lingüístico y los cambios comunicativos actuales.'
        ]],
        ['OA 03', [
            'Analizan y emplean recursos léxicos, registros formales/informales y préstamos lingüísticos para construir textos breves y claros.',
            'Integran su conocimiento morfológico y sintáctico del inglés al comprender y redactar reflexiones sobre la evolución del lenguaje.',
            'Construyen una postura crítica fundamentada sobre el uso contemporáneo de las lenguas en textos orales y escritos.'
        ]],
        ['OA 04', [
            'Dialogan fluidamente valorando cómo la lengua materna y el aprendizaje del inglés enriquecen su identidad cultural.',
            'Comprenden y producen intercambios orales y escritos sobre variedades lingüísticas respetando diversas visiones de mundo.',
            'Reflexionan en interacción sobre el vínculo entre idioma, territorio e identidad propia y ajena.'
        ]]
    ]],
    [4, 'Unit 4: English as a means to understand new trends', [
        ['OA 01', [
            'Identifican información central en reseñas, videos y reportajes sobre nuevas tendencias científicas, artísticas, saludables y digitales.',
            'Comprenden perspectivas de distintas culturas respecto a fenómenos juveniles emergentes en fuentes orales y escritas.',
            'Extraen ideas principales en textos relacionados con innovación, cultura digital y bienestar contemporáneo.'
        ]],
        ['OA 02', [
            'Exponen oralmente y por escrito una postura crítica breve y fundamentada sobre tendencias juveniles y tecnológicas contemporáneas.',
            'Producen reseñas o comentarios claros evaluando nuevas tendencias con respeto hacia preferencias culturales diversas.',
            'Expresan opiniones personales argumentadas sobre el impacto de modas y hábitos digitales en su entorno.'
        ]],
        ['OA 03', [
            'Integran estructuras gramaticales y léxico especializado del año en proyectos multimodales de análisis crítico.',
            'Sintetizan información leída y escuchada sobre tendencias actuales para producir textos orales y escritos coherentes.',
            'Utilizan conectores discursivos y tiempos verbales apropiados al construir argumentos críticos en inglés.'
        ]],
        ['OA 04', [
            'Interactúan con fluidez en foros o presentaciones colaborativas contrastando tendencias globales con su realidad local.',
            'Comprenden y producen textos comunicativos claros sobre tendencias juveniles evidenciando conciencia de su identidad.',
            'Dialogan respetuosamente con pares comparando cómo se viven los fenómenos globales en distintas culturas.'
        ]]
    ]]
]);

// --- IV° MEDIO (FG-INGL-4M — Decreto 193/2019: 4 OAs oficiales diferenciados de III° Medio) ---
registrarPlan('IV° MEDIO', ING, {
    'OA 01': { eje: 'Comprensión (Oral y Escrita)', categoria: 'Basal', descripcion: 'Comprender información relevante para un propósito específico en textos orales y escritos en contextos relacionados con sus intereses e inquietudes, con el fin de conocer las maneras en que otras culturas abordan dichos contextos.' },
    'OA 02': { eje: 'Producción (Oral y Escrita)', categoria: 'Complementario', descripcion: 'Producir textos orales y escritos claros en contextos relacionados con sus intereses e inquietudes, con el fin de expresar una postura personal crítica que respeta otras posturas.' },
    'OA 03': { eje: 'Comprensión y Producción Integrada', categoria: 'Basal', descripcion: 'Utilizar su conocimiento del inglés en la comprensión y producción de textos orales y escritos claros, con el fin de construir una postura personal crítica en contextos relacionados con sus intereses e inquietudes.' },
    'OA 04': { eje: 'Interacción e Identidad Intercultural', categoria: 'Basal', descripcion: 'Producir y comprender con fluidez textos orales y escritos claros en situaciones comunicativas que involucren otras visiones de mundo y la propia, con el fin de interactuar y tomar conciencia de su propia identidad.' }
}, [
    [1, 'Unit 1: Youth rights and responsibilities in today\'s globalized world', [
        ['OA 01', [
            'Seleccionan información relevante con un propósito específico en artículos, discursos y charlas sobre derechos, deberes juveniles y medios globales.',
            'Comprenden argumentos y evidencia específica en textos orales y escritos sobre cómo otras culturas abordan los derechos juveniles.',
            'Identifican datos clave para analizar la participación ciudadana y el rol de los medios en contextos globales.'
        ]],
        ['OA 02', [
            'Producen ensayos breves y exposiciones claras defendiendo una postura ética y respetuosa sobre participación juvenil.',
            'Redactan textos argumentativos claros expresando su posición crítica sobre derechos y deberes en sociedades globalizadas.',
            'Exponen oralmente opiniones fundamentadas sobre responsabilidad cívica valorando perspectivas distintas a la propia.'
        ]],
        ['OA 04', [
            'Interactúan con fluidez en debates sobre responsabilidades ciudadanas contrastando marcos culturales diversos con el propio.',
            'Comprenden y producen intercambios orales y escritos claros sobre ciudadanía juvenil fortaleciendo su identidad ética.',
            'Dialogan con apertura intercultural acerca de cómo los jóvenes ejercen sus derechos en distintos contextos.'
        ]]
    ]],
    [2, 'Unit 2: Discoveries, creations and ethical challenges', [
        ['OA 01', [
            'Localizan y evalúan información específica en textos de divulgación científica, cultural y tecnológica de distintas partes del mundo.',
            'Comprenden información relevante para un propósito determinado en documentales y artículos sobre dilemas éticos de la ciencia.',
            'Analizan cómo diversas sociedades regulan e interpretan descubrimientos e innovaciones artísticas o tecnológicas.'
        ]],
        ['OA 02', [
            'Expresan oralmente y por escrito juicios críticos claros sobre implicancias éticas de descubrimientos e innovaciones.',
            'Producen textos claros y respetuosos planteando posturas personales frente a límites éticos de la creación científica.',
            'Argumentan en exposiciones breves beneficios y riesgos de avances tecnológicos respetando posturas contrapuestas.'
        ]],
        ['OA 03', [
            'Aplican estructuras complejas (voz pasiva, condicionales mixtos/tercer condicional, discurso indirecto) para argumentar con precisión.',
            'Integran fuentes orales y escritas sobre innovación científica para elaborar textos claros con postura crítica propia.',
            'Utilizan léxico especializado y conectores de alto nivel en la comprensión y producción sobre desafíos éticos.'
        ]]
    ]],
    [3, 'Unit 3: Keeping up with technology and digital citizenship', [
        ['OA 01', [
            'Extraen información relevante para resolver tareas de investigación en podcasts, paneles y artículos sobre transformación digital e IA.',
            'Comprenden criterios y prácticas de ciudadanía digital en distintas culturas a partir de textos orales y escritos.',
            'Identifican información específica sobre privacidad, desinformación y convivencia digital con un propósito definido.'
        ]],
        ['OA 03', [
            'Construyen informes críticos y presentaciones claras empleando vocabulario académico/tecnológico y cohesión discursiva.',
            'Movilizan su conocimiento integral del inglés para analizar fuentes digitales y redactar posturas críticas fundamentadas.',
            'Demuestran precisión gramatical y discursiva al combinar comprensión y producción sobre desafíos de la era digital.'
        ]],
        ['OA 04', [
            'Comprenden y producen interacciones fluidas analizando cómo la cultura digital impacta las relaciones humanas y la identidad.',
            'Debaten con fluidez sobre hábitos digitales comparando prácticas tecnológicas globales con su propia experiencia cultural.',
            'Interactúan en entornos orales y escritos claros reflexionando sobre su identidad como ciudadanos digitales.'
        ]]
    ]],
    [4, 'Unit 4: Life projects, higher education and global citizenship', [
        ['OA 01', [
            'Analizan información específica en portales académicos, becas internacionales y testimonios vocacionales de diversas culturas.',
            'Comprenden información relevante para tomar decisiones en textos orales y escritos sobre educación superior y oficios.',
            'Exploran cómo jóvenes de otros países proyectan su inserción laboral, académica y ciudadana.'
        ]],
        ['OA 02', [
            'Redactan cartas de motivación (personal statements) y ensayos de opinión claros proyectando su trayectoria post-escolar.',
            'Expresan oralmente y por escrito una postura personal crítica sobre metas vocacionales y ciudadanía global respetando otras visiones.',
            'Producen presentaciones claras sobre proyectos de vida integrando argumentos éticos y personales.'
        ]],
        ['OA 03', [
            'Integran con autonomía su dominio léxico, gramatical y pragmático del inglés para fundamentar decisiones de proyecto de vida.',
            'Comprenden requisitos y orientaciones vocacionales en inglés para producir postulaciones y argumentos críticos claros.',
            'Articulan estructuras complejas y registro apropiado al sintetizar fuentes sobre futuro académico y laboral.'
        ]],
        ['OA 04', [
            'Sostienen entrevistas, foros y presentaciones finales con fluidez, conciencia intercultural y afirmación de su propia identidad.',
            'Comprenden y producen interacciones claras sobre ciudadanía global valorando el diálogo entre diversas cosmovisiones.',
            'Reflexionan en conversación fluida sobre cómo su proyecto de vida dialoga con su identidad local y el mundo.'
        ]]
    ]]
]);

module.exports = oas;
