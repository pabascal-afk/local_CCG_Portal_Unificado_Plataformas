/**
 * Catálogo Curricular Oficial MINEDUC — Educación Física y Salud (1° Básico a IV° Medio)
 * - 1° a 6° Básico: 11 OAs oficiales por nivel (OA 01 a OA 11 — Decreto 439/2012)
 * - 7° Básico a II° Medio: 5 OAs oficiales por nivel (OA 01 a OA 05 — Decretos 614/2013 y 369/2015)
 * - III° y IV° Medio: 5 OAs oficiales por nivel (Educación Física y Salud 1 y 2 — Decreto 193/2019)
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

const EF = 'EDUCACION FISICA Y SALUD';

// --- 1° BÁSICO (EF01: 11 OAs oficiales) ---
registrarPlan('1° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Demostrar habilidades motrices básicas de locomoción, manipulación y estabilidad en una variedad de juegos y actividades físicas, como saltar con dos pies consecutivamente en una dirección, lanzar un balón hacia un compañero, caminar y correr consecutivamente, lanzar y recoger un balón, caminar sobre una línea manteniendo el control del cuerpo, realizar suspensiones, giros y rodadas o volteos.' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar acciones motrices con relación a sí mismo, a un objeto o un compañero, usando diferentes categorías de ubicación espacial y temporal, como derecha, izquierda, adelante, atrás, arriba, abajo, adentro, afuera, entre, al lado, antes, durante, después, rápido y lento.' },
    'OA 03': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Practicar una amplia gama de juegos con y sin oposición, con y sin colaboración, de persecución, individuales y colectivos.' },
    'OA 04': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar habilidades motrices básicas en diferentes entornos, como las plazas activas, el patio del colegio, parques, playas, entre otros.' },
    'OA 05': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar movimientos corporales, expresando sensaciones, ideas, estados de ánimo y emociones en variados espacios y a diferentes ritmos.' },
    'OA 06': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Ejecutar actividades físicas de intensidad moderada a vigorosa que incrementen la condición física, por medio de juegos y circuitos.' },
    'OA 07': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Practicar en su vida cotidiana actividades físicas de intensidad moderada a vigorosa de forma guiada, por medio de juegos tradicionales y actividades lúdicas.' },
    'OA 08': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Reconocer las sensaciones y respuestas corporales provocadas por la práctica de actividad física, como cambios del color de la piel, sudor, agitación, ritmo de respiración, cansancio y dificultad al hablar.' },
    'OA 09': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar actividades físicas en forma segura, demostrando la adquisición de hábitos de higiene, posturales y de vida saludable, como lavarse las manos y la cara después de la clase, mantener una correcta postura y comer una colación saludable antes y después de practicar actividad física.' },
    'OA 10': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Complementario', descripcion: 'Practicar juegos o actividades motrices para aprender a trabajar en equipo, asumiendo diferentes roles (respetar al otro, recoger los materiales solicitados o liderar si se le asigna ese rol).' },
    'OA 11': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Basal', descripcion: 'Practicar actividades físicas, demostrando comportamientos seguros como: realizar un calentamiento mediante un juego; escuchar y seguir instrucciones; utilizar implementos bajo supervisión; mantener su posición dentro de los límites establecidos para la actividad.' }
}, [
    [1, 'Unidad 1: Habilidades motrices básicas de locomoción, manipulación y estabilidad y hábitos seguros', [
        ['OA 01', [
            'Caminan, corren y saltan con ambos pies manteniendo control corporal, y lanzan y atrapan balones grandes con ambas manos.',
            'Alternan caminata y carrera continua en trayectos cortos deteniéndose con equilibrio en ambos pies.',
            'Realizan suspensiones breves en barras bajas y mantienen postura estable sobre un apoyo tras saltar.'
        ]],
        ['OA 02', [
            'Se desplazan aplicando nociones espaciales y temporales básicas (adelante, atrás, adentro, afuera, rápido y lento).',
            'Ubican su cuerpo y el balón arriba, abajo o entre implementos siguiendo consignas verbales inmediatas.',
            'Ajustan la velocidad de sus carreras y saltos diferenciando acciones ejecutadas antes, durante y después de una señal.'
        ]],
        ['OA 06', [
            'Participan activamente en circuitos motores lúdicos de intensidad moderada a vigorosa.',
            'Sostienen desplazamientos continuos de carrera suave, saltos y gateo en estaciones breves sin pausas prolongadas.',
            'Completan juegos de persecución y relevos manteniendo un ritmo activo acorde a su capacidad inicial.'
        ]],
        ['OA 08', [
            'Reconocen sudoración, agitación respiratoria y aumento de temperatura corporal tras juegos activos.',
            'Identifican el enrojecimiento facial y el aumento de la frecuencia de su respiración al finalizar un circuito motor.',
            'Expresan verbalmente sensaciones de calor, sed y dificultad para hablar inmediatamente después de correr.'
        ]],
        ['OA 09', [
            'Lavan sus manos y cara al finalizar la sesión y se hidratan con agua durante la clase.',
            'Mantienen la espalda erguida al sentarse en el patio y al transportar implementos livianos de juego.',
            'Consumen colaciones saludables antes o después de la clase evitando alimentos altos en azúcar.'
        ]],
        ['OA 11', [
            'Participan en juegos de calentamiento, respetan límites del patio y siguen instrucciones del docente.',
            'Se detienen de inmediato ante la señal acústica o visual del docente durante los juegos de locomoción.',
            'Utilizan aros, conos y balones blandos únicamente dentro de las zonas delimitadas y bajo supervisión.'
        ]]
    ]],
    [2, 'Unidad 2: Orientación espacio-temporal, juegos motores y trabajo colaborativo', [
        ['OA 01', [
            'Realizan giros, rodadas simples y desplazamientos sobre líneas manteniendo la estabilidad corporal.',
            'Ejecutan volteos laterales y rodadas sobre colchonetas protegiendo cabeza y cuello con control corporal.',
            'Lanzan balones hacia un compañero a corta distancia y los recogen tras un bote sin perder el equilibrio.'
        ]],
        ['OA 02', [
            'Ejecutan acciones motrices ubicándose respecto a objetos y compañeros (derecha, izquierda, arriba, abajo, entre, al lado).',
            'Pasan objetos por arriba, abajo o al lado de sus pares en cadenas cooperativas respetando la secuencia temporal.',
            'Identifican su lado derecho e izquierdo al desplazarse entre conos y compañeros en circuitos orientados.'
        ]],
        ['OA 03', [
            'Participan en juegos de persecución y colaboración simples respetando turnos y reglas básicas.',
            'Alternan roles de perseguidor y perseguido en juegos sin oposición y con oposición lúdica elemental.',
            'Colaboran en desafíos grupales individuales y colectivos integrando a todos sus compañeros de fila o grupo.'
        ]],
        ['OA 06', [
            'Mantienen participación continua en estaciones motrices que estimulan su resistencia y agilidad.',
            'Ejecutan saltos consecutivos dentro de aros y desplazamientos en zigzag a intensidad moderada a vigorosa.',
            'Demuestran incremento progresivo de su aguante en juegos motores grupales de duración creciente.'
        ]],
        ['OA 09', [
            'Adoptan posturas corporales adecuadas al sentarse, levantar colchonetas livianas y desplazarse.',
            'Practican hábitos de aseo de manos y rostro luego de trabajar en el suelo o con colchonetas compartidas.',
            'Beben agua en las pausas programadas reconociendo la importancia de hidratarse durante el juego.'
        ]],
        ['OA 10', [
            'Colaboran con sus compañeros recogiendo materiales y respetando el rol asignado en el juego.',
            'Esperan su turno en circuitos de rodadas y juegos motores tratando con amabilidad a sus pares.',
            'Asumen tareas simples de guía o encargado de grupo cuando el docente les asigna ese rol.'
        ]],
        ['OA 11', [
            'Utilizan balones, aros y cuerdas de forma segura bajo supervisión docente.',
            'Preparan su cuerpo mediante un juego inicial de movilidad antes de realizar giros y rodadas.',
            'Respetan la distancia de seguridad entre colchonetas y compañeros al ejecutar habilidades de estabilidad.'
        ]]
    ]],
    [3, 'Unidad 3: Expresión corporal, ritmo y juegos tradicionales', [
        ['OA 01', [
            'Coordinan saltos, desplazamientos y equilibrios estáticos y dinámicos en secuencias simples.',
            'Realizan giros corporales sobre dos pies y saltos rítmicos continuos en distintas direcciones.',
            'Mantienen posturas de equilibrio estático imitando figuras al detenerse la música.'
        ]],
        ['OA 05', [
            'Expresan estados de ánimo, animales o situaciones cotidianas mediante movimientos corporales a distintos ritmos.',
            'Adaptan la velocidad y amplitud de sus gestos corporales a pulsos musicales lentos, moderados y rápidos.',
            'Representan emociones e ideas simples utilizando variados niveles y trayectorias en el espacio común.'
        ]],
        ['OA 06', [
            'Ejecutan rondas activas y juegos rítmicos de intensidad moderada a vigorosa.',
            'Mantienen el movimiento continuo durante canciones motrices y bailes lúdicos grupales.',
            'Participan con entusiasmo en juegos de salto y desplazamiento rítmico que activan su sistema cardiorrespiratorio.'
        ]],
        ['OA 07', [
            'Practican juegos tradicionales chilenos (luche, rondas, saltar la cuerda, pillarse) transferibles a sus recreos.',
            'Reproducen de forma guiada juegos lúdicos tradicionales reconociéndolos como opciones activas para su tiempo libre.',
            'Saltan la cuerda o recorren el luche manteniendo ritmo continuo junto a compañeros en espacios cotidianos.'
        ]],
        ['OA 09', [
            'Traen y consumen colación saludable e hidratación apropiada asociada a la práctica física.',
            'Cuidan la postura de su tronco y extremidades al ejecutar desplazamientos expresivos y saltos en el luche.',
            'Realizan lavado de cara y manos al retornar al aula tras los juegos tradicionales en el patio.'
        ]],
        ['OA 11', [
            'Mantienen distancia segura con sus pares durante desplazamientos rítmicos y expresivos.',
            'Participan en un juego de calentamiento rítmico previo a las rondas y saltos con cuerda.',
            'Manipulan cuerdas y tizas dentro de los sectores asignados atendiendo a las indicaciones del docente.'
        ]]
    ]],
    [4, 'Unidad 4: Juegos colectivos en diversos entornos, vida activa y seguridad', [
        ['OA 01', [
            'Integran habilidades de locomoción, manipulación y estabilidad en recorridos recreativos continuos.',
            'Lanzan y reciben implementos variados en movimiento mientras sortean obstáculos simples del entorno.',
            'Caminan sobre bordes bajos y saltan obstáculos pequeños manteniendo la estabilidad corporal al aire libre.'
        ]],
        ['OA 03', [
            'Practican juegos individuales y colectivos con y sin oposición aceptando las reglas acordadas.',
            'Participan en juegos de persecución y relevos grupales resolviendo las tareas sin empujar a sus compañeros.',
            'Alternan juegos cooperativos y desafíos individuales adaptándose a las dinámicas del grupo.'
        ]],
        ['OA 04', [
            'Ejecutan habilidades motrices básicas en patios, parques o áreas verdes escolares cuidando el entorno.',
            'Adaptan sus carreras, saltos y equilibrios a superficies naturales como pasto, tierra o senderos seguros.',
            'Exploran juegos en plazas activas o parques cercanos siguiendo las orientaciones espaciales del docente.'
        ]],
        ['OA 06', [
            'Completan circuitos recreativos manteniendo esfuerzo físico moderado a vigoroso.',
            'Ejecutan juegos continuos al aire libre que fortalecen su resistencia general y agilidad motriz.',
            'Sostienen desplazamientos activos en estaciones variadas demostrando progreso respecto al inicio del año.'
        ]],
        ['OA 08', [
            'Identifican señales de cansancio y recuperación respiratoria al terminar los juegos.',
            'Diferencian sus sensaciones corporales antes de jugar y luego de correr en espacios abiertos.',
            'Reconocen cuándo necesitan hidratarse o descansar brevemente según su agitación y sudoración.'
        ]],
        ['OA 09', [
            'Demuestran autonomía inicial en sus rutinas de aseo personal e hidratación post-ejercicio.',
            'Mantienen una postura segura al transportar materiales y al descansar tras recorridos al aire libre.',
            'Seleccionan agua y alimentos saludables para recuperar energía después de jornadas lúdicas prolongadas.'
        ]],
        ['OA 10', [
            'Trabajan en equipo asumiendo turnos de liderazgo guiado y trato respetuoso.',
            'Ordenan y guardan los implementos recreativos utilizados en conjunto al término de cada estación.',
            'Valoran la participación de todos sus compañeros durante juegos colectivos en espacios abiertos.'
        ]],
        ['OA 11', [
            'Cumplen normas de seguridad y calentamiento lúdico en actividades al aire libre.',
            'Permanecen en todo momento dentro de los límites visuales y físicos fijados en parques o patios amplios.',
            'Siguen paso a paso las indicaciones preventivas del docente al utilizar juegos o implementos exteriores.'
        ]]
    ]]
]);

// --- 2° BÁSICO (EF02: 11 OAs oficiales) ---
registrarPlan('2° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Demostrar habilidades motrices básicas de locomoción, manipulación y estabilidad en diferentes direcciones, alturas y niveles, como saltar de forma continua en un pie y luego en el otro, botear un balón mientras camina, mantener el equilibrio sobre una base a una pequeña altura, realizar suspensiones, giros y rodadas o volteos.' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar acciones motrices que presenten una solución a un problema, por ejemplo, agrupaciones, representaciones de símbolos, letras, números o figuras geométricas.' },
    'OA 03': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Practicar una amplia gama de juegos con y sin oposición, con y sin colaboración, de persecución, individuales y colectivos.' },
    'OA 04': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar habilidades motrices básicas en diferentes entornos, como plazas activas, patio del colegio, playa, entre otros, utilizando referencias (rutas, mapas, símbolos, etc.) guiados por el profesor.' },
    'OA 05': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar movimientos corporales, expresando sensaciones, ideas, estados de ánimo y emociones en variados espacios y a diferentes ritmos e intensidades.' },
    'OA 06': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Ejecutar actividades físicas de intensidad moderada a vigorosa que incrementen la condición física por medio de juegos y circuitos.' },
    'OA 07': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Ejecutar e incorporar a su vida cotidiana juegos y actividades físicas de intensidad moderada a vigorosa (cinco veces por semana), como juegos tradicionales, saltar la cuerda y realizar caminatas al aire libre.' },
    'OA 08': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Describir las sensaciones y respuestas corporales provocadas por la práctica de actividad física, como cambios del color de la piel, sudor, agitación, ritmo de respiración, cansancio y dificultad al hablar.' },
    'OA 09': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar actividades físicas en forma segura, demostrando la adquisición de hábitos de higiene, posturales y de vida saludable, como lavarse las manos y la cara después de la clase, mantener una correcta postura y comer una colación saludable antes y luego de la práctica de actividad física.' },
    'OA 10': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Complementario', descripcion: 'Practicar juegos o actividades motrices para aprender a trabajar en equipo, asumiendo diferentes roles (respetar al otro, recoger los materiales solicitados o liderar si se le asigna ese rol).' },
    'OA 11': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Basal', descripcion: 'Practicar actividades físicas, demostrando comportamientos seguros, como: realizar un calentamiento mediante un juego; escuchar y seguir instrucciones; utilizar implementos bajo supervisión; mantener su posición dentro de los límites establecidos para la actividad.' }
}, [
    [1, 'Unidad 1: Control de habilidades motrices en distintas direcciones, alturas y niveles', [
        ['OA 01', [
            'Saltan continuamente alternando pies, botean un balón caminando y mantienen equilibrio sobre bancas bajas.',
            'Realizan suspensiones controladas en barras y se desplazan en diferentes direcciones y niveles espaciales.',
            'Ejecutan lanzamientos y recepciones en alturas variadas ajustando la posición de manos y pies.'
        ]],
        ['OA 02', [
            'Resuelven desafíos motrices grupales formando figuras geométricas, letras y agrupaciones rápidas.',
            'Representan números o símbolos mediante desplazamientos y posturas corporales coordinadas en parejas o tríos.',
            'Encuentran soluciones motrices eficientes frente a consignas de agrupación por tiempo o cantidad.'
        ]],
        ['OA 06', [
            'Ejecutan circuitos y juegos motores vigorosos incrementando su resistencia general.',
            'Combinan saltos en un pie, carreras cortas y cambios de nivel en estaciones de esfuerzo moderado a vigoroso.',
            'Mantienen la continuidad motriz durante bloques de juego activo superando pausas innecesarias.'
        ]],
        ['OA 08', [
            'Describen con sus palabras cambios en respiración, latidos y temperatura tras correr o saltar.',
            'Identifican la presencia de sudoración y fatiga muscular luego de circuitos en distintas alturas y direcciones.',
            'Explican por qué les cuesta más hablar mientras sostienen un juego de persecución vigoroso.'
        ]],
        ['OA 09', [
            'Realizan higiene de manos y rostro, hidratación con agua y mantienen postura alineada.',
            'Consumen colación saludable después de la clase valorando su aporte para reponer energía.',
            'Conservan una postura estable al subir y bajar de bancas o bases de equilibrio de pequeña altura.'
        ]],
        ['OA 11', [
            'Realizan calentamiento guiado mediante juegos y respetan zonas seguras de trabajo.',
            'Utilizan bancas, colchonetas y balones siguiendo las instrucciones de uso seguro entregadas por el docente.',
            'Mantienen su ubicación dentro de los límites demarcados al ejecutar saltos y desplazamientos rápidos.'
        ]]
    ]],
    [2, 'Unidad 2: Resolución de problemas motores y juegos colaborativos y de oposición', [
        ['OA 01', [
            'Ejecutan rodadas, giros, lanzamientos con puntería y recepciones en desplazamiento.',
            'Controlan el bote del balón mientras esquivan compañeros u obstáculos en distintas direcciones.',
            'Realizan apoyos y giros seguros sobre colchonetas conectando la salida con un desplazamiento fluido.'
        ]],
        ['OA 02', [
            'Adaptan desplazamientos y pases para superar obstáculos y retos cooperativos simples.',
            'Proponen soluciones corporales en equipo para trasladar objetos sin que toquen el suelo.',
            'Resuelven problemas de ocupación espacial formando agrupaciones rápidas según reglas variables.'
        ]],
        ['OA 03', [
            'Participan en juegos colectivos con colaboración y oposición simple respetando reglas.',
            'Practican juegos de persecución por parejas y equipos asumiendo roles de ataque y escape con respeto.',
            'Integran habilidades de cooperación en retos grupales sin exclusión de compañeros.'
        ]],
        ['OA 06', [
            'Sostienen esfuerzo moderado a vigoroso en relevos y juegos de persecución por equipos.',
            'Aumentan progresivamente el tiempo de participación activa en circuitos de agilidad y velocidad lúdica.',
            'Ejecutan tareas motrices dinámicas que estimulan su resistencia cardiovascular durante toda la sesión.'
        ]],
        ['OA 09', [
            'Seleccionan colaciones saludables e hidratación adecuada para los días de actividad física.',
            'Cumplen rutinas autónomas de lavado de manos y cara luego de manipular balones y colchonetas.',
            'Cuidan la alineación de su espalda y rodillas al recoger o trasladar implementos deportivos.'
        ]],
        ['OA 10', [
            'Asumen roles rotativos de capitán, encargado de implementos y colaborador respetuoso.',
            'Resuelven desacuerdos simples durante los juegos escuchando a sus pares y acatando el turno asignado.',
            'Apoyan a sus compañeros en tareas grupales de recolección y orden del material al concluir la clase.'
        ]],
        ['OA 11', [
            'Manipulan balones, cuerdas, conos y colchonetas siguiendo normas de prevención de accidentes.',
            'Ejecutan juegos de activación inicial antes de participar en dinámicas de persecución y oposición.',
            'Respetan los límites del campo de juego y las indicaciones verbales para evitar choques entre grupos.'
        ]]
    ]],
    [3, 'Unidad 3: Expresión rítmica corporal y juegos tradicionales cotidianos', [
        ['OA 01', [
            'Combinan equilibrios, saltos y giros controlados siguiendo pulsos musicales.',
            'Saltan en un pie y alternan apoyos en distintas direcciones y alturas integrando desplazamientos rítmicos.',
            'Ejecutan giros suaves y detenciones equilibradas en diferentes niveles corporales (bajo, medio y alto).'
        ]],
        ['OA 05', [
            'Expresan ideas y emociones variando ritmo, amplitud e intensidad de sus movimientos corporales.',
            'Exploran desplazamientos expresivos en variados espacios modificando energía y velocidad según el estímulo.',
            'Comunican estados de ánimo mediante gestos y secuencias corporales coordinadas en grupo.'
        ]],
        ['OA 06', [
            'Participan en secuencias rítmicas y juegos activos que elevan la frecuencia cardiorrespiratoria.',
            'Sostienen saltos continuos con cuerda y bailes lúdicos de intensidad moderada a vigorosa.',
            'Ejecutan circuitos musicales dinámicos demostrando resistencia acorde a su nivel escolar.'
        ]],
        ['OA 07', [
            'Practican salto a la cuerda y juegos tradicionales chilenos promoviendo recreos activos diarios.',
            'Relatan su participación semanal en caminatas al aire libre o juegos activos cotidianos fuera de la clase.',
            'Organizan junto a sus pares secuencias lúdicas tradicionales replicables cinco veces por semana en su hogar o escuela.'
        ]],
        ['OA 09', [
            'Cuidan su higiene personal y postura corporal durante ejercicios rítmicos y de suelo.',
            'Se hidratan con agua al terminar secuencias rítmicas y saltos repetidos con cuerda.',
            'Consumen colaciones saludables acordes al gasto energético de los juegos tradicionales.'
        ]],
        ['OA 11', [
            'Respetan el espacio personal y grupal durante coreografías lúdicas.',
            'Realizan movilidad lúdica de calentamiento previo a saltar la cuerda o ejecutar giros expresivos.',
            'Utilizan cuerdas y cintas rítmicas de manera segura atendiendo las instrucciones del profesor.'
        ]]
    ]],
    [4, 'Unidad 4: Actividad física guiada en el entorno con rutas y símbolos', [
        ['OA 01', [
            'Aplican locomoción, manipulación y estabilidad superando estaciones en espacios abiertos.',
            'Sortean desniveles bajos, líneas y obstáculos naturales manteniendo el control corporal en desplazamiento.',
            'Botean y lanzan implementos con precisión en estaciones dispuestas al aire libre.'
        ]],
        ['OA 03', [
            'Juegan cooperativamente en equipos aplicando acuerdos y respeto por todos los participantes.',
            'Practican juegos de persecución e intercambio de roles en áreas abiertas cumpliendo las reglas establecidas.',
            'Participan en dinámicas colectivas con y sin oposición valorando el esfuerzo grupal por sobre el resultado.'
        ]],
        ['OA 04', [
            'Recorren circuitos en el patio o áreas verdes siguiendo mapas simples, flechas y símbolos con guía docente.',
            'Ejecutan habilidades motrices básicas en plazas activas o parques interpretando referencias espaciales visuales.',
            'Identifican puntos de control y rutas señalizadas en el entorno escolar con apoyo del profesor.'
        ]],
        ['OA 06', [
            'Participan en caminatas activas y estaciones motrices al aire libre.',
            'Sostienen un ritmo vigoroso en recorridos de orientación lúdica y juegos de desplazamiento en terreno abierto.',
            'Completan circuitos recreativos en el entorno demostrando mejora en su resistencia física general.'
        ]],
        ['OA 08', [
            'Comparan sus sensaciones corporales en reposo, esfuerzo vigoroso y vuelta a la calma.',
            'Describen cambios en sudoración, color de la piel y frecuencia respiratoria tras caminar o trotar en exteriores.',
            'Asocian la disminución gradual de la agitación con el proceso de recuperación física post-actividad.'
        ]],
        ['OA 09', [
            'Aplican protección solar, hidratación y aseo personal al realizar actividad física exterior.',
            'Adoptan posturas erguidas durante caminatas guiadas y al descansar entre estaciones.',
            'Consumen colaciones saludables y lavan sus manos antes y después de las actividades en parques o patios.'
        ]],
        ['OA 10', [
            'Colaboran solidariamente para que todo su equipo complete los recorridos de orientación.',
            'Asumen responsabilidades rotativas de lectura de símbolos, cuidado de materiales y apoyo a compañeros.',
            'Respetan los turnos de liderazgo guiado dentro de su grupo durante los desafíos al aire libre.'
        ]],
        ['OA 11', [
            'Cumplen límites perimetrales e instrucciones de seguridad en espacios abiertos.',
            'Inician los recorridos en terreno con un juego de calentamiento guiado adecuado al espacio.',
            'Utilizan equipamiento recreativo de plazas o áreas verdes bajo supervisión permanente del docente.'
        ]]
    ]]
]);

// --- 3° BÁSICO (EF03: 11 OAs oficiales) ---
registrarPlan('3° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Demostrar capacidad para ejecutar de forma combinada las habilidades motrices básicas de locomoción, manipulación y estabilidad en diferentes direcciones, alturas y niveles, por ejemplo, correr y lanzar un objeto con una mano, caminar sobre una línea y realizar un giro de 180° en un pie.' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar acciones motrices que presenten una solución a un problema, reconociendo diversos criterios (tiempo, espacio y número de personas), por ejemplo, juegos de uno contra uno, juegos en grupos reducidos y juegos con superioridad numérica.' },
    'OA 03': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Practicar juegos pre-deportivos con reglas y espacios adaptados, aplicando los principios generales de juego, como avanzar y retroceder en bloque, recuperar el balón, acompañar la jugada y la visión periférica.' },
    'OA 04': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar actividades físicas y/o lúdicas en diferentes entornos, aplicando medidas para conservar limpios y ordenados los espacios, como: jugar en plazas activas; jugar un partido en la plaza o la playa; realizar caminatas en el entorno natural; andar en bicicleta en un parque o camino rural.' },
    'OA 05': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar movimientos o elementos de danzas tradicionales de forma coordinada, utilizando actividades rítmicas y lúdicas de forma individual o grupal.' },
    'OA 06': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Ejecutar actividades físicas de intensidad moderada a vigorosa que desarrollen la condición física por medio de la práctica de ejercicios de resistencia cardiovascular, fuerza, flexibilidad y velocidad, mejorando sus resultados personales.' },
    'OA 07': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Practicar de manera regular y autónoma actividades físicas de intensidad moderada a vigorosa, como saltar la cuerda y caminar hasta el colegio.' },
    'OA 08': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Describir y registrar las respuestas corporales provocadas por la práctica de actividad física, como aumento de la frecuencia cardíaca y respiratoria.' },
    'OA 09': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar actividades físicas en forma segura, demostrando la adquisición de hábitos de higiene, posturales y de vida saludable, como utilizar protección solar, lavarse y cambiarse de ropa después de la clase, hidratarse con agua y comer una colación saludable después de la práctica de actividad física.' },
    'OA 10': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Complementario', descripcion: 'Practicar actividades físicas y/o juegos colectivos con responsabilidad y honestidad, cumpliendo las reglas, los roles asignados y los principios de un juego limpio.' },
    'OA 11': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Basal', descripcion: 'Practicar actividades físicas, demostrando comportamientos seguros, como: participar en actividades de calentamiento en forma apropiada; escuchar y seguir instrucciones; mantener su posición dentro de los límites establecidos para la actividad; asegurar que el espacio esté libre de obstáculos.' }
}, [
    [1, 'Unidad 1: Combinación de habilidades motrices básicas y desarrollo de la condición física', [
        ['OA 01', [
            'Combinan carrera y lanzamiento a una mano, saltos con giros de 180° y equilibrios dinámicos fluidos.',
            'Caminan sobre una línea o viga baja ejecutando un giro de 180° en un pie sin perder el control corporal.',
            'Enlazan desplazamientos en diferentes direcciones, alturas y niveles con recepciones precisas de balones.'
        ]],
        ['OA 02', [
            'Resuelven situaciones motrices en grupos reducidos ajustando tiempo, espacio disponible y número de compañeros.',
            'Toman decisiones rápidas de desplazamiento en desafíos de uno contra uno aprovechando espacios libres.',
            'Coordinan acciones colectivas en grupos pequeños modificando trayectorias según el tiempo asignado.'
        ]],
        ['OA 06', [
            'Realizan circuitos de resistencia, velocidad, fuerza con propio peso y flexibilidad superando sus marcas iniciales.',
            'Ejecutan ejercicios de fuerza de tronco y extremidades con autocarga a intensidad moderada a vigorosa.',
            'Registran avances personales en carreras de velocidad corta y pruebas simples de flexibilidad articular.'
        ]],
        ['OA 08', [
            'Miden de forma simple y registran el aumento de sus pulsaciones y respiración tras el ejercicio.',
            'Diferencian la frecuencia cardíaca de reposo respecto a la alcanzada luego de circuitos de velocidad y resistencia.',
            'Describen en una bitácora escolar las respuestas respiratorias observadas en distintas estaciones físicas.'
        ]],
        ['OA 09', [
            'Se hidratan con agua, cuidan su postura y realizan cambio de polera e higiene al terminar la clase.',
            'Aplican protector solar antes de ejercitarse en patios descubiertos y consumen colación saludable al cierre.',
            'Mantienen alineación postural correcta durante ejercicios de fuerza y estiramiento en colchonetas.'
        ]],
        ['OA 11', [
            'Participan activamente en el calentamiento y verifican que el área de juego esté libre de obstáculos.',
            'Escuchan y cumplen las instrucciones de seguridad manteniendo su ubicación dentro de los límites establecidos.',
            'Ejecutan ejercicios de preparación articular y muscular adecuados antes de carreras y saltos intensos.'
        ]]
    ]],
    [2, 'Unidad 2: Juegos predeportivos, principios generales de juego y juego limpio', [
        ['OA 01', [
            'Encadenan desplazamientos, recepciones, botes y pases precisos en situaciones dinámicas.',
            'Combinan carrera con cambio de dirección y lanzamiento a objetivos o zonas de anotación en movimiento.',
            'Mantienen estabilidad corporal al frenar y pivotear tras recibir un móvil en juego.'
        ]],
        ['OA 02', [
            'Resuelven juegos de 1 contra 1 y superioridad numérica (2 contra 1, 3 contra 2) ocupando espacios libres.',
            'Ajustan el ritmo del pase y del desplazamiento en función del tiempo restante y la cantidad de defensores.',
            'Buscan líneas de pase despejadas para resolver situaciones motrices en grupos reducidos.'
        ]],
        ['OA 03', [
            'Aplican principios predeportivos: avanzar y retroceder en bloque, acompañar la jugada y usar visión periférica.',
            'Ejecutan acciones orientadas a recuperar el balón sin cometer faltas de contacto innecesarias.',
            'Mantienen amplitud y apoyo constante al compañero con balón en juegos con reglas y espacios adaptados.'
        ]],
        ['OA 06', [
            'Desarrollan velocidad de reacción y resistencia aeróbica mediante juegos predeportivos continuos.',
            'Sostienen desplazamientos intermitentes de intensidad moderada a vigorosa mejorando su rendimiento personal.',
            'Combinan aceleraciones breves y recuperación activa durante encuentros predeportivos reducidos.'
        ]],
        ['OA 09', [
            'Mantienen hábitos de hidratación, higiene y colación saludable post-esfuerzo.',
            'Se lavan rostro y manos y realizan cambio de polera al concluir partidos predeportivos intensos.',
            'Cuidan la postura corporal al recoger implementos y ejecutar pausas de hidratación.'
        ]],
        ['OA 10', [
            'Cumplen con honestidad las reglas acordadas y aceptan resultados practicando el juego limpio.',
            'Asumen con responsabilidad distintos roles en el equipo (atacante, defensor, encargado de puntaje o material).',
            'Reconocen errores o faltas propias durante el juego predeportivo promoviendo la convivencia respetuosa.'
        ]],
        ['OA 11', [
            'Utilizan implementos predeportivos cuidando su integridad y la de sus compañeros.',
            'Realizan un calentamiento específico con balón antes de iniciar situaciones de oposición y persecución.',
            'Respetan los límites de la cancha y retiran conos u obstáculos sueltos que puedan provocar tropiezos.'
        ]]
    ]],
    [3, 'Unidad 3: Danzas tradicionales, coordinación rítmica y vida activa autónoma', [
        ['OA 01', [
            'Coordinan desplazamientos laterales, giros y zapateos o pasos rítmicos con control postural.',
            'Combinan saltos suaves y cambios de dirección con giros controlados en diferentes niveles espaciales.',
            'Manipulan pañuelos u otros elementos folclóricos manteniendo el equilibrio y fluidez del desplazamiento.'
        ]],
        ['OA 05', [
            'Ejecutan grupalmente pasos y desplazamientos básicos de danzas tradicionales chilenas manteniendo el pulso musical.',
            'Coordinan figuras coreográficas en parejas o rondas respetando entradas, pausas y cambios de frase musical.',
            'Demuestran expresividad y ritmo en actividades lúdicas y folclóricas de carácter individual y colectivo.'
        ]],
        ['OA 06', [
            'Mejoran flexibilidad articular y resistencia mediante rutinas rítmicas de intensidad moderada a vigorosa.',
            'Sostienen secuencias continuas de pasos folclóricos y juegos rítmicos fortaleciendo su capacidad aeróbica.',
            'Superan sus registros personales de amplitud de movimiento en sesiones de flexibilidad post-danza.'
        ]],
        ['OA 07', [
            'Incorporan hábitos activos semanales como salto con cuerda, caminatas y juegos recreativos autónomos.',
            'Practican con regularidad desplazamientos activos hacia el colegio o circuitos lúdicos en su tiempo libre.',
            'Comparten un registro semanal de actividades físicas moderadas a vigorosas realizadas de manera autónoma.'
        ]],
        ['OA 09', [
            'Demuestran postura adecuada y hábitos de higiene personal en las sesiones de expresión rítmica.',
            'Hidratan su organismo con agua durante las pausas de ensayo folclórico y cambian su ropa húmeda al finalizar.',
            'Consumen colación saludable después de las prácticas rítmicas prolongadas.'
        ]],
        ['OA 10', [
            'Colaboran con respeto e inclusión en el montaje grupal de bailes tradicionales.',
            'Cumplen responsablemente el rol asignado dentro de la pareja o cuadro folclórico sin discriminar a sus pares.',
            'Practican honestidad y empatía al co-evaluar el desempeño rítmico del grupo.'
        ]],
        ['OA 11', [
            'Realizan movilidad articular previa y vuelta a la calma segura en cada sesión.',
            'Verifican que la superficie de baile esté despejada de mochilas, botellas u objetos antes de desplazarse.',
            'Siguen las indicaciones espaciales del docente manteniendo distancias seguras en giros y zapateos.'
        ]]
    ]],
    [4, 'Unidad 4: Actividad física en diversos entornos, cuidado ambiental y seguridad', [
        ['OA 03', [
            'Organizan partidos predeportivos adaptados aplicando recuperación del balón y cooperación colectiva.',
            'Mantienen visión periférica y acompañamiento constante al compañero durante encuentros en espacios abiertos.',
            'Ajustan el avance y retroceso en bloque según las dimensiones del campo de juego exterior.'
        ]],
        ['OA 04', [
            'Practican caminatas y juegos activos al aire libre dejando limpios y ordenados todos los espacios utilizados.',
            'Ejecutan juegos en plazas activas, parques o canchas comunitarias aplicando normas de cuidado ambiental.',
            'Recogen residuos y ordenan implementos propios y grupales al concluir caminatas o paseos en bicicleta.'
        ]],
        ['OA 06', [
            'Evalúan sus progresos anuales en resistencia, fuerza, velocidad y flexibilidad.',
            'Completan circuitos al aire libre de intensidad moderada a vigorosa demostrando mejora respecto a la unidad inicial.',
            'Combinan desplazamientos prolongados y ejercicios funcionales en estaciones naturales o plazas activas.'
        ]],
        ['OA 08', [
            'Comparan sus registros de frecuencia cardíaca de reposo, esfuerzo y recuperación.',
            'Identifican qué juegos en el entorno natural elevan en mayor medida su ritmo cardíaco y respiratorio.',
            'Anotan sus sensaciones corporales tras caminatas o juegos activos diferenciando intensidad moderada y vigorosa.'
        ]],
        ['OA 09', [
            'Aplican protector solar, gorro e hidratación permanente en actividades físicas al aire libre.',
            'Practican lavado de manos y cambio de vestimenta al regresar de jornadas deportivas en parques o plazas.',
            'Eligen colaciones saludables y agua pura en lugar de bebidas azucaradas durante salidas activas.'
        ]],
        ['OA 10', [
            'Demuestran honestidad, compañerismo y responsabilidad en festivales recreativos de cierre.',
            'Respetan reglas acordadas y turnos de participación en juegos colectivos sin supervisión directa constante.',
            'Ejercen juego limpio aceptando victorias y derrotas con respeto hacia adversarios y compañeros.'
        ]],
        ['OA 11', [
            'Respetan perímetros e instrucciones de seguridad en actividades fuera del gimnasio o sala.',
            'Inspeccionan el terreno natural antes de jugar para retirar ramas, piedras u obstáculos peligrosos.',
            'Ejecutan calentamiento apropiado al clima y tipo de superficie antes de iniciar recorridos o partidos.'
        ]]
    ]]
]);

// --- 4° BÁSICO (EF04: 11 OAs oficiales) ---
registrarPlan('4° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Demostrar control en la ejecución de las habilidades motrices básicas de locomoción, manipulación y estabilidad en diferentes direcciones, alturas y niveles; por ejemplo: atrapar un objeto con una mano a diferentes alturas, desplazarse botando un objeto en zigzag y saltar, caminar sobre una base a una pequeña altura y realizar un giro de 360° en un solo pie.' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar juegos colectivos y crear estrategias con el apoyo del docente para resolver problemas en relación con el tiempo, el espacio y el número de personas; por ejemplo: dar cinco pases sin que el equipo rival lo intercepte o sin que el objeto caiga.' },
    'OA 03': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Practicar juegos pre-deportivos con reglas y espacios adaptados, aplicando los principios generales de juego, como acoplarse en ataque y replegarse en defensa, utilizar el campo de juego a lo largo y ancho, o reconocer el espacio del adversario.' },
    'OA 04': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar actividades físicas y/o lúdicas en diferentes entornos, aplicando medidas para conservar limpios y ordenados los espacios, como: jugar en plazas activas; jugar un partido en la plaza o la playa; realizar caminatas en el entorno natural; andar en bicicleta en un parque o camino rural.' },
    'OA 05': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar movimientos o elementos de danzas tradicionales de forma coordinada, utilizando actividades rítmicas y lúdicas de forma individual o grupal.' },
    'OA 06': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Ejecutar actividades físicas de intensidad moderada a vigorosa que desarrollen la condición física por medio de la práctica de ejercicios de resistencia cardiovascular, fuerza, flexibilidad y velocidad, mejorando sus resultados personales.' },
    'OA 07': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Practicar de manera regular y autónoma actividades físicas de intensidad moderada a vigorosa, como saltar la cuerda y caminar hasta el colegio.' },
    'OA 08': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Medir y registrar las respuestas corporales provocadas por la práctica de actividad física, como el pulso o los cambios en la respiración.' },
    'OA 09': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar actividades físicas en forma segura, demostrando la adquisición de hábitos de higiene, posturales y de vida saludable, como utilizar protección solar, lavarse y cambiarse de ropa después de la clase, hidratarse con agua y comer una colación saludable después de la práctica de actividad física.' },
    'OA 10': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Complementario', descripcion: 'Practicar actividades físicas y/o juegos colectivos con responsabilidad y honestidad, cumpliendo las reglas y los roles asignados, respetando las decisiones de la autoridad y organizar equitativamente los equipos.' },
    'OA 11': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Basal', descripcion: 'Practicar actividades físicas, demostrando comportamientos seguros, como: realizar un calentamiento en forma apropiada; utilizar de manera adecuada los materiales y las instalaciones para evitar situaciones de riesgo; escuchar y seguir instrucciones; asegurar que el espacio esté libre de obstáculos.' }
}, [
    [1, 'Unidad 1: Dominio y precisión de habilidades motrices combinadas y condición física', [
        ['OA 01', [
            'Atrapan objetos a distintas alturas con una mano, botean en zigzag con salto y realizan giros de 360° con equilibrio.',
            'Caminan sobre una base elevada manteniendo estabilidad corporal al cambiar de dirección o altura.',
            'Combinan carrera, salto y recepción precisa en movimiento demostrando control segmentario.'
        ]],
        ['OA 06', [
            'Ejecutan series y circuitos de resistencia, fuerza, velocidad y flexibilidad superando sus registros personales.',
            'Sostienen esfuerzos aeróbicos y de velocidad intermitente en intensidad moderada a vigorosa.',
            'Identifican progresos individuales en test formativos de flexibilidad y fuerza muscular general.'
        ]],
        ['OA 08', [
            'Toman su pulso radial o carotídeo antes e inmediatamente después del esfuerzo físico y lo registran.',
            'Registran cambios en la frecuencia respiratoria comparando circuitos de baja y alta exigencia.',
            'Explican cómo varía el tiempo de recuperación de su pulso tras ejercicios continuos.'
        ]],
        ['OA 09', [
            'Realizan higiene corporal, cambio de indumentaria e hidratación constante con agua.',
            'Aplican protector solar antes de ejercitarse en espacios exteriores y adoptan posturas erguidas en ejercicios de fuerza.',
            'Consumen colaciones equilibradas posteriores a la clase favoreciendo su recuperación física.'
        ]],
        ['OA 11', [
            'Ejecutan calentamiento apropiado y revisan seguridad de implementos e instalaciones antes de iniciar.',
            'Despejan el área de trabajo de objetos sueltos y respetan las zonas de aterrizaje en saltos y giros.',
            'Siguen con atención las instrucciones del docente al utilizar bases de equilibrio o vallas bajas.'
        ]]
    ]],
    [2, 'Unidad 2: Estrategias colectivas, juegos predeportivos y conformación equitativa de equipos', [
        ['OA 01', [
            'Demuestran control técnico en pases, conducciones, recepciones y lanzamientos en movimiento.',
            'Ejecutan cambios rápidos de ritmo y dirección manteniendo el dominio del implemento en espacios reducidos.',
            'Atrapan balones a diferentes alturas y los proyectan hacia compañeros en carrera sin perder estabilidad.'
        ]],
        ['OA 02', [
            'Crean acuerdos estratégicos simples con apoyo docente para mantener posesión (ej. secuencia de cinco pases).',
            'Diseñan con su equipo soluciones espaciales y temporales para superar marcas rivales sin perder el móvil.',
            'Evalúan en conjunto por qué funcionó o falló una estrategia de juego colectivo y la ajustan.'
        ]],
        ['OA 03', [
            'Utilizan amplitud y profundidad de la cancha, acoplándose en ataque y replegándose en defensa en predeportes.',
            'Reconocen las zonas ocupadas por el adversario para generar líneas de pase o interceptación reglamentaria.',
            'Practican juegos predeportivos con reglas adaptadas aplicando transiciones ordenadas entre ataque y defensa.'
        ]],
        ['OA 06', [
            'Mantienen intensidad moderada a vigorosa durante encuentros predeportivos reducidos.',
            'Mejoran su velocidad de desplazamiento y resistencia en partidos continuos con pausas activas breves.',
            'Ejecutan ejercicios complementarios de agilidad y fuerza explosiva orientados al rendimiento saludable.'
        ]],
        ['OA 10', [
            'Organizan equipos equitativos e inclusivos, respetando reglas, roles y decisiones arbitrales.',
            'Cumplen con honestidad las faltas y límites reglamentarios aceptando las resoluciones de quien arbitra.',
            'Asumen con responsabilidad roles asignados dentro del equipo priorizando el respeto y el juego limpio.'
        ]],
        ['OA 11', [
            'Manipulan bastones, balones, redes y petos previniendo colisiones y riesgos.',
            'Realizan un calentamiento específico previo a juegos predeportivos de contacto o alta velocidad.',
            'Verifican que arcos, postes y demarcaciones de cancha se encuentren firmes y sin obstáculos cercanos.'
        ]]
    ]],
    [3, 'Unidad 3: Danzas folclóricas tradicionales, ritmo y práctica física autónoma', [
        ['OA 05', [
            'Ejecutan coreografías completas de danzas tradicionales de distintas zonas de Chile con coordinación rítmica y espacial.',
            'Mantienen fluidez en desplazamientos, giros y uso de implementos típicos (pañuelos, sombreros) siguiendo el compás.',
            'Coordinan entradas, cruces y remates finales en forma grupal ajustándose a la estructura musical tradicional.'
        ]],
        ['OA 06', [
            'Trabajan resistencia aeróbica, postura y flexibilidad mediante secuencias rítmicas continuas.',
            'Superan marcas personales en ejercicios de movilidad articular y resistencia rítmica de intensidad moderada a vigorosa.',
            'Sostienen el ritmo de ejecución coreográfica sin perder precisión técnica hacia el final de la danza.'
        ]],
        ['OA 07', [
            'Registran prácticas autónomas semanales de actividad física moderada a vigorosa fuera del horario de clases.',
            'Practican regularmente actividades como saltar la cuerda, caminar al colegio o andar en bicicleta de forma segura.',
            'Planifican pausas y juegos activos en sus recreos diarios fomentando la vida activa entre pares.'
        ]],
        ['OA 09', [
            'Cuidan alineación postural, aseo personal y alimentación saludable asociada al gasto energético.',
            'Se hidratan con agua y realizan cambio de polera e higiene corporal al concluir ensayos de danza.',
            'Aplican protección solar cuando las prácticas rítmicas o juegos autónomos se realizan al aire libre.'
        ]],
        ['OA 10', [
            'Participan colaborativamente respetando los ritmos de aprendizaje motriz de todos sus compañeros.',
            'Organizan parejas y grupos de ensayo de manera equitativa aceptando los roles asignados en la coreografía.',
            'Demuestran respeto y honestidad durante instancias de coevaluación grupal de bailes tradicionales.'
        ]],
        ['OA 11', [
            'Ejecutan estiramientos y vuelta a la calma segura al concluir la práctica expresivo-motriz.',
            'Preparan articulaciones de tobillos, rodillas y columna mediante un calentamiento apropiado para el baile.',
            'Mantienen el espacio escénico libre de objetos y respetan distancias seguras en desplazamientos colectivos.'
        ]]
    ]],
    [4, 'Unidad 4: Juegos y actividad física en el entorno natural, salud y autocuidado', [
        ['OA 02', [
            'Resuelven desafíos motores cooperativos al aire libre optimizando tiempo y recursos del equipo.',
            'Acuerdan estrategias colectivas con apoyo docente para superar pruebas de desplazamiento y precisión en grupo.',
            'Ajustan la distribución de integrantes en el espacio abierto para cumplir objetivos motores sin que caiga el implemento.'
        ]],
        ['OA 03', [
            'Aplican principios ofensivos y defensivos generales en torneos recreativos adaptados.',
            'Aprovechan lo largo y ancho del terreno de juego en parques o canchas exteriores para crear ventajas colectivas.',
            'Identifican espacios vulnerables del rival y repliegan coordinadamente al perder la posesión del balón.'
        ]],
        ['OA 04', [
            'Realizan caminatas y juegos recreativos en parques o patios conservando limpios y ordenados los espacios.',
            'Practican actividades lúdicas o ciclismo recreativo en plazas activas o senderos respetando señaléticas y entorno.',
            'Aplican acciones concretas de cuidado ambiental asegurando que el lugar quede libre de desechos tras la jornada.'
        ]],
        ['OA 06', [
            'Verifican la mejora anual de sus indicadores personales de condición física orientada a la salud.',
            'Ejecutan caminatas vigorosas y circuitos funcionales en parques desarrollando resistencia, fuerza y velocidad.',
            'Alcanzan metas personales de superación física integrando flexibilidad y agilidad en espacios abiertos.'
        ]],
        ['OA 08', [
            'Interpretan variaciones de pulso y frecuencia respiratoria según la intensidad de cada juego.',
            'Miden su frecuencia cardíaca al término de caminatas o partidos y registran el tiempo de retorno a la calma.',
            'Relacionan la intensidad percibida del esfuerzo en terreno con la respuesta cardiovascular medida manualmente.'
        ]],
        ['OA 09', [
            'Aplican bloqueador solar, hidratación y colación nutritiva en jornadas deportivas exteriores.',
            'Practican hábitos completos de higiene personal y cambio de ropa al volver de actividades en el entorno natural.',
            'Mantienen posturas seguras al cargar mochilas livianas y desplazarse por terrenos irregulares.'
        ]],
        ['OA 10', [
            'Ejercen juego limpio, honestidad y liderazgo positivo en actividades recreativas comunitarias.',
            'Conforman equipos equilibrados de forma autónoma respetando las decisiones arbitrales y acuerdos comunes.',
            'Asumen responsabilidades compartidas de orden y cuidado grupal durante salidas al entorno cercano.'
        ]],
        ['OA 11', [
            'Verifican condiciones del terreno y cumplen protocolos de seguridad grupal.',
            'Utilizan implementos y equipamiento de parques o plazas activas de manera adecuada para prevenir accidentes.',
            'Ejecutan un calentamiento gradual y siguen todas las instrucciones del docente en entornos abiertos.'
        ]]
    ]]
]);

// --- 5° BÁSICO (EF05: 11 OAs oficiales) ---
registrarPlan('5° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Demostrar la aplicación de las habilidades motrices básicas adquiridas, en una variedad de actividades deportivas, por ejemplo, realizar un giro sobre una viga de equilibrio, lanzar un balón hacia la portería y correr una distancia determinada (por ejemplo, 50 o 100 metros).' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar juegos colectivos y deportes, creando tácticas y estrategias y demostrando formas para resolver un problema en relación con el espacio, el objeto y los adversarios; por ejemplo: dar tres pases en cinco segundos o dar tres pasos y dar un pase a un compañero.' },
    'OA 03': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Practicar deportes individuales y colectivos con reglas y espacios adaptados en los que aplican estrategias defensivas y ofensivas; por ejemplo: reducir y ampliar espacios, obtener y mantener la posesión del balón y transportar el balón de forma controlada.' },
    'OA 04': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar actividades físicas y/o deportivas, utilizando diferentes entornos y aplicando medidas para conservar limpios y ordenados los espacios; por ejemplo: caminatas recreativas urbanas, bailes recreativos, cicletadas, juegos de balón en plazas y parques.' },
    'OA 05': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Demostrar la correcta ejecución de una danza nacional, utilizando pasos básicos y música folclórica de forma individual o grupal; por ejemplo: danzas de la zona norte, central, sur e Isla de Pascua.' },
    'OA 06': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Ejecutar actividades físicas de intensidad moderada a vigorosa que desarrollen la condición física por medio de la práctica de ejercicios de resistencia cardiovascular, fuerza, flexibilidad y velocidad, estableciendo metas de superación personal.' },
    'OA 07': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Practicar y planificar de forma regular actividades físicas y/o deportivas de intensidad moderada a vigorosa, como planificar un partido, participar en una caminata, corrida o cicletada familiar e integrar talleres deportivos.' },
    'OA 08': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Determinar la intensidad del esfuerzo físico de forma manual, mediante el pulso o utilizando escalas de percepción de esfuerzo.' },
    'OA 09': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar actividades físicas en forma segura, demostrando la adquisición de hábitos de higiene, posturales y de vida saludable, como utilizar una ropa distinta para la clase, mantener una correcta postura, utilizar protectores solares e hidratarse con agua antes, durante y después de la clase.' },
    'OA 10': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Complementario', descripcion: 'Practicar actividades físicas y/o juegos colectivos, demostrando responsabilidad, liderazgo y respeto al participar; por ejemplo: conversar y plantear discrepancias, aceptar las diferencias individuales e intentar llegar a acuerdos, jugar en forma cooperativa, aceptar el resultado y manejar el triunfo y la derrota.' },
    'OA 11': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Basal', descripcion: 'Practicar actividades físicas y/o deportivas, demostrando comportamientos seguros y un manejo adecuado de los materiales y los procedimientos, como: realizar un calentamiento específico individual o grupal; usar ropa adecuada para la actividad; cuidar sus pertenencias; manipular de forma segura los implementos y las instalaciones.' }
}, [
    [1, 'Unidad 1: Aplicación de habilidades motrices en deportes individuales y condición física', [
        ['OA 01', [
            'Aplican carreras de 50-100 m, saltos, lanzamientos y equilibrios gimnásticos con fluidez técnica.',
            'Ejecutan giros controlados sobre viga de equilibrio manteniendo estabilidad y postura alineada.',
            'Transfieren habilidades de impulso, despegue y caída a pruebas atléticas básicas de pista y campo.'
        ]],
        ['OA 06', [
            'Se proponen metas personales de superación en pruebas formativas de resistencia, fuerza, velocidad y flexibilidad.',
            'Ejecutan rutinas progresivas de acondicionamiento físico moderado a vigoroso registrando avances semanales.',
            'Combinan ejercicios de flexibilidad dinámica y fuerza general mejorando su rendimiento respecto al diagnóstico inicial.'
        ]],
        ['OA 08', [
            'Controlan la intensidad del ejercicio midiendo pulso en 15 segundos y aplicando escala de Borg adaptada.',
            'Determinan manualmente las pulsaciones por minuto tras carreras de 50-100 metros y circuitos de fuerza.',
            'Relacionan el nivel de esfuerzo percibido con la respuesta cardiovascular para regular pausas activas.'
        ]],
        ['OA 09', [
            'Asisten con indumentaria deportiva de recambio, mantienen postura correcta y se hidratan antes, durante y después.',
            'Aplican protector solar antes de actividades al aire libre y realizan lavado o higiene corporal al finalizar.',
            'Mantienen correcta alineación de columna al ejecutar saltos, levantamientos livianos y ejercicios de suelo.'
        ]],
        ['OA 11', [
            'Realizan calentamiento específico guiado o en parejas y manipulan aparatos gimnásticos y atléticos con seguridad.',
            'Resguardan sus pertenencias personales en zonas designadas y visten calzado adecuado para carreras y saltos.',
            'Verifican la correcta ubicación de colchonetas, vallas y zonas de caída antes de ejecutar destrezas individuales.'
        ]]
    ]],
    [2, 'Unidad 2: Iniciación deportiva colectiva, tácticas ofensivas y defensivas y liderazgo', [
        ['OA 01', [
            'Ejecutan fundamentos de pase, recepción, conducción y lanzamiento a portería o aro en situación de juego.',
            'Aplican desplazamientos con balón, fintas simples y cambios de dirección manteniendo control técnico bajo marca.',
            'Ajustan fuerza y precisión de sus lanzamientos hacia objetivos reales en deportes de balón adaptados.'
        ]],
        ['OA 02', [
            'Crean soluciones tácticas grupales frente a restricciones de tiempo y espacio (ej. tres pases en cinco segundos).',
            'Diseñan jugadas colectivas considerando la ubicación de los adversarios y las líneas de pase disponibles.',
            'Resuelven situaciones de juego en tres pasos o apoyos sucesivos demostrando lectura táctica compartida.'
        ]],
        ['OA 03', [
            'Practican deportes colectivos adaptados ampliando espacios en ataque y reduciéndolos en defensa.',
            'Transportan el balón de forma controlada protegiendo la posesión frente a la presión defensiva.',
            'Aplican reglas adaptadas de deportes individuales y colectivos alternando funciones ofensivas y defensivas.'
        ]],
        ['OA 06', [
            'Mantienen esfuerzo aeróbico y anaeróbico intermitente durante encuentros deportivos adaptados.',
            'Ejecutan circuitos de agilidad, velocidad de reacción y resistencia específica para deportes colectivos.',
            'Cumplen metas personales de continuidad motriz durante bloques completos de partido escolar.'
        ]],
        ['OA 10', [
            'Dialogan para resolver discrepancias, incluyen a todos sus compañeros y manejan con respeto triunfo y derrota.',
            'Ejercen roles de liderazgo positivo escuchando propuestas del equipo para alcanzar acuerdos comunes.',
            'Aceptan diferencias individuales de ritmo y habilidad motriz fomentando la cooperación en cancha.'
        ]],
        ['OA 11', [
            'Ejecutan calentamientos específicos para deportes de balón cuidando implementos e instalaciones.',
            'Utilizan petos, balones, conos y arcos siguiendo procedimientos seguros sin golpear ni dañar el material.',
            'Visten indumentaria deportiva apropiada y resguardan objetos personales fuera del área de juego.'
        ]]
    ]],
    [3, 'Unidad 3: Danzas folclóricas nacionales y planificación de vida activa', [
        ['OA 05', [
            'Ejecutan correctamente pasos básicos, desplazamientos y estructura coreográfica de danzas del norte, centro, sur y Rapa Nui.',
            'Sincronizan escobillados, zapateos, giros y uso de vestuario o pañuelo con música folclórica chilena.',
            'Demuestran coordinación individual y grupal respetando trayectorias espaciales propias de cada danza nacional.'
        ]],
        ['OA 06', [
            'Desarrollan coordinación, resistencia cardiorrespiratoria y flexibilidad a través de la práctica folclórica intensa.',
            'Mantienen intensidad moderada a vigorosa durante ensayos continuos mejorando su resistencia física personal.',
            'Ejecutan ejercicios de flexibilidad articular orientados a ampliar la movilidad requerida por las danzas nacionales.'
        ]],
        ['OA 07', [
            'Planifican su participación semanal en talleres extraprogramáticos, partidos recreativos o caminatas familiares.',
            'Organizan una agenda semanal de actividades físicas moderadas a vigorosas considerando metas personales de tiempo.',
            'Participan regularmente en corridas, cicletadas familiares o juegos activos comunitarios fuera de la jornada escolar.'
        ]],
        ['OA 09', [
            'Demuestran hábitos autónomos de higiene corporal, control postural e hidratación.',
            'Realizan cambio de ropa deportiva al concluir las sesiones rítmicas y se hidratan antes, durante y después.',
            'Adoptan postura erguida de tronco y cuello en la ejecución de pasos folclóricos y desplazamientos.'
        ]],
        ['OA 10', [
            'Ejercen liderazgo colaborativo y respeto mutuo durante los ensayos y muestras coreográficas.',
            'Acuerdan constructivamente la distribución de parejas y roles frente a discrepancias organizativas del grupo.',
            'Valoran las contribuciones de todos los integrantes aceptando los resultados de las presentaciones con respeto.'
        ]],
        ['OA 11', [
            'Adecuan espacio, calzado y movilidad articular previa para prevenir lesiones en danza.',
            'Dirigen en grupos pequeños un calentamiento específico de tobillos, rodillas y cadera antes de bailar.',
            'Manipulan pañuelos, bastones o elementos escénicos con cuidado preservando el orden del gimnasio o patio.'
        ]]
    ]],
    [4, 'Unidad 4: Deporte y recreación en el entorno urbano y natural con autocuidado', [
        ['OA 02', [
            'Adaptan estrategias colectivas a distintos terrenos y formatos de juego recreativo y deportivo.',
            'Resuelven desafíos tácticos en equipo ajustando pases y desmarques según la superficie y dimensiones del parque.',
            'Evalúan con sus compañeros qué variaciones estratégicas mejoran la eficacia frente a adversarios al aire libre.'
        ]],
        ['OA 03', [
            'Aplican control de posesión y transición defensa-ataque en encuentros deportivos escolares.',
            'Modifican la amplitud del despliegue grupal en espacios abiertos para proteger zonas vulnerables o atacar.',
            'Practican modalidades deportivas adaptadas en plazas o canchas respetando el reglamento acordado.'
        ]],
        ['OA 04', [
            'Participan en caminatas recreativas, circuitos o juegos en áreas verdes conservando limpio el entorno.',
            'Ejecutan cicletadas, bailes recreativos o juegos de balón en parques aplicando medidas de orden y limpieza.',
            'Verifican que los sectores naturales y plazas utilizadas queden libres de basura y con mobiliario intacto.'
        ]],
        ['OA 06', [
            'Evalúan el cumplimiento de sus metas personales anuales de condición física saludable.',
            'Sostienen desplazamientos continuos de intensidad moderada a vigorosa en caminatas y juegos deportivos al aire libre.',
            'Demuestran superación en pruebas finales de resistencia cardiovascular, fuerza, velocidad y flexibilidad.'
        ]],
        ['OA 08', [
            'Regulan su ritmo de esfuerzo al aire libre a partir del monitoreo de pulso y percepción subjetiva.',
            'Comparan registros de frecuencia cardíaca tomados manualmente en diferentes tramos de una caminata o partido.',
            'Utilizan escalas de percepción de esfuerzo para decidir cuándo hidratarse o moderar la intensidad.'
        ]],
        ['OA 09', [
            'Utilizan bloqueador solar, gorro e hidratación sistemática en prácticas exteriores.',
            'Realizan cambio de ropa e higiene personal completa al regresar de actividades físicas en parques o canchas.',
            'Mantienen hábitos posturales saludables al caminar largas distancias o transportar equipamiento ligero.'
        ]],
        ['OA 10', [
            'Asumen acuerdos democráticos y juego limpio en jornadas deportivas de cierre anual.',
            'Practican la cooperación y el manejo respetuoso tanto del triunfo como de la derrota en torneos recreativos.',
            'Conversan respetuosamente para resolver diferencias reglamentarias durante actividades físicas fuera del aula.'
        ]],
        ['OA 11', [
            'Cuidan sus pertenencias y aplican procedimientos seguros en desplazamientos fuera del aula.',
            'Realizan un calentamiento específico acorde al terreno y temperatura antes de iniciar actividades exteriores.',
            'Manipulan equipamiento recreativo y deportivo en terreno evitando riesgos para sí mismos y sus pares.'
        ]]
    ]]
]);

// --- 6° BÁSICO (EF06: 11 OAs oficiales) ---
registrarPlan('6° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Demostrar la aplicación de las habilidades motrices básicas adquiridas, en una variedad de actividades deportivas, por ejemplo, realizar un giro sobre una viga de equilibrio, lanzar un balón hacia la portería y correr una distancia determinada (por ejemplo, 50 o 100 metros), superando pequeños obstáculos.' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Ejecutar juegos colectivos y deportes que requieran tomar decisiones y evaluar las estrategias utilizadas para perfeccionar su juego; por ejemplo: aplicar las orientaciones dadas por el entrenador durante el tiempo solicitado o parcial reglamentado durante el juego.' },
    'OA 03': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Practicar deportes individuales y colectivos que apliquen reglas y estrategias específicas del juego; por ejemplo: generar superioridad numérica, cambiar la posición o la función de los jugadores durante el partido.' },
    'OA 04': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Planificar y ejecutar actividades físicas y deportivas, utilizando diversos entornos y aplicando medidas para conservar limpios y ordenados los espacios; por ejemplo: planificar un campamento, incluyendo actividades deportivas.' },
    'OA 05': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Demostrar la correcta ejecución de una danza nacional, utilizando pasos básicos y música folclórica de forma individual o grupal; por ejemplo: danzas de la zona norte, central, sur e Isla de Pascua.' },
    'OA 06': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Ejecutar actividades físicas de intensidad moderada a vigorosa que desarrollen la condición física por medio de la práctica de ejercicios de resistencia cardiovascular, fuerza, flexibilidad y velocidad, estableciendo metas de superación personal.' },
    'OA 07': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Practicar y planificar de forma regular actividades físicas y/o deportivas de intensidad moderada a vigorosa, como planificar un partido, participar en una caminata, corrida o cicletada familiar e integrar talleres deportivos.' },
    'OA 08': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Determinar la intensidad del esfuerzo físico de forma manual, mediante el pulso o utilizando escalas de percepción de esfuerzo.' },
    'OA 09': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar actividades físicas en forma segura, demostrando la adquisición de hábitos de higiene, posturales y de vida saludable, como ducharse después de realizar actividad física, utilizar una ropa distinta para la clase, mantener una correcta postura, utilizar protectores solares e hidratarse con agua antes, durante y después de la clase.' },
    'OA 10': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Complementario', descripcion: 'Practicar actividades físicas y/o juegos colectivos, demostrando responsabilidad, liderazgo y respeto al participar; por ejemplo: conversar y plantear discrepancias, aceptar las diferencias individuales e intentar llegar a acuerdos, jugar en forma cooperativa, aceptar el resultado y manejar el triunfo y la derrota.' },
    'OA 11': { eje: 'Seguridad, Juego Limpio y Liderazgo', categoria: 'Basal', descripcion: 'Practicar actividades físicas y/o deportivas, demostrando comportamientos seguros y un manejo adecuado de los materiales y los procedimientos, como: realizar un calentamiento específico individual o grupal; usar ropa adecuada para la actividad; cuidar sus pertenencias; manipular de forma segura los implementos y las instalaciones.' }
}, [
    [1, 'Unidad 1: Destrezas deportivas con obstáculos y metas personales de condición física', [
        ['OA 01', [
            'Ejecutan carreras con pasaje de pequeños obstáculos, secuencias gimnásticas y lanzamientos deportivos con control.',
            'Realizan giros equilibrados sobre viga o línea elevada manteniendo alineación corporal en el aterrizaje.',
            'Combinan carreras de 50-100 metros con saltos de obstáculos bajos sin interrumpir su ritmo de desplazamiento.'
        ]],
        ['OA 06', [
            'Establecen metas cuantificables de mejora en resistencia cardiovascular, fuerza muscular, velocidad y flexibilidad.',
            'Ejecutan circuitos de entrenamiento moderado a vigoroso registrando repeticiones, tiempos y progresos semanales.',
            'Demuestran avance sostenido en su condición física personal respecto a la evaluación diagnóstica.'
        ]],
        ['OA 08', [
            'Monitorean frecuencia cardíaca de trabajo y escala de percepción de esfuerzo para regular cargas aeróbicas.',
            'Calculan manualmente sus pulsaciones por minuto tras series con obstáculos comparándolas con zonas de intensidad.',
            'Registran su nivel de fatiga percibida al término de cada estación para ajustar la recuperación.'
        ]],
        ['OA 09', [
            'Practican higiene corporal completa, cambio de vestimenta, postura saludable e hidratación sistemática.',
            'Utilizan ducha o lavado corporal posterior a la clase y asisten con ropa deportiva distinta a la del aula.',
            'Aplican protección solar en prácticas exteriores e ingieren agua antes, durante y después del ejercicio.'
        ]],
        ['OA 11', [
            'Dirigen y ejecutan calentamientos específicos seguros cuidando vallas bajas, colchonetas e implementos.',
            'Visten indumentaria y calzado apropiado para superar obstáculos y resguardan sus pertenencias en orden.',
            'Verifican la estabilidad de vigas, colchonetas y vallas antes de iniciar las estaciones deportivas.'
        ]]
    ]],
    [2, 'Unidad 2: Toma de decisiones tácticas y reglamentación en deportes individuales y colectivos', [
        ['OA 01', [
            'Transfieren habilidades locomotrices y manipulativas combinadas a situaciones reglamentarias de deporte escolar.',
            'Ejecutan lanzamientos a portería, pases precisos y desplazamientos defensivos adaptándose a la velocidad del juego.',
            'Controlan la recepción y conducción del balón bajo presión de adversarios en cancha reglamentaria adaptada.'
        ]],
        ['OA 02', [
            'Toman decisiones tácticas durante el partido y evalúan en tiempos muertos la efectividad de la estrategia usada.',
            'Aplican las orientaciones entregadas por el docente o capitán durante pausas reglamentarias para corregir el juego.',
            'Analizan en equipo las fortalezas y debilidades del rival ajustando su planteamiento colectivo.'
        ]],
        ['OA 03', [
            'Generan superioridad numérica y rotan posiciones o funciones ofensivas y defensivas según reglas del deporte.',
            'Aplican reglas específicas de deportes individuales y colectivos respetando faltas, saques y zonas delimitadas.',
            'Coordinan desmarques y coberturas defensivas aprovechando los cambios de posición acordados en el equipo.'
        ]],
        ['OA 06', [
            'Sostienen niveles vigorosos de esfuerzo físico durante partidos y series de preparación física integrada.',
            'Alcanzan metas personales de resistencia específica y velocidad de desplazamiento en duelos deportivos.',
            'Realizan pausas activas y estiramientos finales manteniendo el compromiso con su mejora física.'
        ]],
        ['OA 10', [
            'Ejercen liderazgo democrático, arbitraje formativo, respeto a las diferencias y manejo constructivo del resultado.',
            'Dialogan con argumentos respetuosos frente a discrepancias reglamentarias buscando acuerdos equitativos.',
            'Promueven la inclusión de todos los compañeros en las rotaciones y decisiones tácticas del equipo.'
        ]],
        ['OA 11', [
            'Aplican protocolos de seguridad, indumentaria adecuada y cuidado de instalaciones deportivas.',
            'Realizan un calentamiento grupal específico acorde al deporte practicado antes de iniciar partidos intensos.',
            'Manipulan redes, postes, balones y raquetas de manera responsable cuidando la infraestructura escolar.'
        ]]
    ]],
    [3, 'Unidad 3: Expresión folclórica nacional y autonomía en la planificación de actividad física', [
        ['OA 05', [
            'Interpretan con precisión rítmica, postura y expresividad danzas folclóricas de la zona norte, centro, sur y Rapa Nui.',
            'Ejecutan pasos básicos, desplazamientos en pareja y figuras grupales siguiendo música tradicional chilena.',
            'Integran elementos coreográficos propios de cada zona geográfica demostrando dominio técnico y coordinación.'
        ]],
        ['OA 06', [
            'Incrementan resistencia aeróbica, coordinación y movilidad articular mediante rutinas coreográficas y físicas.',
            'Mantienen secuencias rítmicas de intensidad moderada a vigorosa superando sus marcas de continuidad y agilidad.',
            'Combinan ejercicios específicos de flexibilidad y postura para optimizar la ejecución folclórica.'
        ]],
        ['OA 07', [
            'Diseñan un calendario semanal personal y familiar de actividades físicas moderadas a vigorosas y talleres.',
            'Planifican y ejecutan partidos recreativos, caminatas o cicletadas familiares fuera del horario escolar.',
            'Integran talleres deportivos o prácticas autónomas regulares registrando su cumplimiento semanal.'
        ]],
        ['OA 09', [
            'Integran hábitos de higiene propios de la pubertad, hidratación con agua y alimentación equilibrada.',
            'Realizan higiene personal completa (ducha o aseo y cambio de polera) tras sesiones intensas de danza.',
            'Mantienen control postural saludable durante ensayos prolongados y pausas de recuperación.'
        ]],
        ['OA 10', [
            'Trabajan cooperativamente liderando ensayos por grupos con trato inclusivo y respetuoso.',
            'Resuelven desacuerdos sobre pasos o formaciones mediante el diálogo y el respeto a los ritmos individuales.',
            'Asumen con responsabilidad roles de coordinación musical, vestuario o guía coreográfica en el grupo.'
        ]],
        ['OA 11', [
            'Realizan preparación articular específica y elongación final previniendo sobrecargas musculares.',
            'Calientan de forma individual o grupal antes de las coreografías usando ropa y calzado seguros.',
            'Organizan el espacio de ensayo dejando libres las vías de desplazamiento y resguardando sus pertenencias.'
        ]]
    ]],
    [4, 'Unidad 4: Planificación de actividades deportivas en la naturaleza y liderazgo seguro', [
        ['OA 02', [
            'Evalúan grupalmente las decisiones estratégicas tomadas en juegos de orientación y deportes al aire libre.',
            'Ajustan roles y tácticas colectivas durante pausas estratégicas para mejorar el desempeño en terreno abierto.',
            'Sistematizan aprendizajes tácticos comparando la planificación previa con los resultados obtenidos en cancha.'
        ]],
        ['OA 03', [
            'Organizan encuentros deportivos aplicando reglamento oficial adaptado y funciones tácticas definidas.',
            'Ejecutan estrategias específicas de superioridad numérica y rotación posicional en torneos al aire libre.',
            'Respetan normas de deportes individuales y colectivos adaptados al entorno natural o parque comunitario.'
        ]],
        ['OA 04', [
            'Planifican y ejecutan una jornada recreativa o campamento escolar aplicando normas de mínimo impacto ambiental.',
            'Diseñan estaciones deportivas en entornos naturales velando por la limpieza y el orden del espacio utilizado.',
            'Dejan las áreas verdes y senderos libres de residuos al concluir las actividades físicas planificadas.'
        ]],
        ['OA 06', [
            'Contrastan sus registros iniciales y finales de condición física verificando sus metas anuales.',
            'Ejecutan actividades vigorosas en terreno natural fortaleciendo resistencia cardiovascular, fuerza y velocidad.',
            'Proyectan nuevos objetivos personales de superación física a partir de sus resultados de cierre anual.'
        ]],
        ['OA 08', [
            'Ajustan su esfuerzo en caminatas y circuitos exteriores empleando pulso y percepción de fatiga.',
            'Miden manualmente la frecuencia cardíaca en distintos momentos del recorrido para evitar sobreesfuerzos.',
            'Interpretan escalas de esfuerzo percibido relacionándolas con la recuperación respiratoria en terreno.'
        ]],
        ['OA 09', [
            'Utilizan protección UV, ropa técnica adecuada, hidratación e higiene completa tras actividades en terreno.',
            'Mantienen hidratación con agua antes, durante y después de las jornadas deportivas en el entorno natural.',
            'Adoptan posturas ergonómicas al trasladar equipamiento y se duchan o asean al finalizar la actividad.'
        ]],
        ['OA 10', [
            'Lideran comisiones de organización deportiva escolar promoviendo cooperación y juego limpio.',
            'Manejan con madurez y respeto tanto el triunfo como la derrota en competencias recreativas de cierre.',
            'Acuerdan soluciones consensuadas ante desacuerdos surgidos durante la planificación o ejecución grupal.'
        ]],
        ['OA 11', [
            'Gestionan responsablemente materiales de terreno, pertenencias y medidas preventivas de seguridad.',
            'Realizan un calentamiento específico grupal antes de competencias o recorridos en entornos naturales.',
            'Supervisan el uso seguro de implementos e instalaciones externas siguiendo protocolos establecidos.'
        ]]
    ]]
]);

// --- 7° BÁSICO (EF07: 5 OAs oficiales) ---
registrarPlan('7° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Aplicar, combinar y ajustar las habilidades motrices específicas de locomoción, manipulación y estabilidad en, al menos: un deporte individual (atletismo, gimnasia artística, entre otros); un deporte de oposición (tenis, bádminton, entre otros); un deporte de colaboración (escalada, vóleibol duplas, entre otros); un deporte de oposición/colaboración (básquetbol, hándbol, hockey, entre otros); una danza (folclórica, moderna, entre otras).' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Seleccionar y aplicar estrategias y tácticas específicas para la resolución de problemas durante la práctica de juegos o deportes; por ejemplo: ubicar la pelota lejos de un contrincante, utilizar los espacios para recibir un objeto sin oponentes, aplicar un sistema de juego (uno contra uno, tres contra tres, entre otros), entre otros.' },
    'OA 03': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Desarrollar la resistencia cardiovascular, la fuerza muscular, la velocidad y la flexibilidad para alcanzar una condición física saludable, considerando: frecuencia, intensidad, tiempo de duración y tipo de ejercicio (correr, andar en bicicleta, realizar trabajo de fuerza, ejercicios de flexibilidad, entre otros).' },
    'OA 04': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar regularmente una variedad de actividades físicas alternativas y/o deportivas en diferentes entornos, aplicando conductas de autocuidado y seguridad, como realizar al menos 30 minutos diarios de actividades físicas de su interés, evitar el consumo de drogas, tabaco y alcohol, ejecutar un calentamiento, aplicar reglas y medidas de seguridad, hidratarse con agua de forma permanente, entre otras.' },
    'OA 05': { eje: 'Responsabilidad Personal y Social en el Deporte y la Actividad Física', categoria: 'Complementario', descripcion: 'Participar en una variedad de actividades físicas y/o deportivas de su interés y que se desarrollan en su comunidad escolar y/o en su entorno; por ejemplo: integrarse en talleres extraprogramáticos, asumir variados roles en la participación y promoción de una vida activa, y utilizar los entornos cercanos (plazas, parques, entre otros).' }
}, [
    [1, 'Unidad 1: Condición física saludable (FITT) y habilidades motrices en deportes individuales', [
        ['OA 01', [
            'Aplican y ajustan técnicas específicas de atletismo o gimnasia artística controlando postura, ritmo y coordinación.',
            'Combinan carrera de impulso, batida y caída equilibrada en saltos atléticos o secuencias gimnásticas en suelo.',
            'Corrigen la alineación de sus segmentos corporales al ejecutar destrezas individuales de locomoción y estabilidad.'
        ]],
        ['OA 03', [
            'Ejecutan sesiones de resistencia, fuerza, velocidad y flexibilidad aplicando criterios de frecuencia, intensidad, tiempo y tipo (FITT).',
            'Alternan trabajos continuos e interválicos de resistencia cardiovascular dosificando tiempos de esfuerzo y pausa.',
            'Practican ejercicios de fuerza muscular y flexibilidad adaptados a su nivel inicial para consolidar una condición física saludable.'
        ]],
        ['OA 04', [
            'Realizan calentamiento autónomo, hidratación permanente y registran al menos 30 minutos diarios de vida activa.',
            'Aplican medidas preventivas de seguridad e indumentaria adecuada al ejecutar pruebas atléticas o aparatos gimnásticos.',
            'Identifican conductas protectoras de salud rechazando el consumo de tabaco, alcohol y otras drogas.'
        ]]
    ]],
    [2, 'Unidad 2: Deportes de oposición y de colaboración/oposición: táctica y resolución de problemas', [
        ['OA 01', [
            'Combinan desplazamientos, golpes o pases específicos en un deporte de oposición (bádminton/tenis de mesa) y uno colectivo (básquetbol/hándbol).',
            'Ajustan el control manipulativo y la estabilidad en frenadas y cambios de dirección frente a la marca del oponente.',
            'Ejecutan recepciones, boteos y lanzamientos con precisión técnica en situaciones reales de oposición.'
        ]],
        ['OA 02', [
            'Seleccionan tácticas como enviar el móvil a espacios libres, desmarcarse y aplicar sistemas 1x1 y 3x3.',
            'Dirigen lanzamientos o devoluciones hacia zonas alejadas del contrincante para generar ventajas ofensivas.',
            'Resuelven problemas tácticos de cobertura y apoyo mutuo eligiendo entre pase, conducción o remate.'
        ]],
        ['OA 04', [
            'Aplican reglamentos y medidas de seguridad e higiene durante la práctica deportiva intensa.',
            'Ejecutan calentamientos específicos para prevenir esguinces y mantienen hidratación con agua en cada pausa.',
            'Respetan normas reglamentarias de contacto y cuidado del equipamiento en deportes de raqueta y balón.'
        ]],
        ['OA 05', [
            'Asumen roles de jugador, árbitro, planillero y colaborador en torneos internos del curso.',
            'Participan activamente en competencias recreativas escolares promoviendo la inclusión y el trato respetuoso.',
            'Apoyan la organización logística de los encuentros deportivos dentro de la comunidad educativa.'
        ]]
    ]],
    [3, 'Unidad 3: Expresión motriz, danza folclórica y moderna, y autocuidado integral', [
        ['OA 01', [
            'Ejecutan secuencias coreográficas de danza folclórica y moderna ajustando ritmo, espacio y coordinación grupal.',
            'Combinan pasos de locomoción, giros y desplazamientos expresivos sincronizados con la música y sus compañeros.',
            'Mantienen control postural y equilibrio dinámico durante transiciones y formaciones coreográficas.'
        ]],
        ['OA 03', [
            'Mejoran flexibilidad, fuerza postural y resistencia aeróbica mediante entrenamiento funcional y rítmico.',
            'Regulan intensidad y tiempo de duración en rutinas rítmicas y de acondicionamiento físico saludable.',
            'Ejecutan ejercicios específicos de elongación y estabilización central para sostener el esfuerzo coreográfico.'
        ]],
        ['OA 04', [
            'Fundamentan conductas de autocuidado frente al sedentarismo y evitan factores de riesgo para la salud adolescente.',
            'Mantienen una práctica física regular de al menos 30 minutos diarios integrando actividades expresivas y recreativas.',
            'Aplican rutinas de higiene personal, vestimenta apropiada e hidratación constante tras sesiones de danza.'
        ]],
        ['OA 05', [
            'Participan activamente en muestras artísticas y talleres recreativos de la comunidad escolar.',
            'Asumen variados roles de coordinación, ensayo o difusión para promover la vida activa mediante el baile.',
            'Integran instancias de expresión motriz ofrecidas por su escuela o centros comunitarios cercanos.'
        ]]
    ]],
    [4, 'Unidad 4: Deportes de colaboración, actividad física en el entorno cercano y vida activa comunitaria', [
        ['OA 01', [
            'Ajustan habilidades motrices específicas en deportes colaborativos (vóleibol duplas, desafíos de cuerda/orientación).',
            'Coordinan golpes de antebrazo, dedos o apoyos mutuos manteniendo estabilidad y precisión en espacios abiertos.',
            'Combinan desplazamientos sobre terreno irregular y manipulación segura de implementos colaborativos.'
        ]],
        ['OA 02', [
            'Resuelven cooperativamente problemas tácticos de comunicación, cobertura y apoyo en duplas y equipos.',
            'Aplican estrategias colectivas para ubicar el móvil en zonas descubiertas y anticipar la devolución.',
            'Acuerdan rotaciones y responsabilidades espaciales durante desafíos motrices en el entorno escolar o natural.'
        ]],
        ['OA 03', [
            'Evalúan la progresión anual de sus capacidades físicas condicionales orientadas a la salud.',
            'Ajustan tipo de ejercicio, frecuencia e intensidad semanal combinando ciclismo, trote y trabajo de fuerza.',
            'Contrastan sus resultados iniciales y finales en resistencia cardiovascular, fuerza, velocidad y flexibilidad.'
        ]],
        ['OA 04', [
            'Practican actividades físicas alternativas en parques o patios aplicando normas de seguridad y protección solar.',
            'Realizan calentamiento previo, hidratación permanente y respeto por reglas de seguridad en espacios públicos.',
            'Sostienen hábitos activos cotidianos al aire libre evitando conductas nocivas como el consumo de tabaco o alcohol.'
        ]],
        ['OA 05', [
            'Identifican y utilizan espacios públicos cercanos (plazas activas, ciclovías, talleres escolares) para mantenerse activos.',
            'Promueven entre sus pares la participación en actividades recreativas y deportivas desarrolladas en su entorno.',
            'Asumen un compromiso personal con la vida activa integrándose a propuestas comunitarias de su interés.'
        ]]
    ]]
]);

// --- 8° BÁSICO (EF08: 5 OAs oficiales) ---
registrarPlan('8° BASICO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Seleccionar, combinar y aplicar con mayor dominio las habilidades motrices específicas de locomoción, manipulación y estabilidad en, al menos: un deporte individual (atletismo, gimnasia artística, entre otros); un deporte de oposición (tenis, bádminton, entre otros); un deporte de colaboración (escalada, vóleibol duplas, entre otros); un deporte de oposición/colaboración (básquetbol, hándbol, hockey, entre otros); una danza (folclórica, moderna, entre otras).' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Seleccionar, evaluar y aplicar estrategias y tácticas específicas para la resolución de problemas durante la práctica de juegos o deportes; por ejemplo: ubicar la pelota lejos de un contrincante, utilizar los espacios para recibir un objeto sin oponentes, aplicar un sistema de juego (uno contra uno, tres contra tres, entre otros), entre otros.' },
    'OA 03': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Desarrollar la resistencia cardiovascular, la fuerza muscular, la velocidad y la flexibilidad para alcanzar una condición física saludable, considerando: frecuencia, intensidad, tiempo de duración y recuperación, progresión y tipo de ejercicio (correr, andar en bicicleta, realizar trabajo de fuerza, ejercicios de flexibilidad, entre otros).' },
    'OA 04': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar regularmente una variedad de actividades físicas alternativas y/o deportivas en diferentes entornos, aplicando conductas de autocuidado, seguridad e higiene, como realizar al menos 30 minutos diarios de actividad física, evitar el consumo de drogas, tabaco y alcohol, ejecutar un calentamiento específico, usar ropa adecuada e hidratarse permanentemente.' },
    'OA 05': { eje: 'Responsabilidad Personal y Social en el Deporte y la Actividad Física', categoria: 'Complementario', descripcion: 'Participar y promover una variedad de actividades físicas y/o deportivas de su interés y que se desarrollan en su comunidad escolar y/o en su entorno; por ejemplo: promover la práctica regular mediante afiches o diarios murales, y participar en la organización de eventos deportivos de interés personal y comunitario.' }
}, [
    [1, 'Unidad 1: Progresión del entrenamiento saludable y dominio técnico en deportes individuales', [
        ['OA 01', [
            'Combinan con mayor dominio técnico pruebas atléticas o destrezas gimnásticas regulando velocidad, impulso y estabilidad.',
            'Seleccionan ajustes posturales oportunos para mejorar la fluidez en lanzamientos, saltos o enlaces gimnásticos.',
            'Ejecutan gestos técnicos específicos de disciplinas individuales con economía de movimiento y control segmentario.'
        ]],
        ['OA 03', [
            'Entrenan resistencia, fuerza, velocidad y flexibilidad controlando duración, tiempos de recuperación y progresión de cargas.',
            'Aplican progresión gradual en volumen e intensidad de ejercicios aeróbicos y de fuerza muscular saludable.',
            'Planifican pausas de recuperación acordes al tipo de estímulo físico para evitar fatiga excesiva o sobrecarga.'
        ]],
        ['OA 04', [
            'Ejecutan calentamiento específico, visten indumentaria apropiada y sostienen hábitos de higiene e hidratación.',
            'Completan al menos 30 minutos diarios de actividad física de su interés integrando medidas preventivas de autocuidado.',
            'Verifican condiciones seguras de pistas, aparatos y zonas de aterrizaje antes de exigir su máximo rendimiento.'
        ]]
    ]],
    [2, 'Unidad 2: Evaluación táctica en deportes de oposición y de colaboración/oposición', [
        ['OA 01', [
            'Seleccionan y aplican fundamentos técnicos pertinentes en deportes de raqueta/red y deportes colectivos de invasión.',
            'Combinan desplazamientos defensivos, fintas, pases tensos y remates con mayor precisión bajo presión temporal.',
            'Demuestran control manipulativo y estabilidad corporal en acciones técnicas encadenadas durante el juego real.'
        ]],
        ['OA 02', [
            'Aplican y evalúan la eficacia de sistemas tácticos 1x1, 3x3 y juego posicional frente a la defensa rival.',
            'Modifican la ubicación de sus envíos o desmarques buscando recibir sin oposición según la lectura del encuentro.',
            'Analizan en equipo qué ajustes tácticos permitieron resolver problemas ofensivos y defensivos durante el partido.'
        ]],
        ['OA 04', [
            'Practican deportes de forma segura respetando integridad física, reglas y prevención de lesiones.',
            'Dirigen un calentamiento específico grupal y aseguran hidratación permanente en jornadas de competencia interna.',
            'Aplican pautas de higiene y cuidado articular post-esfuerzo tras partidos de alta intensidad.'
        ]],
        ['OA 05', [
            'Colaboran en la organización de encuentros deportivos internos promoviendo participación equitativa.',
            'Participan activamente en campeonatos o talleres de su interés asumiendo funciones de arbitraje o coordinación.',
            'Fomentan un ambiente inclusivo que motive a sus compañeros a integrarse regularmente en la práctica deportiva.'
        ]]
    ]],
    [3, 'Unidad 3: Danza, expresión motriz y promoción de estilos de vida saludables', [
        ['OA 01', [
            'Dominan secuencias coreográficas de danzas folclóricas chilenas/latinoamericanas y ritmos urbanos o modernos.',
            'Seleccionan y combinan desplazamientos, giros y calidades de movimiento ajustándolos con precisión al compás musical.',
            'Coordinan transiciones espaciales complejas en pareja o grupo manteniendo expresión corporal y control postural.'
        ]],
        ['OA 03', [
            'Desarrollan resistencia aeróbica, control del core y amplitud articular mediante sesiones rítmicas y funcionales.',
            'Controlan frecuencia, intensidad y recuperación en entrenamientos de acondicionamiento físico complementarios a la danza.',
            'Muestran progreso medible en flexibilidad muscular y estabilidad articular tras ciclos rítmicos sostenidos.'
        ]],
        ['OA 04', [
            'Mantienen práctica activa diaria de al menos 30 minutos y promueven estilos de vida libres de tabaco, alcohol y otras sustancias.',
            'Ejecutan movilidad articular y calentamiento específico previo a ensayos exigentes cuidando calzado e hidratación.',
            'Argumentan con fundamentos de salud por qué las conductas de riesgo deterioran la capacidad física y el bienestar.'
        ]],
        ['OA 05', [
            'Difunden beneficios de la actividad física en la escuela mediante afiches, cápsulas o diarios murales.',
            'Promueven la participación de sus pares en talleres de danza o actividades expresivas de la comunidad escolar.',
            'Evalúan mensajes comunicacionales diseñados por el curso para incentivar hábitos activos cotidianos.'
        ]]
    ]],
    [4, 'Unidad 4: Deportes colaborativos en el entorno y organización de eventos activos', [
        ['OA 01', [
            'Aplican con eficacia habilidades específicas en deportes colaborativos y desafíos motrices en espacios abiertos.',
            'Combinan desplazamientos sobre superficies variadas con manipulación segura de cuerdas, balones o mapas en equipo.',
            'Demuestran control técnico estable en disciplinas de cooperación como vóleibol duplas, escalada o orientación.'
        ]],
        ['OA 02', [
            'Evalúan grupalmente las estrategias cooperativas empleadas y realizan ajustes en tiempo real.',
            'Seleccionan roles de apoyo, cobertura y comunicación táctica para superar obstáculos colectivos con eficiencia.',
            'Sistematizan aprendizajes estratégicos comparando decisiones previas y resultados logrados en el entorno natural.'
        ]],
        ['OA 03', [
            'Verifican su evolución anual en test formativos de condición física orientada a la salud.',
            'Dosifican cargas de resistencia, fuerza y velocidad considerando tiempos de recuperación en salidas al aire libre.',
            'Seleccionan actividades físicas de interés personal como correr o andar en bicicleta para sostener su salud física.'
        ]],
        ['OA 04', [
            'Aplican medidas rigurosas de seguridad, higiene y autocuidado en actividades recreativas al aire libre.',
            'Respetan protocolos de hidratación continua, ropa técnica adecuada y protección solar durante jornadas en parques.',
            'Mantienen conductas responsables de prevención de accidentes y cuidado del entorno natural utilizado.'
        ]],
        ['OA 05', [
            'Participan activamente en la gestión y ejecución de una jornada deportiva o recreativa para la comunidad escolar.',
            'Promueven el uso activo de plazas, parques y ciclovías del entorno cercano mediante convocatorias estudiantiles.',
            'Evalúan junto a su equipo el impacto organizativo y la participación alcanzada en los eventos comunitarios.'
        ]]
    ]]
]);

// --- I° MEDIO (EF1M: 5 OAs oficiales) ---
registrarPlan('I° MEDIO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Perfeccionar y aplicar controladamente las habilidades motrices específicas de locomoción, manipulación y estabilidad en, al menos: un deporte individual (gimnasia rítmica, natación, entre otros); un deporte de oposición (bádminton, tenis de mesa, entre otros); un deporte de colaboración (kayak, escalada, entre otros); un deporte de oposición/colaboración (fútbol, vóleibol, rugby, entre otros); una danza (folclórica, popular, entre otras).' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Modificar, evaluar y aplicar las estrategias y tácticas específicas utilizadas para la resolución de problemas durante la práctica de juegos o deportes; por ejemplo: ubicar la pelota en un punto estratégico de la cancha, cambiar la posición o la función de los jugadores durante el partido, implementar y evaluar un sistema de posiciones de ataque junto a otros jugadores, entre otras.' },
    'OA 03': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Diseñar y aplicar un plan de entrenamiento personal para alcanzar una condición física saludable, desarrollando la resistencia cardiovascular, la fuerza muscular, la velocidad y la flexibilidad, considerando: tiempo asignado para el plan de entrenamiento (por ejemplo: 4 a 6 semanas); frecuencia, intensidad, tiempo de duración y recuperación, progresión y tipo de ejercicio; niveles de condición física al iniciar el plan; actividades físicas de interés personal y su relación con la ingesta y gasto calórico.' },
    'OA 04': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar regularmente una variedad de actividades físicas alternativas y/o deportivas en diferentes entornos, aplicando conductas de autocuidado, seguridad y primeros auxilios, como: realizar al menos 30 minutos diarios de actividad física, promover campañas contra el consumo de drogas, tabaco y alcohol, aplicar maniobras básicas de primeros auxilios en situaciones de riesgo, dirigir y ejecutar un calentamiento grupal, e hidratarse permanentemente.' },
    'OA 05': { eje: 'Responsabilidad Personal y Social en el Deporte y la Actividad Física', categoria: 'Complementario', descripcion: 'Participar y promover una variedad de actividades físicas y/o deportivas de su interés y que se desarrollen en su comunidad escolar y/o en su entorno; por ejemplo: evaluar los programas que ofrece la comunidad, aplicar estrategias para mejorar la condición física propia y la de los demás, y desarrollar estrategias grupales para promover una vida activa.' }
}, [
    [1, 'Unidad 1: Deportes individuales y de oposición; desarrollo de habilidades motrices específicas, estrategias y condición física', [
        ['OA 01', [
            'Perfeccionan y aplican con control técnico habilidades motrices específicas de locomoción, manipulación y estabilidad en deportes individuales y de oposición.',
            'Depuran la mecánica corporal, desplazamientos, golpes y recepciones optimizando estabilidad y control en pruebas individuales y de duelo.',
            'Corrigen errores técnicos mediante retroalimentación docente y autoevaluación del gesto motor.'
        ]],
        ['OA 02', [
            'Modifican, evalúan y aplican estrategias y tácticas individuales en deportes de oposición (ubicación del móvil, variación de ritmo y desplazamiento del rival).',
            'Analizan fortalezas y debilidades tácticas durante el juego para resolver problemas espaciales y temporales.',
            'Ajustan su posicionamiento en cancha en función de las acciones ofensivas y defensivas del oponente.'
        ]],
        ['OA 03', [
            'Diagnostican su condición física inicial y diseñan un plan de entrenamiento personal de 4 a 6 semanas considerando principios FITT y balance energético.',
            'Establecen metas realistas de resistencia cardiovascular, fuerza muscular, velocidad y flexibilidad ajustadas a su nivel basal.',
            'Seleccionan ejercicios de interés personal relacionando frecuencia, intensidad y recuperación con su ingesta y gasto calórico.'
        ]],
        ['OA 04', [
            'Dirigen calentamientos grupales, mantienen hidratación permanente y aplican protocolos básicos de primeros auxilios ante lesiones deportivas.',
            'Practican al menos 30 minutos diarios de actividad física segura aplicando medidas preventivas durante sus entrenamientos.',
            'Demuestran conductas de autocuidado y promueven hábitos saludables libres de tabaco, alcohol y drogas.'
        ]]
    ]],
    [2, 'Unidad 2: Deportes de colaboración y oposición/colaboración; perfeccionamiento de habilidades motrices y trabajo en equipo', [
        ['OA 01', [
            'Perfeccionan y ejecutan controladamente habilidades motrices específicas en deportes de colaboración y de oposición/colaboración.',
            'Ajustan fuerza, ángulo y trayectoria de pases, recepciones, bloqueos y desplazamientos colectivos según la dinámica del juego.',
            'Integran habilidades de locomoción, manipulación y estabilidad en desafíos cooperativos y transiciones de equipo.'
        ]],
        ['OA 02', [
            'Implementan, evalúan y modifican estrategias colectivas cambiando funciones o posiciones según las exigencias del partido o reto colaborativo.',
            'Coordinan roles tácticos y ocupación racional de espacios para resolver problemas grupales en ataque y defensa.',
            'Evalúan en equipo la efectividad de las decisiones tácticas adoptadas y realizan ajustes oportunos.'
        ]],
        ['OA 03', [
            'Aplican su plan de entrenamiento personal desarrollando resistencia cardiovascular, fuerza muscular, velocidad y flexibilidad.',
            'Registran frecuencia, intensidad, duración y tiempos de recuperación verificando la progresión de cargas planificada.',
            'Relacionan el esfuerzo físico de los deportes colectivos y colaborativos con sus requerimientos de hidratación y balance calórico.'
        ]],
        ['OA 04', [
            'Aplican medidas de seguridad activa, trabajo seguro en equipo y prevención de esguinces o contusiones en terreno y cancha.',
            'Realizan activación neuromuscular específica previa a prácticas colaborativas y colectivas manteniendo hidratación constante.',
            'Actúan aplicando maniobras básicas de primeros auxilios ante torceduras leves, calambres o golpes fortuitos.'
        ]]
    ]],
    [3, 'Unidad 3: Deportes de oposición/colaboración y secuencias de movimientos de una danza', [
        ['OA 01', [
            'Aplican control postural, coordinación rítmica y precisión motriz tanto en secuencias de danza (folclórica o popular) como en deportes de oposición/colaboración.',
            'Perfeccionan enlaces coreográficos y fundamentos técnicos deportivos regulando equilibrio, uso del espacio y sincronía grupal.',
            'Adaptan su ejecución motriz a distintos ritmos musicales y situaciones dinámicas de juego colectivo manteniendo fluidez técnica.'
        ]],
        ['OA 02', [
            'Modifican y evalúan estrategias colectivas de organización espacial, sincronización y resolución de problemas en deportes colectivos y montajes rítmicos.',
            'Ubican el móvil en zonas estratégicas y coordinan desmarques o coberturas defensivas junto a sus compañeros.',
            'Ajustan funciones y formaciones grupales para optimizar la cohesión y eficacia del desempeño colectivo.'
        ]],
        ['OA 03', [
            'Ejecutan y ajustan sesiones de su plan de entrenamiento personal orientadas a resistencia aeróbica, fuerza-resistencia, velocidad y flexibilidad.',
            'Monitorean la progresión semanal de su condición física saludable durante un período de 4 a 6 semanas.',
            'Relacionan el gasto energético de las prácticas deportivas y de danza con su ingesta calórica y hábitos nutricionales cotidianos.'
        ]],
        ['OA 04', [
            'Promueven campañas escolares de vida activa, hidratación y prevención del consumo de tabaco, alcohol y drogas.',
            'Dirigen sesiones seguras de calentamiento grupal, movilidad articular y vuelta a la calma en deportes y danza.',
            'Sostienen rutinas diarias activas de al menos 30 minutos aplicando autocuidado postural e higiene corporal.'
        ]]
    ]],
    [4, 'Unidad 4: Perfeccionamiento de deportes de oposición/colaboración, estrategias y tácticas deportivas', [
        ['OA 01', [
            'Perfeccionan y aplican con alto control técnico habilidades específicas de locomoción, manipulación y estabilidad en deportes de oposición/colaboración.',
            'Ejecutan secuencias técnicas encadenadas (control, pase, finta, definición, bloqueo o cobertura) bajo oposición activa.',
            'Mantienen estabilidad y eficacia técnica en situaciones reales de juego colectivo.'
        ]],
        ['OA 02', [
            'Evalúan y modifican autónomamente sistemas tácticos de ataque y defensa en deportes de oposición/colaboración.',
            'Cambian posiciones, funciones y esquemas de transición durante el partido según la lectura táctica del rival.',
            'Verifican grupalmente el impacto de las estrategias implementadas en la resolución de problemas de juego.'
        ]],
        ['OA 03', [
            'Evalúan los resultados finales de su plan de entrenamiento personal de 4 a 6 semanas comparando su nivel diagnóstico y final.',
            'Analizan sus avances en resistencia cardiovascular, fuerza muscular, velocidad y flexibilidad para proyectar mejoras.',
            'Identifican qué combinación de frecuencia, intensidad, tipo de ejercicio y balance calórico favorece su bienestar permanente.'
        ]],
        ['OA 04', [
            'Aplican maniobras básicas de primeros auxilios, protocolos de seguridad y autocuidado en competencias y actividades físicas en diversos entornos.',
            'Lideran calentamientos grupales específicos y mantienen hidratación permanente antes, durante y después del esfuerzo.',
            'Consolidan el hábito de practicar regularmente actividad física diaria promoviendo entornos escolares libres de drogas, tabaco y alcohol.'
        ]]
    ]],
    ['Complementario del nivel', '', [
        ['OA 05', [
            'Participan y promueven actividades físicas y deportivas de interés personal en su comunidad escolar y entorno local.',
            'Catastran y evalúan los programas deportivos y recreativos que ofrece la comunidad para fomentar una vida activa.',
            'Desarrollan estrategias grupales para mejorar la condición física propia y la de sus pares promoviendo hábitos saludables.'
        ]]
    ]]
]);

// --- II° MEDIO (EF2M: 5 OAs oficiales) ---
registrarPlan('II° MEDIO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Perfeccionar y aplicar con precisión las habilidades motrices específicas de locomoción, manipulación y estabilidad en, al menos: un deporte individual (gimnasia rítmica, natación, entre otros); un deporte de oposición (bádminton, tenis de mesa, entre otros); un deporte de colaboración (kayak, escalada, entre otros); un deporte de oposición/colaboración (fútbol, vóleibol, rugby, entre otros); una danza (folclórica, popular, entre otras).' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Diseñar, aplicar y evaluar las estrategias y tácticas específicas utilizadas para la resolución de problemas durante la práctica de juegos o deportes; por ejemplo: ajustar las velocidades del golpe según la posición del contrincante, elaborar en forma grupal una táctica para recuperar el balón desde el campo del adversario, evaluar la aplicación de una estrategia defensiva en función del resultado, entre otros.' },
    'OA 03': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Diseñar, evaluar y aplicar un plan de entrenamiento personal para alcanzar una condición física saludable, desarrollando la resistencia cardiovascular, la fuerza muscular, la velocidad y la flexibilidad, considerando: tiempo asignado para el plan de entrenamiento (por ejemplo: 4 a 6 semanas); frecuencia, intensidad, tiempo de duración y recuperación, progresión y tipo de ejercicio; niveles de condición física al iniciar el plan; actividades físicas de interés personal y su relación con la ingesta y gasto calórico.' },
    'OA 04': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Practicar regularmente una variedad de actividades físicas alternativas y/o deportivas en diferentes entornos, aplicando conductas de autocuidado, seguridad y primeros auxilios, como: realizar al menos 30 minutos diarios de actividad física, promover campañas contra el consumo de drogas, tabaco y alcohol, aplicar maniobras básicas de primeros auxilios en situaciones de riesgo, dirigir y ejecutar un calentamiento grupal, e hidratarse permanentemente.' },
    'OA 05': { eje: 'Responsabilidad Personal y Social en el Deporte y la Actividad Física', categoria: 'Complementario', descripcion: 'Participar, liderar y promover una variedad de actividades físicas y/o deportivas de su interés y que se desarrollen en su comunidad escolar y/o en su entorno; por ejemplo: sugerir estrategias grupales para organizar eventos deportivos, demostrar distintos estilos de liderazgo en la promoción de una vida activa, y proponer y crear iniciativas para fomentar la adherencia a la actividad física permanente.' }
}, [
    [1, 'Unidad 1: Deportes individuales y de oposición; estrategias y tácticas, condición física y autocuidado', [
        ['OA 01', [
            'Perfeccionan y ejecutan con precisión habilidades motrices específicas de locomoción, manipulación y estabilidad en deportes individuales y de oposición.',
            'Controlan ritmo, potencia, trayectoria y equilibrio corporal en pruebas atléticas/gimnásticas y deportes de duelo como bádminton o tenis de mesa.',
            'Ajustan detalles biomecánicos de su ejecución técnica para maximizar precisión y prevenir sobrecargas.'
        ]],
        ['OA 02', [
            'Diseñan, aplican y evalúan estrategias y tácticas específicas en deportes individuales y de oposición (variación de velocidad y colocación del golpe según posición del rival).',
            'Resuelven situaciones tácticas bajo presión anticipando desplazamientos y respuestas del contrincante.',
            'Evalúan la eficacia de sus decisiones estratégicas en función del desarrollo y resultado del encuentro.'
        ]],
        ['OA 03', [
            'Diseñan, aplican y evalúan un plan de entrenamiento personal de 4 a 6 semanas ajustando variables FITT y balance energético.',
            'Diagnostican su condición física inicial y monitorean avances en resistencia cardiovascular, fuerza muscular, velocidad y flexibilidad.',
            'Relacionan el gasto calórico de sus actividades físicas de interés con una ingesta nutricional equilibrada.'
        ]],
        ['OA 04', [
            'Dirigen y ejecutan calentamientos grupales específicos, mantienen hidratación constante y aplican autocuidado en la práctica deportiva.',
            'Aplican maniobras básicas de primeros auxilios ante eventuales lesiones musculoesqueléticas o situaciones de riesgo.',
            'Practican al menos 30 minutos diarios de actividad física promoviendo estilos de vida libres de tabaco, alcohol y drogas.'
        ]],
        ['OA 05', [
            'Participan, lideran y promueven torneos o desafíos de deportes individuales y de oposición abiertos a la comunidad escolar.',
            'Demuestran liderazgo positivo al organizar estaciones de práctica, arbitraje y apoyo técnico entre pares.',
            'Proponen iniciativas concretas para fomentar la adherencia temprana a una vida activa en su curso y entorno.'
        ]]
    ]],
    [2, 'Unidad 2: Deportes de colaboración y oposición/colaboración; habilidades motrices, condición física y trabajo en equipo', [
        ['OA 01', [
            'Aplican con precisión fundamentos técnicos de locomoción, manipulación y estabilidad en deportes de colaboración y de oposición/colaboración.',
            'Ejecutan pases filtrados, recepciones en movimiento, bloqueos y maniobras cooperativas con alto control motor.',
            'Sostienen la precisión técnica en acciones colectivas ofensivas, defensivas y colaborativas durante toda la práctica.'
        ]],
        ['OA 02', [
            'Diseñan grupalmente tácticas para recuperar el móvil en campo adversario, organizar transiciones y superar desafíos colaborativos.',
            'Aplican sistemas coordinados de trabajo en equipo distribuyendo roles y coberturas espaciales.',
            'Evalúan colectivamente la efectividad de las estrategias defensivas y ofensivas aplicadas en función del desempeño grupal.'
        ]],
        ['OA 03', [
            'Aplican y evalúan sesiones de su plan de entrenamiento personal orientadas a mejorar su desempeño en deportes de equipo y colaboración.',
            'Ajustan progresión, tiempos de esfuerzo y recuperación para desarrollar resistencia, fuerza, velocidad y flexibilidad.',
            'Monitorean la relación entre carga física semanal, hidratación y equilibrio entre ingesta y gasto calórico.'
        ]],
        ['OA 04', [
            'Resguardan la seguridad grupal y aplican protocolos de autocuidado y primeros auxilios básicos en prácticas colaborativas y colectivas.',
            'Lideran calentamientos grupales preventivos verificando condiciones del entorno, equipamiento e hidratación permanente.',
            'Promueven campañas escolares contra el consumo de drogas, tabaco y alcohol vinculadas al bienestar deportivo.'
        ]],
        ['OA 05', [
            'Ejercen distintos estilos de liderazgo (capitán, coordinador, entrenador, árbitro) fortaleciendo el trabajo en equipo y la inclusión.',
            'Sugieren estrategias grupales para organizar encuentros deportivos y recreativos dentro del establecimiento.',
            'Motivan la participación activa y permanente de sus compañeros en actividades físicas colaborativas de su interés.'
        ]]
    ]],
    [3, 'Unidad 3: Deportes de oposición/colaboración y danza; coordinación, habilidades motrices y estrategias', [
        ['OA 01', [
            'Ejecutan con precisión rítmica, coordinación y dominio técnico secuencias de danza (folclórica o popular) y fundamentos de deportes de oposición/colaboración.',
            'Perfeccionan giros, desplazamientos sincronizados, equilibrios dinámicos y manejo del móvil con exactitud espacial y temporal.',
            'Integran variaciones de ritmo, dirección e intensidad manteniendo limpieza técnica y cohesión colectiva.'
        ]],
        ['OA 02', [
            'Diseñan, aplican y evalúan estrategias colectivas de ocupación espacial, sincronía y resolución de problemas en deportes colectivos y composiciones coreográficas.',
            'Ajustan velocidades de circulación del móvil, desmarques y rotaciones según la respuesta táctica del equipo rival.',
            'Evalúan grupalmente la coordinación estratégica alcanzada introduciendo mejoras en sus esquemas de acción.'
        ]],
        ['OA 03', [
            'Evalúan y reajustan su plan de entrenamiento personal potenciando capacidad aeróbica, fuerza postural, velocidad de reacción y flexibilidad.',
            'Verifican la coherencia entre sus metas de condición física saludable y los registros de su bitácora de 4 a 6 semanas.',
            'Adecuan tiempos de trabajo, recuperación y balance energético para sostener el rendimiento físico y expresivo.'
        ]],
        ['OA 04', [
            'Dirigen sesiones seguras de activación neuromuscular y elongación cuidando postura, hidratación e higiene en danza y deportes.',
            'Mantienen al menos 30 minutos diarios de práctica física aplicando conductas preventivas y de primeros auxilios.',
            'Impulsan acciones preventivas de autocuidado y rechazo al consumo de alcohol, tabaco y otras drogas en la comunidad estudiantil.'
        ]],
        ['OA 05', [
            'Lideran muestras coreográficas, pausas activas o talleres deportivos abiertos para promover la vida activa en la escuela.',
            'Crean propuestas recreativas e inclusivas que incentiven la adherencia a la actividad física en distintos niveles escolares.',
            'Evalúan el alcance y participación generados por sus iniciativas de promoción de salud y movimiento.'
        ]]
    ]],
    [4, 'Unidad 4: Perfeccionamiento de deportes de oposición/colaboración, aplicación de estrategias y tácticas deportivas y condición física', [
        ['OA 01', [
            'Perfeccionan y aplican con precisión superior habilidades motrices específicas encadenadas en deportes de oposición/colaboración.',
            'Resuelven con eficacia técnica situaciones complejas de marca, definición, bloqueo, recepción y transición a alta intensidad.',
            'Demuestran dominio motor estable y preciso bajo presión competitiva y fatiga controlada.'
        ]],
        ['OA 02', [
            'Diseñan, aplican y evalúan integralmente sistemas tácticos ofensivos y defensivos en deportes de oposición/colaboración.',
            'Modifican en tiempo real estrategias de presión, repliegue, amplitud y circulación del balón según la lectura del partido.',
            'Fundamentan la evaluación táctica del equipo a partir de indicadores objetivos de funcionamiento colectivo y resultado.'
        ]],
        ['OA 03', [
            'Evalúan integralmente los resultados de su plan de entrenamiento personal proyectando hábitos autónomos para III° y IV° Medio.',
            'Comparan sus indicadores iniciales y finales en resistencia cardiovascular, fuerza muscular, velocidad y flexibilidad.',
            'Consolidan criterios autónomos de planificación FITT y equilibrio calórico aplicables a su vida activa permanente.'
        ]],
        ['OA 04', [
            'Aplican de forma autónoma protocolos completos de seguridad, hidratación, autocuidado y primeros auxilios en torneos y entornos diversos.',
            'Dirigen calentamientos grupales y rutinas de vuelta a la calma adaptadas a la exigencia competitiva y condiciones ambientales.',
            'Sostienen una práctica regular diaria (>=30 min) promoviendo activamente ambientes saludables libres de drogas, tabaco y alcohol.'
        ]],
        ['OA 05', [
            'Organizan, lideran y evalúan un evento o jornada deportivo-recreativa escolar o comunitaria fomentando la vida activa permanente.',
            'Vinculan a sus pares con oportunidades y espacios deportivos del entorno local para dar continuidad a la práctica física.',
            'Sistematizan aprendizajes de liderazgo colaborativo orientados a sostener la adherencia deportiva en su comunidad.'
        ]]
    ]]
]);

// --- III° MEDIO (Educación Física y Salud 1 — Decreto 193/2019: 5 OAs oficiales) ---
registrarPlan('III° MEDIO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Aplicar individual y colectivamente las habilidades motrices especializadas de manera creativa y segura, en una variedad de actividades físicas que sean de su interés y en diferentes entornos.' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Evaluar el impacto de las estrategias y tácticas individuales y colectivas utilizadas para la resolución de problemas en el juego, el deporte y la recreación, asumiendo distintos roles y tareas.' },
    'OA 03': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Diseñar y aplicar un plan de entrenamiento para mejorar su rendimiento físico, considerando sus características personales y funcionales.' },
    'OA 04': { eje: 'Responsabilidad Personal y Social', categoria: 'Basal', descripcion: 'Promover el bienestar, el autocuidado, la vida activa y la alimentación saludable en su comunidad, valorando la diversidad de las personas a través de la aplicación de programas y proyectos deportivos, recreativos y socioculturales.' },
    'OA 05': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Analizar, por medio de la práctica regular de actividad física, cómo los factores sociales, culturales, económicos y tecnológicos favorecen el desarrollo de oportunidades para la adquisición de un estilo de vida activo y saludable a nivel local, regional y global.' }
}, [
    [1, 'Unidad 1: Habilidades motrices especializadas, estrategias y tácticas en el deporte y la recreación', [
        ['OA 01', [
            'Aplican creativa y seguramente habilidades motrices especializadas en deportes individuales, colectivos o urbanos de su interés.',
            'Adaptan gestos técnicos avanzados a diferentes entornos y condiciones de juego manteniendo el control postural y prevención de lesiones.',
            'Combinan recursos motrices individuales y colectivos para resolver situaciones dinámicas con fluidez y creatividad.'
        ]],
        ['OA 02', [
            'Evalúan el impacto de sistemas tácticos ofensivos y defensivos asumiendo roles de jugador, estratega y juez.',
            'Analizan críticamente qué decisiones tácticas individuales y grupales favorecieron la resolución de problemas durante el encuentro.',
            'Rotan responsabilidades técnicas y arbitrales formulando retroalimentación fundamentada a sus equipos.'
        ]]
    ]],
    [2, 'Unidad 2: Diseño y aplicación de planes de entrenamiento según características personales y funcionales', [
        ['OA 01', [
            'Ejecutan con técnica segura ejercicios especializados de fuerza, resistencia, velocidad, agilidad y movilidad.',
            'Aplican progresiones motrices complejas en distintas estaciones de entrenamiento resguardando alineación articular y respiración.',
            'Ajustan rangos de movimiento y apoyos según la exigencia técnica de cada actividad física seleccionada.'
        ]],
        ['OA 03', [
            'Diseñan y aplican un plan de entrenamiento individualizado basado en evaluación funcional inicial y principios fisiológicos.',
            'Dosifican volumen, intensidad, densidad y progresión de cargas respetando sus características personales y nivel funcional.',
            'Registran sistemáticamente las sesiones ejecutadas para verificar adherencia y mejorar su rendimiento físico.'
        ]]
    ]],
    [3, 'Unidad 3: Proyectos deportivos, recreativos y socioculturales para el bienestar e inclusión comunitaria', [
        ['OA 02', [
            'Adaptan reglas, roles y estrategias en actividades recreativas e inclusivas para diversos grupos de la escuela.',
            'Evalúan cómo las modificaciones tácticas y reglamentarias favorecen la participación equitativa en el juego colectivo.',
            'Asumen tareas organizativas y estratégicas asegurando dinámicas fluidas en encuentros recreativos comunitarios.'
        ]],
        ['OA 04', [
            'Implementan un proyecto deportivo, recreativo o de danza escolar que promueve vida activa, alimentación saludable y valoración de la diversidad.',
            'Diseñan acciones de bienestar y autocuidado adaptadas a las necesidades e intereses de distintos integrantes de su comunidad.',
            'Fomentan el respeto por la diversidad corporal y cultural durante la ejecución de iniciativas socioculturales activas.'
        ]]
    ]],
    [4, 'Unidad 4: Factores sociales, culturales, económicos y tecnológicos en los estilos de vida activos', [
        ['OA 03', [
            'Evalúan las adaptaciones funcionales logradas con su plan de entrenamiento utilizando registros objetivos y apps o cronómetros.',
            'Contrastan indicadores de rendimiento físico iniciales y finales para reajustar metas personales de salud y capacidad funcional.',
            'Documentan criterios técnicos que permiten sostener su plan de entrenamiento de manera autónoma en variados entornos.'
        ]],
        ['OA 04', [
            'Promueven prácticas permanentes de autocuidado físico y mental frente al estrés académico juvenil.',
            'Difunden pautas de alimentación saludable, descanso adecuado y actividad física regular dentro de la comunidad educativa.',
            'Evalúan la receptividad y participación alcanzada en sus acciones comunitarias orientadas al bienestar integral.'
        ]],
        ['OA 05', [
            'Analizan a partir de la práctica física cómo infraestructura urbana, tecnología, cultura y economía inciden en la vida activa local y global.',
            'Comparan oportunidades de acceso a espacios deportivos y recreativos en su entorno considerando brechas y facilitadores sociales.',
            'Utilizan herramientas tecnológicas disponibles de manera crítica para apoyar el monitoreo de un estilo de vida activo y saludable.'
        ]]
    ]]
]);

// --- IV° MEDIO (Educación Física y Salud 2 — Decreto 193/2019: 5 OAs oficiales) ---
registrarPlan('IV° MEDIO', EF, {
    'OA 01': { eje: 'Habilidades Motrices', categoria: 'Basal', descripcion: 'Evaluar individual y colectivamente las habilidades motrices especializadas utilizadas en una variedad de actividades físicas que sean de su interés y en diferentes entornos.' },
    'OA 02': { eje: 'Habilidades Motrices', categoria: 'Complementario', descripcion: 'Organizar y aplicar individual y colectivamente estrategias y tácticas para desarrollar un juego inteligente, asumiendo distintos roles y tareas.' },
    'OA 03': { eje: 'Vida Activa y Saludable', categoria: 'Basal', descripcion: 'Aplicar responsablemente un plan de entrenamiento para mejorar su rendimiento físico, considerando sus características personales y funcionales.' },
    'OA 04': { eje: 'Responsabilidad Personal y Social', categoria: 'Basal', descripcion: 'Evaluar el impacto de variados programas y proyectos deportivos, recreativos y socioculturales que promuevan de manera colectiva el bienestar, el autocuidado, la vida activa y la alimentación saludable en su comunidad, considerando la diversidad de las personas.' },
    'OA 05': { eje: 'Vida Activa y Saludable', categoria: 'Complementario', descripcion: 'Evaluar, por medio de la práctica regular de actividad física, cómo los factores sociales, culturales, económicos y tecnológicos favorecen el desarrollo de oportunidades para la adquisición de un estilo de vida activo y saludable a nivel local, regional y global.' }
}, [
    [1, 'Unidad 1: Evaluación de habilidades motrices especializadas y desarrollo del juego inteligente', [
        ['OA 01', [
            'Autoevalúan y coevalúan biomecánica y eficacia técnica de habilidades especializadas en disciplinas deportivas y expresivas.',
            'Analizan criterios de seguridad, fluidez y pertinencia en la ejecución motriz propia y grupal en distintos entornos.',
            'Formulan planes breves de corrección técnica basados en evidencias observables del desempeño motor.'
        ]],
        ['OA 02', [
            'Organizan y aplican sistemas tácticos colectivos para desarrollar un juego inteligente rotando roles de dirección y arbitraje.',
            'Toman decisiones tácticas anticipatorias leyendo las intenciones del rival y optimizando espacios y tiempos de juego.',
            'Asumen liderazgo estratégico y funciones técnicas diversas para resolver problemas complejos durante la competencia.'
        ]]
    ]],
    [2, 'Unidad 2: Gestión autónoma y responsable del plan de entrenamiento para la salud y el rendimiento', [
        ['OA 01', [
            'Monitorean y corrigen la ejecución técnica en ejercicios de acondicionamiento físico especializado en distintos entornos.',
            'Evalúan la calidad postural y el control de carga en entrenamientos individuales o en parejas reduciendo riesgos articulares.',
            'Demuestran criterio técnico al seleccionar variantes de movimiento acordes a su capacidad funcional.'
        ]],
        ['OA 03', [
            'Aplican con autonomía y responsabilidad un plan sistemático de entrenamiento ajustado a su perfil funcional y proyección post-escolar.',
            'Regulan cargas, descansos y progresiones fisiológicas de acuerdo con su respuesta adaptativa y estado de fatiga.',
            'Justifican las decisiones metodológicas de su programa de entrenamiento orientadas a mejorar su rendimiento físico.'
        ]]
    ]],
    [3, 'Unidad 3: Evaluación de impacto de programas deportivos, recreativos y de bienestar en la comunidad', [
        ['OA 02', [
            'Gestionan democráticamente torneos o festivales activos resolviendo contingencias tácticas y organizativas.',
            'Organizan roles de coordinación, reglamentación y estrategia colectiva para sostener un juego inteligente e inclusivo.',
            'Evalúan la pertinencia de las reglas y formatos tácticos implementados en actividades recreativas escolares.'
        ]],
        ['OA 04', [
            'Evalúan con indicadores de participación e inclusión el impacto de proyectos deportivos y de autocuidado ejecutados en su comunidad.',
            'Analizan fortalezas, barreras y resultados de programas socioculturales orientados a la vida activa y alimentación saludable.',
            'Integran la valoración de la diversidad humana como eje evaluativo de las iniciativas colectivas de bienestar.'
        ]]
    ]],
    [4, 'Unidad 4: Evaluación crítica de factores contextuales y proyección de un estilo de vida activo permanente', [
        ['OA 03', [
            'Sistematizan resultados finales de rendimiento y salud proyectando rutinas sostenibles para la vida adulta/estudios superiores.',
            'Aplican responsablemente ajustes finales a su plan de entrenamiento considerando metas funcionales de largo plazo.',
            'Evalúan los beneficios físicos y funcionales consolidados tras la ejecución sostenida de su programa personal.'
        ]],
        ['OA 04', [
            'Proponen mejoras a las iniciativas escolares de bienestar, nutrición saludable e inclusión motriz.',
            'Evalúan la sostenibilidad y alcance comunitario de estrategias colectivas de autocuidado y promoción de vida activa.',
            'Elaboran recomendaciones fundamentadas para dar continuidad a proyectos deportivos y socioculturales del establecimiento.'
        ]],
        ['OA 05', [
            'Evalúan críticamente políticas públicas, entornos urbanos, brechas socioeconómicas y tecnologías aplicadas a la actividad física local y global.',
            'Contrastan el impacto real de factores culturales, económicos y digitales en la adherencia a estilos de vida activos.',
            'Formulan propuestas viables desde su práctica regular para ampliar oportunidades saludables en su comunidad y región.'
        ]]
    ]]
]);

module.exports = oas;
