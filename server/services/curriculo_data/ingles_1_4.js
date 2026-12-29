/**
 * Catálogo Curricular Oficial MINEDUC — Idioma Extranjero: Inglés (1° a 4° Básico)
 * Propuesta Curricular MINEDUC (14 OAs oficiales por nivel: OA 01 a OA 14)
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

// --- 1° BÁSICO (EN01: 14 OAs oficiales) ---
registrarPlan('1° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Comprender textos breves y simples leídos en voz alta en clase o en formato audiovisual, como rimas, cantos rítmicos, canciones, cuentos ilustrados y diálogos cotidianos.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Comprender textos orales relacionados con temas conocidos o de otras asignaturas (la escuela, útiles, familia, mascotas, colores, juguetes, alimentos y clima), que contengan las funciones de saludar, seguir instrucciones simples, presentarse y contar del 1 al 10.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos orales identificando personajes, objetos y animales, siguiendo instrucciones simples, reconociendo expresiones frecuentes y distinguiendo sonidos iniciales propios del inglés.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Escuchar textos orales y aplicar estrategias para apoyar la comprensión: hacer predicciones, conectar con conocimientos previos, relacionar el audio con ilustraciones y focalizar palabras clave.' },
    'OA 05': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Reaccionar a lo escuchado estableciendo relaciones con experiencias cotidianas y expresando preferencias por medio de dibujos, gestos, representaciones o palabras simples.' },
    'OA 06': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Seguir la lectura y demostrar comprensión de textos muy breves y simples como cuentos ilustrados, rimas, tarjetas de saludo e instrucciones visuales, identificando personajes y vocabulario aprendido.' },
    'OA 07': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer con apoyo visual palabras y expresiones muy breves asociadas a temas conocidos (útiles escolares, familia, animales, números del 1 al 10, colores y alimentos).' },
    'OA 08': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Aplicar estrategias iniciales de apoyo a la lectura: predecir a partir de portadas e ilustraciones, asociar palabra escrita con imagen y releer coralmente con guía docente.' },
    'OA 09': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Reaccionar a lo leído relacionándolo con vivencias escolares o familiares mediante ilustraciones, dramatizaciones breves o selección de láminas.' },
    'OA 10': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Reproducir rimas, canciones y diálogos muy breves y simples para familiarizarse con los sonidos, ritmo y entonación propios del inglés.' },
    'OA 11': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Participar en interacciones de la clase muy breves y simples acerca de temas conocidos, usando apoyo docente, objetos e ilustraciones y fórmulas frecuentes de cortesía.' },
    'OA 12': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Expresarse oralmente con apoyo docente para saludar y despedirse, decir su nombre, agradecer, nombrar objetos de la sala, colores, mascotas y alimentos, y contar hasta 10.' },
    'OA 13': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Trazar, copiar o completar palabras aisladas muy simples de acuerdo a un modelo visual acerca de los temas conocidos del nivel.' },
    'OA 14': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Rotular y completar fichas ilustradas muy simples para identificar objetos escolares, miembros de la familia, mascotas, colores y cantidades del 1 al 10.' }
}, [
    [1, 'Unit 1: In my classroom (Greetings, school objects and classroom instructions)', [
        ['OA 01', ['Escuchan y siguen canciones de saludo y diálogos breves ambientados en la sala de clases.']],
        ['OA 02', ['Comprenden instrucciones orales básicas del aula y nombres de útiles escolares.']],
        ['OA 06', ['Reconocen visualmente rótulos ilustrados de útiles escolares y saludos en tarjetas simples.']],
        ['OA 10', ['Reproducen canciones de bienvenida y rimas breves imitando pronunciación y ritmo.']],
        ['OA 12', ['Saludan, se despiden y dicen su nombre utilizando fórmulas básicas en inglés.']],
        ['OA 13', ['Trazan y copian palabras clave de útiles escolares siguiendo un modelo ilustrado.']]
    ]],
    [2, 'Unit 2: My family and my pets (Family members, pets and numbers 1-10)', [
        ['OA 01', ['Comprenden cuentos ilustrados breves sobre familias y mascotas presentados en formato audiovisual.']],
        ['OA 03', ['Identifican integrantes de la familia, mascotas y cantidades del 1 al 10 en textos escuchados.']],
        ['OA 04', ['Predicen el tema de un cuento observando sus ilustraciones antes de escuchar.']],
        ['OA 07', ['Asocian palabras escritas de miembros de la familia y números 1-10 con imágenes.']],
        ['OA 11', ['Responden preguntas simples con apoyo visual sobre su familia o mascota favorita.']],
        ['OA 14', ['Completan un árbol familiar ilustrado rotulando palabras y números del 1 al 10.']]
    ]],
    [3, 'Unit 3: Colors, toys and games (Colors, favorite toys and classroom games)', [
        ['OA 02', ['Reconocen colores, juguetes y expresiones de preferencia simple en audios breves.']],
        ['OA 05', ['Dibujan o señalan su juguete y color favorito al reaccionar a una canción o relato escuchado.']],
        ['OA 08', ['Relacionan palabras clave de colores y juguetes con sus ilustraciones durante la lectura coral.']],
        ['OA 10', ['Recitan rimas rítmicas sobre colores y juguetes cuidando sonidos iniciales del inglés.']],
        ['OA 12', ['Nombran juguetes y los describen oralmente por su color y cantidad hasta 10.']],
        ['OA 13', ['Copian nombres de colores y juguetes completando etiquetas simples.']]
    ]],
    [4, 'Unit 4: Food, celebrations and weather (Healthy snacks, celebrations and weather)', [
        ['OA 01', ['Comprenden canciones y diálogos breves sobre celebraciones escolares, clima y colaciones.']],
        ['OA 06', ['Identifican alimentos e íconos del clima en tarjetas, menús ilustrados y minicuentos.']],
        ['OA 09', ['Ilustran su comida o celebración preferida tras compartir la lectura guiada de un cuento.']],
        ['OA 11', ['Interactúan en juegos de rol muy breves pidiendo y agradeciendo alimentos con cortesía.']],
        ['OA 12', ['Expresan preferencias simples sobre frutas y alimentos saludables usando frases modelo.']],
        ['OA 14', ['Rotulan láminas de alimentos y estados del tiempo siguiendo un modelo visual.']]
    ]]
]);

// --- 2° BÁSICO (EN02: 14 OAs oficiales) ---
registrarPlan('2° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Comprender textos breves y simples leídos en clase o en formato audiovisual, como rimas, cantos rítmicos, canciones, cuentos y diálogos.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Comprender textos orales relacionados con temas conocidos o de otras asignaturas (animales salvajes, partes de la casa y muebles, figuras geométricas, ocupaciones, lugares de la ciudad y alimentos), que contengan funciones como dar instrucciones, presentarse, expresar habilidad y cantidades hasta el 20.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos orales identificando personajes, objetos, animales y lugares, siguiendo instrucciones simples y distinguiendo sonidos propios del inglés en vocabulario frecuente.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Escuchar textos orales y aplicar estrategias de apoyo a la comprensión: hacer predicciones, conectar con conocimientos previos, apoyarse en imágenes y focalizar palabras clave.' },
    'OA 05': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Reaccionar a lo escuchado relacionándolo con experiencias personales y expresando preferencias o emociones mediante dibujos, mímicas, dramatizaciones o palabras escritas.' },
    'OA 06': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Leer y demostrar comprensión de textos breves y simples como cuentos, rimas, tarjetas, instrucciones y textos informativos ilustrados, identificando ideas generales, personajes, acciones y vocabulario del nivel.' },
    'OA 07': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer y demostrar comprensión de textos breves asociados a la casa, animales salvajes, ocupaciones, lugares de la comunidad y cantidades hasta el 20.' },
    'OA 08': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer aplicando estrategias de apoyo: predecir a partir de títulos e imágenes, activar vocabulario previo, releer y recontar con apoyo visual.' },
    'OA 09': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Reaccionar a lo leído estableciendo conexiones con su entorno cotidiano mediante ilustraciones, dramatizaciones o frases escritas muy simples.' },
    'OA 10': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Reproducir cantos rítmicos, rimas y diálogos breves para practicar la pronunciación y entonación de palabras y oraciones simples del nivel.' },
    'OA 11': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Participar en diálogos, interacciones de aula y presentaciones muy breves con apoyo de imágenes y vocabulario frecuente.' },
    'OA 12': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Expresarse oralmente con apoyo docente para compartir información personal, expresar habilidades (can/can\'t) y cantidades hasta el 20, e identificar animales, habitaciones de la casa, oficios y lugares de la ciudad.' },
    'OA 13': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir (copiar o completar) palabras y oraciones muy simples de acuerdo a un modelo acerca de temas conocidos o de otras asignaturas.' },
    'OA 14': { eje: EJE_EE, categoria: 'Complementario', descripcion: 'Escribir sobre la base de imágenes palabras y frases simples para identificar animales, objetos de la casa, ocupaciones, lugares y cantidades en números hasta el 20.' }
}, [
    [1, 'Unit 1: At the zoo (Wild animals, actions and numbers 1-20)', [
        ['OA 01', ['Comprenden canciones y cuentos breves sobre animales salvajes y sus acciones.']],
        ['OA 02', ['Identifican nombres de animales, habilidades básicas y conteo del 1 al 20 en audios.']],
        ['OA 06', ['Leen fichas ilustradas breves sobre animales reconociendo acciones y características simples.']],
        ['OA 10', ['Reproducen rimas y diálogos cortos imitando sonidos propios del inglés.']],
        ['OA 12', ['Describen oralmente qué pueden hacer distintos animales (It can jump/swim) y cuentan hasta 20.']],
        ['OA 14', ['Rotulan animales y cantidades del 1 al 20 a partir de láminas del zoológico.']]
    ]],
    [2, 'Unit 2: My house and my things (Rooms of the house, furniture and prepositions)', [
        ['OA 03', ['Identifican habitaciones, muebles y ubicación básica (in, on, under) en descripciones escuchadas.']],
        ['OA 04', ['Usan ilustraciones de una casa para predecir y focalizar palabras clave al escuchar.']],
        ['OA 07', ['Leen oraciones muy simples que describen dónde están ubicados objetos en la casa.']],
        ['OA 08', ['Asocian planos ilustrados con vocabulario escrito de dependencias del hogar.']],
        ['OA 11', ['Preguntan y responden en parejas dónde se encuentra un objeto usando apoyo visual.']],
        ['OA 13', ['Completan oraciones modelo indicando ubicación de muebles y objetos cotidianos.']]
    ]],
    [3, 'Unit 3: Weather and seasons (Weather conditions, seasons and outdoor activities)', [
        ['OA 01', ['Comprenden reportes del clima adaptados, rimas estacionales y diálogos breves.']],
        ['OA 05', ['Expresan mediante dibujos y frases cortas su estación del año y actividad preferida tras escuchar un relato.']],
        ['OA 06', ['Leen postales y cuadros climáticos muy simples identificando estación y estado del tiempo.']],
        ['OA 09', ['Conectan lecturas sobre las cuatro estaciones con actividades que realizan en su localidad.']],
        ['OA 12', ['Describen oralmente el clima del día usando frases modelo (It is sunny/rainy/windy).']],
        ['OA 13', ['Copian y completan un registro semanal ilustrado del clima en inglés.']]
    ]],
    [4, 'Unit 4: Jobs and my community (Occupations, places in town and daily helpers)', [
        ['OA 02', ['Comprenden diálogos simples sobre oficios, profesiones y lugares de su barrio o ciudad.']],
        ['OA 07', ['Leen textos informativos muy breves sobre trabajadores de la comunidad y dónde trabajan.']],
        ['OA 10', ['Dramatizan diálogos breves sobre oficios cuidando entonación de preguntas simples.']],
        ['OA 11', ['Presentan en dos o tres oraciones un oficio de la comunidad apoyándose en una lámina.']],
        ['OA 12', ['Identifican oralmente ocupaciones y lugares públicos de la ciudad (school, hospital, park, fire station).']],
        ['OA 14', ['Escriben palabras y oraciones simples bajo imágenes asociando cada oficio con su lugar de trabajo.']]
    ]]
]);

// --- 3° BÁSICO (EN03: 14 OAs oficiales) ---
registrarPlan('3° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Comprender textos breves y simples presentados oralmente en clase o en formato audiovisual, como rimas, canciones, cuentos, diálogos y descripciones.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Comprender textos orales relacionados con temas conocidos o de otras asignaturas (días de la semana, asignaturas, hábitats naturales, alimentación saludable, deportes y pasatiempos), con funciones de expresar gustos, habilidades, posesión y acciones en curso.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos orales identificando ideas generales, personajes, lugares, secuencias simples de instrucciones y sonidos distintivos del inglés.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Escuchar textos orales aplicando estrategias de comprensión: formular predicciones, activar conocimientos previos, apoyarse en claves visuales y focalizar expresiones clave.' },
    'OA 05': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Reaccionar a lo escuchado expresando preferencias, opiniones simples o conexiones personales mediante representaciones o lenguaje oral y escrito guiado.' },
    'OA 06': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Leer y demostrar comprensión de cuentos breves, rimas, tarjetas, instrucciones, horarios y textos informativos simples, identificando ideas generales, personajes, acciones y vocabulario clave.' },
    'OA 07': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer y comprender textos breves vinculados a horarios escolares, animales y sus hábitats, comidas saludables y actividades de tiempo libre.' },
    'OA 08': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer aplicando estrategias de apoyo: predecir contenido, reconocer palabras transparentes (cognados), relacionar texto e imagen y recontar secuencias con apoyo.' },
    'OA 09': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Reaccionar a lo leído expresando gustos y conexiones con experiencias propias a través de ilustraciones, organizadores simples o frases breves.' },
    'OA 10': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reproducir canciones, trabalenguas simples y diálogos breves practicando pronunciación inteligible y entonación de oraciones afirmativas e interrogativas.' },
    'OA 11': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Participar en diálogos guiados y exposiciones breves acerca de temas conocidos usando apoyo visual, expresiones frecuentes y vocabulario de la unidad.' },
    'OA 12': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Expresarse oralmente para compartir preferencias (I like / I don\'t like), describir hábitats y habilidades de animales, nombrar días de la semana y comidas, y describir acciones que ocurren al momento de hablar.' },
    'OA 13': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir (copiar, completar y redactar de forma guiada) palabras y oraciones simples de acuerdo a un modelo acerca de los temas de la unidad.' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir sobre la base de imágenes oraciones simples para describir animales y hábitats, expresar gustos alimentarios, horarios y acciones cotidianas.' }
}, [
    [1, 'Unit 1: School days and my week (School subjects, days of the week and preferences)', [
        ['OA 01', ['Comprenden diálogos breves y canciones sobre asignaturas escolares y días de la semana.']],
        ['OA 06', ['Leen horarios escolares simples e identifican días, asignaturas y actividades en textos breves.']],
        ['OA 10', ['Practican pronunciación y entonación en diálogos sobre su horario escolar.']],
        ['OA 11', ['Intercambian preguntas y respuestas breves con un compañero sobre su asignatura favorita.']],
        ['OA 13', ['Completan por escrito su horario semanal en inglés siguiendo un modelo.']]
    ]],
    [2, 'Unit 2: The natural world (Animals, habitats and abilities with can/can\'t)', [
        ['OA 02', ['Comprenden descripciones orales sobre animales, sus hábitats (ocean, forest, desert) y habilidades.']],
        ['OA 04', ['Focalizan palabras clave e imágenes para identificar hábitats en videos educativos breves.']],
        ['OA 07', ['Leen textos informativos cortos sobre fauna chilena y mundial identificando hábitat y alimentación.']],
        ['OA 08', ['Reconocen cognados (animal, natural, ocean, desert) para facilitar la comprensión lectora.']],
        ['OA 12', ['Exponen brevemente sobre un animal describiendo dónde vive y qué puede o no puede hacer.']],
        ['OA 14', ['Escriben tres a cuatro oraciones simples bajo la imagen de un animal describiendo su hábitat y habilidades.']]
    ]],
    [3, 'Unit 3: Delicious and healthy food! (Healthy food, meals of the day and likes/dislikes)', [
        ['OA 01', ['Comprenden cuentos y diálogos en restaurantes o colaciones escolares.']],
        ['OA 03', ['Identifican ingredientes y comidas del día (breakfast, lunch, dinner) en recetas o audios simples.']],
        ['OA 05', ['Expresan oralmente y mediante esquemas qué alimentos saludables prefieren tras escuchar un texto.']],
        ['OA 06', ['Leen menús ilustrados e instructivos simples de recetas saludables.']],
        ['OA 12', ['Expresan gustos y preferencias alimentarias utilizando I like / I don\'t like y vocabulario de comidas.']],
        ['OA 13', ['Escriben un menú saludable simple siguiendo un formato modelo.']]
    ]],
    [4, 'Unit 4: Technology, sports and free time (Sports, hobbies and actions in progress)', [
        ['OA 02', ['Comprenden audios breves donde se describen deportes, pasatiempos y acciones en desarrollo.']],
        ['OA 09', ['Conectan lecturas sobre deportes y pasatiempos con sus propias actividades recreativas.']],
        ['OA 11', ['Participan en diálogos guiados preguntando qué actividad está realizando un personaje en una lámina.']],
        ['OA 12', ['Describen oralmente acciones que ocurren al momento de hablar (She is playing soccer / He is reading).']],
        ['OA 14', ['Redactan oraciones simples a partir de imágenes describiendo deportes y actividades de tiempo libre.']]
    ]]
]);

// --- 4° BÁSICO (EN04: 14 OAs oficiales) ---
registrarPlan('4° BASICO', ING, {
    'OA 01': { eje: EJE_CA, categoria: 'Basal', descripcion: 'Comprender textos breves y simples en formato oral o audiovisual, como canciones, cuentos, diálogos, anuncios e instrucciones.' },
    'OA 02': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Comprender textos orales sobre temas conocidos o de otras asignaturas (estados de salud/bienestar, la ciudad y medios de transporte, la hora y rutinas diarias, meses, precios hasta 100 y celebraciones), reconociendo funciones del nivel.' },
    'OA 03': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Demostrar comprensión de textos orales identificando información explícita sobre lugares, horas, precios, secuencias de acciones y sonidos propios del inglés.' },
    'OA 04': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Escuchar textos orales aplicando autónomamente estrategias de comprensión: predecir por título e imagen, activar conocimientos previos y tomar nota de palabras clave.' },
    'OA 05': { eje: EJE_CA, categoria: 'Complementario', descripcion: 'Reaccionar a textos escuchados expresando opiniones simples, preferencias y conexiones personales en forma oral o escrita breve.' },
    'OA 06': { eje: EJE_CL, categoria: 'Basal', descripcion: 'Leer y demostrar comprensión de cuentos breves, diálogos, instrucciones, afiches, correos simples y tarjetas, identificando ideas generales, detalles explícitos y vocabulario clave.' },
    'OA 07': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Leer y comprender textos breves referidos a rutinas y horas, indicaciones en la ciudad, medios de transporte, compras hasta el 100 y festividades.' },
    'OA 08': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Aplicar estrategias de lectura: localizar datos específicos (scanning inicial), reconocer cognados, inferir por apoyo visual y ordenar secuencias de eventos.' },
    'OA 09': { eje: EJE_CL, categoria: 'Complementario', descripcion: 'Reaccionar a lo leído estableciendo vínculos con experiencias propias o preferencias mediante organizadores gráficos, dramatizaciones o escritura breve.' },
    'OA 10': { eje: EJE_EO, categoria: 'Complementario', descripcion: 'Reproducir y producir diálogos breves, rimas y presentaciones cortas con pronunciación comprensible y entonación adecuada.' },
    'OA 11': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Interactuar en conversaciones cortas y exposiciones breves sobre temas del nivel utilizando fórmulas de cortesía, preguntas simples y apoyo visual.' },
    'OA 12': { eje: EJE_EO, categoria: 'Basal', descripcion: 'Expresarse oralmente para describir rutinas diarias y decir la hora, dar indicaciones simples de ubicación en la ciudad, expresar cantidades y precios hasta el 100 y formular invitaciones simples.' },
    'OA 13': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir oraciones simples y textos muy breves (tarjetas, listas, mensajes) siguiendo un modelo y revisando ortografía básica del vocabulario aprendido.' },
    'OA 14': { eje: EJE_EE, categoria: 'Basal', descripcion: 'Escribir a partir de imágenes o pautas guiadas oraciones simples para describir rutinas y horarios, ubicaciones en la ciudad, precios hasta el 100 y celebraciones.' }
}, [
    [1, 'Unit 1: Healthy habits and school life (Wellbeing, healthy routines and school activities)', [
        ['OA 01', ['Comprenden diálogos breves sobre bienestar cotidiano, hábitos saludables y actividades escolares.']],
        ['OA 05', ['Expresan oralmente y por escrito qué hábitos saludables practican tras escuchar una historia.']],
        ['OA 06', ['Leen afiches y consejos breves de vida saludable identificando idea general y vocabulario clave.']],
        ['OA 11', ['Participan en diálogos cortos preguntando y respondiendo cómo están y qué actividades realizan.']],
        ['OA 13', ['Escriben un miniafiche con tres recomendaciones simples de bienestar siguiendo un modelo.']]
    ]],
    [2, 'Unit 2: Around town (Places in the city, directions and means of transport)', [
        ['OA 02', ['Comprenden indicaciones simples de dirección (turn left, turn right, go straight) y medios de transporte en audios.']],
        ['OA 03', ['Ubican lugares en un plano ilustrado de la ciudad a partir de instrucciones escuchadas.']],
        ['OA 07', ['Leen folletos simples y mapas urbanos breves identificando lugares públicos y transportes.']],
        ['OA 08', ['Localizan datos específicos (horarios, lugares) mediante lectura focalizada de señales y avisos.']],
        ['OA 12', ['Dan y solicitan oralmente indicaciones sencillas para llegar a un lugar en un mapa escolar o urbano.']],
        ['OA 14', ['Escriben oraciones simples describiendo dónde están ubicados lugares de su barrio (next to, between, opposite).']]
    ]],
    [3, 'Unit 3: What\'s the time? (Daily routines, telling the time and months of the year)', [
        ['OA 01', ['Comprenden relatos breves y canciones sobre rutinas diarias, horas exactas/medias horas y meses del año.']],
        ['OA 04', ['Toman nota de horas y actividades clave al escuchar la rutina diaria de un estudiante de otra cultura.']],
        ['OA 06', ['Leen correos simples y agendas identificando la secuencia de actividades diarias.']],
        ['OA 09', ['Comparan en una tabla simple la rutina leída con sus propios horarios diarios.']],
        ['OA 10', ['Preguntan y dicen la hora y fechas con pronunciación clara en intercambios de aula.']],
        ['OA 12', ['Exponen brevemente su rutina diaria indicando horas (I get up at seven o\'clock).']],
        ['OA 14', ['Escriben cuatro a cinco oraciones ilustradas describiendo su rutina diaria y horarios.']]
    ]],
    [4, 'Unit 4: Let\'s go shopping! (Numbers up to 100, prices, invitations and celebrations)', [
        ['OA 02', ['Comprenden diálogos de compra y venta reconociendo números y precios hasta el 100.']],
        ['OA 03', ['Identifican productos, cantidades y valores numéricos hasta 100 en anuncios escuchados.']],
        ['OA 07', ['Leen catálogos simples, listas de compras y tarjetas de invitación a celebraciones.']],
        ['OA 11', ['Representan en parejas un diálogo breve en una tienda usando How much is it? y fórmulas de cortesía.']],
        ['OA 12', ['Expresan precios hasta el 100 y formulan invitaciones orales simples para una celebración del curso.']],
        ['OA 13', ['Escriben y revisan una tarjeta de invitación breve especificando fecha, hora y lugar.']]
    ]]
]);

module.exports = oas;
