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
        ['OA 01', ['Comprenden información explícita en diálogos y presentaciones breves sobre familia, escuela y rutinas.']],
        ['OA 02', ['Identifican nombres, edades, parentescos y vocabulario escolar frecuente en grabaciones claras.']],
        ['OA 05', ['Leen correos simples y perfiles personales identificando información personal, posesiones y rutinas.']],
        ['OA 10', ['Reproducen diálogos de presentación y rimas practicando sonidos propios del inglés.']],
        ['OA 12', ['Participan en diálogos para saludar, presentarse, pedir permiso y describir su familia y escuela.']],
        ['OA 14', ['Completan y escriben un perfil personal o correo electrónico breve siguiendo un modelo visual.']]
    ]],
    [2, 'Unit 2: The place where I live (My house, neighborhood, town and object locations)', [
        ['OA 01', ['Demuestran comprensión de descripciones orales simples de casas, habitaciones y barrios.']],
        ['OA 03', ['Usan imágenes y claves contextuales para predecir y comprender audios sobre lugares del vecindario.']],
        ['OA 06', ['Leen notas, postales e instrucciones simples identificando propósito y ubicación de lugares (there is/there are).']],
        ['OA 09', ['Organizan información de textos descriptivos sobre viviendas mediante diagramas simples de poslectura.']],
        ['OA 11', ['Presentan oralmente con apoyo visual o digital las partes de su casa o lugares de su barrio.']],
        ['OA 15', ['Escriben descripciones breves de su habitación o barrio usando there is/there are, preposiciones y conector and.']]
    ]],
    [3, 'Unit 3: What we eat (Food, drinks, recipes, quantities and healthy preferences)', [
        ['OA 01', ['Comprenden diálogos sobre comidas, listas de compras y recetas sencillas con apoyo audiovisual.']],
        ['OA 04', ['Expresan oralmente o mediante ilustraciones sus preferencias alimentarias al reaccionar a un audio.']],
        ['OA 06', ['Leen menús, recetas y listas de compras identificando ingredientes, cantidades y pasos básicos.']],
        ['OA 08', ['Conectan lecturas sobre alimentación saludable en distintas culturas con sus propios hábitos diarios.']],
        ['OA 12', ['Interactúan en juegos de rol expresando gustos (I like/don\'t like), cantidades y solicitudes corteses.']],
        ['OA 14', ['Escriben una receta ilustrada simple o lista de compras siguiendo un modelo dado.']],
        ['OA 16', ['Organizan, redactan y corrigen con diccionario en línea un párrafo breve sobre sus comidas del día.']]
    ]],
    [4, 'Unit 4: What\'s the weather like? (Weather, seasons, seasonal clothes and holidays)', [
        ['OA 02', ['Reconocen vocabulario del clima, estaciones y vestimenta asociada en reportes y canciones.']],
        ['OA 05', ['Comprenden textos breves que describen clima, vestimenta estacional y actividades de vacaciones.']],
        ['OA 07', ['Leen cuentos breves y tiras cómicas identificando personajes, ambiente y secuencia (beginning, middle, end).']],
        ['OA 11', ['Exponen brevemente sobre el clima y vestimenta típica de una zona de Chile con apoyo digital.']],
        ['OA 13', ['Utilizan activamente vocabulario temático sobre clima, estaciones y vestimenta junto con expresiones frecuentes del nivel en interacciones orales.']],
        ['OA 15', ['Describen por escrito el clima y la ropa adecuada uniendo ideas con and y or.']],
        ['OA 16', ['Revisan y publican su postal aplicando pasos del proceso de escritura con apoyo docente.']]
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
        ['OA 01', ['Comprenden diálogos breves sobre bienestar, síntomas comunes, deportes y recomendaciones saludables.']],
        ['OA 02', ['Distinguen información específica y pares fonéticos ch/sh y b/v en audios del ámbito de la salud.']],
        ['OA 05', ['Leen folletos y correos breves reconociendo expresiones de habilidad (can/can\'t) y obligación (have to).']],
        ['OA 10', ['Practican diálogos sobre hábitos saludables cuidando pronunciación de sonidos /tʃ/, /ʃ/, /b/ y /v/.']],
        ['OA 12', ['Interactúan expresando estados físicos, habilidades deportivas y recomendaciones simples.']],
        ['OA 14', ['Escriben un afiche o correo con consejos de vida activa y alimentación saludable según modelo.']]
    ]],
    [2, 'Unit 2: Around town (Places in the city, occupations, directions and traffic rules)', [
        ['OA 01', ['Comprenden indicaciones de ubicación, ocupaciones y normas viales básicas en diálogos y anuncios.']],
        ['OA 03', ['Utilizan mapas e ilustraciones como apoyo contextual para seguir rutas escuchadas.']],
        ['OA 06', ['Leen guías urbanas, avisos e instrucciones identificando propósito y detalles de ubicación.']],
        ['OA 09', ['Localizan datos específicos (horarios, calles, servicios) usando lectura focalizada y organizadores.']],
        ['OA 12', ['Solicitan y dan indicaciones para llegar a lugares de la ciudad formulando preguntas con Where y How.']],
        ['OA 15', ['Redactan indicaciones breves y descripciones de oficios de su ciudad empleando and, but y because.']]
    ]],
    [3, 'Unit 3: The natural world (Animals, habitats, geographical features and environmental care)', [
        ['OA 02', ['Identifican características de hábitats, animales y accidentes geográficos en minidocumentales.']],
        ['OA 04', ['Expresan opiniones simples y conexiones sobre protección de fauna tras escuchar un reportaje adaptado.']],
        ['OA 05', ['Comprenden artículos breves sobre biodiversidad y cuidado ambiental en Chile y el mundo.']],
        ['OA 07', ['Leen cuentos breves y poemas sobre la naturaleza identificando personajes, ambiente y trama.']],
        ['OA 11', ['Realizan una presentación oral breve con apoyo digital sobre un ecosistema o especie en peligro.']],
        ['OA 13', ['Emplean vocabulario temático sobre animales, hábitats y entorno natural junto a expresiones frecuentes del nivel al exponer y dialogar.']],
        ['OA 16', ['Planifican, escriben y corrigen un párrafo descriptivo cuidando ortografía, mayúsculas y puntuación.']]
    ]],
    [4, 'Unit 4: Let\'s travel! (Means of transport, holidays, past experiences and travel brochures)', [
        ['OA 01', ['Comprenden relatos orales y diálogos sobre viajes, medios de transporte y vacaciones pasadas.']],
        ['OA 06', ['Leen postales de viaje, itinerarios y folletos turísticos extrayendo ideas generales y datos explícitos.']],
        ['OA 08', ['Comparten preferencias de destinos y conectan lecturas de viajes con experiencias familiares.']],
        ['OA 11', ['Exponen oralmente un recuerdo de paseo o viaje utilizando apoyo fotográfico o digital.']],
        ['OA 12', ['Relatan experiencias pasadas simples usando was/were y verbos frecuentes en pasado en conversaciones guiadas.']],
        ['OA 14', ['Escriben una postal o correo contando actividades realizadas en un viaje de acuerdo a un modelo.']],
        ['OA 15', ['Narran por escrito hechos pasados simples conectando ideas con and, but y because.']],
        ['OA 16', ['Editan y publican un folleto turístico grupal usando procesador de textos y diccionario digital.']]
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
        ['OA 01', ['Comprenden conversaciones y testimonios juveniles sobre emociones, amistad y vida escolar.']],
        ['OA 02', ['Identifican adjetivos de emociones, conectores (because, too) y distinción /s/-/z/ y /h/ inicial en audios.']],
        ['OA 07', ['Conversan en grupos expresando opiniones y empatía frente a situaciones juveniles leídas o escuchadas.']],
        ['OA 08', ['Expresan estados de ánimo, preferencias e intensidad en diálogos cotidianos.']],
        ['OA 09', ['Comprenden entradas de blog, mensajes y artículos breves sobre bienestar socioemocional juvenil.']],
        ['OA 14', ['Escriben y editan un correo o entrada de diario expresando experiencias y opiniones personales.']],
        ['OA 16', ['Aplican conectores causales (because), adjetivos en -ed/-ing y presente simple en sus escritos.']]
    ]],
    [2, 'Unit 2: Healthy habits (Nutrition, physical activity, quantity expressions and advice)', [
        ['OA 01', ['Comprenden exposiciones e instrucciones orales sobre nutrición, deporte y rutinas saludables.']],
        ['OA 03', ['Identifican pasos de procedimientos, hechos vs. opiniones y relaciones causa-efecto en cápsulas de salud.']],
        ['OA 06', ['Exponen recomendaciones de vida saludable preparando vocabulario clave y apoyo visual.']],
        ['OA 08', ['Expresan cantidades (how much/many, a lot of, some, any) y dan consejos con should/shouldn\'t.']],
        ['OA 10', ['Analizan infografías nutricionales, recetas y artículos identificando propósito, secuencia y cuantificadores.']],
        ['OA 12', ['Organizan información de textos sobre salud en tablas comparativas de poslectura.']],
        ['OA 14', ['Elaboran un folleto informativo de hábitos saludables siguiendo los pasos del proceso de escritura.']],
        ['OA 16', ['Escriben recomendaciones y procedimientos usando first, next, finally, cuantificadores y should/must.']]
    ]],
    [3, 'Unit 3: Sports and free time activities (Sports, equipment, past events and biographies)', [
        ['OA 01', ['Comprenden relatos deportivos, entrevistas y biografías orales breves de deportistas destacados.']],
        ['OA 04', ['Aplican predicciones y toma de apuntes clave al escuchar crónicas deportivas.']],
        ['OA 05', ['Presentan oralmente con apoyo multimodal la biografía de un deportista cuidando sonidos /g/ y /dʒ/.']],
        ['OA 08', ['Relatan anécdotas y hazañas deportivas pasadas combinando past simple y past continuous (when/while).']],
        ['OA 10', ['Extraen líneas de tiempo, detalles biográficos y conectores temporales (before, after, when, while) en artículos.']],
        ['OA 11', ['Comprenden cuentos breves e historietas sobre trabajo en equipo y superación identificando trama y personajes.']],
        ['OA 15', ['Narran por escrito una experiencia deportiva o biografía breve cuidando ortografía y puntuación.']],
        ['OA 16', ['Emplean correctamente verbos regulares e irregulares en pasado simple y pasado continuo en sus narraciones.']]
    ]],
    [4, 'Unit 4: Green issues (Environment, recycling, climate change and volunteer work)', [
        ['OA 01', ['Comprenden campañas audiovisuales y reportajes simples sobre reciclaje, biodiversidad y voluntariado ambiental.']],
        ['OA 03', ['Identifican causas y consecuencias ambientales en exposiciones orales y noticias breves.']],
        ['OA 05', ['Exponen en equipo una propuesta ecológica escolar utilizando recursos digitales creativos.']],
        ['OA 08', ['Expresan obligaciones y prohibiciones ambientales (must / mustn\'t) en discusiones de aula.']],
        ['OA 09', ['Comprenden páginas web, afiches y reportajes breves sobre cambio climático y acción juvenil.']],
        ['OA 12', ['Infieren vocabulario ambiental por contexto y resumen soluciones ecológicas en esquemas.']],
        ['OA 13', ['Escriben una infografía o relato multimodal creativo sobre iniciativas ambientales y problemas globales.']],
        ['OA 14', ['Redactan, revisan y publican un artículo o campaña escolar sobre cuidado del medioambiente.']],
        ['OA 16', ['Integran must/mustn\'t, should y conectores de causa y secuencia en propuestas ambientales escritas.']]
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
        ['OA 01', ['Comprenden conversaciones, tutoriales breves y encuestas orales sobre aplicaciones, redes y cultura digital.']],
        ['OA 02', ['Reconocen vocabulario tecnológico, conectores (so, also) y sonidos /w/, /r/, /ð/ y /θ/ en textos orales.']],
        ['OA 06', ['Participan en diálogos sobre usos positivos de las TIC empleando paráfrasis, conectores y autocorrección.']],
        ['OA 08', ['Expresan preferencias y frecuencia de uso tecnológico (enjoy/love/don\'t mind + -ing, would like).']],
        ['OA 09', ['Comprenden blogs, reseñas de aplicaciones e infografías sobre ciudadanía digital juvenil.']],
        ['OA 14', ['Planifican, escriben y editan una reseña de una aplicación o herramienta digital educativa.']],
        ['OA 16', ['Utilizan verbos de preferencia, pronombres posesivos y conectores (so, also) con precisión escrita.']]
    ]],
    [2, 'Unit 2: Countries, cultures and customs (Cultural diversity, traditions and comparisons)', [
        ['OA 01', ['Comprenden documentales breves y relatos sobre países, costumbres, gastronomía y monumentos del mundo.']],
        ['OA 05', ['Presentan oralmente una comparación entre dos países o culturas pronunciando adecuadamente terminaciones -ed en pasado.']],
        ['OA 07', ['Comentan semejanzas y diferencias interculturales a partir de textos leídos o escuchados con actitud respetuosa.']],
        ['OA 08', ['Comparan ciudades, climas y tradiciones utilizando adjetivos comparativos y superlativos.']],
        ['OA 10', ['Extraen comparaciones, hechos históricos y opiniones en artículos culturales y guías de países.']],
        ['OA 11', ['Leen relatos folclóricos breves y poemas de distintas culturas identificando personajes, ambiente y enseñanza.']],
        ['OA 15', ['Escriben un artículo comparativo sobre tradiciones culturales empleando vocabulario variado y ortografía cuidada.']],
        ['OA 16', ['Aplican estructuras comparativas (taller than, more interesting than) y superlativas (the most...) en sus textos.']]
    ]],
    [3, 'Unit 3: Going places (Tourism, itineraries, landmarks and future plans)', [
        ['OA 01', ['Comprenden anuncios de transporte, diálogos turísticos y recomendaciones de viaje en formato audiovisual.']],
        ['OA 03', ['Identifican itinerarios, horarios, propósitos y detalles específicos en audios sobre viajes.']],
        ['OA 04', ['Escuchan con propósito específico tomando apuntes para completar un itinerario turístico.']],
        ['OA 08', ['Expresan planes e intenciones de viaje utilizando be going to y conectores de secuencia (first, then, until).']],
        ['OA 10', ['Comprenden folletos turísticos, sitios web de viajes y reseñas de destinos distinguiendo datos objetivos de opiniones.']],
        ['OA 12', ['Aplican lectura rápida y organizadores gráficos para sintetizar rutas y atractivos turísticos de Chile.']],
        ['OA 14', ['Elaboran y publican un itinerario o guía turística digital sobre su región aplicando edición colaborativa.']],
        ['OA 16', ['Redactan planes futuros con be going to, preposiciones de tiempo/lugar y conectores (and then, until, so).']]
    ]],
    [4, 'Unit 4: Future matters (Clean energy, technological advances, predictions and conditions)', [
        ['OA 01', ['Comprenden charlas y reportajes simples sobre energías limpias, exploración espacial y futuro del planeta.']],
        ['OA 03', ['Reconocen relaciones de condición y causa-efecto en discusiones orales sobre sustentabilidad futura.']],
        ['OA 05', ['Exponen creativamente con apoyo multimodal predicciones y soluciones ambientales para las próximas décadas.']],
        ['OA 08', ['Formulan predicciones (will/won\'t) y condiciones reales (first conditional) en debates sobre el futuro.']],
        ['OA 09', ['Comprenden artículos de divulgación científica juvenil sobre energías renovables y cambio tecnológico.']],
        ['OA 12', ['Infieren términos científicos por contexto y evalúan predicciones en actividades de poslectura.']],
        ['OA 13', ['Escriben textos o historias multimodales atractivas y novedosas sobre desafíos tecnológicos y ambientales del futuro.']],
        ['OA 14', ['Escriben un ensayo breve o artículo proyectando cambios tecnológicos y ambientales con revisión formal.']],
        ['OA 16', ['Integran will/won\'t y first conditional (If we recycle, we will...) para argumentar escenarios futuros por escrito.']]
    ]]
]);

module.exports = oas;
