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
        ['OA 01', ['Comprenden ideas generales y detalles explícitos en entrevistas laborales simuladas y testimonios sobre oficios y profesiones.']],
        ['OA 02', ['Reconocen vocabulario del mundo laboral, conectores (so, also, maybe) y distinción fonética /tʃ/ vs /ʃ/ en audios.']],
        ['OA 06', ['Preparan y sostienen un juego de rol de entrevista de trabajo usando expresiones frecuentes (chunks) y autocorrección.']],
        ['OA 08', ['Expresan habilidades, cualidades personales y experiencias laborales o escolares previas en diálogos y exposiciones.']],
        ['OA 09', ['Identifican ideas centrales en avisos de empleo, perfiles ocupacionales y artículos sobre trabajo juvenil.']],
        ['OA 10', ['Extraen propósito, requisitos específicos y palabras derivadas con sufijos (-er, -or, -ist) en ofertas laborales y catálogos.']],
        ['OA 14', ['Redactan y editan un correo formal de postulación y un perfil breve siguiendo los pasos del proceso de escritura.']],
        ['OA 16', ['Aplican conectores, vocabulario ocupacional y estructuras descriptivas precisas en textos funcionales del ámbito laboral.']]
    ]],
    [2, 'Unit 2: Education and lifelong learning (Study habits, school challenges, learning styles and technology)', [
        ['OA 01', ['Comprenden exposiciones breves y conversaciones sobre experiencias escolares, estilos de aprendizaje y educación en el mundo.']],
        ['OA 03', ['Identifican problema-solución y detalles asociados a hablantes en podcasts educativos.']],
        ['OA 04', ['Aplican predicciones, escucha focalizada y toma de notas guiada durante audiciones académicas.']],
        ['OA 07', ['Debaten grupalmente sobre desafíos de aprendizaje expresando acuerdo o desacuerdo (I agree/disagree, in my opinion).']],
        ['OA 08', ['Describen acciones que comenzaron en el pasado y continúan en el presente utilizando present perfect (for/since).']],
        ['OA 10', ['Analizan artículos, gráficos y páginas web sobre tecnología educativa identificando relaciones de contraste y problema-solución.']],
        ['OA 12', ['Aplican skimming, scanning y organizadores gráficos para sintetizar textos informativos sobre educación.']],
        ['OA 15', ['Escriben un artículo de opinión breve sobre hábitos de estudio empleando puntuación y ortografía consistentes.']],
        ['OA 16', ['Usan present perfect (how long, for, since) y adverbios de frecuencia/grado en textos escritos sobre su trayectoria escolar.']]
    ]],
    [3, 'Unit 3: The Arts (Music, visual arts, literature, cinema, cultural expressions and reviews)', [
        ['OA 01', ['Comprenden reseñas audiovisuales, canciones y biografías orales de artistas de diversas disciplinas.']],
        ['OA 05', ['Presentan oralmente con apoyo multimodal una obra artística o musical cuidando coherencia, pronunciación y entonación.']],
        ['OA 07', ['Reaccionan oralmente a canciones, cuentos o muestras artísticas estableciendo conexiones culturales y personales.']],
        ['OA 08', ['Describen procesos artísticos y obras utilizando voz pasiva en presente (is painted, is composed, is made of).']],
        ['OA 09', ['Comprenden biografías de creadores y reseñas culturales en formato digital e impreso.']],
        ['OA 11', ['Identifican tema, personajes, ambiente y trama en cuentos breves adaptados, poemas, letras de canciones y cómics.']],
        ['OA 13', ['Crean una reseña ilustrada o historia multimodal atractiva inspirada en una expresión artística o literaria.']],
        ['OA 14', ['Escriben y revisan una biografía o reseña artística apoyándose en diccionarios en línea y criterios de edición.']],
        ['OA 16', ['Emplean voz pasiva simple, palabras compuestas y adjetivos descriptivos al escribir sobre obras de arte.']]
    ]],
    [4, 'Unit 4: Traditions and festivities (Celebrations around the world, heritage, myths and cultural identity)', [
        ['OA 01', ['Comprenden relatos, documentales breves y anécdotas sobre festividades, mitos y tradiciones de Chile y otras culturas.']],
        ['OA 03', ['Distinguen contrastes culturales e ideas relevantes en relatos orales sobre patrimonio y costumbres.']],
        ['OA 05', ['Exponen creativamente con recursos digitales una tradición local o mundial ante el curso.']],
        ['OA 08', ['Contrastan costumbres del pasado y del presente utilizando used to y conectores (until, so, then).']],
        ['OA 09', ['Comprenden artículos y crónicas sobre patrimonio cultural y celebraciones alrededor del mundo.']],
        ['OA 11', ['Analizan leyendas y relatos tradicionales breves en inglés identificando conflicto, desenlace y vocabulario clave.']],
        ['OA 12', ['Infieren vocabulario cultural por contexto y resumen leyendas mediante esquemas de poslectura.']],
        ['OA 14', ['Elaboran y publican un folleto cultural o entrada de diario (journal) aplicando revisión y edición colaborativa.']],
        ['OA 16', ['Integran used to, present perfect y conectores variados al narrar tradiciones familiares y comunitarias por escrito.']]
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
        ['OA 01', ['Comprenden ideas centrales y posturas en noticieros, entrevistas y reportajes audiovisuales sobre globalización.']],
        ['OA 02', ['Identifican conectores correlativos (either...or, neither...nor) y expresiones idiomáticas frecuentes en debates orales.']],
        ['OA 07', ['Discuten grupalmente ventajas y desafíos de la globalización conectando con su realidad local y cultural.']],
        ['OA 08', ['Expresan opiniones, acuerdos y procesos continuos recientes (present perfect continuous) en conversaciones sobre comunicación global.']],
        ['OA 09', ['Analizan artículos digitales e infografías sobre diversidad cultural, medios globales e interconexión.']],
        ['OA 10', ['Distinguen hechos de opiniones y relaciones causa-efecto en columnas y reportajes sobre fenómenos globales.']],
        ['OA 14', ['Planifican, redactan y editan un artículo breve o correo formal sobre intercambio intercultural.']],
        ['OA 16', ['Aplican present perfect continuous y conectores de contraste/resultado (though, as a result) en textos escritos.']]
    ]],
    [2, 'Unit 2: Technology and its effects (Inventions, digital footprint, artificial intelligence and daily life impact)', [
        ['OA 01', ['Comprenden documentales breves y charlas explicativas sobre innovaciones tecnológicas y huella digital.']],
        ['OA 03', ['Identifican relaciones de condición y causa-efecto en audios sobre uso responsable de tecnologías.']],
        ['OA 04', ['Toman apuntes estructurados y confirman hipótesis al escuchar exposiciones sobre ciencia y tecnología.']],
        ['OA 06', ['Exponen con fluidez usando paráfrasis, conectores y apoyo visual sobre el impacto de un avance tecnológico.']],
        ['OA 08', ['Plantean escenarios hipotéticos y recomendaciones de seguridad digital usando second conditional y unless.']],
        ['OA 10', ['Comprenden manuales, reseñas tecnológicas y artículos identificando vocabulario técnico, prefijos y sufijos.']],
        ['OA 12', ['Infieren términos tecnológicos por contexto y sintetizan textos expositivos mediante mapas conceptuales.']],
        ['OA 15', ['Redactan un texto argumentativo evaluando pros y contras de las tecnologías digitales con conectores variados.']],
        ['OA 16', ['Escriben oraciones condicionales (second conditional, unless, as soon as) y voz pasiva para describir inventos.']]
    ]],
    [3, 'Unit 3: Outstanding people (Leaders, scientists, artists, role models, biographies and human rights)', [
        ['OA 01', ['Comprenden discursos breves, biografías orales y entrevistas sobre figuras históricas y contemporáneas destacadas.']],
        ['OA 05', ['Realizan una presentación multimodal sobre el legado de un líder científico, social o artístico con pronunciación clara.']],
        ['OA 07', ['Reflexionan oralmente sobre liderazgo, ética y derechos humanos a partir de testimonios leídos o escuchados.']],
        ['OA 08', ['Reportan citas y declaraciones de personajes destacados utilizando reported speech y cláusulas relativas (who, whose, which).']],
        ['OA 09', ['Leen comprensivamente biografías, discursos emblemáticos y relatos históricos en inglés.']],
        ['OA 11', ['Interpretan poemas, canciones o extractos narrativos vinculados a superación humana, identidad y justicia social.']],
        ['OA 14', ['Escriben, revisan y publican una biografía estructurada cronológicamente usando herramientas digitales.']],
        ['OA 16', ['Integran past perfect, voz pasiva en pasado y reported speech al redactar reseñas biográficas.']]
    ]],
    [4, 'Unit 4: Sustainable development (Renewable energies, environmental protection, eco-friendly actions and future)', [
        ['OA 01', ['Comprenden reportajes y paneles sobre cambio climático, energías limpias y proyectos juveniles sustentables.']],
        ['OA 03', ['Reconocen actitudes de los hablantes, propósito persuasivo y argumentos clave en campañas ambientales.']],
        ['OA 05', ['Presentan oralmente una propuesta escolar de desarrollo sustentable apoyada en recursos multimodales persuasivos.']],
        ['OA 08', ['Debaten soluciones ambientales expresando hipótesis, condiciones, cantidades/porcentajes y conectores causales.']],
        ['OA 10', ['Evalúan gráficos, reportes ambientales y páginas web distinguiendo evidencia científica de opinión.']],
        ['OA 12', ['Resumen y evalúan críticamente textos sobre crisis climática aplicando estrategias autónomas de poslectura.']],
        ['OA 13', ['Diseñan una campaña o infografía multimodal persuasiva en inglés para promover acciones sustentables en su comunidad.']],
        ['OA 14', ['Redactan un informe breve o carta formal con propuestas ecológicas aplicando edición rigurosa.']],
        ['OA 16', ['Demuestran dominio integrado de condicionales, conectores (as a result, unless, neither...nor) y estructuras del nivel.']]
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
        ['OA 01', ['Extraen información central en entrevistas, perfiles profesionales y charlas breves sobre el aporte juvenil y laboral en distintas culturas.']],
        ['OA 03', ['Aplican vocabulario laboral, tiempos perfectos y registro formal al analizar anuncios y redactar un CV o carta de presentación breve.']],
        ['OA 04', ['Interactúan con fluidez en simulaciones de entrevistas y diálogos sobre fortalezas personales, vocación e identidad.']]
    ]],
    [2, 'Unit 2: My reflections on global issues', [
        ['OA 01', ['Comprenden ideas centrales y enfoques culturales diversos en artículos y podcasts sobre problemáticas globales y ciudadanas.']],
        ['OA 02', ['Producen columnas de opinión e intervenciones orales breves expresando una postura crítica respetuosa frente a desafíos globales.']],
        ['OA 03', ['Utilizan conectores argumentativos, verbos modales y condicionales para fundamentar posturas sobre sustentabilidad y derechos.']],
        ['OA 04', ['Contrastan en discusiones grupales visiones de otras culturas con su propia perspectiva local y juvenil.']]
    ]],
    [3, 'Unit 3: The importance of the evolution of languages', [
        ['OA 01', ['Comprenden textos orales y escritos sobre la evolución de las lenguas, variedades del inglés, neologismos y comunicación intercultural.']],
        ['OA 03', ['Analizan y emplean recursos léxicos, registros formales/informales y préstamos lingüísticos para construir textos breves y claros.']],
        ['OA 04', ['Dialogan fluidamente valorando cómo la lengua materna y el aprendizaje del inglés enriquecen su identidad cultural.']]
    ]],
    [4, 'Unit 4: English as a means to understand new trends', [
        ['OA 01', ['Identifican información central en reseñas, videos y reportajes sobre nuevas tendencias científicas, artísticas, saludables y digitales.']],
        ['OA 02', ['Exponen oralmente y por escrito una postura crítica breve y fundamentada sobre tendencias juveniles y tecnológicas contemporáneas.']],
        ['OA 03', ['Integran estructuras gramaticales y léxico especializado del año en proyectos multimodales de análisis crítico.']],
        ['OA 04', ['Interactúan con fluidez en foros o presentaciones colaborativas contrastando tendencias globales con su realidad local.']]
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
        ['OA 01', ['Seleccionan información relevante con un propósito específico en artículos, discursos y charlas sobre derechos, deberes juveniles y medios globales.']],
        ['OA 02', ['Producen ensayos breves y exposiciones claras defendiendo una postura ética y respetuosa sobre participación juvenil.']],
        ['OA 04', ['Interactúan con fluidez en debates sobre responsabilidades ciudadanas contrastando marcos culturales diversos con el propio.']]
    ]],
    [2, 'Unit 2: Discoveries, creations and ethical challenges', [
        ['OA 01', ['Localizan y evalúan información específica en textos de divulgación científica, cultural y tecnológica de distintas partes del mundo.']],
        ['OA 02', ['Expresan oralmente y por escrito juicios críticos claros sobre implicancias éticas de descubrimientos e innovaciones.']],
        ['OA 03', ['Aplican estructuras complejas (voz pasiva, condicionales mixtos/tercer condicional, discurso indirecto) para argumentar con precisión.']]
    ]],
    [3, 'Unit 3: Keeping up with technology and digital citizenship', [
        ['OA 01', ['Extraen información relevante para resolver tareas de investigación en podcasts, paneles y artículos sobre transformación digital e IA.']],
        ['OA 03', ['Construyen informes críticos y presentaciones claras empleando vocabulario académico/tecnológico y cohesión discursiva.']],
        ['OA 04', ['Comprenden y producen interacciones fluidas analizando cómo la cultura digital impacta las relaciones humanas y la identidad.']]
    ]],
    [4, 'Unit 4: Life projects, higher education and global citizenship', [
        ['OA 01', ['Analizan información específica en portales académicos, becas internacionales y testimonios vocacionales de diversas culturas.']],
        ['OA 02', ['Redactan cartas de motivación (personal statements) y ensayos de opinión claros proyectando su trayectoria post-escolar.']],
        ['OA 03', ['Integran con autonomía su dominio léxico, gramatical y pragmático del inglés para fundamentar decisiones de proyecto de vida.']],
        ['OA 04', ['Sostienen entrevistas, foros y presentaciones finales con fluidez, conciencia intercultural y afirmación de su propia identidad.']]
    ]]
]);

module.exports = oas;
