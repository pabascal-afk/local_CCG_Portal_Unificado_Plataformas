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
        ['OA 01', ['Caminan, corren y saltan con ambos pies manteniendo control corporal, y lanzan y atrapan balones grandes con ambas manos.']],
        ['OA 02', ['Se desplazan aplicando nociones espaciales y temporales básicas (adelante, atrás, adentro, afuera, rápido y lento).']],
        ['OA 06', ['Participan activamente en circuitos motores lúdicos de intensidad moderada a vigorosa.']],
        ['OA 08', ['Reconocen sudoración, agitación respiratoria y aumento de temperatura corporal tras juegos activos.']],
        ['OA 09', ['Lavan sus manos y cara al finalizar la sesión y se hidratan con agua durante la clase.']],
        ['OA 11', ['Participan en juegos de calentamiento, respetan límites del patio y siguen instrucciones del docente.']]
    ]],
    [2, 'Unidad 2: Orientación espacio-temporal, juegos motores y trabajo colaborativo', [
        ['OA 01', ['Realizan giros, rodadas simples y desplazamientos sobre líneas manteniendo la estabilidad corporal.']],
        ['OA 02', ['Ejecutan acciones motrices ubicándose respecto a objetos y compañeros (derecha, izquierda, arriba, abajo, entre, al lado).']],
        ['OA 03', ['Participan en juegos de persecución y colaboración simples respetando turnos y reglas básicas.']],
        ['OA 06', ['Mantienen participación continua en estaciones motrices que estimulan su resistencia y agilidad.']],
        ['OA 09', ['Adoptan posturas corporales adecuadas al sentarse, levantar colchonetas livianas y desplazarse.']],
        ['OA 10', ['Colaboran con sus compañeros recogiendo materiales y respetando el rol asignado en el juego.']],
        ['OA 11', ['Utilizan balones, aros y cuerdas de forma segura bajo supervisión docente.']]
    ]],
    [3, 'Unidad 3: Expresión corporal, ritmo y juegos tradicionales', [
        ['OA 01', ['Coordinan saltos, desplazamientos y equilibrios estáticos y dinámicos en secuencias simples.']],
        ['OA 05', ['Expresan estados de ánimo, animales o situaciones cotidianas mediante movimientos corporales a distintos ritmos.']],
        ['OA 06', ['Ejecutan rondas activas y juegos rítmicos de intensidad moderada a vigorosa.']],
        ['OA 07', ['Practican juegos tradicionales chilenos (luche, rondas, saltar la cuerda, pillarse) transferibles a sus recreos.']],
        ['OA 09', ['Traen y consumen colación saludable e hidratación apropiada asociada a la práctica física.']],
        ['OA 11', ['Mantienen distancia segura con sus pares durante desplazamientos rítmicos y expresivos.']]
    ]],
    [4, 'Unidad 4: Juegos colectivos en diversos entornos, vida activa y seguridad', [
        ['OA 01', ['Integran habilidades de locomoción, manipulación y estabilidad en recorridos recreativos continuos.']],
        ['OA 03', ['Practican juegos individuales y colectivos con y sin oposición aceptando las reglas acordadas.']],
        ['OA 04', ['Ejecutan habilidades motrices básicas en patios, parques o áreas verdes escolares cuidando el entorno.']],
        ['OA 06', ['Completan circuitos recreativos manteniendo esfuerzo físico moderado a vigoroso.']],
        ['OA 08', ['Identifican señales de cansancio y recuperación respiratoria al terminar los juegos.']],
        ['OA 09', ['Demuestran autonomía inicial en sus rutinas de aseo personal e hidratación post-ejercicio.']],
        ['OA 10', ['Trabajan en equipo asumiendo turnos de liderazgo guiado y trato respetuoso.']],
        ['OA 11', ['Cumplen normas de seguridad y calentamiento lúdico en actividades al aire libre.']]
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
        ['OA 01', ['Saltan continuamente alternando pies, botean un balón caminando y mantienen equilibrio sobre bancas bajas.']],
        ['OA 02', ['Resuelven desafíos motrices grupales formando figuras geométricas, letras y agrupaciones rápidas.']],
        ['OA 06', ['Ejecutan circuitos y juegos motores vigorosos incrementando su resistencia general.']],
        ['OA 08', ['Describen con sus palabras cambios en respiración, latidos y temperatura tras correr o saltar.']],
        ['OA 09', ['Realizan higiene de manos y rostro, hidratación con agua y mantienen postura alineada.']],
        ['OA 11', ['Realizan calentamiento guiado mediante juegos y respetan zonas seguras de trabajo.']]
    ]],
    [2, 'Unidad 2: Resolución de problemas motores y juegos colaborativos y de oposición', [
        ['OA 01', ['Ejecutan rodadas, giros, lanzamientos con puntería y recepciones en desplazamiento.']],
        ['OA 02', ['Adaptan desplazamientos y pases para superar obstáculos y retos cooperativos simples.']],
        ['OA 03', ['Participan en juegos colectivos con colaboración y oposición simple respetando reglas.']],
        ['OA 06', ['Sostienen esfuerzo moderado a vigoroso en relevos y juegos de persecución por equipos.']],
        ['OA 09', ['Seleccionan colaciones saludables e hidratación adecuada para los días de actividad física.']],
        ['OA 10', ['Asumen roles rotativos de capitán, encargado de implementos y colaborador respetuoso.']],
        ['OA 11', ['Manipulan balones, cuerdas, conos y colchonetas siguiendo normas de prevención de accidentes.']]
    ]],
    [3, 'Unidad 3: Expresión rítmica corporal y juegos tradicionales cotidianos', [
        ['OA 01', ['Combinan equilibrios, saltos y giros controlados siguiendo pulsos musicales.']],
        ['OA 05', ['Expresan ideas y emociones variando ritmo, amplitud e intensidad de sus movimientos corporales.']],
        ['OA 06', ['Participan en secuencias rítmicas y juegos activos que elevan la frecuencia cardiorrespiratoria.']],
        ['OA 07', ['Practican salto a la cuerda y juegos tradicionales chilenos promoviendo recreos activos diarios.']],
        ['OA 09', ['Cuidan su higiene personal y postura corporal durante ejercicios rítmicos y de suelo.']],
        ['OA 11', ['Respetan el espacio personal y grupal durante coreografías lúdicas.']]
    ]],
    [4, 'Unidad 4: Actividad física guiada en el entorno con rutas y símbolos', [
        ['OA 01', ['Aplican locomoción, manipulación y estabilidad superando estaciones en espacios abiertos.']],
        ['OA 03', ['Juegan cooperativamente en equipos aplicando acuerdos y respeto por todos los participantes.']],
        ['OA 04', ['Recorren circuitos en el patio o áreas verdes siguiendo mapas simples, flechas y símbolos con guía docente.']],
        ['OA 06', ['Participan en caminatas activas y estaciones motrices al aire libre.']],
        ['OA 08', ['Comparan sus sensaciones corporales en reposo, esfuerzo vigoroso y vuelta a la calma.']],
        ['OA 09', ['Aplican protección solar, hidratación y aseo personal al realizar actividad física exterior.']],
        ['OA 10', ['Colaboran solidariamente para que todo su equipo complete los recorridos de orientación.']],
        ['OA 11', ['Cumplen límites perimetrales e instrucciones de seguridad en espacios abiertos.']]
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
        ['OA 01', ['Combinan carrera y lanzamiento a una mano, saltos con giros de 180° y equilibrios dinámicos fluidos.']],
        ['OA 02', ['Resuelven situaciones motrices en grupos reducidos ajustando tiempo, espacio disponible y número de compañeros.']],
        ['OA 06', ['Realizan circuitos de resistencia, velocidad, fuerza con propio peso y flexibilidad superando sus marcas iniciales.']],
        ['OA 08', ['Miden de forma simple y registran el aumento de sus pulsaciones y respiración tras el ejercicio.']],
        ['OA 09', ['Se hidratan con agua, cuidan su postura y realizan cambio de polera e higiene al terminar la clase.']],
        ['OA 11', ['Participan activamente en el calentamiento y verifican que el área de juego esté libre de obstáculos.']]
    ]],
    [2, 'Unidad 2: Juegos predeportivos, principios generales de juego y juego limpio', [
        ['OA 01', ['Encadenan desplazamientos, recepciones, botes y pases precisos en situaciones dinámicas.']],
        ['OA 02', ['Resuelven juegos de 1 contra 1 y superioridad numérica (2 contra 1, 3 contra 2) ocupando espacios libres.']],
        ['OA 03', ['Aplican principios predeportivos: avanzar y retroceder en bloque, acompañar la jugada y usar visión periférica.']],
        ['OA 06', ['Desarrollan velocidad de reacción y resistencia aeróbica mediante juegos predeportivos continuos.']],
        ['OA 09', ['Mantienen hábitos de hidratación, higiene y colación saludable post-esfuerzo.']],
        ['OA 10', ['Cumplen con honestidad las reglas acordadas y aceptan resultados practicando el juego limpio.']],
        ['OA 11', ['Utilizan implementos predeportivos cuidando su integridad y la de sus compañeros.']]
    ]],
    [3, 'Unidad 3: Danzas tradicionales, coordinación rítmica y vida activa autónoma', [
        ['OA 01', ['Coordinan desplazamientos laterales, giros y zapateos o pasos rítmicos con control postural.']],
        ['OA 05', ['Ejecutan grupalmente pasos y desplazamientos básicos de danzas tradicionales chilenas manteniendo el pulso musical.']],
        ['OA 06', ['Mejoran flexibilidad articular y resistencia mediante rutinas rítmicas de intensidad moderada a vigorosa.']],
        ['OA 07', ['Incorporan hábitos activos semanales como salto con cuerda, caminatas y juegos recreativos autónomos.']],
        ['OA 09', ['Demuestran postura adecuada y hábitos de higiene personal en las sesiones de expresión rítmica.']],
        ['OA 10', ['Colaboran con respeto e inclusión en el montaje grupal de bailes tradicionales.']],
        ['OA 11', ['Realizan movilidad articular previa y vuelta a la calma segura en cada sesión.']]
    ]],
    [4, 'Unidad 4: Actividad física en diversos entornos, cuidado ambiental y seguridad', [
        ['OA 03', ['Organizan partidos predeportivos adaptados aplicando recuperación del balón y cooperación colectiva.']],
        ['OA 04', ['Practican caminatas y juegos activos al aire libre dejando limpios y ordenados todos los espacios utilizados.']],
        ['OA 06', ['Evalúan sus progresos anuales en resistencia, fuerza, velocidad y flexibilidad.']],
        ['OA 08', ['Comparan sus registros de frecuencia cardíaca de reposo, esfuerzo y recuperación.']],
        ['OA 09', ['Aplican protector solar, gorro e hidratación permanente en actividades físicas al aire libre.']],
        ['OA 10', ['Demuestran honestidad, compañerismo y responsabilidad en festivales recreativos de cierre.']],
        ['OA 11', ['Respetan perímetros e instrucciones de seguridad en actividades fuera del gimnasio o sala.']]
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
        ['OA 01', ['Atrapan objetos a distintas alturas con una mano, botean en zigzag con salto y realizan giros de 360° con equilibrio.']],
        ['OA 06', ['Ejecutan series y circuitos de resistencia, fuerza, velocidad y flexibilidad superando sus registros personales.']],
        ['OA 08', ['Toman su pulso radial o carotídeo antes e inmediatamente después del esfuerzo físico y lo registran.']],
        ['OA 09', ['Realizan higiene corporal, cambio de indumentaria e hidratación constante con agua.']],
        ['OA 11', ['Ejecutan calentamiento apropiado y revisan seguridad de implementos e instalaciones antes de iniciar.']]
    ]],
    [2, 'Unidad 2: Estrategias colectivas, juegos predeportivos y conformación equitativa de equipos', [
        ['OA 01', ['Demuestran control técnico en pases, conducciones, recepciones y lanzamientos en movimiento.']],
        ['OA 02', ['Crean acuerdos estratégicos simples con apoyo docente para mantener posesión (ej. secuencia de cinco pases).']],
        ['OA 03', ['Utilizan amplitud y profundidad de la cancha, acoplándose en ataque y replegándose en defensa en predeportes.']],
        ['OA 06', ['Mantienen intensidad moderada a vigorosa durante encuentros predeportivos reducidos.']],
        ['OA 10', ['Organizan equipos equitativos e inclusivos, respetando reglas, roles y decisiones arbitrales.']],
        ['OA 11', ['Manipulan bastones, balones, redes y petos previniendo colisiones y riesgos.']]
    ]],
    [3, 'Unidad 3: Danzas folclóricas tradicionales, ritmo y práctica física autónoma', [
        ['OA 05', ['Ejecutan coreografías completas de danzas tradicionales de distintas zonas de Chile con coordinación rítmica y espacial.']],
        ['OA 06', ['Trabajan resistencia aeróbica, postura y flexibilidad mediante secuencias rítmicas continuas.']],
        ['OA 07', ['Registran prácticas autónomas semanales de actividad física moderada a vigorosa fuera del horario de clases.']],
        ['OA 09', ['Cuidan alineación postural, aseo personal y alimentación saludable asociada al gasto energético.']],
        ['OA 10', ['Participan colaborativamente respetando los ritmos de aprendizaje motriz de todos sus compañeros.']],
        ['OA 11', ['Ejecutan estiramientos y vuelta a la calma segura al concluir la práctica expresivo-motriz.']]
    ]],
    [4, 'Unidad 4: Juegos y actividad física en el entorno natural, salud y autocuidado', [
        ['OA 02', ['Resuelven desafíos motores cooperativos al aire libre optimizando tiempo y recursos del equipo.']],
        ['OA 03', ['Aplican principios ofensivos y defensivos generales en torneos recreativos adaptados.']],
        ['OA 04', ['Realizan caminatas y juegos recreativos en parques o patios conservando limpios y ordenados los espacios.']],
        ['OA 06', ['Verifican la mejora anual de sus indicadores personales de condición física orientada a la salud.']],
        ['OA 08', ['Interpretan variaciones de pulso y frecuencia respiratoria según la intensidad de cada juego.']],
        ['OA 09', ['Aplican bloqueador solar, hidratación y colación nutritiva en jornadas deportivas exteriores.']],
        ['OA 10', ['Ejercen juego limpio, honestidad y liderazgo positivo en actividades recreativas comunitarias.']],
        ['OA 11', ['Verifican condiciones del terreno y cumplen protocolos de seguridad grupal.']]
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
        ['OA 01', ['Aplican carreras de 50-100 m, saltos, lanzamientos y equilibrios gimnásticos con fluidez técnica.']],
        ['OA 06', ['Se proponen metas personales de superación en pruebas formativas de resistencia, fuerza, velocidad y flexibilidad.']],
        ['OA 08', ['Controlan la intensidad del ejercicio midiendo pulso en 15 segundos y aplicando escala de Borg adaptada.']],
        ['OA 09', ['Asisten con indumentaria deportiva de recambio, mantienen postura correcta y se hidratan antes, durante y después.']],
        ['OA 11', ['Realizan calentamiento específico guiado o en parejas y manipulan aparatos gimnásticos y atléticos con seguridad.']]
    ]],
    [2, 'Unidad 2: Iniciación deportiva colectiva, tácticas ofensivas y defensivas y liderazgo', [
        ['OA 01', ['Ejecutan fundamentos de pase, recepción, conducción y lanzamiento a portería o aro en situación de juego.']],
        ['OA 02', ['Crean soluciones tácticas grupales frente a restricciones de tiempo y espacio (ej. tres pases en cinco segundos).']],
        ['OA 03', ['Practican deportes colectivos adaptados ampliando espacios en ataque y reduciéndolos en defensa.']],
        ['OA 06', ['Mantienen esfuerzo aeróbico y anaeróbico intermitente durante encuentros deportivos adaptados.']],
        ['OA 10', ['Dialogan para resolver discrepancias, incluyen a todos sus compañeros y manejan con respeto triunfo y derrota.']],
        ['OA 11', ['Ejecutan calentamientos específicos para deportes de balón cuidando implementos e instalaciones.']]
    ]],
    [3, 'Unidad 3: Danzas folclóricas nacionales y planificación de vida activa', [
        ['OA 05', ['Ejecutan correctamente pasos básicos, desplazamientos y estructura coreográfica de danzas del norte, centro, sur y Rapa Nui.']],
        ['OA 06', ['Desarrollan coordinación, resistencia cardiorrespiratoria y flexibilidad a través de la práctica folclórica intensa.']],
        ['OA 07', ['Planifican su participación semanal en talleres extraprogramáticos, partidos recreativos o caminatas familiares.']],
        ['OA 09', ['Demuestran hábitos autónomos de higiene corporal, control postural e hidratación.']],
        ['OA 10', ['Ejercen liderazgo colaborativo y respeto mutuo durante los ensayos y muestras coreográficas.']],
        ['OA 11', ['Adecuan espacio, calzado y movilidad articular previa para prevenir lesiones en danza.']]
    ]],
    [4, 'Unidad 4: Deporte y recreación en el entorno urbano y natural con autocuidado', [
        ['OA 02', ['Adaptan estrategias colectivas a distintos terrenos y formatos de juego recreativo y deportivo.']],
        ['OA 03', ['Aplican control de posesión y transición defensa-ataque en encuentros deportivos escolares.']],
        ['OA 04', ['Participan en caminatas recreativas, circuitos o juegos en áreas verdes conservando limpio el entorno.']],
        ['OA 06', ['Evalúan el cumplimiento de sus metas personales anuales de condición física saludable.']],
        ['OA 08', ['Regulan su ritmo de esfuerzo al aire libre a partir del monitoreo de pulso y percepción subjetiva.']],
        ['OA 09', ['Utilizan bloqueador solar, gorro e hidratación sistemática en prácticas exteriores.']],
        ['OA 10', ['Asumen acuerdos democráticos y juego limpio en jornadas deportivas de cierre anual.']],
        ['OA 11', ['Cuidan sus pertenencias y aplican procedimientos seguros en desplazamientos fuera del aula.']]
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
        ['OA 01', ['Ejecutan carreras con pasaje de pequeños obstáculos, secuencias gimnásticas y lanzamientos deportivos con control.']],
        ['OA 06', ['Establecen metas cuantificables de mejora en resistencia cardiovascular, fuerza muscular, velocidad y flexibilidad.']],
        ['OA 08', ['Monitorean frecuencia cardíaca de trabajo y escala de percepción de esfuerzo para regular cargas aeróbicas.']],
        ['OA 09', ['Practican higiene corporal completa, cambio de vestimenta, postura saludable e hidratación sistemática.']],
        ['OA 11', ['Dirigen y ejecutan calentamientos específicos seguros cuidando vallas bajas, colchonetas e implementos.']]
    ]],
    [2, 'Unidad 2: Toma de decisiones tácticas y reglamentación en deportes individuales y colectivos', [
        ['OA 01', ['Transfieren habilidades locomotrices y manipulativas combinadas a situaciones reglamentarias de deporte escolar.']],
        ['OA 02', ['Toman decisiones tácticas durante el partido y evalúan en tiempos muertos la efectividad de la estrategia usada.']],
        ['OA 03', ['Generan superioridad numérica y rotan posiciones o funciones ofensivas y defensivas según reglas del deporte.']],
        ['OA 06', ['Sostienen niveles vigorosos de esfuerzo físico durante partidos y series de preparación física integrada.']],
        ['OA 10', ['Ejercen liderazgo democrático, arbitraje formativo, respeto a las diferencias y manejo constructivo del resultado.']],
        ['OA 11', ['Aplican protocolos de seguridad, indumentaria adecuada y cuidado de instalaciones deportivas.']]
    ]],
    [3, 'Unidad 3: Expresión folclórica nacional y autonomía en la planificación de actividad física', [
        ['OA 05', ['Interpretan con precisión rítmica, postura y expresividad danzas folclóricas de la zona norte, centro, sur y Rapa Nui.']],
        ['OA 06', ['Incrementan resistencia aeróbica, coordinación y movilidad articular mediante rutinas coreográficas y físicas.']],
        ['OA 07', ['Diseñan un calendario semanal personal y familiar de actividades físicas moderadas a vigorosas y talleres.']],
        ['OA 09', ['Integran hábitos de higiene propios de la pubertad, hidratación con agua y alimentación equilibrada.']],
        ['OA 10', ['Trabajan cooperativamente liderando ensayos por grupos con trato inclusivo y respetuoso.']],
        ['OA 11', ['Realizan preparación articular específica y elongación final previniendo sobrecargas musculares.']]
    ]],
    [4, 'Unidad 4: Planificación de actividades deportivas en la naturaleza y liderazgo seguro', [
        ['OA 02', ['Evalúan grupalmente las decisiones estratégicas tomadas en juegos de orientación y deportes al aire libre.']],
        ['OA 03', ['Organizan encuentros deportivos aplicando reglamento oficial adaptado y funciones tácticas definidas.']],
        ['OA 04', ['Planifican y ejecutan una jornada recreativa o campamento escolar aplicando normas de mínimo impacto ambiental.']],
        ['OA 06', ['Contrastan sus registros iniciales y finales de condición física verificando sus metas anuales.']],
        ['OA 08', ['Ajustan su esfuerzo en caminatas y circuitos exteriores empleando pulso y percepción de fatiga.']],
        ['OA 09', ['Utilizan protección UV, ropa técnica adecuada, hidratación e higiene completa tras actividades en terreno.']],
        ['OA 10', ['Lideran comisiones de organización deportiva escolar promoviendo cooperación y juego limpio.']],
        ['OA 11', ['Gestionan responsablemente materiales de terreno, pertenencias y medidas preventivas de seguridad.']]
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
        ['OA 01', ['Aplican y ajustan técnicas específicas de atletismo o gimnasia artística controlando postura, ritmo y coordinación.']],
        ['OA 03', ['Ejecutan sesiones de resistencia, fuerza, velocidad y flexibilidad aplicando criterios de frecuencia, intensidad, tiempo y tipo (FITT).']],
        ['OA 04', ['Realizan calentamiento autónomo, hidratación permanente y registran al menos 30 minutos diarios de vida activa.']]
    ]],
    [2, 'Unidad 2: Deportes de oposición y de colaboración/oposición: táctica y resolución de problemas', [
        ['OA 01', ['Combinan desplazamientos, golpes o pases específicos en un deporte de oposición (bádminton/tenis de mesa) y uno colectivo (básquetbol/hándbol).']],
        ['OA 02', ['Seleccionan tácticas como enviar el móvil a espacios libres, desmarcarse y aplicar sistemas 1x1 y 3x3.']],
        ['OA 04', ['Aplican reglamentos y medidas de seguridad e higiene durante la práctica deportiva intensa.']],
        ['OA 05', ['Asumen roles de jugador, árbitro, planillero y colaborador en torneos internos del curso.']]
    ]],
    [3, 'Unidad 3: Expresión motriz, danza folclórica y moderna, y autocuidado integral', [
        ['OA 01', ['Ejecutan secuencias coreográficas de danza folclórica y moderna ajustando ritmo, espacio y coordinación grupal.']],
        ['OA 03', ['Mejoran flexibilidad, fuerza postural y resistencia aeróbica mediante entrenamiento funcional y rítmico.']],
        ['OA 04', ['Fundamentan conductas de autocuidado frente al sedentarismo y evitan factores de riesgo para la salud adolescente.']],
        ['OA 05', ['Participan activamente en muestras artísticas y talleres recreativos de la comunidad escolar.']]
    ]],
    [4, 'Unidad 4: Deportes de colaboración, actividad física en el entorno cercano y vida activa comunitaria', [
        ['OA 01', ['Ajustan habilidades motrices específicas en deportes colaborativos (vóleibol duplas, desafíos de cuerda/orientación).']],
        ['OA 02', ['Resuelven cooperativamente problemas tácticos de comunicación, cobertura y apoyo en duplas y equipos.']],
        ['OA 03', ['Evalúan la progresión anual de sus capacidades físicas condicionales orientadas a la salud.']],
        ['OA 04', ['Practican actividades físicas alternativas en parques o patios aplicando normas de seguridad y protección solar.']],
        ['OA 05', ['Identifican y utilizan espacios públicos cercanos (plazas activas, ciclovías, talleres escolares) para mantenerse activos.']]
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
        ['OA 01', ['Combinan con mayor dominio técnico pruebas atléticas o destrezas gimnásticas regulando velocidad, impulso y estabilidad.']],
        ['OA 03', ['Entrenan resistencia, fuerza, velocidad y flexibilidad controlando duración, tiempos de recuperación y progresión de cargas.']],
        ['OA 04', ['Ejecutan calentamiento específico, visten indumentaria apropiada y sostienen hábitos de higiene e hidratación.']]
    ]],
    [2, 'Unidad 2: Evaluación táctica en deportes de oposición y de colaboración/oposición', [
        ['OA 01', ['Seleccionan y aplican fundamentos técnicos pertinentes en deportes de raqueta/red y deportes colectivos de invasión.']],
        ['OA 02', ['Aplican y evalúan la eficacia de sistemas tácticos 1x1, 3x3 y juego posicional frente a la defensa rival.']],
        ['OA 04', ['Practican deportes de forma segura respetando integridad física, reglas y prevención de lesiones.']],
        ['OA 05', ['Colaboran en la organización de encuentros deportivos internos promoviendo participación equitativa.']]
    ]],
    [3, 'Unidad 3: Danza, expresión motriz y promoción de estilos de vida saludables', [
        ['OA 01', ['Dominan secuencias coreográficas de danzas folclóricas chilenas/latinoamericanas y ritmos urbanos o modernos.']],
        ['OA 03', ['Desarrollan resistencia aeróbica, control del core y amplitud articular mediante sesiones rítmicas y funcionales.']],
        ['OA 04', ['Mantienen práctica activa diaria de al menos 30 minutos y promueven estilos de vida libres de tabaco, alcohol y otras sustancias.']],
        ['OA 05', ['Difunden beneficios de la actividad física en la escuela mediante afiches, cápsulas o diarios murales.']]
    ]],
    [4, 'Unidad 4: Deportes colaborativos en el entorno y organización de eventos activos', [
        ['OA 01', ['Aplican con eficacia habilidades específicas en deportes colaborativos y desafíos motrices en espacios abiertos.']],
        ['OA 02', ['Evalúan grupalmente las estrategias cooperativas empleadas y realizan ajustes en tiempo real.']],
        ['OA 03', ['Verifican su evolución anual en test formativos de condición física orientada a la salud.']],
        ['OA 04', ['Aplican medidas rigurosas de seguridad, higiene y autocuidado en actividades recreativas al aire libre.']],
        ['OA 05', ['Participan activamente en la gestión y ejecución de una jornada deportiva o recreativa para la comunidad escolar.']]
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
    [1, 'Unidad 1: Diseño de plan de entrenamiento personal (4-6 semanas) y deportes individuales', [
        ['OA 01', ['Perfeccionan y aplican con control técnico habilidades específicas en atletismo, gimnasia o entrenamiento funcional individual.']],
        ['OA 03', ['Diagnostican su condición física inicial y diseñan un plan personal de 4 a 6 semanas considerando principios FITT y balance energético.']],
        ['OA 04', ['Dirigen calentamientos grupales, mantienen hidratación y conocen protocolos básicos de primeros auxilios ante lesiones deportivas.']]
    ]],
    [2, 'Unidad 2: Sistemas tácticos en deportes de oposición y colectivos (vóleibol, fútbol, básquetbol, bádminton)', [
        ['OA 01', ['Ejecutan controladamente golpes, saques, bloqueos, pases y definiciones en deportes de oposición y colectivos.']],
        ['OA 02', ['Implementan, evalúan y modifican sistemas de ataque y defensa cambiando funciones o posiciones según lectura del partido.']],
        ['OA 04', ['Aplican medidas de seguridad activa y prevención de esguinces o contusiones durante el juego deportivo.']],
        ['OA 05', ['Promueven la participación inclusiva organizando ligas o desafíos recreativos en el establecimiento.']]
    ]],
    [3, 'Unidad 3: Danza folclórica y popular, autocuidado y prevención en salud adolescente', [
        ['OA 01', ['Aplican control postural, coordinación rítmica y expresividad en danzas folclóricas chilenas/latinoamericanas y populares.']],
        ['OA 03', ['Ejecutan y registran sesiones de su plan personal orientadas a resistencia aeróbica, fuerza-resistencia y flexibilidad.']],
        ['OA 04', ['Promueven campañas escolares de vida activa, hidratación y prevención del consumo de tabaco, alcohol y drogas.']],
        ['OA 05', ['Desarrollan estrategias grupales para motivar la práctica física regular entre sus pares.']]
    ]],
    [4, 'Unidad 4: Deportes colaborativos en el entorno, primeros auxilios y oferta comunitaria activa', [
        ['OA 01', ['Perfeccionan habilidades motrices en actividades colaborativas de terreno (orientación terrestre, senderismo, retos cooperativos).']],
        ['OA 02', ['Modifican estrategias colectivas para superar desafíos motrices en entornos naturales o urbanos variados.']],
        ['OA 03', ['Evalúan resultados finales de su plan de entrenamiento de 4-6 semanas relacionando gasto calórico y bienestar.']],
        ['OA 04', ['Aplican maniobras básicas de primeros auxilios (RICE/PRICE, manejo inicial de calambres o heridas leves) y seguridad en terreno.']],
        ['OA 05', ['Catastran y evalúan la oferta de programas deportivos y recreativos disponibles en su comuna y comunidad escolar.']]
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
    [1, 'Unidad 1: Planificación y evaluación autónoma del entrenamiento personal y precisión técnica individual', [
        ['OA 01', ['Ejecutan con precisión técnica secuencias de deportes individuales controlando ritmo, potencia y estabilidad.']],
        ['OA 03', ['Diseñan, aplican y evalúan un plan de entrenamiento personal de 4 a 6 semanas ajustando cargas FITT y balance energético.']],
        ['OA 04', ['Lideran calentamientos grupales específicos y aplican medidas preventivas de autocuidado e hidratación.']]
    ]],
    [2, 'Unidad 2: Diseño y evaluación táctica en deportes de oposición y colectivos', [
        ['OA 01', ['Aplican con precisión fundamentos técnicos en tenis de mesa/bádminton y en vóleibol, básquetbol, fútbol o hándbol.']],
        ['OA 02', ['Diseñan tácticas de presión alta, transición y variación de velocidad de golpe/pase, evaluando su eficacia según el desarrollo del juego.']],
        ['OA 04', ['Resguardan el juego seguro y aplican primeros auxilios básicos ante incidentes motrices simulados o reales.']],
        ['OA 05', ['Ejercen distintos estilos de liderazgo positivo (entrenador, capitán, árbitro, coordinador) en competencias escolares.']]
    ]],
    [3, 'Unidad 3: Expresión corporal, danza y liderazgo en promoción de salud escolar', [
        ['OA 01', ['Ejecutan con precisión rítmica y dominio estilístico coreografías folclóricas nacionales/latinoamericanas y populares.']],
        ['OA 03', ['Monitorean mejoras en capacidad aeróbica, fuerza postural y flexibilidad derivadas de su plan de acondicionamiento.']],
        ['OA 04', ['Lideran iniciativas preventivas de salud adolescente, bienestar socioemocional y vida diaria activa (>=30 min/día).']],
        ['OA 05', ['Crean propuestas recreativas para fomentar la adherencia a la actividad física en estudiantes de cursos menores.']]
    ]],
    [4, 'Unidad 4: Proyectos deportivos colaborativos en el entorno y adherencia a la vida activa', [
        ['OA 01', ['Aplican con precisión técnicas motrices específicas en deportes colaborativos y actividades en contacto con la naturaleza.']],
        ['OA 02', ['Evalúan integralmente la toma de decisiones estratégicas del equipo en desafíos deportivos y de orientación.']],
        ['OA 03', ['Reajustan su plan de entrenamiento personal proyectando hábitos autónomos para el ciclo de III° y IV° Medio.']],
        ['OA 04', ['Aplican protocolos completos de seguridad en terreno, hidratación, protección ambiental y primeros auxilios.']],
        ['OA 05', ['Organizan y lideran un evento deportivo-recreativo comunitario o escolar evaluando participación e impacto.']]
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
        ['OA 01', ['Aplican creativa y seguramente habilidades motrices especializadas en deportes individuales, colectivos o urbanos de su interés.']],
        ['OA 02', ['Evalúan el impacto de sistemas tácticos ofensivos y defensivos asumiendo roles de jugador, estratega y juez.']]
    ]],
    [2, 'Unidad 2: Diseño y aplicación de planes de entrenamiento según características personales y funcionales', [
        ['OA 01', ['Ejecutan con técnica segura ejercicios especializados de fuerza, resistencia, velocidad, agilidad y movilidad.']],
        ['OA 03', ['Diseñan y aplican un plan de entrenamiento individualizado basado en evaluación funcional inicial y principios fisiológicos.']]
    ]],
    [3, 'Unidad 3: Proyectos deportivos, recreativos y socioculturales para el bienestar e inclusión comunitaria', [
        ['OA 02', ['Adaptan reglas, roles y estrategias en actividades recreativas e inclusivas para diversos grupos de la escuela.']],
        ['OA 04', ['Implementan un proyecto deportivo, recreativo o de danza escolar que promueve vida activa, alimentación saludable y valoración de la diversidad.']]
    ]],
    [4, 'Unidad 4: Factores sociales, culturales, económicos y tecnológicos en los estilos de vida activos', [
        ['OA 03', ['Evalúan las adaptaciones funcionales logradas con su plan de entrenamiento utilizando registros objetivos y apps o cronómetros.']],
        ['OA 04', ['Promueven prácticas permanentes de autocuidado físico y mental frente al estrés académico juvenil.']],
        ['OA 05', ['Analizan a partir de la práctica física cómo infraestructura urbana, tecnología, cultura y economía inciden en la vida activa local y global.']]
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
        ['OA 01', ['Autoevalúan y coevalúan biomecánica y eficacia técnica de habilidades especializadas en disciplinas deportivas y expresivas.']],
        ['OA 02', ['Organizan y aplican sistemas tácticos colectivos para desarrollar un juego inteligente rotando roles de dirección y arbitraje.']]
    ]],
    [2, 'Unidad 2: Gestión autónoma y responsable del plan de entrenamiento para la salud y el rendimiento', [
        ['OA 01', ['Monitorean y corrigen la ejecución técnica en ejercicios de acondicionamiento físico especializado en distintos entornos.']],
        ['OA 03', ['Aplican con autonomía y responsabilidad un plan sistemático de entrenamiento ajustado a su perfil funcional y proyección post-escolar.']]
    ]],
    [3, 'Unidad 3: Evaluación de impacto de programas deportivos, recreativos y de bienestar en la comunidad', [
        ['OA 02', ['Gestionan democráticamente torneos o festivales activos resolviendo contingencias tácticas y organizativas.']],
        ['OA 04', ['Evalúan con indicadores de participación e inclusión el impacto de proyectos deportivos y de autocuidado ejecutados en su comunidad.']]
    ]],
    [4, 'Unidad 4: Evaluación crítica de factores contextuales y proyección de un estilo de vida activo permanente', [
        ['OA 03', ['Sistematizan resultados finales de rendimiento y salud proyectando rutinas sostenibles para la vida adulta/estudios superiores.']],
        ['OA 04', ['Proponen mejoras a las iniciativas escolares de bienestar, nutrición saludable e inclusión motriz.']],
        ['OA 05', ['Evalúan críticamente políticas públicas, entornos urbanos, brechas socioeconómicas y tecnologías aplicadas a la actividad física local y global.']]
    ]]
]);

module.exports = oas;
