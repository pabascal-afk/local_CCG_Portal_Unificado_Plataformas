/**
 * Catálogo Curricular Oficial MINEDUC — Idioma Extranjero: Inglés (5° a 8° Básico)
 * - 5° y 6° Básico: 16 OAs oficiales por nivel (OA 01 a OA 16 — Decreto 439/2012)
 *   Ejes: Comprensión Auditiva (OA 01-04), Comprensión de Lectura (OA 05-09),
 *         Expresión Oral (OA 10-13), Expresión Escrita (OA 14-16).
 * - 7° y 8° Básico: 16 OAs oficiales por nivel (OA 01 a OA 16 — Decreto 614/2013)
 *   Ejes: Comprensión Auditiva (OA 01-04), Expresión Oral (OA 05-08),
 *         Comprensión de Lectura (OA 09-12), Expresión Escrita (OA 13-16).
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
const EJE_CL = 'Comprensión de Lectura';
const EJE_EO = 'Expresión Oral';
const EJE_EE = 'Expresión Escrita';

// --- 5° BÁSICO (EN05: 16 OAs oficiales — Decreto 439/2012) ---
registrarPlan('5° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Escuchar y demostrar comprensión de información explícita en textos adaptados y auténticos simples, tanto no literarios (textos expositivos, diálogos) como literarios (rimas, canciones, cuentos), que estén enunciados en forma clara, tengan repetición de palabras y apoyo visual y gestual, y estén relacionados con las funciones del año y con los siguientes temas: temas de la vida cotidiana (la escuela, la casa, la familia, la ropa, la comida, el clima); temas del contexto inmediato de los estudiantes; temas de otras asignaturas y de actualidad e interés global.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar en los textos escuchados: tema e ideas generales; información específica asociada a personas, lugares y tiempo; palabras, familias de palabras, expresiones de uso frecuente y vocabulario temático; sonidos y repetición de sonidos para comenzar a familiarizarse con los sonidos del inglés.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Escuchar textos orales en diversos formatos audiovisuales, usando las siguientes estrategias para apoyar la comprensión: hacer predicciones basándose en conocimientos previos; usar claves contextuales (tema, hablantes, lugar, tiempo, imágenes); visualizar diferentes aspectos del texto; usar apoyo visual.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Reaccionar a los textos escuchados, expresando preferencias o haciendo conexiones con experiencias personales, en forma oral, escrita o por medio de ilustraciones.' },
    'OA 05': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Leer y demostrar comprensión de textos adaptados y auténticos simples no literarios, que contengan palabras de uso frecuente, familias de palabras, repetición de palabras y frases, estén acompañados de abundante apoyo visual y estén relacionados con los temas y las siguientes funciones del año: saludar y despedirse; solicitar y entregar información personal y de temas familiares; agradecer, disculparse y pedir permiso; seguir y dar instrucciones; describir personas, objetos y su posición, lugares, acciones cotidianas y clima; expresar gustos, preferencias, cantidades y posesiones.' },
    'OA 06': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer comprensivamente textos no literarios, como notas, postales, invitaciones, tarjetas de saludo, menús, recetas, diálogos, instrucciones o emails, identificando: propósito del texto; ideas generales; información explícita; palabras clave, expresiones de uso común asociadas a las funciones del nivel y vocabulario temático.' },
    'OA 07': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer comprensivamente textos literarios adaptados y auténticos simples, como rimas, canciones y cuentos, que contengan palabras de uso frecuente, familias de palabras y repetición de frases, y estén acompañados de abundante apoyo visual, identificando: tema general del texto; personajes, lugares y tiempo; secuencia de eventos (beginning, middle, end); vocabulario temático y expresiones de uso común.' },
    'OA 08': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Reaccionar a los textos leídos, expresando preferencias o haciendo conexiones con experiencias personales, en forma oral, escrita o por medio de ilustraciones.' },
    'OA 09': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Usar las siguientes estrategias para apoyar la comprensión de los textos leídos, tanto en formato digital como impreso: prelectura (hacer predicciones basándose en conocimientos previos y elementos visuales); lectura (usar organizadores como títulos, subtítulos, ilustraciones e imágenes); poslectura (organizar información en diagramas, releer).' },
    'OA 10': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reproducir y producir monólogos, canciones, rimas y diálogos para comenzar a identificar y familiarizarse con los sonidos propios del idioma.' },
    'OA 11': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Expresarse oralmente, ya sea en diálogos, presentaciones o actividades grupales, con apoyo de lenguaje visual y/o digital, en torno a los temas del año.' },
    'OA 12': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Participar en diálogos con pares y profesores al realizar las siguientes funciones: saludar y despedirse; dar instrucciones; agradecer, disculparse y pedir permiso; describir acciones cotidianas; identificar y describir objetos, personas y lugares en su apariencia; expresar gustos, preferencias, cantidades y posesiones; solicitar y dar información sobre temas cotidianos.' },
    'OA 13': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Demostrar conocimiento y uso del vocabulario aprendido: vocabulario temático de uso cotidiano; palabras de uso frecuente; expresiones de uso común asociadas a las funciones del nivel (por ejemplo: Excuse me, How old...?, It\'s time to go).' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Completar y escribir, de acuerdo a un modelo y con apoyo de lenguaje visual, textos no literarios (como postales, minilibros, listas de compras) y textos literarios (como rimas, tiras cómicas) con el propósito de compartir información en torno a los temas del año.' },
    'OA 15': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir para realizar las siguientes funciones: describir acciones cotidianas; expresar gustos y preferencias; identificar y describir objetos, personas y lugares; expresar cantidades y posesiones; agregar información (conectores and, or); solicitar y dar información.' },
    'OA 16': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Utilizar los pasos del proceso de escritura (organización de ideas, escritura, corrección y publicación), recurriendo a herramientas como diccionario en línea y procesador de texto para escribir oraciones simples y párrafos breves de acuerdo a un modelo y con la ayuda del docente.' }
}, [
    [1, 'Unit 1: My world (Personal information, school life, family and daily routines)', [
        ['OA 01', [
            'Comprenden información explícita en diálogos y presentaciones breves sobre familia, escuela y rutinas.',
            'Identifican datos personales básicos (nombre, edad, gustos) al escuchar conversaciones adaptadas de presentación.',
            'Reconocen información explícita en canciones y relatos breves vinculados a la vida escolar cotidiana.'
        ]],
        ['OA 02', [
            'Identifican nombres, edades, parentescos y vocabulario escolar frecuente en grabaciones claras.',
            'Distinguen el tema general y expresiones frecuentes de saludo y despedida en textos orales de aula.',
            'Reconocen repetición de sonidos del inglés en palabras familiares de la rutina diaria y la escuela.'
        ]],
        ['OA 05', [
            'Leen correos simples y perfiles personales identificando información personal, posesiones y rutinas.',
            'Comprenden textos breves ilustrados que describen integrantes familiares y actividades escolares habituales.',
            'Reconocen en textos no literarios simples expresiones de permiso, agradecimiento y cortesía en el entorno escolar.'
        ]],
        ['OA 10', [
            'Reproducen diálogos de presentación y rimas practicando sonidos propios del inglés.',
            'Reproducen monólogos breves sobre su rutina diaria imitando ritmo y pronunciación del modelo.',
            'Cantan canciones simples sobre la familia y la escuela diferenciando sonidos característicos del inglés.'
        ]],
        ['OA 12', [
            'Participan en diálogos para saludar, presentarse, pedir permiso y describir su familia y escuela.',
            'Formulan preguntas y respuestas breves para solicitar información personal y preferencias de sus pares.',
            'Describen oralmente acciones cotidianas de su jornada escolar y posesiones usando vocabulario de la unidad.'
        ]],
        ['OA 14', [
            'Completan y escriben un perfil personal o correo electrónico breve siguiendo un modelo visual.',
            'Elaboran un minilibro ilustrado sobre su familia y rutina escolar a partir de una pauta guiada.',
            'Completan tarjetas de presentación personal compartiendo edad, gustos y asignaturas escolares.'
        ]]
    ]],
    [2, 'Unit 2: The place where I live (My house, neighborhood, town and object locations)', [
        ['OA 01', [
            'Demuestran comprensión de descripciones orales simples de casas, habitaciones y barrios.',
            'Identifican información explícita sobre ubicación de objetos en el hogar al escuchar diálogos claros.',
            'Comprenden textos expositivos breves sobre distintos tipos de viviendas con apoyo audiovisual.'
        ]],
        ['OA 03', [
            'Usan imágenes y claves contextuales para predecir y comprender audios sobre lugares del vecindario.',
            'Formulan predicciones sobre qué parte de la casa se describe basándose en conocimientos previos antes de escuchar.',
            'Visualizan la distribución de muebles y espacios descritos en un audio guiándose por apoyo visual.'
        ]],
        ['OA 06', [
            'Leen notas, postales e instrucciones simples identificando propósito y ubicación de lugares (there is/there are).',
            'Extraen información explícita sobre habitaciones, muebles y servicios del barrio en correos o diálogos escritos.',
            'Reconocen palabras clave y expresiones de uso común para ubicar objetos en descripciones breves de viviendas.'
        ]],
        ['OA 09', [
            'Organizan información de textos descriptivos sobre viviendas mediante diagramas simples de poslectura.',
            'Anticipan el contenido de una lectura sobre barrios utilizando títulos, subtítulos e ilustraciones previas.',
            'Releen párrafos breves sobre casas del mundo para verificar detalles específicos de ubicación.'
        ]],
        ['OA 11', [
            'Presentan oralmente con apoyo visual o digital las partes de su casa o lugares de su barrio.',
            'Participan en actividades grupales describiendo un mapa ilustrado de su vecindario frente a sus compañeros.',
            'Dialogan en parejas sobre su habitación preferida apoyándose en fotografías o dibujos.'
        ]],
        ['OA 15', [
            'Escriben descripciones breves de su habitación o barrio usando there is/there are, preposiciones y conector and.',
            'Redactan oraciones simples solicitando y entregando información sobre lugares cercanos a su casa.',
            'Describen por escrito objetos de su hogar indicando cantidades y pertenencia con conectores básicos.'
        ]]
    ]],
    [3, 'Unit 3: What we eat (Food, drinks, recipes, quantities and healthy preferences)', [
        ['OA 01', [
            'Comprenden diálogos sobre comidas, listas de compras y recetas sencillas con apoyo audiovisual.',
            'Identifican información explícita sobre bebidas y colaciones saludables en textos expositivos breves.',
            'Siguen instrucciones orales claras sobre pasos iniciales para preparar un plato sencillo.'
        ]],
        ['OA 04', [
            'Expresan oralmente o mediante ilustraciones sus preferencias alimentarias al reaccionar a un audio.',
            'Establecen conexiones entre las comidas escuchadas y los alimentos que consumen en familia por escrito.',
            'Comparten qué receta o bebida mencionada en un diálogo audiovisual les gustaría probar.'
        ]],
        ['OA 06', [
            'Leen menús, recetas y listas de compras identificando ingredientes, cantidades y pasos básicos.',
            'Identifican el propósito comunicativo e ideas generales en notas o invitaciones a almuerzos escolares.',
            'Reconocen vocabulario temático de alimentos y expresiones frecuentes de pedido en diálogos escritos.'
        ]],
        ['OA 08', [
            'Conectan lecturas sobre alimentación saludable en distintas culturas con sus propios hábitos diarios.',
            'Expresan por escrito u oralmente sus comidas preferidas a partir de menús leídos en clase.',
            'Ilustran una colación equilibrada reaccionando a los textos informativos sobre nutrición leídos.'
        ]],
        ['OA 12', [
            'Interactúan en juegos de rol expresando gustos (I like/don\'t like), cantidades y solicitudes corteses.',
            'Dan instrucciones orales breves de una receta sencilla colaborando con pares en clase.',
            'Solicitan y entregan información sobre los ingredientes de su almuerzo usando vocabulario alimentario del nivel.'
        ]],
        ['OA 14', [
            'Escriben una receta ilustrada simple o lista de compras siguiendo un modelo dado.',
            'Completan una tira cómica o diálogo breve sobre compras de alimentos con apoyo visual.',
            'Elaboran un menú diario saludable en formato de tarjeta o folleto breve siguiendo un modelo.'
        ]],
        ['OA 16', [
            'Organizan, redactan y corrigen con diccionario en línea un párrafo breve sobre sus comidas del día.',
            'Planifican mediante lluvia de ideas el vocabulario de alimentos antes de redactar una receta breve.',
            'Revisan y publican sus textos sobre hábitos alimentarios utilizando procesador de texto con guía docente.'
        ]]
    ]],
    [4, 'Unit 4: What\'s the weather like? (Weather, seasons, seasonal clothes and holidays)', [
        ['OA 02', [
            'Reconocen vocabulario del clima, estaciones y vestimenta asociada en reportes y canciones.',
            'Identifican información específica sobre lugar y época del año en relatos orales sobre vacaciones.',
            'Distinguen ideas generales y sonidos característicos del inglés en pronósticos breves del tiempo.'
        ]],
        ['OA 05', [
            'Comprenden textos breves que describen clima, vestimenta estacional y actividades de vacaciones.',
            'Leen textos no literarios simples con apoyo visual identificando prendas adecuadas para días fríos o calurosos.',
            'Extraen información explícita sobre gustos y actividades vacacionales según la estación del año.'
        ]],
        ['OA 07', [
            'Leen cuentos breves y tiras cómicas identificando personajes, ambiente y secuencia (beginning, middle, end).',
            'Reconocen el tema general y expresiones frecuentes en poemas o rimas ilustradas sobre las estaciones.',
            'Identifican el lugar y momento del año en que transcurre un relato literario breve ambientado en vacaciones.'
        ]],
        ['OA 11', [
            'Exponen brevemente sobre el clima y vestimenta típica de una zona de Chile con apoyo digital.',
            'Participan en diálogos guiados comentando qué ropa llevan en sus vacaciones según el pronóstico del tiempo.',
            'Presentan en grupo un panel ilustrado sobre las cuatro estaciones empleando lenguaje visual.'
        ]],
        ['OA 13', [
            'Utilizan activamente vocabulario temático sobre clima, estaciones y vestimenta junto con expresiones frecuentes del nivel en interacciones orales.',
            'Emplean palabras de uso frecuente y expresiones como It\'s sunny o put on your coat en diálogos de aula.',
            'Demuestran dominio oral del léxico estacional al responder preguntas rápidas sobre vestimenta y tiempo atmosférico.'
        ]],
        ['OA 15', [
            'Describen por escrito el clima y la ropa adecuada uniendo ideas con and y or.',
            'Escriben oraciones breves expresando preferencias sobre estaciones del año y actividades de descanso.',
            'Redactan mensajes simples solicitando y entregando información sobre el pronóstico del tiempo de un destino.'
        ]],
        ['OA 16', [
            'Revisan y publican su postal aplicando pasos del proceso de escritura con apoyo docente.',
            'Organizan ideas previas y redactan un borrador sobre sus vacaciones usando diccionario en línea.',
            'Corrigen ortografía básica de vocabulario climático en un procesador de texto antes de la versión final.'
        ]]
    ]]
]);

// --- 6° BÁSICO (EN06: 16 OAs oficiales — Decreto 439/2012) ---
registrarPlan('6° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Escuchar y demostrar comprensión de información explícita en textos adaptados y auténticos simples, tanto no literarios (textos expositivos, diálogos) como literarios (rimas, poemas, canciones, cuentos), enunciados en forma clara, con apoyo visual y gestual, relacionados con las funciones del año y los temas de comida y salud, lugares de la ciudad y ocupaciones, mundo natural, viajes y medios de transporte.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar en los textos escuchados: tema e ideas generales; información específica asociada a personas, lugares, tiempo y acciones; palabras, familias de palabras, expresiones de uso frecuente y vocabulario temático; sonidos y diferenciación de sonidos propios del inglés (como ch/sh y b/v) que pueden interferir con la comunicación.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Escuchar textos orales en diversos formatos audiovisuales, usando estrategias para apoyar la comprensión: hacer predicciones basándose en conocimientos previos; usar claves contextuales (tema, hablantes, lugar, tiempo, imágenes); focalizar la atención en palabras clave; visualizar aspectos del texto.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Reaccionar a los textos escuchados, expresando opiniones y preferencias o haciendo conexiones con experiencias personales, en forma oral, escrita o por medio de ilustraciones.' },
    'OA 05': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Leer y demostrar comprensión de textos adaptados y auténticos simples no literarios, que contengan palabras de uso frecuente, familias de palabras y repetición de frases, acompañados de apoyo visual y relacionados con los temas y funciones del año: expresar habilidad e inhabilidad (can/can\'t); dar indicaciones de ubicación; describir estados de salud y obligaciones (have to); referirse a acciones cotidianas, en progreso y pasadas (was/were, pasado simple básico); contrastar ideas.' },
    'OA 06': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer comprensivamente textos no literarios, como notas, postales, invitaciones, folletos turísticos, diálogos, instrucciones, emails o artículos informativos breves, identificando propósito del texto, ideas generales, información explícita y vocabulario temático.' },
    'OA 07': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer comprensivamente textos literarios adaptados y auténticos simples, como rimas, poemas, tiras cómicas y cuentos, identificando tema general, personajes y sus acciones, entorno (tiempo y lugar) y secuencia narrativa (beginning, middle, end).' },
    'OA 08': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Reaccionar a los textos leídos, expresando preferencias y opiniones simples o estableciendo conexiones con experiencias personales en forma oral, escrita o visual.' },
    'OA 09': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Usar estrategias para apoyar la comprensión de textos leídos en formato digital e impreso: prelectura (predicciones), lectura (identificar elementos organizacionales, lectura rápida de datos específicos y cognados) y poslectura (organizadores gráficos y relectura).' },
    'OA 10': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reproducir y producir monólogos, canciones, rimas, poemas y diálogos para identificar y practicar sonidos propios del idioma (como ch/sh y b/v) y patrones básicos de entonación.' },
    'OA 11': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Expresarse oralmente en diálogos, presentaciones breves o actividades grupales con apoyo visual y/o digital en torno a salud, ciudad, naturaleza y viajes.' },
    'OA 12': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Participar en diálogos con pares y profesores al realizar las funciones del año: expresar habilidad e inhabilidad; describir ubicación y dar indicaciones de dirección; expresar obligación y necesidad (have to); describir estados de salud; formular preguntas (Who, What, Where, How much/many); y relatar experiencias pasadas simples.' },
    'OA 13': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Demostrar conocimiento y uso del vocabulario aprendido: vocabulario temático; palabras de uso frecuente; expresiones de uso común asociadas a las funciones del nivel (por ejemplo: have lunch, catch a cold, that\'s cool).' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir, de acuerdo a un modelo y con apoyo visual, textos no literarios (emails, postales de viaje, folletos, afiches, agendas) y literarios (rimas, tiras cómicas) con el propósito de compartir información sobre los temas del año.' },
    'OA 15': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir para realizar las funciones del nivel: describir estados y obligaciones, dar indicaciones de ubicación, describir hábitats y animales, relatar hechos pasados simples y contrastar información usando conectores básicos (and, but, because).' },
    'OA 16': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Utilizar los pasos del proceso de escritura (organización de ideas, borrador, corrección y publicación), recurriendo a diccionario en línea y procesador de textos, aplicando mayúscula en el pronombre I, nombres propios y puntuación final e interrogativa.' }
}, [
    [1, 'Unit 1: Food and health (Healthy lifestyle, sports, common illnesses and advice/obligation)', [
        ['OA 01', [
            'Comprenden diálogos breves sobre bienestar, síntomas comunes, deportes y recomendaciones saludables.',
            'Identifican información explícita en textos expositivos orales sobre alimentación equilibrada y cuidado físico.',
            'Siguen canciones o relatos audiovisuales simples relacionados con hábitos deportivos y prevención de malestares.'
        ]],
        ['OA 02', [
            'Distinguen información específica y pares fonéticos ch/sh y b/v en audios del ámbito de la salud.',
            'Identifican tema, ideas generales y expresiones frecuentes de dolencias y cuidados en conversaciones.',
            'Reconocen familias de palabras y vocabulario temático sobre deportes y nutrición en grabaciones claras.'
        ]],
        ['OA 05', [
            'Leen folletos y correos breves reconociendo expresiones de habilidad (can/can\'t) y obligación (have to).',
            'Comprenden textos no literarios simples que describen síntomas frecuentes, rutinas deportivas y acciones en curso.',
            'Identifican ideas contrastadas sobre hábitos saludables y sedentarios en artículos adaptados con apoyo visual.'
        ]],
        ['OA 10', [
            'Practican diálogos sobre hábitos saludables cuidando pronunciación de sonidos /tʃ/, /ʃ/, /b/ y /v/.',
            'Reproducen monólogos breves o cantos rítmicos sobre deportes respetando patrones básicos de entonación.',
            'Articulan con claridad palabras de salud y alimentación que contrastan los pares ch/sh y b/v en lectura oral.'
        ]],
        ['OA 12', [
            'Interactúan expresando estados físicos, habilidades deportivas y recomendaciones simples.',
            'Expresan obligaciones y necesidades cotidianas de autocuidado (have to) en diálogos con pares y docentes.',
            'Formulan y responden preguntas con Who, What y How much/many sobre rutinas de ejercicio y alimentación.'
        ]],
        ['OA 14', [
            'Escriben un afiche o correo con consejos de vida activa y alimentación saludable según modelo.',
            'Elaboran una agenda semanal de actividad física y colaciones saludables con apoyo visual.',
            'Redactan una tira cómica breve sobre una consulta de salud siguiendo una pauta modelo.'
        ]]
    ]],
    [2, 'Unit 2: Around town (Places in the city, occupations, directions and traffic rules)', [
        ['OA 01', [
            'Comprenden indicaciones de ubicación, ocupaciones y normas viales básicas en diálogos y anuncios.',
            'Identifican información explícita sobre servicios públicos y roles de trabajadores comunitarios en audios simples.',
            'Siguen descripciones orales claras de recorridos urbanos apoyadas en gestos e imágenes.'
        ]],
        ['OA 03', [
            'Utilizan mapas e ilustraciones como apoyo contextual para seguir rutas escuchadas.',
            'Formulan predicciones sobre el destino de un diálogo urbano activando conocimientos previos de la ciudad.',
            'Focalizan la atención en palabras clave de dirección y oficios al escuchar mensajes en formato audiovisual.'
        ]],
        ['OA 06', [
            'Leen guías urbanas, avisos e instrucciones identificando propósito y detalles de ubicación.',
            'Comprenden notas, invitaciones y artículos informativos breves sobre profesiones y lugares de la ciudad.',
            'Extraen ideas generales y vocabulario de seguridad vial en textos no literarios cotidianos.'
        ]],
        ['OA 09', [
            'Localizan datos específicos (horarios, calles, servicios) usando lectura focalizada y organizadores.',
            'Reconocen cognados y elementos organizacionales en mapas o folletos impresos y digitales durante la lectura.',
            'Anticipan el propósito de un aviso comunitario observando títulos e íconos en la etapa de prelectura.'
        ]],
        ['OA 12', [
            'Solicitan y dan indicaciones para llegar a lugares de la ciudad formulando preguntas con Where y How.',
            'Describen oralmente obligaciones viales básicas (have to) y roles de oficios locales en diálogos guiados.',
            'Expresan habilidades asociadas a distintas ocupaciones comunitarias interactuando con sus pares.'
        ]],
        ['OA 15', [
            'Redactan indicaciones breves y descripciones de oficios de su ciudad empleando and, but y because.',
            'Escriben oraciones simples indicando dónde están ubicados servicios públicos respecto a otros puntos de referencia.',
            'Describen por escrito normas básicas de tránsito o necesidades comunitarias usando conectores del nivel.'
        ]]
    ]],
    [3, 'Unit 3: The natural world (Animals, habitats, geographical features and environmental care)', [
        ['OA 02', [
            'Identifican características de hábitats, animales y accidentes geográficos en minidocumentales.',
            'Reconocen información específica asociada a lugares naturales y acciones de conservación en textos orales.',
            'Distinguen vocabulario temático ambiental y sonidos propios del inglés en relatos o exposiciones breves.'
        ]],
        ['OA 04', [
            'Expresan opiniones simples y conexiones sobre protección de fauna tras escuchar un reportaje adaptado.',
            'Comparten preferencias sobre paisajes y ecosistemas mencionados en un audio mediante dibujos o frases cortas.',
            'Relacionan problemas ambientales escuchados con acciones cotidianas de cuidado del entorno en su escuela.'
        ]],
        ['OA 05', [
            'Comprenden artículos breves sobre biodiversidad y cuidado ambiental en Chile y el mundo.',
            'Identifican expresiones de habilidad animal, obligaciones ecológicas y contraste de ideas en textos no literarios.',
            'Reconocen familias de palabras y datos explícitos sobre relieve y clima en fichas informativas ilustradas.'
        ]],
        ['OA 07', [
            'Leen cuentos breves y poemas sobre la naturaleza identificando personajes, ambiente y trama.',
            'Determinan el tema general y la secuencia narrativa (beginning, middle, end) en relatos literarios ambientales.',
            'Identifican acciones de los personajes frente al entorno natural en tiras cómicas o cuentos adaptados.'
        ]],
        ['OA 11', [
            'Realizan una presentación oral breve con apoyo digital sobre un ecosistema o especie en peligro.',
            'Participan en actividades grupales describiendo accidentes geográficos y fauna de Chile con apoyo visual.',
            'Dialogan brevemente sobre acciones escolares para proteger el medioambiente usando láminas.'
        ]],
        ['OA 13', [
            'Emplean vocabulario temático sobre animales, hábitats y entorno natural junto a expresiones frecuentes del nivel al exponer y dialogar.',
            'Utilizan palabras de uso frecuente y frases hechas del nivel para valorar el entorno natural en intercambios orales.',
            'Incorporan nombres precisos de ecosistemas y especies en sus respuestas orales durante actividades de clase.'
        ]],
        ['OA 16', [
            'Planifican, escriben y corrigen un párrafo descriptivo cuidando ortografía, mayúsculas y puntuación.',
            'Aplican mayúscula en el pronombre I, nombres propios de lugares geográficos y signos de interrogación/exclamación.',
            'Revisan y editan sus borradores sobre cuidado ambiental apoyándose en diccionario en línea y procesador de textos.'
        ]]
    ]],
    [4, 'Unit 4: Let\'s travel! (Means of transport, holidays, past experiences and travel brochures)', [
        ['OA 01', [
            'Comprenden relatos orales y diálogos sobre viajes, medios de transporte y vacaciones pasadas.',
            'Identifican información explícita sobre destinos turísticos y actividades realizadas en exposiciones breves.',
            'Siguen canciones o poemas orales sobre medios de transporte y aventuras de viaje con apoyo gestual.'
        ]],
        ['OA 06', [
            'Leen postales de viaje, itinerarios y folletos turísticos extrayendo ideas generales y datos explícitos.',
            'Identifican el propósito comunicativo y vocabulario de transporte en emails y notas breves sobre vacaciones.',
            'Extraen información sobre lugares visitados y medios de transporte en diálogos escritos adaptados.'
        ]],
        ['OA 08', [
            'Comparten preferencias de destinos y conectan lecturas de viajes con experiencias familiares.',
            'Expresan opiniones simples sobre los medios de transporte o lugares descritos en un folleto leído.',
            'Elaboran una breve respuesta escrita o visual relacionando un relato de vacaciones con su propio entorno.'
        ]],
        ['OA 11', [
            'Exponen oralmente un recuerdo de paseo o viaje utilizando apoyo fotográfico o digital.',
            'Participan en diálogos breves en grupo comparando medios de transporte para viajar usando apoyo visual.',
            'Presentan brevemente los atractivos de un destino turístico nacional apoyándose en un afiche.'
        ]],
        ['OA 12', [
            'Relatan experiencias pasadas simples usando was/were y verbos frecuentes en pasado en conversaciones guiadas.',
            'Formulan preguntas en pasado o sobre cantidades y precios de pasajes (How much/many, Where) en diálogos.',
            'Expresan preferencias y obligaciones al planificar un paseo escolar durante interacciones de clase.'
        ]],
        ['OA 14', [
            'Escriben una postal o correo contando actividades realizadas en un viaje de acuerdo a un modelo.',
            'Elaboran un folleto turístico o itinerario breve con apoyo visual siguiendo una estructura modelo.',
            'Redactan una rima o tira cómica sencilla sobre un viaje inolvidable a partir de un ejemplo dado.'
        ]],
        ['OA 15', [
            'Narran por escrito hechos pasados simples conectando ideas con and, but y because.',
            'Describen por escrito estados de ánimo y medios de transporte empleados durante vacaciones anteriores.',
            'Contrastan actividades planeadas y realizadas en un paseo utilizando conectores básicos.'
        ]],
        ['OA 16', [
            'Editan y publican un folleto turístico grupal usando procesador de textos y diccionario digital.',
            'Organizan ideas de viaje en un esquema previo y redactan un borrador cuidando puntuación final.',
            'Corrigen mayúsculas en nombres de ciudades, países y el pronombre I antes de publicar su relato de viaje.'
        ]]
    ]]
]);

// --- 7° BÁSICO (EN07: 16 OAs oficiales — Decreto 614/2013) ---
registrarPlan('7° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos orales adaptados y auténticos simples, literarios y no literarios, en diversos formatos audiovisuales (exposiciones orales, conversaciones, descripciones, instrucciones, procedimientos, narraciones, rimas, canciones), acerca de temas variados (sentimientos, hábitos saludables, deportes y tiempo libre, medioambiente) y que contienen las funciones del año.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar palabras y frases clave, expresiones de uso frecuente, vocabulario temático, conectores (first, second, next, finally, or, because, before, after, too, when, while), sonidos /z/ y /s/, sonido inicial /h/ y sonidos /g/ y /dʒ/ en textos orales en diversos formatos o al participar en interacciones cotidianas.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar en los textos escuchados: tema e ideas generales; información específica y detalles relevantes asociados a personas y sus acciones, lugares, tiempo, hablantes y situaciones; pasos en instrucciones y procedimientos; secuencia de eventos; diferencia entre hecho y opinión y relaciones de causa-efecto.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar y usar estrategias para apoyar la comprensión de los textos escuchados: hacer predicciones; escuchar con un propósito; usar conocimientos previos; focalizar la atención en palabras o expresiones clave; utilizar apoyos visuales y gestuales; preguntar para clarificar información; confirmar predicciones y resumir ideas con apoyo.' },
    'OA 05': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Presentar información en forma oral, usando recursos multimodales que refuercen el mensaje en forma creativa acerca de temas variados, demostrando conocimiento del contenido, coherencia, vocabulario del nivel y pronunciación apropiada de sonidos /z/-/s/, /h/ inicial y /g/-/dʒ/.' },
    'OA 06': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Participar en interacciones y exposiciones recurriendo a estrategias para expresarse con claridad: practicar previamente, predecir vocabulario y chunks, usar gestos, parafrasear, activar conectores y autocorregirse con apoyo.' },
    'OA 07': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reaccionar a textos leídos o escuchados por medio de exposiciones orales o en conversaciones grupales haciendo conexiones con otras asignaturas y experiencias propias, expresando opiniones o sentimientos y generando preguntas simples.' },
    'OA 08': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en conversaciones, discusiones y exposiciones por medio de las siguientes funciones: expresar sentimientos, actitudes y opiniones; describir hábitos, frecuencia y cantidades (much, many, a lot of, some, any); expresar obligación, prohibición y consejo (must, mustn\'t, should); relatar eventos pasados (past simple y past continuous con when/while); unir ideas con conectores del nivel.' },
    'OA 09': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos simples, en formato impreso o digital, acerca de temas variados de interés juvenil, de otras asignaturas y de actualidad global que contienen las funciones del año.' },
    'OA 10': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de textos no literarios (descripciones, artículos, procedimientos, avisos, emails, diálogos, páginas web, biografías, gráficos) al identificar propósito, ideas generales, detalles específicos, secuencia de pasos, distinción hecho-opinión, causa-efecto, vocabulario temático y conectores (first, next, finally, because, before, after, when, while).' },
    'OA 11': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos literarios (canciones, poemas, tiras cómicas y cuentos breves y simples) al identificar tema, personajes y sus acciones, entorno (tiempo, lugar) y trama (inicio, desarrollo, final).' },
    'OA 12': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Identificar y usar estrategias para apoyar la comprensión de los textos leídos: prelectura (propósito, predicciones), lectura (lectura rápida y lectura focalizada, inferencias contextuales, elementos organizacionales) y poslectura (organizadores gráficos, releer, recontar con apoyo).' },
    'OA 13': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir historias e información relevante, usando recursos multimodales que refuercen el mensaje en forma creativa en textos variados acerca de temas como: experiencias personales, contenidos interdisciplinarios, problemas globales, cultura de otros países y textos leídos.' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir una variedad de textos breves, como cuentos, correos electrónicos, folletos, rimas, descripciones, biografías, instrucciones y artículos, utilizando los pasos del proceso de escritura (organizar ideas, redactar, revisar, editar, publicar) con apoyo de procesador de textos y diccionario en línea.' },
    'OA 15': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir para informar, expresar opiniones y narrar, usando vocabulario y estructuras aprendidas, conectores de secuencia y causa, ortografía correcta de palabras frecuentes y puntuación apropiada.' },
    'OA 16': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las funciones del año: expresar cantidades y cuantificadores; describir emociones, opiniones y frecuencia; dar consejos y expresar obligaciones (should, must); narrar eventos pasados (past simple / past continuous con when y while); y conectar ideas con first, next, finally, because, before, after, too.' }
}, [
    [1, 'Unit 1: Feelings and opinions (Emotions, personal opinions, youth life and friendship)', [
        ['OA 01', [
            'Comprenden conversaciones y testimonios juveniles sobre emociones, amistad y vida escolar.',
            'Identifican ideas generales e información explícita en canciones y relatos breves sobre experiencias personales.',
            'Siguen descripciones orales claras de situaciones cotidianas que provocan distintos estados de ánimo.'
        ]],
        ['OA 02', [
            'Identifican adjetivos de emociones, conectores (because, too) y distinción /s/-/z/ y /h/ inicial en audios.',
            'Reconocen frases clave y expresiones de uso frecuente sobre amistad y opiniones en interacciones de aula.',
            'Distinguen vocabulario temático sobre sentimientos y conectores temporales o causales al escuchar diálogos.'
        ]],
        ['OA 07', [
            'Conversan en grupos expresando opiniones y empatía frente a situaciones juveniles leídas o escuchadas.',
            'Realizan exposiciones breves conectando vivencias de amistad escuchadas o leídas con su propia experiencia escolar.',
            'Formulan preguntas simples a sus compañeros para profundizar en emociones o puntos de vista compartidos.'
        ]],
        ['OA 08', [
            'Expresan estados de ánimo, preferencias e intensidad en diálogos cotidianos.',
            'Justifican oralmente sentimientos y actitudes frente a la vida juvenil uniendo ideas con because y too.',
            'Ofrecen consejos simples (should / shouldn\'t) a un par frente a un problema cotidiano de amistad.'
        ]],
        ['OA 09', [
            'Comprenden entradas de blog, mensajes y artículos breves sobre bienestar socioemocional juvenil.',
            'Identifican ideas generales y detalles explícitos en textos digitales o impresos sobre relaciones entre pares.',
            'Reconocen expresiones frecuentes y funciones comunicativas asociadas a emociones en textos juveniles.'
        ]],
        ['OA 14', [
            'Escriben y editan un correo o entrada de diario expresando experiencias y opiniones personales.',
            'Organizan ideas previas y redactan un borrador sobre una vivencia de amistad usando diccionario en línea.',
            'Revisan y publican sus textos breves sobre bienestar emocional en procesador de textos según pauta.'
        ]],
        ['OA 16', [
            'Aplican conectores causales (because), adjetivos en -ed/-ing y presente simple en sus escritos.',
            'Expresan por escrito opiniones personales y consejos simples (should) frente a situaciones juveniles.',
            'Emplean conectores de secuencia y adición (first, next, too) con precisión al relatar sus sentimientos.'
        ]]
    ]],
    [2, 'Unit 2: Healthy habits (Nutrition, physical activity, quantity expressions and advice)', [
        ['OA 01', [
            'Comprenden exposiciones e instrucciones orales sobre nutrición, deporte y rutinas saludables.',
            'Identifican ideas generales e información explícita en conversaciones sobre hábitos alimentarios juveniles.',
            'Siguen procedimientos audiovisuales breves para mantener una vida activa y prevenir enfermedades.'
        ]],
        ['OA 03', [
            'Identifican pasos de procedimientos, hechos vs. opiniones y relaciones causa-efecto en cápsulas de salud.',
            'Reconocen el tema general y detalles específicos asociados a hábitos, lugares y frecuencia en audios.',
            'Distinguen la secuencia de eventos o instrucciones en relatos orales sobre preparación de comidas saludables.'
        ]],
        ['OA 06', [
            'Exponen recomendaciones de vida saludable preparando vocabulario clave y apoyo visual.',
            'Emplean gestos, conectores y paráfrasis para sostener diálogos claros sobre alimentación y ejercicio.',
            'Se autocorrijen durante interacciones guiadas y registran errores frecuentes tras exponer consejos de salud.'
        ]],
        ['OA 08', [
            'Expresan cantidades (how much/many, a lot of, some, any) y dan consejos con should/shouldn\'t.',
            'Describen oralmente hábitos cotidianos de nutrición y actividad física indicando frecuencia.',
            'Expresan obligaciones y prohibiciones básicas para el cuidado físico (must / mustn\'t) en conversaciones.'
        ]],
        ['OA 10', [
            'Analizan infografías nutricionales, recetas y artículos identificando propósito, secuencia y cuantificadores.',
            'Distinguen entre hechos verificables y opiniones en textos no literarios sobre dietas y ejercicio.',
            'Identifican relaciones de causa-efecto y conectores (first, next, finally, because) en procedimientos de salud.'
        ]],
        ['OA 12', [
            'Organizan información de textos sobre salud en tablas comparativas de poslectura.',
            'Formulan predicciones y leen con un propósito definido artículos nutricionales en la etapa de prelectura.',
            'Aplican lectura rápida y focalizada para localizar recomendaciones clave y deducir vocabulario por contexto.'
        ]],
        ['OA 14', [
            'Elaboran un folleto informativo de hábitos saludables siguiendo los pasos del proceso de escritura.',
            'Redactan instrucciones o recetas nutritivas breves integrando revisión y edición con herramientas digitales.',
            'Publican una guía de vida saludable tras corregir errores léxicos y estructurales con apoyo docente.'
        ]],
        ['OA 16', [
            'Escriben recomendaciones y procedimientos usando first, next, finally, cuantificadores y should/must.',
            'Describen por escrito la frecuencia de sus hábitos alimentarios y deportivos con estructuras del nivel.',
            'Utilizan correctamente much, many, a lot of, some y any al redactar listas y menús equilibrados.'
        ]]
    ]],
    [3, 'Unit 3: Sports and free time activities (Sports, equipment, past events and biographies)', [
        ['OA 01', [
            'Comprenden relatos deportivos, entrevistas y biografías orales breves de deportistas destacados.',
            'Identifican ideas generales y detalles explícitos en diálogos sobre equipamiento deportivo y pasatiempos.',
            'Siguen narraciones orales breves sobre eventos deportivos ocurridos en el pasado.'
        ]],
        ['OA 04', [
            'Aplican predicciones y toma de apuntes clave al escuchar crónicas deportivas.',
            'Escuchan con un propósito específico y focalizan expresiones clave sobre fechas y logros en biografías orales.',
            'Confirman sus predicciones y resumen ideas principales de una entrevista deportiva apoyándose en claves visuales.'
        ]],
        ['OA 05', [
            'Presentan oralmente con apoyo multimodal la biografía de un deportista cuidando sonidos /g/ y /dʒ/.',
            'Exponen con coherencia sobre su deporte o pasatiempo favorito integrando vocabulario de equipamiento del nivel.',
            'Articulan adecuadamente los sonidos /z/-/s/ y /h/ inicial junto con /g/-/dʒ/ al presentar relatos deportivos.'
        ]],
        ['OA 08', [
            'Relatan anécdotas y hazañas deportivas pasadas combinando past simple y past continuous (when/while).',
            'Describen oralmente la frecuencia con que practican deportes y actividades de tiempo libre en diálogos.',
            'Unen ideas sobre eventos deportivos pasados utilizando conectores temporales (before, after, when, while).'
        ]],
        ['OA 10', [
            'Extraen líneas de tiempo, detalles biográficos y conectores temporales (before, after, when, while) en artículos.',
            'Identifican el propósito comunicativo y las ideas generales en biografías, avisos de clubes y reseñas deportivas.',
            'Reconocen vocabulario temático sobre deportes, equipamiento y competencia en textos no literarios.'
        ]],
        ['OA 11', [
            'Comprenden cuentos breves e historietas sobre trabajo en equipo y superación identificando trama y personajes.',
            'Reconocen el tema, el tiempo y el lugar en canciones o poemas breves vinculados al deporte y la recreación.',
            'Identifican inicio, desarrollo y final en narraciones literarias simples sobre logros deportivos.'
        ]],
        ['OA 15', [
            'Narran por escrito una experiencia deportiva o biografía breve cuidando ortografía y puntuación.',
            'Escriben para informar sobre un torneo o actividad recreativa empleando conectores de secuencia y causa.',
            'Redactan párrafos descriptivos sobre su pasatiempo favorito con vocabulario y estructuras del nivel.'
        ]],
        ['OA 16', [
            'Emplean correctamente verbos regulares e irregulares en pasado simple y pasado continuo en sus narraciones.',
            'Conectan acciones simultáneas o secuenciales en relatos deportivos escritos mediante when, while, before y after.',
            'Indican frecuencia y opiniones sobre actividades recreativas utilizando estructuras lingüísticas del nivel.'
        ]]
    ]],
    [4, 'Unit 4: Green issues (Environment, recycling, climate change and volunteer work)', [
        ['OA 01', [
            'Comprenden campañas audiovisuales y reportajes simples sobre reciclaje, biodiversidad y voluntariado ambiental.',
            'Identifican ideas generales e información explícita en exposiciones y conversaciones sobre cambio climático.',
            'Siguen instrucciones orales claras para participar en acciones ecológicas o proyectos escolares.'
        ]],
        ['OA 03', [
            'Identifican causas y consecuencias ambientales en exposiciones orales y noticias breves.',
            'Distinguen hechos científicos de opiniones personales al escuchar cápsulas sobre cuidado del planeta.',
            'Reconocen detalles específicos asociados a lugares, acciones de voluntariado y soluciones ecológicas en audios.'
        ]],
        ['OA 05', [
            'Exponen en equipo una propuesta ecológica escolar utilizando recursos digitales creativos.',
            'Presentan información coherente sobre problemas ambientales actuales empleando vocabulario temático del nivel.',
            'Pronuncian con claridad sonidos propios del inglés (/z/-/s/, /h/ inicial, /g/-/dʒ/) durante exposiciones ambientales.'
        ]],
        ['OA 08', [
            'Expresan obligaciones y prohibiciones ambientales (must / mustn\'t) en discusiones de aula.',
            'Formulan consejos ecológicos (should / shouldn\'t) y opiniones fundamentadas sobre reciclaje en conversaciones.',
            'Relatan oralmente experiencias pasadas de voluntariado o cuidado del entorno conectando ideas con because y so.'
        ]],
        ['OA 09', [
            'Comprenden páginas web, afiches y reportajes breves sobre cambio climático y acción juvenil.',
            'Identifican ideas generales y datos explícitos en textos impresos o digitales sobre iniciativas de reciclaje.',
            'Reconocen funciones comunicativas de obligación, consejo y causa-efecto en lecturas ambientales adaptadas.'
        ]],
        ['OA 12', [
            'Infieren vocabulario ambiental por contexto y resumen soluciones ecológicas en esquemas.',
            'Aplican lectura rápida (skimming) y focalizada (scanning) en sitios web ecológicos para localizar datos clave.',
            'Utilizan títulos, subtítulos e infografías para anticipar y verificar información de textos medioambientales.'
        ]],
        ['OA 13', [
            'Escriben una infografía o relato multimodal creativo sobre iniciativas ambientales y problemas globales.',
            'Integran imágenes, gráficos y textos breves para difundir acciones de voluntariado ecológico en su comunidad.',
            'Elaboran una historia breve con apoyo visual sobre la protección de ecosistemas locales y globales.'
        ]],
        ['OA 14', [
            'Redactan, revisan y publican un artículo o campaña escolar sobre cuidado del medioambiente.',
            'Planifican ideas clave y escriben borradores de afiches o correos ecológicos con apoyo de diccionario en línea.',
            'Editan la versión final de su propuesta ambiental en procesador de textos atendiendo a la pauta dada.'
        ]],
        ['OA 16', [
            'Integran must/mustn\'t, should y conectores de causa y secuencia en propuestas ambientales escritas.',
            'Expresan por escrito cantidades de residuos o recursos (a lot of, some, any) en diagnósticos ecológicos breves.',
            'Conectan pasos de campañas de reciclaje mediante first, next, finally, before y after.'
        ]]
    ]]
]);

// --- 8° BÁSICO (EN08: 16 OAs oficiales — Decreto 614/2013) ---
registrarPlan('8° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos orales adaptados y auténticos simples, literarios y no literarios, en diversos formatos audiovisuales (exposiciones, conversaciones, entrevistas, instrucciones, noticias, narraciones, canciones), acerca de tecnologías de la información, países y culturas, viajes y desafíos del futuro, que contienen las funciones del año.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar palabras y frases clave, expresiones de uso frecuente, vocabulario temático, conectores (then, also, so, until y los del año anterior), sonidos interdentales /ð/ y /θ/, sonidos iniciales /w/ y /r/, y sonidos finales de verbos regulares en pasado (/d/, /t/, /ɪd/) en textos orales o interacciones de clase.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar en los textos escuchados: propósito del texto, tema e ideas generales; información específica y detalles relevantes asociados a personas, opiniones, lugares, tiempo y situaciones; secuencia de eventos, diferencia entre hecho y opinión, y relaciones de causa-efecto y condición.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Identificar y usar estrategias para apoyar la comprensión de los textos escuchados: hacer predicciones, escuchar con un propósito, activar conocimientos previos, focalizar expresiones clave, confirmar hipótesis y resumir ideas principales con apoyo.' },
    'OA 05': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Presentar información en forma oral usando recursos multimodales creativos acerca de tecnologías, diversidad cultural, turismo y futuro, demostrando coherencia, uso apropiado del vocabulario del nivel y pronunciación clara de sonidos /ð/-/θ/, /w/-/r/ y terminaciones -ed.' },
    'OA 06': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Participar en interacciones y exposiciones aplicando estrategias para expresarse con claridad y fluidez: organizar ideas y apoyo visual antes de hablar; usar paráfrasis, sinónimos, conectores y autocorrección al hablar; y revisar errores frecuentes después de hablar.' },
    'OA 07': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reaccionar a textos leídos o escuchados mediante exposiciones o discusiones grupales estableciendo conexiones interculturales e interdisciplinarias, evaluando información y expresando puntos de vista fundamentados.' },
    'OA 08': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en conversaciones, discusiones y exposiciones por medio de las funciones del año: expresar preferencias (love, enjoy, don\'t mind, would like); comparar personas, lugares y objetos (comparatives y superlatives); expresar planes futuros e intenciones (be going to) y predicciones (will/won\'t); expresar condiciones reales (first conditional); y unir ideas con then, also, so, until.' },
    'OA 09': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de ideas generales e información explícita en textos adaptados y auténticos simples, impresos o digitales, acerca de TIC, culturas del mundo, itinerarios de viaje, energías limpias y futuro.' },
    'OA 10': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Demostrar comprensión de textos no literarios (artículos de revista, páginas web, blogs, folletos turísticos, catálogos, biografías, gráficos, reseñas, noticias) al identificar propósito, ideas generales, detalles, hecho vs. opinión, relaciones de comparación, consecuencia y condición, vocabulario temático y conectores (so, also, then, until).' },
    'OA 11': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos literarios (canciones, poemas, tiras cómicas, cuentos breves y relatos tradicionales) identificando tema, caracterización de personajes, ambiente sociocultural, trama y conflicto.' },
    'OA 12': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Identificar y usar estrategias de lectura en fases de prelectura (propósito, predicciones), lectura (lectura rápida, lectura focalizada, inferencia contextual) y poslectura (organizadores gráficos, síntesis y confirmación de predicciones).' },
    'OA 13': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir historias e información relevante, usando diversos recursos multimodales en forma atractiva y novedosa para reforzar el mensaje en textos variados acerca de temas como: experiencias personales, contenidos interdisciplinarios, problemas globales, cultura de otros países y textos leídos.' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir una variedad de textos breves (correos electrónicos, entradas de blog, folletos turísticos, itinerarios, reseñas, artículos y cuentos breves) utilizando los pasos del proceso de escritura (planificar, redactar, revisar, editar, publicar) con apoyo de procesador de textos y diccionario en línea.' },
    'OA 15': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir para informar, comparar, expresar opiniones y narrar, empleando vocabulario variado del nivel, conectores (and then, so, until, also), ortografía consistente y puntuación adecuada.' },
    'OA 16': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Demostrar conocimiento y uso del lenguaje en sus textos escritos por medio de las funciones del año: expresar gustos y preferencias (enjoy/love/hate + -ing, would like); realizar comparaciones y superlativos; describir planes e itinerarios futuros (be going to), predicciones (will) y condiciones (first conditional: If..., will...); y conectar ideas con so, also, then, until.' }
}, [
    [1, 'Unit 1: Information and communication technologies (Apps, digital media, preferences and habits)', [
        ['OA 01', [
            'Comprenden conversaciones, tutoriales breves y encuestas orales sobre aplicaciones, redes y cultura digital.',
            'Identifican ideas generales y detalles explícitos en noticias o entrevistas audiovisuales sobre uso juvenil de TIC.',
            'Siguen instrucciones orales simples en presentaciones sobre seguridad y herramientas digitales.'
        ]],
        ['OA 02', [
            'Reconocen vocabulario tecnológico, conectores (so, also) y sonidos /w/, /r/, /ð/ y /θ/ en textos orales.',
            'Identifican expresiones frecuentes y frases clave sobre hábitos digitales en conversaciones de aula.',
            'Distinguen terminaciones -ed de verbos regulares (/d/, /t/, /ɪd/) y conectores (then, until) al escuchar audios.'
        ]],
        ['OA 06', [
            'Participan en diálogos sobre usos positivos de las TIC empleando paráfrasis, conectores y autocorrección.',
            'Organizan ideas y apoyo visual antes de exponer brevemente sobre sus aplicaciones digitales preferidas.',
            'Registran y corrigen errores frecuentes tras participar en intercambios orales sobre hábitos tecnológicos.'
        ]],
        ['OA 08', [
            'Expresan preferencias y frecuencia de uso tecnológico (enjoy/love/don\'t mind + -ing, would like).',
            'Comparan oralmente funcionalidades de aplicaciones o dispositivos digitales y unen ideas con then, also y so.',
            'Expresan planes inmediatos para crear o utilizar recursos digitales en sus estudios usando be going to.'
        ]],
        ['OA 09', [
            'Comprenden blogs, reseñas de aplicaciones e infografías sobre ciudadanía digital juvenil.',
            'Identifican ideas generales e información explícita en textos impresos y digitales sobre redes sociales y TIC.',
            'Reconocen funciones de preferencia y comparación en artículos adaptados sobre cultura digital.'
        ]],
        ['OA 14', [
            'Planifican, escriben y editan una reseña de una aplicación o herramienta digital educativa.',
            'Elaboran un correo electrónico o entrada de blog sobre hábitos digitales siguiendo las etapas de escritura.',
            'Publican versiones corregidas de sus textos sobre TIC utilizando diccionario en línea y procesador de textos.'
        ]],
        ['OA 16', [
            'Utilizan verbos de preferencia, pronombres posesivos y conectores (so, also) con precisión escrita.',
            'Redactan preferencias y deseos de uso tecnológico aplicando enjoy/love/hate + -ing y would like.',
            'Integran conectores (then, until) al describir rutinas y secuencias de uso de aplicaciones por escrito.'
        ]]
    ]],
    [2, 'Unit 2: Countries, cultures and customs (Cultural diversity, traditions and comparisons)', [
        ['OA 01', [
            'Comprenden documentales breves y relatos sobre países, costumbres, gastronomía y monumentos del mundo.',
            'Identifican información explícita en entrevistas y conversaciones sobre diversidad cultural y celebraciones.',
            'Siguen canciones o narraciones audiovisuales que presentan tradiciones de distintos países.'
        ]],
        ['OA 05', [
            'Presentan oralmente una comparación entre dos países o culturas pronunciando adecuadamente terminaciones -ed en pasado.',
            'Exponen con recursos multimodales sobre costumbres y gastronomía de un país manteniendo coherencia y vocabulario del nivel.',
            'Articulan claramente sonidos interdentales /ð/-/θ/ y /w/-/r/ al presentar tradiciones interculturales.'
        ]],
        ['OA 07', [
            'Comentan semejanzas y diferencias interculturales a partir de textos leídos o escuchados con actitud respetuosa.',
            'Establecen conexiones interdisciplinarias con historia o geografía en discusiones sobre diversidad cultural.',
            'Expresan puntos de vista fundamentados y evalúan información sobre costumbres del mundo en exposiciones.'
        ]],
        ['OA 08', [
            'Comparan ciudades, climas y tradiciones utilizando adjetivos comparativos y superlativos.',
            'Expresan gustos y preferencias culturales (would like, enjoy + -ing) en conversaciones sobre otros países.',
            'Unen comparaciones entre costumbres locales e internacionales usando conectores como also, then y so.'
        ]],
        ['OA 10', [
            'Extraen comparaciones, hechos históricos y opiniones en artículos culturales y guías de países.',
            'Identifican propósito, ideas generales y detalles específicos en biografías, noticias o reseñas de festividades.',
            'Reconocen vocabulario temático intercultural y conectores (so, also, then, until) en textos no literarios.'
        ]],
        ['OA 11', [
            'Leen relatos folclóricos breves y poemas de distintas culturas identificando personajes, ambiente y enseñanza.',
            'Analizan el conflicto y el ambiente sociocultural en cuentos tradicionales o tiras cómicas adaptadas.',
            'Identifican el tema general y la caracterización de personajes en canciones o narraciones de otras culturas.'
        ]],
        ['OA 15', [
            'Escriben un artículo comparativo sobre tradiciones culturales empleando vocabulario variado y ortografía cuidada.',
            'Redactan textos para informar y opinar sobre costumbres de otro país utilizando conectores (and then, so, also).',
            'Narran por escrito experiencias o relatos culturales manteniendo puntuación adecuada.'
        ]],
        ['OA 16', [
            'Aplican estructuras comparativas (taller than, more interesting than) y superlativas (the most...) en sus textos.',
            'Expresan por escrito preferencias por destinos o expresiones culturales mediante love/enjoy + -ing y would like.',
            'Conectan comparaciones interculturales en párrafos coherentes usando also, so y then.'
        ]]
    ]],
    [3, 'Unit 3: Going places (Tourism, itineraries, landmarks and future plans)', [
        ['OA 01', [
            'Comprenden anuncios de transporte, diálogos turísticos y recomendaciones de viaje en formato audiovisual.',
            'Identifican ideas generales e información explícita en exposiciones y entrevistas sobre atractivos turísticos.',
            'Siguen descripciones orales claras de recorridos, monumentos y planes de vacaciones.'
        ]],
        ['OA 03', [
            'Identifican itinerarios, horarios, propósitos y detalles específicos en audios sobre viajes.',
            'Distinguen la secuencia de eventos y diferencia entre hecho y opinión en reseñas orales de destinos.',
            'Reconocen relaciones de causa-efecto y condición en indicaciones o recomendaciones turísticas escuchadas.'
        ]],
        ['OA 04', [
            'Escuchan con propósito específico tomando apuntes para completar un itinerario turístico.',
            'Formulan predicciones sobre un destino de viaje activando conocimientos previos y focalizando palabras clave.',
            'Confirman hipótesis iniciales y resumen ideas principales de un reporte turístico oral con apoyo.'
        ]],
        ['OA 08', [
            'Expresan planes e intenciones de viaje utilizando be going to y conectores de secuencia (first, then, until).',
            'Comparan oralmente opciones de alojamiento o atractivos turísticos con comparativos y superlativos.',
            'Expresan condiciones reales asociadas a la planificación de un viaje (first conditional) en diálogos guiados.'
        ]],
        ['OA 10', [
            'Comprenden folletos turísticos, sitios web de viajes y reseñas de destinos distinguiendo datos objetivos de opiniones.',
            'Identifican el propósito del texto, ideas generales y relaciones de comparación y consecuencia en catálogos de viaje.',
            'Reconocen conectores temporales y causales (then, until, so, also) en itinerarios escritos.'
        ]],
        ['OA 12', [
            'Aplican lectura rápida y organizadores gráficos para sintetizar rutas y atractivos turísticos de Chile.',
            'Anticipan el contenido de folletos turísticos y leen con propósito definido en la etapa de prelectura.',
            'Infieren por contexto vocabulario desconocido de turismo y confirman sus predicciones en poslectura.'
        ]],
        ['OA 14', [
            'Elaboran y publican un itinerario o guía turística digital sobre su región aplicando edición colaborativa.',
            'Planifican y redactan un correo o reseña de viaje siguiendo los pasos del proceso de escritura.',
            'Revisan y corrigen borradores de folletos turísticos apoyándose en diccionario en línea y procesador de textos.'
        ]],
        ['OA 16', [
            'Redactan planes futuros con be going to, preposiciones de tiempo/lugar y conectores (and then, until, so).',
            'Integran adjetivos comparativos y superlativos al describir atractivos turísticos por escrito.',
            'Formulan recomendaciones condicionales de viaje (If you visit..., you will...) en guías escritas.'
        ]]
    ]],
    [4, 'Unit 4: Future matters (Clean energy, technological advances, predictions and conditions)', [
        ['OA 01', [
            'Comprenden charlas y reportajes simples sobre energías limpias, exploración espacial y futuro del planeta.',
            'Identifican ideas generales y detalles explícitos en entrevistas y noticias sobre innovaciones sustentables.',
            'Siguen textos expositivos audiovisuales que presentan proyecciones tecnológicas para la vida cotidiana.'
        ]],
        ['OA 03', [
            'Reconocen relaciones de condición y causa-efecto en discusiones orales sobre sustentabilidad futura.',
            'Identifican el propósito del texto y distinguen entre datos objetivos y opiniones en audios sobre el futuro.',
            'Extraen detalles asociados a personas, soluciones ambientales y secuencias de cambios proyectados.'
        ]],
        ['OA 05', [
            'Exponen creativamente con apoyo multimodal predicciones y soluciones ambientales para las próximas décadas.',
            'Presentan información coherente sobre energías renovables y avances tecnológicos usando vocabulario del nivel.',
            'Pronuncian inteligiblemente sonidos /ð/-/θ/, /w/-/r/ y terminaciones -ed al exponer escenarios futuros.'
        ]],
        ['OA 08', [
            'Formulan predicciones (will/won\'t) y condiciones reales (first conditional) en debates sobre el futuro.',
            'Expresan planes ecológicos a mediano plazo (be going to) y comparan alternativas energéticas en conversaciones.',
            'Argumentan sus ideas sobre el planeta del futuro conectando causas y consecuencias con so, also y then.'
        ]],
        ['OA 09', [
            'Comprenden artículos de divulgación científica juvenil sobre energías renovables y cambio tecnológico.',
            'Identifican ideas generales e información explícita en textos digitales o impresos sobre desafíos globales futuros.',
            'Reconocen predicciones y condiciones reales expresadas en lecturas adaptadas de ciencia y ambiente.'
        ]],
        ['OA 12', [
            'Infieren términos científicos por contexto y evalúan predicciones en actividades de poslectura.',
            'Aplican lectura rápida y focalizada para localizar evidencias sobre energías limpias en textos informativos.',
            'Sintetizan impactos tecnológicos y ambientales proyectados mediante organizadores gráficos tras leer.'
        ]],
        ['OA 13', [
            'Escriben textos o historias multimodales atractivas y novedosas sobre desafíos tecnológicos y ambientales del futuro.',
            'Integran recursos visuales, esquemas y textos breves para comunicar propuestas interdisciplinarias sobre sustentabilidad.',
            'Crean un relato breve ilustrado proyectando soluciones ecológicas para problemas globales.'
        ]],
        ['OA 14', [
            'Escriben un ensayo breve o artículo proyectando cambios tecnológicos y ambientales con revisión formal.',
            'Planifican y redactan un borrador informativo sobre energías limpias usando procesador de textos.',
            'Editan y publican sus textos sobre el futuro tras corregir vocabulario y estructura con diccionario en línea.'
        ]],
        ['OA 16', [
            'Integran will/won\'t y first conditional (If we recycle, we will...) para argumentar escenarios futuros por escrito.',
            'Describen planes futuros con be going to y realizan comparaciones tecnológicas en sus textos escritos.',
            'Conectan causas, consecuencias y secuencias sobre el futuro utilizando so, also, then y until.'
        ]]
    ]]
]);

module.exports = oas;
