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
        ['OA 01', [
            'Escuchan y siguen canciones de saludo y diálogos breves ambientados en la sala de clases.',
            'Identifican personajes y frases de saludo al escuchar cuentos o videos sobre el primer día de clases.',
            'Responden con gestos o señalando láminas cuando oyen cantos rítmicos sobre útiles escolares.'
        ]],
        ['OA 02', [
            'Comprenden instrucciones orales básicas del aula y nombres de útiles escolares.',
            'Ejecutan acciones simples solicitadas oralmente en clase, como abrir el cuaderno, sentarse o guardar el lápiz.',
            'Seleccionan objetos de la sala (pencil, book, ruler, eraser) al escuchar su nombre en audios breves.'
        ]],
        ['OA 06', [
            'Reconocen visualmente rótulos ilustrados de útiles escolares y saludos en tarjetas simples.',
            'Identifican personajes y saludos escritos en minicuentos ilustrados sobre la sala de clases.',
            'Asocian instrucciones visuales simples del aula (listen, look, open your book) con su significado.'
        ]],
        ['OA 10', [
            'Reproducen canciones de bienvenida y rimas breves imitando pronunciación y ritmo.',
            'Repiten coralmente diálogos muy breves de saludo y despedida siguiendo el modelo de entonación docente.',
            'Articulan sonidos iniciales propios del inglés en palabras frecuentes de útiles escolares durante cantos rítmicos.'
        ]],
        ['OA 12', [
            'Saludan, se despiden y dicen su nombre utilizando fórmulas básicas en inglés.',
            'Nombran objetos cotidianos de su estuche y sala de clases con apoyo de material concreto.',
            'Expresan agradecimientos simples (thank you) al recibir o prestar un útil escolar en clase.'
        ]],
        ['OA 13', [
            'Trazan y copian palabras clave de útiles escolares siguiendo un modelo ilustrado.',
            'Completan letras iniciales faltantes en nombres simples de objetos de la sala con apoyo visual.',
            'Copian expresiones breves de saludo (hello, good morning) en tarjetas ilustradas de bienvenida.'
        ]]
    ]],
    [2, 'Unit 2: My family and my pets (Family members, pets and numbers 1-10)', [
        ['OA 01', [
            'Comprenden cuentos ilustrados breves sobre familias y mascotas presentados en formato audiovisual.',
            'Siguen cantos rítmicos y canciones sobre integrantes de la familia y animales domésticos.',
            'Reconocen diálogos cortos donde personajes presentan a sus familiares y mascotas.'
        ]],
        ['OA 03', [
            'Identifican integrantes de la familia, mascotas y cantidades del 1 al 10 en textos escuchados.',
            'Distinguen sonidos iniciales característicos del inglés en nombres de mascotas (dog, cat, fish, bird) al escuchar.',
            'Siguen instrucciones simples para encerrar o contar hasta diez mascotas mencionadas en un audio.'
        ]],
        ['OA 04', [
            'Predicen el tema de un cuento observando sus ilustraciones antes de escuchar.',
            'Relacionan escenas familiares escuchadas con imágenes de apoyo para confirmar lo comprendido.',
            'Focalizan palabras clave de parentesco y números del 1 al 10 durante la escucha guiada de un relato.'
        ]],
        ['OA 07', [
            'Asocian palabras escritas de miembros de la familia y números 1-10 con imágenes.',
            'Reconocen nombres escritos de mascotas comunes (cat, dog, rabbit, turtle) en tarjetas con apoyo visual.',
            'Leen expresiones muy breves que indican cantidad y parentesco (two brothers, one dog) junto a ilustraciones.'
        ]],
        ['OA 11', [
            'Responden preguntas simples con apoyo visual sobre su familia o mascota favorita.',
            'Participan en intercambios guiados presentando fotografías o dibujos de sus familiares en clase.',
            'Emplean fórmulas de cortesía al turnarse para contar cuántas mascotas observan en una lámina.'
        ]],
        ['OA 14', [
            'Completan un árbol familiar ilustrado rotulando palabras y números del 1 al 10.',
            'Rotulan dibujos de mascotas domésticas escribiendo su nombre en inglés a partir de un banco de palabras.',
            'Registran cantidades del 1 al 10 junto a ilustraciones de integrantes familiares en fichas simples.'
        ]]
    ]],
    [3, 'Unit 3: Colors, toys and games (Colors, favorite toys and classroom games)', [
        ['OA 02', [
            'Reconocen colores, juguetes y expresiones de preferencia simple en audios breves.',
            'Comprenden instrucciones simples de juegos de aula que combinan colores y objetos (touch something blue).',
            'Identifican cantidades del 1 al 10 asociadas a juguetes mencionados en diálogos cotidianos.'
        ]],
        ['OA 05', [
            'Dibujan o señalan su juguete y color favorito al reaccionar a una canción o relato escuchado.',
            'Representan mediante gestos o mímica las acciones de los juguetes descritos en un texto oral.',
            'Relacionan canciones sobre colores y juegos con juguetes que utilizan en su vida diaria.'
        ]],
        ['OA 08', [
            'Relacionan palabras clave de colores y juguetes con sus ilustraciones durante la lectura coral.',
            'Predicen de qué trata un cuento sobre juguetes observando su portada y dibujos antes de leer.',
            'Releen en voz alta con guía docente tarjetas breves que nombran colores y juegos de la sala.'
        ]],
        ['OA 10', [
            'Recitan rimas rítmicas sobre colores y juguetes cuidando sonidos iniciales del inglés.',
            'Reproducen canciones lúdicas sobre colores manteniendo el ritmo y la entonación del modelo escuchado.',
            'Repiten diálogos cortos de juegos infantiles imitando la pronunciación de palabras como ball, doll y train.'
        ]],
        ['OA 12', [
            'Nombran juguetes y los describen oralmente por su color y cantidad hasta 10.',
            'Expresan oralmente su color preferido usando frases modelo guiadas por el docente.',
            'Agradecen y responden cortésmente al intercambiar tarjetas de juguetes durante juegos de clase.'
        ]],
        ['OA 13', [
            'Copian nombres de colores y juguetes completando etiquetas simples.',
            'Trazan palabras aisladas de juguetes conocidos siguiendo líneas punteadas y un referente visual.',
            'Completan fichas breves copiando el color correspondiente junto al dibujo de cada juguete.'
        ]]
    ]],
    [4, 'Unit 4: Food, celebrations and weather (Healthy snacks, celebrations and weather)', [
        ['OA 01', [
            'Comprenden canciones y diálogos breves sobre celebraciones escolares, clima y colaciones.',
            'Siguen cuentos ilustrados audiovisuales ambientados en fiestas escolares o días soleados y lluviosos.',
            'Identifican rimas cortas sobre frutas, colaciones saludables y estados del tiempo leídas en voz alta.'
        ]],
        ['OA 06', [
            'Identifican alimentos e íconos del clima en tarjetas, menús ilustrados y minicuentos.',
            'Siguen la lectura de tarjetas de invitación a celebraciones escolares reconociendo palabras aprendidas.',
            'Reconocen personajes y alimentos saludables en instrucciones visuales breves de colación.'
        ]],
        ['OA 09', [
            'Ilustran su comida o celebración preferida tras compartir la lectura guiada de un cuento.',
            'Dramatizan brevemente una escena de celebración escolar o día de lluvia a partir de un texto leído.',
            'Seleccionan láminas de alimentos saludables que coinciden con sus colaciones habituales tras leer un menú.'
        ]],
        ['OA 11', [
            'Interactúan en juegos de rol muy breves pidiendo y agradeciendo alimentos con cortesía.',
            'Responden preguntas simples con apoyo de tarjetas sobre cómo está el clima del día.',
            'Participan en saludos y felicitaciones breves (happy birthday) durante dramatizaciones de aula.'
        ]],
        ['OA 12', [
            'Expresan preferencias simples sobre frutas y alimentos saludables usando frases modelo.',
            'Nombran colaciones saludables y estados básicos del tiempo con apoyo visual de láminas.',
            'Cuentan oralmente hasta 10 frutas o elementos festivos mostrados en una ilustración de aula.'
        ]],
        ['OA 14', [
            'Rotulan láminas de alimentos y estados del tiempo siguiendo un modelo visual.',
            'Completan tarjetas ilustradas de celebración copiando palabras clave y cantidades del 1 al 10.',
            'Escriben nombres de frutas y colaciones saludables en un organizador visual guiado.'
        ]]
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
        ['OA 01', [
            'Comprenden canciones y cuentos breves sobre animales salvajes y sus acciones.',
            'Siguen diálogos audiovisuales simples ambientados en un zoológico reconociendo expresiones frecuentes.',
            'Identifican rimas y cantos rítmicos sobre animales salvajes y sus movimientos característicos.'
        ]],
        ['OA 02', [
            'Identifican nombres de animales, habilidades básicas y conteo del 1 al 20 en audios.',
            'Comprenden instrucciones simples asociadas a imitar acciones de animales (jump, swim, run, fly) en clase.',
            'Reconocen presentaciones breves de personajes o cuidadores del zoológico en textos orales.'
        ]],
        ['OA 06', [
            'Leen fichas ilustradas breves sobre animales reconociendo acciones y características simples.',
            'Identifican personajes y sucesos principales en cuentos cortos ilustrados sobre animales del zoológico.',
            'Comprenden tarjetas informativas simples con vocabulario de fauna salvaje y acciones.'
        ]],
        ['OA 10', [
            'Reproducen rimas y diálogos cortos imitando sonidos propios del inglés.',
            'Cantan en grupo canciones breves sobre animales salvajes respetando ritmo y entonación.',
            'Repiten oraciones simples sobre acciones de animales practicando la pronunciación de vocabulario del nivel.'
        ]],
        ['OA 12', [
            'Describen oralmente qué pueden hacer distintos animales (It can jump/swim) y cuentan hasta 20.',
            'Expresan habilidades y limitaciones de animales salvajes (can / can\'t) apoyándose en tarjetas ilustradas.',
            'Nombran animales del zoológico e indican cantidades hasta 20 en juegos orales de conteo.'
        ]],
        ['OA 14', [
            'Rotulan animales y cantidades del 1 al 20 a partir de láminas del zoológico.',
            'Escriben frases simples bajo imágenes indicando qué animal aparece y cuántas unidades hay.',
            'Completan fichas visuales identificando animales salvajes con apoyo de un banco de palabras.'
        ]]
    ]],
    [2, 'Unit 2: My house and my things (Rooms of the house, furniture and prepositions)', [
        ['OA 03', [
            'Identifican habitaciones, muebles y ubicación básica (in, on, under) en descripciones escuchadas.',
            'Siguen instrucciones orales simples para ubicar dibujos de muebles en una maqueta o plano del hogar.',
            'Distinguen sonidos propios del inglés en palabras frecuentes de la casa (chair, bed, table, sofa).'
        ]],
        ['OA 04', [
            'Usan ilustraciones de una casa para predecir y focalizar palabras clave al escuchar.',
            'Conectan descripciones escuchadas de habitaciones con conocimientos previos sobre su propio hogar.',
            'Confirman sus predicciones iniciales sobre dónde está escondido un objeto al escuchar un diálogo breve.'
        ]],
        ['OA 07', [
            'Leen oraciones muy simples que describen dónde están ubicados objetos en la casa.',
            'Identifican nombres escritos de dependencias de la casa y muebles en textos breves ilustrados.',
            'Comprenden pistas escritas cortas que indican cantidades hasta el 20 y ubicación de objetos cotidianos.'
        ]],
        ['OA 08', [
            'Asocian planos ilustrados con vocabulario escrito de dependencias del hogar.',
            'Predicen el contenido de una lectura sobre casas observando títulos e ilustraciones previas.',
            'Recuentan brevemente en qué habitación está cada mueble apoyándose en imágenes tras releer el texto.'
        ]],
        ['OA 11', [
            'Preguntan y responden en parejas dónde se encuentra un objeto usando apoyo visual.',
            'Presentan brevemente las habitaciones de su casa mostrando un dibujo o plano elaborado en clase.',
            'Participan en interacciones de aula describiendo muebles favoritos con vocabulario frecuente.'
        ]],
        ['OA 13', [
            'Completan oraciones modelo indicando ubicación de muebles y objetos cotidianos.',
            'Copian palabras clave de partes de la casa y muebles para etiquetar un plano ilustrado.',
            'Escriben oraciones muy simples siguiendo un modelo para describir objetos de su dormitorio.'
        ]]
    ]],
    [3, 'Unit 3: Weather and seasons (Weather conditions, seasons and outdoor activities)', [
        ['OA 01', [
            'Comprenden reportes del clima adaptados, rimas estacionales y diálogos breves.',
            'Siguen canciones y cuentos audiovisuales sobre las cuatro estaciones y actividades al aire libre.',
            'Identifican información explícita sobre días soleados, lluviosos o ventosos en audios leídos en clase.'
        ]],
        ['OA 05', [
            'Expresan mediante dibujos y frases cortas su estación del año y actividad preferida tras escuchar un relato.',
            'Representan con mímicas o gestos los estados del tiempo y emociones mencionados en una canción escuchada.',
            'Relacionan un audio sobre el clima con experiencias personales de juegos al aire libre en su entorno.'
        ]],
        ['OA 06', [
            'Leen postales y cuadros climáticos muy simples identificando estación y estado del tiempo.',
            'Comprenden instrucciones visuales y rimas breves sobre vestimenta o actividades según el clima.',
            'Identifican ideas generales y vocabulario estacional en textos informativos ilustrados cortos.'
        ]],
        ['OA 09', [
            'Conectan lecturas sobre las cuatro estaciones con actividades que realizan en su localidad.',
            'Ilustran o dramatizan escenas de una lectura breve ambientada en invierno, verano, otoño o primavera.',
            'Escriben frases muy simples expresando qué estación prefieren tras leer una postal o cuento.'
        ]],
        ['OA 12', [
            'Describen oralmente el clima del día usando frases modelo (It is sunny/rainy/windy).',
            'Expresan oralmente acciones que pueden o no hacer al aire libre según la estación con apoyo docente.',
            'Comparten brevemente en clase cuál es su estación favorita y una actividad que realizan en ella.'
        ]],
        ['OA 13', [
            'Copian y completan un registro semanal ilustrado del clima en inglés.',
            'Escriben oraciones muy simples siguiendo un modelo para describir el estado del tiempo en cada estación.',
            'Completan una postal breve indicando el clima del lugar y una actividad al aire libre.'
        ]]
    ]],
    [4, 'Unit 4: Jobs and my community (Occupations, places in town and daily helpers)', [
        ['OA 02', [
            'Comprenden diálogos simples sobre oficios, profesiones y lugares de su barrio o ciudad.',
            'Identifican funciones de dar instrucciones y presentaciones de trabajadores de la comunidad en textos orales.',
            'Reconocen cantidades hasta el 20 y acciones asociadas a ocupaciones cotidianas al escuchar audios.'
        ]],
        ['OA 07', [
            'Leen textos informativos muy breves sobre trabajadores de la comunidad y dónde trabajan.',
            'Identifican lugares públicos de la ciudad y ocupaciones en fichas ilustradas de lectura simple.',
            'Relacionan frases escritas sobre oficios locales con las herramientas o lugares correspondientes.'
        ]],
        ['OA 10', [
            'Dramatizan diálogos breves sobre oficios cuidando entonación de preguntas simples.',
            'Reproducen rimas y canciones sobre trabajadores de la comunidad imitando sonidos propios del inglés.',
            'Practican la pronunciación clara de nombres de ocupaciones y lugares públicos en rondas orales.'
        ]],
        ['OA 11', [
            'Presentan en dos o tres oraciones un oficio de la comunidad apoyándose en una lámina.',
            'Participan en diálogos guiados preguntando a un compañero por un lugar de su barrio con apoyo visual.',
            'Interactúan en actividades grupales emparejando tarjetas de ocupaciones y edificios de la ciudad.'
        ]],
        ['OA 12', [
            'Identifican oralmente ocupaciones y lugares públicos de la ciudad (school, hospital, park, fire station).',
            'Comparten información personal simple sobre qué oficio les gustaría ejercer apoyándose en frases modelo.',
            'Describen oralmente habilidades asociadas a trabajadores de su comunidad usando can y vocabulario del nivel.'
        ]],
        ['OA 14', [
            'Escriben palabras y oraciones simples bajo imágenes asociando cada oficio con su lugar de trabajo.',
            'Rotulan un mapa ilustrado de la comunidad con nombres de edificios públicos y ocupaciones frecuentes.',
            'Redactan frases breves basadas en láminas indicando cuántas personas trabajan en un lugar hasta 20.'
        ]]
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
        ['OA 01', [
            'Comprenden diálogos breves y canciones sobre asignaturas escolares y días de la semana.',
            'Siguen descripciones orales simples sobre actividades que ocurren en distintos días de la jornada escolar.',
            'Identifican información en cuentos o rimas audiovisuales ambientados en la escuela.'
        ]],
        ['OA 06', [
            'Leen horarios escolares simples e identifican días, asignaturas y actividades en textos breves.',
            'Comprenden tarjetas, avisos e instrucciones escolares reconociendo vocabulario clave de asignaturas.',
            'Identifican personajes y acciones principales en cuentos cortos situados en la escuela.'
        ]],
        ['OA 10', [
            'Practican pronunciación y entonación en diálogos sobre su horario escolar.',
            'Reproducen canciones sobre los días de la semana y trabalenguas simples con pronunciación inteligible.',
            'Formulan preguntas cortas con entonación ascendente para averiguar qué asignatura toca cada día.'
        ]],
        ['OA 11', [
            'Intercambian preguntas y respuestas breves con un compañero sobre su asignatura favorita.',
            'Exponen brevemente ante el grupo sobre su día escolar preferido apoyándose en un horario ilustrado.',
            'Participan en diálogos guiados utilizando expresiones frecuentes para comentar actividades de la semana.'
        ]],
        ['OA 13', [
            'Completan por escrito su horario semanal en inglés siguiendo un modelo.',
            'Copian y escriben palabras clave de asignaturas escolares y días de la semana en etiquetas y listados.',
            'Redactan de forma guiada dos o tres oraciones simples sobre sus clases favoritas de la semana.'
        ]]
    ]],
    [2, 'Unit 2: The natural world (Animals, habitats and abilities with can/can\'t)', [
        ['OA 02', [
            'Comprenden descripciones orales sobre animales, sus hábitats (ocean, forest, desert) y habilidades.',
            'Identifican expresiones de posesión y habilidad (can / can\'t) en audios sobre fauna de distintos entornos.',
            'Reconocen gustos y preferencias hacia ciertos animales en entrevistas o diálogos sencillos.'
        ]],
        ['OA 04', [
            'Focalizan palabras clave e imágenes para identificar hábitats en videos educativos breves.',
            'Formulan predicciones sobre qué animal aparecerá a partir del título o sonido inicial antes de escuchar.',
            'Activan conocimientos previos de ciencias naturales para comprender descripciones orales de ecosistemas.'
        ]],
        ['OA 07', [
            'Leen textos informativos cortos sobre fauna chilena y mundial identificando hábitat y alimentación.',
            'Comprenden fichas breves que describen qué puede y qué no puede hacer cada animal en su hábitat.',
            'Asocian descripciones escritas de fauna silvestre con su entorno natural correspondiente.'
        ]],
        ['OA 08', [
            'Reconocen cognados (animal, natural, ocean, desert) para facilitar la comprensión lectora.',
            'Predicen el contenido de un artículo breve sobre el mundo natural observando fotografías y subtítulos.',
            'Recuentan la secuencia de acciones de un animal en su hábitat apoyándose en ilustraciones tras leer.'
        ]],
        ['OA 12', [
            'Exponen brevemente sobre un animal describiendo dónde vive y qué puede o no puede hacer.',
            'Nombran hábitats naturales y comparten oralmente qué animal prefieren usando I like / I don\'t like.',
            'Responden preguntas simples de sus pares sobre características y habilidades de fauna local.'
        ]],
        ['OA 14', [
            'Escriben tres a cuatro oraciones simples bajo la imagen de un animal describiendo su hábitat y habilidades.',
            'Redactan oraciones guiadas a partir de láminas contrastando lo que un animal puede y no puede hacer.',
            'Completan un minilibro ilustrado de animales describiendo su entorno natural con vocabulario del nivel.'
        ]]
    ]],
    [3, 'Unit 3: Delicious and healthy food! (Healthy food, meals of the day and likes/dislikes)', [
        ['OA 01', [
            'Comprenden cuentos y diálogos en restaurantes o colaciones escolares.',
            'Siguen canciones y descripciones orales sobre alimentos saludables y momentos de alimentación diaria.',
            'Reconocen instrucciones simples leídas en voz alta sobre cómo preparar una colación sencilla.'
        ]],
        ['OA 03', [
            'Identifican ingredientes y comidas del día (breakfast, lunch, dinner) en recetas o audios simples.',
            'Reconocen ideas generales, personajes y secuencias simples de preparación en videos culinarios breves.',
            'Distinguen sonidos propios del inglés en vocabulario frecuente de frutas, verduras y bebidas.'
        ]],
        ['OA 05', [
            'Expresan oralmente y mediante esquemas qué alimentos saludables prefieren tras escuchar un texto.',
            'Conectan un diálogo escuchado sobre comidas con las colaciones que traen habitualmente a la escuela.',
            'Representan mediante dibujos o gestos su reacción frente a distintos alimentos mencionados en un audio.'
        ]],
        ['OA 06', [
            'Leen menús ilustrados e instructivos simples de recetas saludables.',
            'Identifican ingredientes, comidas del día y vocabulario clave en cuentos cortos sobre alimentación.',
            'Comprenden horarios o cuadros semanales de colaciones escolares reconociendo ideas generales.'
        ]],
        ['OA 12', [
            'Expresan gustos y preferencias alimentarias utilizando I like / I don\'t like y vocabulario de comidas.',
            'Nombran alimentos saludables correspondientes al desayuno, almuerzo y cena con apoyo visual.',
            'Describen oralmente ingredientes básicos de su plato favorito empleando oraciones simples.'
        ]],
        ['OA 13', [
            'Escriben un menú saludable simple siguiendo un formato modelo.',
            'Copian y completan listas de ingredientes clasificándolos según las comidas del día.',
            'Redactan oraciones guiadas expresando qué alimentos les gustan y cuáles no les gustan.'
        ]]
    ]],
    [4, 'Unit 4: Technology, sports and free time (Sports, hobbies and actions in progress)', [
        ['OA 02', [
            'Comprenden audios breves donde se describen deportes, pasatiempos y acciones en desarrollo.',
            'Identifican gustos y habilidades vinculadas a actividades recreativas y uso de dispositivos en diálogos.',
            'Reconocen quién está realizando cada actividad en tiempo real al escuchar descripciones de escenas.'
        ]],
        ['OA 09', [
            'Conectan lecturas sobre deportes y pasatiempos con sus propias actividades recreativas.',
            'Expresan qué pasatiempo o deporte de los leídos les gustaría practicar mediante organizadores simples.',
            'Elaboran frases breves o ilustraciones reaccionando a un texto sobre uso equilibrado del tiempo libre.'
        ]],
        ['OA 11', [
            'Participan en diálogos guiados preguntando qué actividad está realizando un personaje en una lámina.',
            'Realizan una breve exposición sobre su deporte o pasatiempo favorito apoyándose en imágenes.',
            'Interactúan con pares usando expresiones frecuentes para acordar juegos o actividades recreativas.'
        ]],
        ['OA 12', [
            'Describen oralmente acciones que ocurren al momento de hablar (She is playing soccer / He is reading).',
            'Expresan oralmente sus preferencias entre distintos deportes, juegos y pasatiempos tecnológicos.',
            'Comparten qué actividades recreativas practican durante los días de la semana usando frases modelo.'
        ]],
        ['OA 14', [
            'Redactan oraciones simples a partir de imágenes describiendo deportes y actividades de tiempo libre.',
            'Escriben frases guiadas indicando acciones en curso (is running, is listening to music) bajo ilustraciones.',
            'Elaboran tarjetas ilustradas con oraciones simples sobre sus pasatiempos preferidos.'
        ]]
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
        ['OA 01', [
            'Comprenden diálogos breves sobre bienestar cotidiano, hábitos saludables y actividades escolares.',
            'Siguen canciones, anuncios e instrucciones orales sobre higiene, descanso y vida activa.',
            'Identifican ideas centrales en cuentos breves audiovisuales centrados en el cuidado personal.'
        ]],
        ['OA 05', [
            'Expresan oralmente y por escrito qué hábitos saludables practican tras escuchar una historia.',
            'Opinan brevemente sobre las conductas de bienestar escuchadas relacionándolas con su rutina escolar.',
            'Comparten sus preferencias respecto a actividades físicas o pausas saludables mencionadas en un audio.'
        ]],
        ['OA 06', [
            'Leen afiches y consejos breves de vida saludable identificando idea general y vocabulario clave.',
            'Comprenden correos simples y diálogos cortos donde estudiantes comentan su estado de bienestar y actividades.',
            'Reconocen detalles explícitos en instrucciones escritas de ejercicios o hábitos diarios de autocuidado.'
        ]],
        ['OA 11', [
            'Participan en diálogos cortos preguntando y respondiendo cómo están y qué actividades realizan.',
            'Exponen brevemente un consejo de vida saludable frente al curso utilizando apoyo visual y cortesía.',
            'Interactúan en parejas intercambiando información sobre las actividades escolares que más disfrutan.'
        ]],
        ['OA 13', [
            'Escriben un miniafiche con tres recomendaciones simples de bienestar siguiendo un modelo.',
            'Redactan mensajes o listas breves sobre sus hábitos saludables revisando la ortografía del vocabulario aprendido.',
            'Completan tarjetas con oraciones simples describiendo cómo se sienten y qué actividad realizan en la escuela.'
        ]]
    ]],
    [2, 'Unit 2: Around town (Places in the city, directions and means of transport)', [
        ['OA 02', [
            'Comprenden indicaciones simples de dirección (turn left, turn right, go straight) y medios de transporte en audios.',
            'Identifican nombres de lugares urbanos y recorridos cotidianos en conversaciones breves escuchadas.',
            'Reconocen preguntas y respuestas sobre cómo trasladarse por la ciudad en textos orales adaptados.'
        ]],
        ['OA 03', [
            'Ubican lugares en un plano ilustrado de la ciudad a partir de instrucciones escuchadas.',
            'Identifican información explícita sobre destinos y medios de transporte en secuencias breves de indicaciones.',
            'Distinguen sonidos propios del inglés en palabras frecuentes de orientación y transporte (bus, train, street).'
        ]],
        ['OA 07', [
            'Leen folletos simples y mapas urbanos breves identificando lugares públicos y transportes.',
            'Comprenden indicaciones escritas paso a paso para desplazarse de un punto a otro en un plano sencillo.',
            'Reconocen el vocabulario de servicios comunitarios y medios de locomoción en textos informativos cortos.'
        ]],
        ['OA 08', [
            'Localizan datos específicos (horarios, lugares) mediante lectura focalizada de señales y avisos.',
            'Reconocen cognados transparentes (hospital, museum, metro, taxi) al leer guías breves de ciudad.',
            'Ordenan la secuencia de un recorrido urbano apoyándose en señales e imágenes del texto.'
        ]],
        ['OA 12', [
            'Dan y solicitan oralmente indicaciones sencillas para llegar a un lugar en un mapa escolar o urbano.',
            'Describen oralmente en qué medio de transporte llegan a la escuela o a distintos lugares del barrio.',
            'Indican la ubicación relativa de edificios conocidos en el entorno escolar usando apoyo visual.'
        ]],
        ['OA 14', [
            'Escriben oraciones simples describiendo dónde están ubicados lugares de su barrio (next to, between, opposite).',
            'Redactan indicaciones escritas guiadas a partir de un mapa para explicar cómo llegar a un lugar público.',
            'Escriben oraciones simples bajo imágenes asociando personas con los medios de transporte que utilizan.'
        ]]
    ]],
    [3, 'Unit 3: What\'s the time? (Daily routines, telling the time and months of the year)', [
        ['OA 01', [
            'Comprenden relatos breves y canciones sobre rutinas diarias, horas exactas/medias horas y meses del año.',
            'Siguen diálogos y anuncios orales en los que se mencionan horarios de clases, talleres o eventos mensuales.',
            'Identifican el orden de acciones cotidianas presentadas en formato audiovisual.'
        ]],
        ['OA 04', [
            'Toman nota de horas y actividades clave al escuchar la rutina diaria de un estudiante de otra cultura.',
            'Predicen de qué tratará una grabación sobre horarios observando un reloj e ilustraciones antes de escuchar.',
            'Activan vocabulario previo de acciones cotidianas y meses para comprender relatos orales sin perder el hilo.'
        ]],
        ['OA 06', [
            'Leen correos simples y agendas identificando la secuencia de actividades diarias.',
            'Extraen detalles explícitos sobre horas y meses del año en tarjetas de actividades o calendarios escolares.',
            'Comprenden cuentos breves sobre personajes con distintas rutinas identificando ideas generales.'
        ]],
        ['OA 09', [
            'Comparan en una tabla simple la rutina leída con sus propios horarios diarios.',
            'Representan mediante un organizador gráfico las actividades que realizan en su mes favorito tras leer un calendario.',
            'Expresan por escrito en una frase breve qué parte de la rutina leída coincide con su propia jornada.'
        ]],
        ['OA 10', [
            'Preguntan y dicen la hora y fechas con pronunciación clara en intercambios de aula.',
            'Reproducen diálogos breves y rimas sobre los meses del año manteniendo entonación adecuada.',
            'Presentan brevemente secuencias de acciones cotidianas cuidando la pronunciación inteligible de los verbos.'
        ]],
        ['OA 12', [
            'Exponen brevemente su rutina diaria indicando horas (I get up at seven o\'clock).',
            'Mencionan oralmente en qué mes celebran cumpleaños o fechas escolares importantes usando apoyo visual.',
            'Responden preguntas sencillas sobre la hora en que realizan actividades como almorzar o acostarse.'
        ]],
        ['OA 14', [
            'Escriben cuatro a cinco oraciones ilustradas describiendo su rutina diaria y horarios.',
            'Completan una pauta guiada anotando actividades escolares asociadas a diferentes meses del año.',
            'Escriben oraciones simples a partir de relojes dibujados indicando la hora de cada acción cotidiana.'
        ]]
    ]],
    [4, 'Unit 4: Let\'s go shopping! (Numbers up to 100, prices, invitations and celebrations)', [
        ['OA 02', [
            'Comprenden diálogos de compra y venta reconociendo números y precios hasta el 100.',
            'Identifican invitaciones orales a cumpleaños o festividades junto con fechas y horarios mencionados.',
            'Comprenden solicitudes y expresiones de cortesía en situaciones comerciales sencillas escuchadas.'
        ]],
        ['OA 03', [
            'Identifican productos, cantidades y valores numéricos hasta 100 en anuncios escuchados.',
            'Reconocen información explícita sobre lugar y hora de una celebración al escuchar una invitación breve.',
            'Distinguen sonidos propios del inglés en números hasta el 100 y palabras de compra frecuente.'
        ]],
        ['OA 07', [
            'Leen catálogos simples, listas de compras y tarjetas de invitación a celebraciones.',
            'Identifican precios hasta el 100 y productos en avisos escritos de tiendas adaptados al nivel.',
            'Comprenden mensajes cortos que detallan preparativos y fechas de festividades escolares o familiares.'
        ]],
        ['OA 11', [
            'Representan en parejas un diálogo breve en una tienda usando How much is it? y fórmulas de cortesía.',
            'Interactúan en una conversación corta aceptando o agradeciendo una invitación a una fiesta.',
            'Presentan brevemente una lista de compras para una celebración apoyándose en láminas o tarjetas de precios.'
        ]],
        ['OA 12', [
            'Expresan precios hasta el 100 y formulan invitaciones orales simples para una celebración del curso.',
            'Indican oralmente cantidades de productos requeridos para un evento escolar usando números hasta 100.',
            'Describen oralmente elementos básicos de una festividad próxima mencionando fecha y lugar.'
        ]],
        ['OA 13', [
            'Escriben y revisan una tarjeta de invitación breve especificando fecha, hora y lugar.',
            'Redactan una lista de compras sencilla con productos y precios hasta 100 siguiendo un modelo.',
            'Revisan la ortografía básica de números, meses y vocabulario festivo en sus mensajes escritos.'
        ]]
    ]]
]);

module.exports = oas;
