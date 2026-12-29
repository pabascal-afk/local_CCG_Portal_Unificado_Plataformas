/**
 * Catálogo Curricular Oficial MINEDUC — Tecnología (1° Básico a II° Medio)
 * - 1° Básico: 6 OAs oficiales (OA 01 a OA 06 — Decreto 439/2012)
 * - 2° a 6° Básico: 7 OAs oficiales por nivel (OA 01 a OA 07 — Decreto 439/2012)
 * - 7° Básico a II° Medio: 6 OAs oficiales por nivel (OA 01 a OA 06 — Decretos 614/2013 y 369/2015)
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

const TEC = 'TECNOLOGIA';
const EJE_DHP = 'Diseñar, Hacer y Probar';
const EJE_TIC = 'Tecnologías de la Información y la Comunicación (TIC)';
const EJE_RPT = 'Resolución de Problemas Tecnológicos';
const EJE_TAS = 'Tecnología, Ambiente y Sociedad';

// --- 1° BÁSICO (TE01: 6 OAs oficiales) ---
registrarPlan('1° BASICO', TEC, {
    'OA 01': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Crear diseños de objetos tecnológicos, a partir de sus propias experiencias y representando sus ideas, a través de dibujo a mano alzada o modelos concretos, y con orientación del profesor.' },
    'OA 02': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Distinguir las tareas para elaborar un objeto tecnológico, identificando los materiales y las herramientas necesarios en cada una de ellas para lograr el resultado deseado.' },
    'OA 03': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Elaborar un objeto tecnológico para responder a desafíos, experimentando con: técnicas y herramientas para medir, cortar, plegar, pegar, pintar, entre otras; materiales como papeles, fibras, plásticos, desechos, entre otros.' },
    'OA 04': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Probar y explicar los resultados de los trabajos propios y de otros, de forma individual o en equipos, dialogando sobre sus ideas e identificando lo que podría hacerse de otra manera.' },
    'OA 05': { eje: EJE_TIC, categoria: 'Basal', descripcion: 'Usar software de dibujo para crear y representar ideas por medio de imágenes, guiados por el docente.' },
    'OA 06': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Explorar y usar una variedad de software educativos (simuladores, libros digitales, interactivos y creativos, entre otros) para lograr aprendizajes significativos y una interacción apropiada con las TIC.' }
}, [
    [1, 'Unidad 1: Exploración de software de dibujo y recursos educativos digitales', [
        ['OA 05', [
            'Dibujan líneas, figuras geométricas y escenas simples en software de dibujo aplicando relleno de color y borrador con guía docente.',
            'Seleccionan pinceles, grosores de trazo y paleta de colores en el programa de dibujo para representar ideas cercanas.',
            'Guardan y recuperan sus dibujos digitales en la carpeta asignada siguiendo las instrucciones básicas del docente.'
        ]],
        ['OA 06', [
            'Abren, utilizan y cierran libros digitales y juegos educativos interactivos cuidando los equipos computacionales.',
            'Navegan por menús e íconos simples de software educativos para completar actividades de lectura, conteo o exploración.',
            'Respetan turnos de uso y normas básicas de cuidado frente a teclados, ratones o pantallas táctiles en la sala de enlaces.'
        ]]
    ]],
    [2, 'Unidad 2: Diseño a mano alzada de objetos tecnológicos cotidianos', [
        ['OA 01', [
            'Dibujan a mano alzada soluciones simples para ordenar sus útiles o juguetes a partir de experiencias cotidianas.',
            'Describen oralmente el tamaño, la forma y la utilidad de los objetos cotidianos que dibujan con guía del profesor.',
            'Proponen modificaciones simples a sus bocetos incorporando sugerencias del docente sobre el uso del objeto.'
        ]],
        ['OA 02', [
            'Ordenan en secuencia simple los pasos, materiales y herramientas necesarios antes de construir un objeto.',
            'Asocian cada tarea de elaboración con la herramienta adecuada, diferenciando lápices, tijeras de punta roma y pegamento.',
            'Identifican los materiales requeridos en su entorno cercano para ejecutar cada paso de la secuencia de armado.'
        ]],
        ['OA 05', [
            'Representan digitalmente la forma y colores de un objeto diseñado usando herramientas básicas de dibujo.',
            'Combinan figuras geométricas básicas en software de dibujo para esquematizar las partes principales de su diseño.',
            'Utilizan la herramienta de borrador o deshacer para corregir detalles en la representación digital de su objeto.'
        ]]
    ]],
    [3, 'Unidad 3: Elaboración guiada de objetos simples con papeles, fibras y materiales reciclados', [
        ['OA 02', [
            'Seleccionan papeles, cartulinas, envases limpios, tijeras y pegamento adecuados para cada tarea de construcción.',
            'Verifican que los envases y materiales reciclados estén limpios y en buen estado antes de iniciar el trabajo manual.',
            'Reconocen el orden en que deben realizar las acciones de trazado, corte, plegado y unión para lograr el objeto.'
        ]],
        ['OA 03', [
            'Elaboran un objeto sencillo aplicando técnicas básicas de plegado, recorte, unión y pintado con seguridad.',
            'Experimentan con distintas texturas de papeles, fibras y plásticos flexibles al dar forma a su objeto tecnológico.',
            'Miden de manera no estandarizada o con regla simple las piezas necesarias antes de cortar y pegar.'
        ]],
        ['OA 04', [
            'Prueban si el objeto construido cumple su propósito y comentan oralmente sus resultados.',
            'Comparan en grupo las características de sus objetos elaborados señalando semejanzas y diferencias en los materiales.',
            'Identifican un aspecto concreto de su trabajo que podría realizarse con otra técnica o material.'
        ]]
    ]],
    [4, 'Unidad 4: Proyecto tecnológico integrado: diseñar, construir y probar soluciones', [
        ['OA 01', [
            'Representan mediante bocetos o modelos concretos en plasticina/cartón una idea para resolver un desafío del aula.',
            'Relacionan la forma del modelo concreto elaborado con la necesidad cotidiana del aula que buscan solucionar.',
            'Ajustan sus bocetos o maquetas iniciales al explicar su idea frente al docente y sus compañeros.'
        ]],
        ['OA 03', [
            'Construyen en parejas un objeto tecnológico simple combinando materiales de desecho y técnicas de unión.',
            'Aplican técnicas de pintado y terminación limpia usando pinceles, lápices o cinta adhesiva de forma segura.',
            'Manipulan tijeras y materiales reciclados respetando las normas de seguridad indicadas para el trabajo en el aula.'
        ]],
        ['OA 04', [
            'Explican qué funcionó bien en su trabajo y en el de sus pares y qué harían de otra manera.',
            'Dialogan respetuosamente sobre las ideas observadas en los proyectos de otros equipos valorando su utilidad.',
            'Verifican mediante una prueba práctica en el aula la estabilidad y funcionamiento del objeto terminado.'
        ]],
        ['OA 06', [
            'Interactúan con simuladores o recursos digitales educativos relacionados con los objetos del entorno.',
            'Exploran funciones interactivas de software creativos para reconocer usos y partes de objetos cotidianos.',
            'Comunican qué aprendieron al utilizar los recursos digitales educativos durante la realización del proyecto.'
        ]]
    ]]
]);

// --- 2° BÁSICO (TE02: 7 OAs oficiales) ---
registrarPlan('2° BASICO', TEC, {
    'OA 01': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Crear diseños de objetos tecnológicos, representando sus ideas a través de dibujos a mano alzada o modelos concretos, desde ámbitos cercanos y tópicos de otras asignaturas, con orientación del profesor.' },
    'OA 02': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Organizar las tareas para elaborar un objeto tecnológico, distinguiendo las acciones, los materiales y las herramientas necesarias para lograr el resultado deseado.' },
    'OA 03': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Elaborar un objeto tecnológico según indicaciones del profesor, seleccionando y experimentando con: técnicas y herramientas para medir, cortar, plegar, unir, pegar, pintar, entre otras; materiales como papeles, fibras, plásticos, desechos, entre otros.' },
    'OA 04': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Probar y explicar los resultados de los trabajos propios y de otros, de forma individual o en equipos, dialogando sobre sus ideas y dificultades en el trabajo.' },
    'OA 05': { eje: EJE_TIC, categoria: 'Basal', descripcion: 'Usar software de dibujo para crear y representar diferentes ideas por medio de imágenes.' },
    'OA 06': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar procesador de textos para crear, editar y guardar información.' },
    'OA 07': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar internet para acceder y extraer información siguiendo las indicaciones del profesor y considerando la seguridad de la fuente.' }
}, [
    [1, 'Unidad 1: Dibujo digital, procesador de textos inicial y navegación guiada segura', [
        ['OA 05', [
            'Crean ilustraciones digitales combinando formas, pinceles, colores y texto breve para representar ideas.',
            'Editan el tamaño, la ubicación y el relleno de figuras en software de dibujo para mejorar la claridad de su imagen.',
            'Representan escenas o secuencias simples en archivos de dibujo digital expresando ideas propias.'
        ]],
        ['OA 06', [
            'Escriben oraciones breves en procesador de textos, corrigen palabras y guardan su archivo en una carpeta indicada.',
            'Utilizan teclas de mayúscula, espacio, punto y retroceso al redactar y editar textos cortos en el computador.',
            'Abren un documento guardado previamente para agregar nueva información y volver a almacenarlo correctamente.'
        ]],
        ['OA 07', [
            'Acceden a sitios web educativos seleccionados por el docente extrayendo imágenes o datos simples de forma segura.',
            'Distinguen enlaces o páginas autorizadas por el profesor evitando ventanas emergentes o descargas no solicitadas.',
            'Copian o guardan datos e imágenes simples desde portales educativos en una ubicación indicada.'
        ]]
    ]],
    [2, 'Unidad 2: Diseño y organización de tareas para objetos vinculados a otras asignaturas', [
        ['OA 01', [
            'Diseñan a mano alzada y con modelos simples objetos útiles vinculados a temas de Ciencias o Historia escolar.',
            'Indican en sus dibujos a mano alzada las partes principales y los materiales previstos para el objeto diseñado.',
            'Representan mediante maquetas rápidas en cartón o masa moldeable cómo funcionará su propuesta en el aula.'
        ]],
        ['OA 02', [
            'Organizan en una ficha simple la secuencia de acciones, materiales y herramientas requeridas.',
            'Secuencian lógicamente las etapas de medición, corte, unión y acabado antes de comenzar la elaboración.',
            'Determinan qué herramienta escolar corresponde a cada acción para evitar errores durante el armado.'
        ]],
        ['OA 05', [
            'Utilizan software de dibujo para bocetar vistas simples del objeto a elaborar.',
            'Aplican colores diferenciados en su dibujo digital para distinguir las piezas y materiales del objeto planificado.',
            'Incorporan etiquetas de texto o flechas simples en el programa de dibujo para señalar partes del objeto.'
        ]]
    ]],
    [3, 'Unidad 3: Construcción y prueba de objetos tecnológicos simples', [
        ['OA 02', [
            'Distribuyen tareas y preparan materiales reciclados y herramientas escolares antes de elaborar su objeto.',
            'Verifican que los materiales de desecho, papeles y fibras seleccionados coincidan con los registrados en su organización.',
            'Ordenan su espacio de trabajo manteniendo herramientas cortantes fuera de peligro mientras no las utilizan.'
        ]],
        ['OA 03', [
            'Miden con regla, cortan, pliegan, unen y pintan papeles, plásticos y desechos siguiendo indicaciones de seguridad.',
            'Experimentan con distintas formas de unión entre fibras, cartones y plásticos buscando firmeza en la estructura.',
            'Siguen las indicaciones del profesor al usar instrumentos de medición y corte para lograr piezas ajustadas.'
        ]],
        ['OA 04', [
            'Prueban la resistencia y utilidad de sus objetos explicando las dificultades encontradas durante su armado.',
            'Identifican qué uniones o materiales presentaron fallas durante la prueba práctica del objeto.',
            'Dialogan con su equipo proponiendo cómo resolver las dificultades constructivas observadas en trabajos propios y ajenos.'
        ]]
    ]],
    [4, 'Unidad 4: Desafío tecnológico completo y registro digital del proyecto', [
        ['OA 01', [
            'Proponen diseños creativos mediante bocetos y maquetas concretas frente a una necesidad del curso.',
            'Relacionan el diseño propuesto con contenidos trabajados en otras asignaturas para fundamentar su utilidad.',
            'Incorporan mejoras en su dibujo o modelo concreto tras recibir retroalimentación del profesor.'
        ]],
        ['OA 03', [
            'Elaboran el objeto diseñado mejorando las uniones y terminaciones con materiales diversos.',
            'Ajustan cortes y pliegues utilizando regla y herramientas manuales para alcanzar el resultado esperado.',
            'Aplican acabados ordenados de pintado o revestimiento cuidando la limpieza del puesto de trabajo.'
        ]],
        ['OA 04', [
            'Dialogan en equipo evaluando los resultados propios y de sus compañeros con respeto.',
            'Comparan el objeto final con el diseño inicial explicando los cambios realizados durante la construcción.',
            'Señalan aspectos positivos y oportunidades de mejora al observar las soluciones construidas por otros grupos.'
        ]],
        ['OA 06', [
            'Escriben y guardan en procesador de textos una breve ficha descriptiva del objeto construido.',
            'Editan el texto de la ficha incorporando el nombre del objeto, los materiales empleados y su función principal.',
            'Verifican la ortografía básica y guardan la versión final del documento en el equipo.'
        ]],
        ['OA 07', [
            'Consultan con guía docente referentes visuales en sitios seguros para enriquecer su proyecto.',
            'Identifican elementos confiables de la página consultada señalando de qué sitio extrajeron la referencia.',
            'Extraen ideas visuales pertinentes desde internet respetando las reglas de navegación segura establecidas en clases.'
        ]]
    ]]
]);

// --- 3° BÁSICO (TE03: 7 OAs oficiales) ---
registrarPlan('3° BASICO', TEC, {
    'OA 01': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Crear diseños de objetos o sistemas tecnológicos simples para resolver problemas: desde diversos ámbitos tecnológicos y tópicos de otras asignaturas; representando sus ideas a través de dibujos a mano alzada, modelos concretos o usando TIC; explorando y combinando productos existentes.' },
    'OA 02': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Planificar la elaboración de un objeto tecnológico, incorporando la secuencia de acciones, materiales, herramientas, técnicas y medidas de seguridad necesarias para lograr el resultado deseado.' },
    'OA 03': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Elaborar un objeto tecnológico para resolver problemas, seleccionando y demostrando dominio de: técnicas y herramientas para medir, marcar, cortar, plegar, unir, pegar, pintar, entre otras; materiales como papeles, cartones, fibras, plásticos, cerámicos, desechos, entre otros.' },
    'OA 04': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Probar y evaluar la calidad de los trabajos propios o de otros, de forma individual o en equipos, aplicando criterios técnicos, medioambientales y de seguridad y dialogando sobre sus resultados e ideas de mejoramiento.' },
    'OA 05': { eje: EJE_TIC, categoria: 'Basal', descripcion: 'Usar software de presentación para organizar y comunicar ideas para diferentes propósitos.' },
    'OA 06': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar procesador de textos para crear, editar, dar formato y guardar información.' },
    'OA 07': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar internet y buscadores para localizar, extraer y almacenar información, considerando la seguridad de la fuente.' }
}, [
    [1, 'Unidad 1: Presentaciones digitales, formato de textos y búsqueda segura en internet', [
        ['OA 05', [
            'Crean diapositivas con títulos, textos breves e imágenes ordenadas para comunicar un tema escolar.',
            'Organizan la secuencia de diapositivas en software de presentación distinguiendo introducción, desarrollo y cierre.',
            'Seleccionan fondos y diseños legibles que facilitan la comprensión de las ideas presentadas.'
        ]],
        ['OA 06', [
            'Aplican formatos de fuente, tamaño, color y alineación en documentos creados y guardados en procesador de textos.',
            'Editan textos propios utilizando negrita, subrayado o viñetas para jerarquizar títulos e información relevante.',
            'Almacenan versiones actualizadas de sus documentos en carpetas ordenadas manteniendo nombres descriptivos.'
        ]],
        ['OA 07', [
            'Utilizan buscadores con palabras clave simples para localizar y guardar información de fuentes confiables.',
            'Comparan resultados iniciales de búsqueda seleccionando páginas educativas o institucionales seguras.',
            'Almacenan textos breves e imágenes extraídas de internet registrando el sitio de origen.'
        ]]
    ]],
    [2, 'Unidad 2: Exploración y combinación de objetos existentes para diseñar soluciones', [
        ['OA 01', [
            'Diseñan objetos o sistemas simples combinando características de productos existentes mediante bocetos y TIC.',
            'Exploran objetos tecnológicos de uso cotidiano reconociendo qué partes o funciones pueden integrarse en un nuevo diseño.',
            'Representan mediante dibujos a mano alzada o modelos concretos la solución planteada para problemáticas de otras asignaturas.'
        ]],
        ['OA 02', [
            'Planifican paso a paso la elaboración especificando materiales, herramientas, técnicas y normas de seguridad.',
            'Detallan qué técnica de marcado, corte o unión emplearán en cada etapa para evitar accidentes y desperdicios.',
            'Establecen medidas preventivas específicas para el uso de herramientas de corte, pegado y pintado.'
        ]],
        ['OA 07', [
            'Investigan en fuentes seguras ejemplos de objetos tecnológicos que resuelven problemas cotidianos.',
            'Extraen información relevante sobre materiales y funcionamiento de productos existentes en buscadores escolares.',
            'Verifican que las fuentes digitales consultadas sean confiables antes de guardar las referencias para su diseño.'
        ]]
    ]],
    [3, 'Unidad 3: Elaboración con dominio de técnicas y evaluación de calidad y seguridad', [
        ['OA 02', [
            'Verifican medidas de seguridad y disponibilidad de materiales (cartones, fibras, plásticos, cerámicos en frío) antes de construir.',
            'Organizan la secuencia de acciones y distribuyen responsabilidades para cumplir cada paso de la planificación.',
            'Comprueban que las herramientas seleccionadas se encuentren en condiciones seguras de uso.'
        ]],
        ['OA 03', [
            'Miden, marcan, cortan, pliegan, unen y pintan con prolijidad para construir un objeto funcional.',
            'Demuestran destreza en el uso de regla, escuadra simple y tijeras al preparar piezas de cartón, plástico o fibras.',
            'Combinan materiales de desecho y cerámicos en frío aplicando técnicas de unión adecuadas al propósito del objeto.'
        ]],
        ['OA 04', [
            'Evalúan el objeto construido aplicando criterios técnicos, de seguridad y de aprovechamiento de materiales reciclados.',
            'Prueban la funcionalidad de trabajos propios y ajenos comprobando firmeza de uniones y ausencia de bordes peligrosos.',
            'Dialogan sobre resultados obtenidos formulando ideas concretas para perfeccionar la calidad del objeto.'
        ]]
    ]],
    [4, 'Unidad 4: Proyecto tecnológico escolar y comunicación digital de resultados', [
        ['OA 01', [
            'Representan mediante dibujos a mano alzada y modelos concretos una solución a un problema del entorno escolar.',
            'Integran elementos de productos existentes observados previamente para mejorar la eficiencia de su propuesta.',
            'Explican cómo las dimensiones y materiales dibujados responden al problema detectado en la escuela.'
        ]],
        ['OA 03', [
            'Construyen en equipo el prototipo seleccionando herramientas y materiales pertinentes.',
            'Ejecutan con precisión las técnicas de marcado, plegado, unión y pintado definidas para resolver el problema.',
            'Mantienen el orden y la seguridad durante todo el proceso de elaboración colectiva del objeto tecnológico.'
        ]],
        ['OA 04', [
            'Prueban el prototipo y proponen mejoras técnicas y medioambientales tras dialogar con el curso.',
            'Verifican si el objeto final cumple criterios de seguridad y uso responsable de insumos reutilizados.',
            'Contrastan las expectativas del diseño original con el desempeño observado en las pruebas prácticas.'
        ]],
        ['OA 05', [
            'Exponen el proceso y resultado de su proyecto apoyándose en una presentación digital breve.',
            'Incluyen fotografías o esquemas de las etapas de diseño, construcción y prueba dentro de sus diapositivas.',
            'Ajustan el formato visual de la presentación para comunicar claramente sus conclusiones frente al curso.'
        ]],
        ['OA 06', [
            'Elaboran en procesador de textos el instructivo de uso y cuidado del objeto creado.',
            'Dan formato a títulos, pasos numerados y recomendaciones de seguridad en el documento redactado.',
            'Revisan la redacción y guardan el instructivo digital como parte de la documentación del proyecto.'
        ]]
    ]]
]);

// --- 4° BÁSICO (TE04: 7 OAs oficiales) ---
registrarPlan('4° BASICO', TEC, {
    'OA 01': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Crear diseños de objetos o sistemas tecnológicos simples para resolver problemas: desde diversos ámbitos tecnológicos y tópicos de otras asignaturas; representando sus ideas a través de dibujos a mano alzada, dibujo técnico o usando TIC; explorando y transformando productos existentes.' },
    'OA 02': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Planificar la elaboración de un objeto tecnológico, incorporando la secuencia de acciones, materiales, herramientas, técnicas y medidas de seguridad necesarias para lograr el resultado deseado, y discutiendo las implicancias ambientales de los recursos utilizados.' },
    'OA 03': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Elaborar un objeto tecnológico para resolver problemas, seleccionando y demostrando dominio de: técnicas y herramientas para medir, marcar, cortar, unir, pintar, perforar, serrar, plegar y pegar, entre otras; materiales como papeles, cartones, maderas, fibras, plásticos, cerámicos, desechos, entre otros.' },
    'OA 04': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Probar y evaluar la calidad de los trabajos propios o de otros, de forma individual o en equipos, aplicando criterios de funcionamiento, técnicos, medioambientales y de seguridad, y dialogando sobre sus resultados e ideas de mejoramiento.' },
    'OA 05': { eje: EJE_TIC, categoria: 'Basal', descripcion: 'Usar software para organizar y comunicar ideas e información con diferentes propósitos mediante: programas de presentación para mostrar imágenes, diagramas y textos, entre otros; hojas de cálculo para ordenar datos y elaborar gráficos simples.' },
    'OA 06': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar procesador de textos para crear, editar, dar formato, incorporar elementos de diseño y guardar un documento.' },
    'OA 07': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar internet y buscadores para localizar, extraer, evaluar y almacenar información, considerando la seguridad de la fuente.' }
}, [
    [1, 'Unidad 1: Hojas de cálculo iniciales, presentaciones con diagramas y evaluación de fuentes web', [
        ['OA 05', [
            'Ordenan datos en tablas de hojas de cálculo generando gráficos simples e integran diagramas en presentaciones.',
            'Ingresan datos numéricos y rótulos en filas y columnas de una hoja de cálculo para visualizar comparaciones básicas.',
            'Utilizan programas de presentación combinando textos breves, imágenes y diagramas de flujo o esquemas ordenados.'
        ]],
        ['OA 06', [
            'Incorporan tablas, imágenes y elementos de diseño con formato ordenado en documentos de texto.',
            'Aplican márgenes, encabezados, estilos de fuente y ajuste de imágenes al editar documentos en el procesador de textos.',
            'Guardan documentos actualizados verificando la coherencia visual y la legibilidad de su diseño.'
        ]],
        ['OA 07', [
            'Localizan, evalúan confiabilidad básica y almacenan información digital respetando seguridad en línea.',
            'Utilizan criterios simples como autoría, fecha o dominio institucional para evaluar fuentes encontradas en buscadores.',
            'Organizan y almacenan archivos e información extraída de internet evitando sitios con publicidad engañosa o riesgos.'
        ]]
    ]],
    [2, 'Unidad 2: Iniciación al dibujo técnico (vistas) y transformación sustentable de objetos', [
        ['OA 01', [
            'Transforman objetos existentes representando sus diseños mediante bocetos y vistas básicas de dibujo técnico (frente, planta, perfil).',
            'Proponen modificaciones funcionales o de materialidad sobre productos conocidos vinculándolos a otras asignaturas.',
            'Utilizan herramientas TIC o dibujo a mano alzada para detallar medidas y componentes de la transformación diseñada.'
        ]],
        ['OA 02', [
            'Planifican acciones, herramientas y medidas de seguridad discutiendo el impacto ambiental de los materiales elegidos.',
            'Comparan alternativas de materiales según su reutilización, durabilidad y residuos generados durante la elaboración.',
            'Secuencian tareas considerando el uso correcto de herramientas nuevas como punzones o sierras escolares bajo supervisión.'
        ]],
        ['OA 07', [
            'Investigan materiales reutilizables y soluciones tecnológicas simples en fuentes digitales confiables.',
            'Seleccionan información pertinente mediante palabras clave precisas en buscadores para fundamentar la elección de insumos.',
            'Citan el nombre o dirección del sitio web seguro desde donde obtuvieron referentes técnicos.'
        ]]
    ]],
    [3, 'Unidad 3: Elaboración de objetos con maderas, cartones y materiales mixtos', [
        ['OA 02', [
            'Organizan puestos de trabajo seguros priorizando el uso eficiente y responsable de recursos materiales.',
            'Verifican antes de iniciar la construcción las medidas de seguridad necesarias para perforar, cortar o serrar piezas.',
            'Justifican las implicancias ambientales de su planificación optimizando retazos de madera, cartón o plástico.'
        ]],
        ['OA 03', [
            'Demuestran dominio al medir, marcar, cortar, perforar, unir y dar acabado a cartones, maderas livianas, plásticos y desechos.',
            'Utilizan herramientas específicas de perforado y serrado escolar con control técnico y postura segura.',
            'Aplican uniones firmes y terminaciones de pintado o pegado acorde a las propiedades de cada material mixto.'
        ]],
        ['OA 04', [
            'Prueban el funcionamiento real del objeto evaluando calidad técnica, seguridad e impacto ambiental.',
            'Analizan trabajos propios y de pares verificando si las uniones, acabados y materiales responden al problema planteado.',
            'Proponen ideas concretas de mejoramiento técnico y ambiental a partir de las pruebas efectuadas.'
        ]]
    ]],
    [4, 'Unidad 4: Desarrollo integral de una solución tecnológica y reporte digital de pruebas', [
        ['OA 01', [
            'Diseñan un sistema u objeto simple con vistas acotadas básicas o apoyo TIC para resolver un problema concreto.',
            'Integran aprendizajes de otras asignaturas en la concepción del objeto o sistema simple diseñado.',
            'Explican en sus vistas técnicas cómo se ensamblan las partes del producto transformado o creado.'
        ]],
        ['OA 03', [
            'Construyen colaborativamente el objeto aplicando técnicas seguras de corte, unión y terminación.',
            'Seleccionan herramientas adecuadas para trabajar maderas livianas, cartones gruesos o cerámicos sin dañar las piezas.',
            'Corrigen desajustes de medida o ensamblaje durante la fabricación para asegurar la funcionalidad del prototipo.'
        ]],
        ['OA 04', [
            'Registran pruebas de funcionamiento y formulan mejoras concretas tras evaluar con el curso.',
            'Aplican pautas con criterios de funcionamiento, seguridad, calidad técnica y cuidado medioambiental.',
            'Argumentan en diálogo grupal qué modificaciones mejorarían la durabilidad y eficiencia del objeto construido.'
        ]],
        ['OA 05', [
            'Grafican en hoja de cálculo resultados de pruebas o encuestas de uso y los exponen en software de presentación.',
            'Construyen diagramas comparativos en sus diapositivas para mostrar la evolución entre el diseño y el producto final.',
            'Comunican hallazgos técnicos del proyecto de manera clara mediante gráficos simples y textos sintetizados.'
        ]],
        ['OA 06', [
            'Redactan una ficha técnica con diseño claro en procesador de textos documentando materiales y pasos.',
            'Incorporan tablas de insumos y fotografías o esquemas con formato uniforme dentro del reporte digital.',
            'Guardan y revisan el documento verificando que los elementos de diseño faciliten la lectura del procedimiento.'
        ]]
    ]]
]);

// --- 5° BÁSICO (TE05: 7 OAs oficiales) ---
registrarPlan('5° BASICO', TEC, {
    'OA 01': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Crear diseños de objetos o sistemas tecnológicos para resolver problemas o aprovechar oportunidades: desde diversos ámbitos tecnológicos y tópicos de otras asignaturas; representando sus ideas a través de dibujos a mano alzada, dibujo técnico o usando TIC; analizando y modificando productos.' },
    'OA 02': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Planificar la elaboración de objetos tecnológicos, incorporando la secuencia de acciones, materiales, herramientas, técnicas y medidas de seguridad necesarias o alternativas para lograr el resultado deseado, discutiendo las implicancias ambientales y sociales de los recursos utilizados.' },
    'OA 03': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Elaborar un producto tecnológico para resolver problemas y aprovechar oportunidades, seleccionando y demostrando dominio en el uso de: técnicas y herramientas para medir, marcar, cortar, unir, pegar, mezclar, lijar, serrar, perforar y pintar, entre otras; materiales como papeles, cartones, maderas, fibras, plásticos, cerámicos, metales, desechos, entre otros.' },
    'OA 04': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Probar y evaluar la calidad de los trabajos propios o de otros, de forma individual o en equipos, aplicando criterios de funcionamiento, técnicos, medioambientales, estéticos y de seguridad, y dialogando sobre sus resultados e ideas de mejora.' },
    'OA 05': { eje: EJE_TIC, categoria: 'Basal', descripcion: 'Usar software para organizar y comunicar los resultados de investigaciones e intercambiar ideas con diferentes propósitos, mediante: programas de presentación para mostrar imágenes, diagramas y textos, entre otros; hojas de cálculo para elaborar tablas de doble entrada y elaborar gráficos de barra y línea, entre otros.' },
    'OA 06': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar procesador de textos para crear, editar, dar formato, incorporar elementos de diseño y guardar un documento.' },
    'OA 07': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar internet y comunicación en línea para compartir información de diferente carácter con otras personas, considerando la seguridad de la fuente y las normas de privacidad.' }
}, [
    [1, 'Unidad 1: Procesamiento de datos en hojas de cálculo, presentaciones y privacidad en línea', [
        ['OA 05', [
            'Construyen tablas de doble entrada y gráficos de barra y línea en hojas de cálculo y comunican hallazgos en presentaciones.',
            'Seleccionan el tipo de gráfico (barra o línea) pertinente para representar comparaciones o tendencias de sus datos.',
            'Integran diagramas, tablas e imágenes en diapositivas ordenadas para intercambiar ideas sobre una investigación.'
        ]],
        ['OA 06', [
            'Elaboran informes estructurados en procesador de textos incorporando portada, tablas, imágenes y estilos.',
            'Editan encabezados, numeración, márgenes y formatos de párrafo para presentar documentos técnicos legibles.',
            'Revisan y guardan documentos con respaldo ordenado manteniendo coherencia gráfica entre secciones.'
        ]],
        ['OA 07', [
            'Comparten información académica en entornos digitales escolares resguardando datos personales y verificando fuentes.',
            'Aplican normas de privacidad al configurar accesos o enviar archivos por correo o plataformas educativas.',
            'Comprueban la veracidad y seguridad del sitio de origen antes de compartir enlaces o recursos con otras personas.'
        ]]
    ]],
    [2, 'Unidad 2: Análisis y modificación de productos tecnológicos mediante dibujo técnico', [
        ['OA 01', [
            'Analizan objetos cotidianos desde criterios anatómicos, funcionales y técnicos proponiendo mejoras mediante vistas y perspectivas.',
            'Representan mediante bocetos a mano alzada o herramientas TIC las modificaciones diseñadas para resolver una necesidad.',
            'Relacionan las mejoras propuestas en el diseño con contenidos de otras asignaturas o ámbitos tecnológicos.'
        ]],
        ['OA 02', [
            'Planifican secuencias constructivas y materiales alternativos evaluando implicancias ambientales y sociales.',
            'Anticipan posibles dificultades técnicas estableciendo herramientas y materiales de reemplazo en su planificación.',
            'Debaten sobre el impacto social y ecológico de extraer, procesar y desechar los insumos considerados.'
        ]],
        ['OA 05', [
            'Sistematizan el análisis comparativo de productos existentes en tablas y esquemas digitales.',
            'Exponen en presentaciones digitales las fallas detectadas en productos existentes y las ventajas de su propuesta.',
            'Organizan datos de características técnicas y costos referenciales en tablas de doble entrada.'
        ]]
    ]],
    [3, 'Unidad 3: Planificación y construcción de objetos tecnológicos funcionales', [
        ['OA 02', [
            'Organizan cronogramas de taller definiendo herramientas, insumos alternativos y protocolos de seguridad.',
            'Asocian cada etapa de elaboración a medidas de protección personal acordes a técnicas de lijado, serrado o perforado.',
            'Evalúan en equipo la pertinencia ambiental y social de los materiales incluidos en el plan de trabajo.'
        ]],
        ['OA 03', [
            'Aplican con precisión técnicas de medición, corte, lijado, perforación, unión y acabado en madera, cartón, plástico o metal liviano.',
            'Seleccionan herramientas apropiadas para mezclar, pegar o serrar manteniendo control técnico y orden en el taller.',
            'Demuestran destreza en el acabado superficial de las piezas para lograr funcionalidad y buena terminación.'
        ]],
        ['OA 04', [
            'Someten sus prototipos a pruebas aplicando criterios estéticos, técnicos, funcionales, ambientales y de seguridad.',
            'Evalúan tanto trabajos propios como de otros equipos identificando fortalezas constructivas y aspectos mejorables.',
            'Dialogan constructivamente sobre los resultados de prueba proponiendo ajustes concretos de diseño o ejecución.'
        ]]
    ]],
    [4, 'Unidad 4: Diseño, elaboración y comunicación integral de una solución tecnológica', [
        ['OA 01', [
            'Diseñan un objeto o sistema simple (ej. circuito o mecanismo escolar) utilizando dibujo técnico y TIC.',
            'Incorporan modificaciones fundamentadas sobre productos o mecanismos existentes para aprovechar una oportunidad del entorno.',
            'Detallan dimensiones, uniones y funcionamiento esperado en láminas o representaciones digitales.'
        ]],
        ['OA 03', [
            'Construyen en equipo el producto tecnológico resolviendo ajustes constructivos con seguridad.',
            'Integran materiales diversos como maderas, metales livianos, plásticos o desechos aplicando técnicas precisas de fabricación.',
            'Verifican que cada unión, perforación o acabado responda a lo especificado en el diseño.'
        ]],
        ['OA 04', [
            'Evalúan integralmente la calidad del producto y proponen mejoras fundamentadas.',
            'Contrastan el desempeño del objeto terminado frente a criterios estéticos, de seguridad e impacto ambiental.',
            'Sistematizan en equipo las sugerencias de mejora surgidas tras la demostración práctica del producto.'
        ]],
        ['OA 06', [
            'Documentan memoria técnica del proyecto en procesador de textos.',
            'Incluyen portada, tabla de materiales, secuencia de elaboración y elementos de diseño visualmente consistentes.',
            'Editan y guardan la versión revisada del documento integrando fotografías del proceso.'
        ]],
        ['OA 07', [
            'Difunden responsablemente sus resultados en canales escolares respetando normas de privacidad y autoría.',
            'Comparten archivos o presentaciones en línea evitando publicar datos personales o imágenes sin autorización.',
            'Verifican que toda fuente externa incorporada en la difusión cuente con respaldo confiable y seguro.'
        ]]
    ]]
]);

// --- 6° BÁSICO (TE06: 7 OAs oficiales) ---
registrarPlan('6° BASICO', TEC, {
    'OA 01': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Crear diseños de objetos y sistemas tecnológicos para resolver problemas o aprovechar oportunidades: desde diversos ámbitos tecnológicos determinados y tópicos de otras asignaturas; representando sus ideas a través de dibujos a mano alzada, dibujo técnico o usando TIC; innovando con productos.' },
    'OA 02': { eje: EJE_DHP, categoria: 'Complementario', descripcion: 'Planificar la elaboración de objetos o servicios tecnológicos, incorporando la secuencia de acciones, tiempos, costos y recursos necesarios o alternativos para lograr el resultado deseado, y discutiendo las implicancias ambientales y sociales de los elementos considerados.' },
    'OA 03': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Elaborar un producto tecnológico para resolver problemas y aprovechar oportunidades, seleccionando y demostrando dominio en el uso de: técnicas y herramientas para medir, marcar, cortar, unir, pegar, perforar, mezclar, lijar, serrar y pintar, entre otras; materiales como papeles, cartones, maderas, fibras, plásticos, cerámicos, metales, desechos, entre otros.' },
    'OA 04': { eje: EJE_DHP, categoria: 'Basal', descripcion: 'Probar y evaluar la calidad de los trabajos propios o de otros, de forma individual o en equipos, aplicando criterios de funcionamiento, técnicos, medioambientales, estéticos y de seguridad, dialogando sobre sus resultados y aplicando correcciones según corresponda.' },
    'OA 05': { eje: EJE_TIC, categoria: 'Basal', descripcion: 'Usar software para organizar y comunicar los resultados de investigaciones e intercambiar ideas con diferentes propósitos, mediante: programas de presentación para mostrar imágenes, diagramas y textos, entre otros; hojas de cálculo para elaborar tablas de doble entrada y diseñar gráficos de barra simple y doble, circulares y de línea, entre otros.' },
    'OA 06': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar procesador de textos para crear, editar, dar formato, incorporar elementos de diseño, revisar y guardar un documento.' },
    'OA 07': { eje: EJE_TIC, categoria: 'Complementario', descripcion: 'Usar internet y comunicación en línea para compartir y publicar información de diferente carácter con otras personas, considerando la seguridad de la fuente y las normas de privacidad y de uso.' }
}, [
    [1, 'Unidad 1: Análisis gráfico de datos, documentación digital y publicación responsable', [
        ['OA 05', [
            'Elaboran tablas de doble entrada y gráficos de barra doble, circulares y de línea interpretándolos en presentaciones.',
            'Seleccionan el gráfico circular, de barra doble o de línea más adecuado según la naturaleza de los datos investigados.',
            'Integran diagramas explicativos, imágenes y conclusiones sintetizadas en presentaciones digitales claras.'
        ]],
        ['OA 06', [
            'Crean, dan formato, revisan ortografía/diseño y guardan informes técnicos completos en procesador de textos.',
            'Utilizan herramientas de revisión ortográfica, tablas de contenido y estilos uniformes antes de guardar sus documentos.',
            'Incorporan gráficos importados, portadas y elementos gráficos ordenados para comunicar resultados escolares.'
        ]],
        ['OA 07', [
            'Publican y comparten recursos digitales aplicando licencias de uso, citación de fuentes y resguardo de privacidad.',
            'Evalúan la seguridad y confiabilidad de sitios web antes de utilizar o enlazar información en publicaciones en línea.',
            'Respetan normas de uso y derechos de autor al difundir información de distinto carácter mediante comunicación en línea.'
        ]]
    ]],
    [2, 'Unidad 2: Innovación en diseño de objetos y sistemas y planificación con tiempos y costos', [
        ['OA 01', [
            'Diseñan innovaciones de objetos o sistemas tecnológicos empleando vistas normalizadas, perspectiva isométrica o software.',
            'Incorporan mejoras creativas en productos o sistemas existentes respondiendo a necesidades de ámbitos tecnológicos determinados.',
            'Representan cotas, materiales y relaciones entre piezas mediante dibujo técnico o herramientas TIC.'
        ]],
        ['OA 02', [
            'Planifican proyectos incorporando cartas Gantt simples, estimación de costos, tiempos e impactos socioambientales.',
            'Identifican insumos alternativos frente a eventuales restricciones de costo o disponibilidad en su planificación.',
            'Argumentan las implicancias sociales y ambientales de los materiales, energía y procesos contemplados en el proyecto.'
        ]],
        ['OA 05', [
            'Calculan presupuestos básicos de materiales en hojas de cálculo.',
            'Elaboran tablas de doble entrada en hojas de cálculo para comparar precios, tiempos y cantidades de recursos.',
            'Presentan mediante gráficos comparativos los resultados del análisis de costos y alternativas de diseño.'
        ]]
    ]],
    [3, 'Unidad 3: Construcción de prototipos innovadores y aplicación de correcciones técnicas', [
        ['OA 02', [
            'Gestionan tiempos, recursos alternativos y normas de higiene y seguridad durante el trabajo de taller.',
            'Monitorean el avance de las tareas planificadas ajustando tiempos o reemplazos de materiales cuando es necesario.',
            'Verifican que las acciones de elaboración de objetos o servicios mantengan criterios responsables de costo e impacto.'
        ]],
        ['OA 03', [
            'Construyen sistemas u objetos integrando maderas, metales livianos, plásticos o componentes mecánicos/eléctricos simples.',
            'Demuestran dominio en técnicas de medición, marcado, corte, perforado, lijado, unión y acabado con herramientas de taller.',
            'Seleccionan materiales y procedimientos adecuados para materializar soluciones innovadoras con precisión técnica.'
        ]],
        ['OA 04', [
            'Evalúan prototipos según funcionamiento, estética, sustentabilidad y seguridad, aplicando correcciones efectivas.',
            'Realizan pruebas sistemáticas sobre trabajos propios y de pares dialogando fundamentadamente sobre sus resultados.',
            'Ejecutan ajustes técnicos en piezas, uniones o terminaciones tras detectar fallas durante la evaluación.'
        ]]
    ]],
    [4, 'Unidad 4: Proyecto de innovación tecnológica y difusión digital a la comunidad escolar', [
        ['OA 01', [
            'Desarrollan el diseño definitivo de un objeto o servicio innovador vinculado a desafíos energéticos o ambientales.',
            'Representan la versión final de su innovación mediante dibujos técnicos detallados o modelado TIC.',
            'Articulan conocimientos de otras asignaturas para fundamentar la pertinencia funcional de su diseño.'
        ]],
        ['OA 03', [
            'Elaboran el producto final demostrando dominio técnico en medición, corte, unión y terminaciones.',
            'Ensamblan componentes de madera, plástico, metal o material reutilizado aplicando normas estrictas de seguridad.',
            'Resuelven con autonomía los requerimientos de acabado superficial, pintura o montaje del producto final.'
        ]],
        ['OA 04', [
            'Verifican las mejoras aplicadas mediante pruebas de usuario documentadas.',
            'Evalúan si las correcciones implementadas optimizaron el desempeño técnico, estético y medioambiental del producto.',
            'Sistematizan conclusiones finales sobre la calidad alcanzada en diálogo con su equipo y el curso.'
        ]],
        ['OA 06', [
            'Editan y revisan el manual técnico y bitácora del proyecto en procesador de textos.',
            'Aplican formato profesional con tablas de especificaciones, diagramas de armado y revisión ortográfica final.',
            'Almacenan la versión definitiva de la documentación incorporando elementos de diseño coherentes.'
        ]],
        ['OA 07', [
            'Comunican y publican digitalmente los resultados del proyecto respetando normas éticas y de privacidad.',
            'Seleccionan canales en línea adecuados para compartir hallazgos con la comunidad educativa protegiendo datos personales.',
            'Verifican que todas las fuentes e imágenes incluidas en la publicación digital cumplan criterios de seguridad y atribución.'
        ]]
    ]]
]);

// --- 7° BÁSICO (TE07: 6 OAs oficiales — Reparación, adaptación o mejora) ---
registrarPlan('7° BASICO', TEC, {
    'OA 01': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Identificar necesidades personales o grupales del entorno cercano que impliquen soluciones de reparación, adaptación o mejora, reflexionando acerca de sus posibles aportes.' },
    'OA 02': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Diseñar e implementar soluciones que respondan a las necesidades de reparación, adaptación o mejora de objetos o entornos, haciendo uso eficiente de recursos materiales, energéticos y digitales.' },
    'OA 03': { eje: EJE_RPT, categoria: 'Complementario', descripcion: 'Evaluar soluciones implementadas como respuesta a las necesidades de reparación, adaptación o mejora de objetos o entornos, aplicando criterios propios y técnicos.' },
    'OA 04': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Comunicar el diseño, la planificación u otros procesos de la resolución de necesidades de reparación, adaptación o mejora de objetos o entornos, utilizando herramientas TIC, considerando el objetivo, la audiencia y aspectos éticos.' },
    'OA 05': { eje: EJE_TAS, categoria: 'Complementario', descripcion: 'Contrastar soluciones tecnológicas existentes de reparación, adaptación o mejora, identificando las necesidades a las que respondieron y el contexto en el que fueron desarrolladas.' },
    'OA 06': { eje: EJE_TAS, categoria: 'Basal', descripcion: 'Caracterizar algunos efectos que han tenido las soluciones tecnológicas existentes de reparación, adaptación o mejora, considerando aspectos sociales y ambientales.' }
}, [
    [1, 'Unidad 1: Detección de necesidades de reparación, adaptación o mejora en el entorno cercano', [
        ['OA 01', [
            'Levantan información mediante observación y encuestas sobre objetos o espacios escolares que requieren reparación o adaptación.',
            'Clasifican necesidades personales o grupales del entorno cercano diferenciando requerimientos de reparación, adaptación o mejora.',
            'Reflexionan sobre los posibles aportes prácticos y comunitarios que generaría resolver cada necesidad detectada.'
        ]],
        ['OA 05', [
            'Contrastan cómo distintas épocas y contextos han reparado o adaptado objetos cotidianos para prolongar su vida útil.',
            'Identifican las necesidades específicas a las que respondieron soluciones históricas o actuales de reparación y adaptación.',
            'Relacionan los materiales y técnicas empleados en soluciones existentes con el contexto cultural y tecnológico en que surgieron.'
        ]],
        ['OA 06', [
            'Caracterizan beneficios sociales y ambientales de la reutilización, reparación y reducción de residuos frente a la obsolescencia.',
            'Explican efectos concretos en el entorno y la comunidad derivados de implementar soluciones de mejora o reparación.',
            'Contrastan consecuencias ambientales de desechar objetos frente a adaptarlos o prolongar su funcionamiento.'
        ]]
    ]],
    [2, 'Unidad 2: Diseño y planificación eficiente de soluciones de adaptación o mejora', [
        ['OA 01', [
            'Priorizan una necesidad grupal justificando el aporte concreto de la adaptación o mejora propuesta.',
            'Delimitan el problema del entorno cercano especificando a quiénes beneficia la solución proyectada.',
            'Argumentan la pertinencia de intervenir un objeto o espacio existente antes que sustituirlo por completo.'
        ]],
        ['OA 02', [
            'Diseñan bocetos técnicos y planifican el uso eficiente de materiales, energía y recursos digitales para la intervención.',
            'Seleccionan estrategias de diseño que optimizan la recuperación de piezas y reducen el consumo energético en la intervención.',
            'Organizan etapas, herramientas, responsables y recursos digitales necesarios para ejecutar la reparación o adaptación.'
        ]],
        ['OA 04', [
            'Comunican la propuesta de diseño y planificación empleando presentaciones o infografías digitales éticas y claras.',
            'Adecuan la estructura visual y el nivel de detalle técnico del mensaje TIC según el objetivo y la audiencia escolar.',
            'Incorporan citas de referencia y autoría responsable al presentar diseños y cronogramas digitales.'
        ]]
    ]],
    [3, 'Unidad 3: Implementación y evaluación técnica de soluciones de reparación o adaptación', [
        ['OA 02', [
            'Implementan la reparación, adaptación o mejora de un objeto o espacio escolar aplicando normas de seguridad y eficiencia.',
            'Ejecutan ajustes constructivos reutilizando insumos disponibles y herramientas digitales de apoyo durante el proceso.',
            'Verifican el aprovechamiento eficiente de recursos materiales y energéticos al materializar la solución.'
        ]],
        ['OA 03', [
            'Evalúan la solución implementada mediante pruebas funcionales aplicando criterios técnicos, ergonómicos y de durabilidad.',
            'Formulan criterios propios pertinentes al contexto de uso para juzgar la eficacia de la reparación o mejora.',
            'Registran hallazgos de las pruebas identificando si el objeto o entorno restaurado resuelve la necesidad inicial.'
        ]],
        ['OA 06', [
            'Analizan cómo la solución implementada reduce desechos o mejora la accesibilidad y convivencia en su entorno.',
            'Caracterizan efectos sociales cotidianos generados en el grupo usuario tras la puesta en uso de la mejora.',
            'Documentan indicadores simples de ahorro material o ambiental logrados mediante la intervención.'
        ]]
    ]],
    [4, 'Unidad 4: Comunicación multimodal y valoración socioambiental de las mejoras tecnológicas', [
        ['OA 03', [
            'Sistematizan fortalezas y oportunidades de optimización tras contrastar resultados con los usuarios del entorno cercano.',
            'Evalúan de manera integrada aspectos técnicos y criterios propios respecto al desempeño final de la solución.',
            'Proponen ajustes concretos que aseguren la sostenibilidad y mantenimiento futuro de la reparación o adaptación.'
        ]],
        ['OA 04', [
            'Exponen el proceso completo del proyecto adaptando recursos TIC al público escolar y citando fuentes éticamente.',
            'Utilizan formatos multimediales interactivos o audiovisuales para comunicar diseño, planificación y resultados de evaluación.',
            'Resguardan aspectos éticos como veracidad de datos, consentimiento de imágenes y atribución correcta en sus exposiciones.'
        ]],
        ['OA 05', [
            'Comparan su solución con otras alternativas existentes según contexto, materiales y efectividad.',
            'Contrastan las limitaciones técnicas encontradas frente a soluciones comerciales o artesanales del mismo ámbito.',
            'Identifican qué aprendizajes contextuales de otras soluciones pudieron transferirse o adaptarse a su proyecto.'
        ]],
        ['OA 06', [
            'Evalúan los impactos sociales y ambientales positivos derivados de extender el ciclo de vida de los objetos.',
            'Reflexionan sobre el cambio de hábitos hacia una cultura de mantenimiento y reparación responsable en su comunidad.',
            'Caracterizan efectos tanto positivos como posibles limitaciones ecológicas de las soluciones analizadas.'
        ]]
    ]]
]);

// --- 8° BÁSICO (TE08: 6 OAs oficiales — Creación de productos tecnológicos sustentables) ---
registrarPlan('8° BASICO', TEC, {
    'OA 01': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Identificar oportunidades o necesidades personales, grupales o locales que impliquen la creación de un producto tecnológico, reflexionando acerca de sus posibles aportes.' },
    'OA 02': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Diseñar y crear un producto tecnológico que atienda a la oportunidad o necesidad establecida, respetando criterios de eficiencia y sustentabilidad, y utilizando herramientas TIC en distintas etapas del proceso.' },
    'OA 03': { eje: EJE_RPT, categoria: 'Complementario', descripcion: 'Evaluar el producto tecnológico creado, aplicando criterios propios y técnicos, y proponer mejoras asociadas tanto a los procesos como al producto final.' },
    'OA 04': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Comunicar el diseño, la planificación u otros procesos de la creación de productos tecnológicos, utilizando herramientas TIC, considerando diferentes tipos de objetivos y audiencias, y teniendo en cuenta aspectos éticos.' },
    'OA 05': { eje: EJE_TAS, categoria: 'Complementario', descripcion: 'Examinar soluciones tecnológicas existentes que respondan a las oportunidades o necesidades establecidas, considerando los destinatarios, aspectos técnicos y funcionales.' },
    'OA 06': { eje: EJE_TAS, categoria: 'Basal', descripcion: 'Establecer impactos positivos y/o negativos de las soluciones tecnológicas analizadas, considerando aspectos éticos, ambientales y sociales, entre otros.' }
}, [
    [1, 'Unidad 1: Diagnóstico de necesidades locales y análisis crítico de productos existentes', [
        ['OA 01', [
            'Detectan necesidades u oportunidades de su comunidad local utilizando instrumentos digitales de recolección de datos.',
            'Analizan oportunidades personales, grupales o locales que ameritan la creación de un producto tecnológico pertinente.',
            'Reflexionan sobre los posibles aportes funcionales y comunitarios de responder a la oportunidad identificada.'
        ]],
        ['OA 05', [
            'Examinan productos tecnológicos existentes analizando perfil de usuarios, materialidad, ergonomía y funcionamiento.',
            'Comparan soluciones tecnológicas del mercado que responden a necesidades similares identificando fortalezas y vacíos técnicos.',
            'Describen cómo los destinatarios interactúan con los productos examinados en su contexto real de uso.'
        ]],
        ['OA 06', [
            'Determinan impactos éticos, sociales y huella ambiental a lo largo del ciclo de vida de productos existentes.',
            'Establecen efectos positivos y negativos de las soluciones analizadas considerando extracción, manufactura y descarte.',
            'Debaten dilemas éticos asociados al acceso, durabilidad o impacto social de los productos tecnológicos examinados.'
        ]]
    ]],
    [2, 'Unidad 2: Diseño sustentable de un producto tecnológico con apoyo de herramientas TIC', [
        ['OA 01', [
            'Definen requerimientos de diseño y justifican el aporte comunitario del nuevo producto tecnológico.',
            'Establecen especificaciones funcionales para que el producto responda de manera precisa a la necesidad local priorizada.',
            'Fundamentan por qué la creación de este producto constituye una oportunidad de mejora para el grupo destinatario.'
        ]],
        ['OA 02', [
            'Modelan el diseño técnico y planifican costos, tiempos y materiales bajo criterios de eficiencia y sustentabilidad con TIC.',
            'Seleccionan materiales de bajo impacto ambiental y procesos eficientes en la etapa de diseño del producto tecnológico.',
            'Utilizan software de dibujo, modelado o planillas digitales para proyectar piezas y secuencias constructivas.'
        ]],
        ['OA 04', [
            'Presentan el anteproyecto técnico adaptando el lenguaje visual y digital a distintos destinatarios.',
            'Comunican objetivos, diseño y planificación mediante herramientas TIC cuidando la claridad, veracidad y ética informativa.',
            'Ajustan el formato comunicacional según se dirijan a pares técnicos, usuarios finales o comunidad escolar.'
        ]]
    ]],
    [3, 'Unidad 3: Creación del prototipo y evaluación de procesos y producto final', [
        ['OA 02', [
            'Construyen el producto tecnológico integrando técnicas seguras de fabricación y uso sustentable de energía e insumos.',
            'Emplean herramientas TIC para registrar avances, controlar presupuestos o programar componentes del proceso productivo.',
            'Materializan el diseño respetando criterios de eficiencia energética, aprovechamiento de materiales y calidad constructiva.'
        ]],
        ['OA 03', [
            'Evalúan el prototipo mediante matrices técnicas y de usuario, proponiendo mejoras al proceso productivo y al objeto.',
            'Aplican criterios propios y técnicos para verificar seguridad, desempeño funcional y sustentabilidad del producto creado.',
            'Identifican cuellos de botella o desperdicios ocurridos durante la fabricación formulando optimizaciones de proceso.'
        ]],
        ['OA 05', [
            'Contrastan el desempeño funcional de su prototipo frente a referentes existentes.',
            'Evalúan si los aspectos técnicos y de usabilidad de su creación superan o complementan las soluciones examinadas previamente.',
            'Verifican la pertinencia del producto creado respecto de las características y necesidades reales de sus destinatarios.'
        ]]
    ]],
    [4, 'Unidad 4: Difusión ética del producto tecnológico y evaluación de impactos socioambientales', [
        ['OA 03', [
            'Documentan iteraciones de mejora técnica y de proceso aplicadas al producto final.',
            'Sistematizan conclusiones de evaluación integrando sugerencias de optimización tanto para el objeto como para su manufactura.',
            'Comprueban mediante pruebas finales que las modificaciones realizadas elevaron la calidad técnica del producto.'
        ]],
        ['OA 04', [
            'Difunden el proyecto mediante soportes multimediales o web respetando propiedad intelectual y veracidad informativa.',
            'Comunican etapas de diseño, fabricación y evaluación adaptando estrategias TIC a diferentes objetivos y audiencias.',
            'Aplican principios éticos al citar fuentes, proteger datos de participantes y presentar resultados reales sin distorsiones.'
        ]],
        ['OA 06', [
            'Evalúan los impactos sociales, éticos y ambientales proyectados para la fabricación, uso y disposición final de su producto.',
            'Proponen medidas de mitigación frente a posibles efectos negativos ambientales o sociales derivados del uso de la solución.',
            'Establecen un balance fundamentado de los beneficios éticos y comunitarios aportados por el producto tecnológico creado.'
        ]]
    ]]
]);

// --- I° MEDIO (TE1M: 6 OAs oficiales — Desarrollo de servicios y evolución tecnológica) ---
registrarPlan('I° MEDIO', TEC, {
    'OA 01': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Identificar oportunidades o necesidades personales, grupales o locales que impliquen la creación de un servicio, utilizando recursos digitales u otros medios.' },
    'OA 02': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Desarrollar un servicio que implique la utilización de recursos digitales u otros medios, considerando aspectos éticos, sus potenciales impactos y normas de cuidado y seguridad.' },
    'OA 03': { eje: EJE_RPT, categoria: 'Complementario', descripcion: 'Evaluar el servicio desarrollado considerando criterios propios, técnicos y valóricos, y proponer mejoras asociadas tanto a los procesos como al producto final.' },
    'OA 04': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Comunicar el diseño, la planificación u otros procesos del desarrollo de un servicio, utilizando herramientas TIC, considerando diferentes tipos de objetivos y audiencias, y teniendo en cuenta aspectos éticos.' },
    'OA 05': { eje: EJE_TAS, categoria: 'Complementario', descripcion: 'Analizar las formas en que los productos tecnológicos y los entornos evolucionan, caracterizando los diversos factores que influyen en ese cambio.' },
    'OA 06': { eje: EJE_TAS, categoria: 'Basal', descripcion: 'Inferir, basándose en la evolución de los productos tecnológicos y los entornos, los efectos positivos o negativos que estos han tenido en la sociedad.' }
}, [
    [1, 'Unidad 1: Evolución tecnológica e identificación de oportunidades para crear un servicio', [
        ['OA 01', [
            'Identifican mediante formularios digitales y observación necesidades locales abordables mediante la creación de un servicio.',
            'Diagnostican oportunidades personales, grupales o comunitarias analizando datos recogidos mediante recursos digitales u otros medios.',
            'Delimitan el alcance de una necesidad local justificando por qué requiere el diseño de un servicio y no solo de un objeto.'
        ]],
        ['OA 05', [
            'Analizan hitos evolutivos de objetos, servicios y entornos tecnológicos identificando factores científicos, económicos y culturales.',
            'Explican cómo interactúan la demanda social, los avances técnicos y las regulaciones en la transformación histórica de un servicio.',
            'Comparan etapas sucesivas de evolución tecnológica en entornos cotidianos describiendo cambios en acceso y funcionalidad.'
        ]],
        ['OA 06', [
            'Infieren efectos sociales, laborales y culturales positivos y negativos derivados de la evolución tecnológica y digital.',
            'Argumentan con ejemplos concretos cómo la transformación de productos y entornos modifica hábitos, empleos y convivencia.',
            'Evalúan brechas de acceso y beneficios comunitarios surgidos a partir de los cambios tecnológicos estudiados.'
        ]]
    ]],
    [2, 'Unidad 2: Diseño y planificación ética de un servicio apoyado en recursos digitales', [
        ['OA 01', [
            'Definen usuarios, propuesta de valor y flujo de atención del servicio requerido por su comunidad escolar o barrial.',
            'Emplean herramientas digitales de diagnóstico y síntesis para validar la pertinencia del servicio ante los potenciales beneficiarios.',
            'Especifican requerimientos operativos y recursos necesarios para responder eficazmente a la oportunidad detectada.'
        ]],
        ['OA 02', [
            'Diseñan la arquitectura del servicio integrando plataformas digitales, protección de datos y normas de seguridad.',
            'Planifican protocolos de cuidado, privacidad y mitigación de posibles impactos negativos en la operación del servicio.',
            'Evalúan implicancias éticas en el uso de datos y medios digitales seleccionados para prestar el servicio.'
        ]],
        ['OA 04', [
            'Comunican diagramas de flujo, cartas Gantt y prototipos del servicio adecuando herramientas TIC a la audiencia.',
            'Estructuran presentaciones o documentos digitales claros según el objetivo informativo, técnico o de validación con usuarios.',
            'Incorporan referencias éticas, transparencia en plazos y atribución adecuada en la comunicación del diseño.'
        ]]
    ]],
    [3, 'Unidad 3: Implementación y puesta en marcha piloto del servicio', [
        ['OA 02', [
            'Implementan el servicio utilizando herramientas digitales colaborativas resguardando privacidad, ética y seguridad de usuarios.',
            'Operan los canales digitales y presenciales del servicio cumpliendo normas de cuidado, consentimiento y trato respetuoso.',
            'Monitorean durante la puesta en marcha posibles efectos imprevistos ajustando protocolos de seguridad.'
        ]],
        ['OA 03', [
            'Miden calidad de respuesta, accesibilidad y satisfacción de usuarios aplicando criterios técnicos y valóricos.',
            'Evalúan el desempeño del servicio piloto considerando criterios propios sobre su utilidad social y pertinencia ética.',
            'Detectan fallas operativas en los procesos de atención y en la entrega final del servicio para corregirlas oportunamente.'
        ]],
        ['OA 05', [
            'Relacionan las tecnologías empleadas en su servicio con tendencias contemporáneas de transformación digital.',
            'Analizan qué factores técnicos y culturales explican la adopción de herramientas digitales similares en servicios actuales.',
            'Identifican posibles líneas de evolución futura para las soluciones tecnológicas integradas en su proyecto.'
        ]]
    ]],
    [4, 'Unidad 4: Evaluación integral, mejora continua y comunicación pública del servicio', [
        ['OA 03', [
            'Proponen mejoras al flujo operativo y a la experiencia final del servicio a partir de la retroalimentación obtenida.',
            'Contrastan los resultados del piloto frente a criterios técnicos, valóricos y de impacto comunitario.',
            'Documentan ajustes aplicados tanto en la gestión interna del proceso como en la prestación final hacia los usuarios.'
        ]],
        ['OA 04', [
            'Presentan públicamente resultados, métricas e aprendizajes del servicio mediante recursos multimediales éticos.',
            'Adaptan el registro comunicacional y los soportes TIC a distintas audiencias de la comunidad escolar o local.',
            'Respetan normas de propiedad intelectual, veracidad estadística y resguardo de identidad en la difusión final.'
        ]],
        ['OA 06', [
            'Evalúan críticamente los efectos sociales y comunitarios generados por la implementación del servicio.',
            'Infieren proyecciones positivas y riesgos potenciales si el servicio diseñado escalara a un entorno más amplio.',
            'Reflexionan sobre la responsabilidad social asociada a la innovación en servicios digitales y comunitarios.'
        ]]
    ]]
]);

// --- II° MEDIO (TE2M: 6 OAs oficiales — Sustentabilidad energética/material y proyección de innovaciones) ---
registrarPlan('II° MEDIO', TEC, {
    'OA 01': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Identificar necesidades que impliquen la reducción de efectos perjudiciales relacionados con el uso de recursos energéticos y materiales en una perspectiva de sustentabilidad.' },
    'OA 02': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Proponer soluciones que apunten a resolver necesidades de reducción de efectos perjudiciales relacionados con el uso de recursos energéticos y materiales en una perspectiva de sustentabilidad, utilizando herramientas TIC colaborativas de producción, edición, publicación y comunicación.' },
    'OA 03': { eje: EJE_RPT, categoria: 'Complementario', descripcion: 'Evaluar las propuestas de soluciones que apunten a resolver necesidades de reducción de efectos perjudiciales relacionados con el uso de recursos energéticos y materiales, considerando aspectos o dilemas éticos, legales, económicos, ambientales y sociales.' },
    'OA 04': { eje: EJE_RPT, categoria: 'Basal', descripcion: 'Comunicar propuestas de soluciones para reducir los efectos perjudiciales proyectando posibles escenarios de cambio y sus impactos, utilizando herramientas TIC, considerando diferentes tipos de objetivos y audiencias, teniendo en cuenta aspectos éticos y aplicando normas de cuidado y seguridad.' },
    'OA 05': { eje: EJE_TAS, categoria: 'Complementario', descripcion: 'Evaluar críticamente cómo las innovaciones tecnológicas actuales afectan a la sociedad y al ambiente, considerando criterios éticos, económicos, ambientales y sociales.' },
    'OA 06': { eje: EJE_TAS, categoria: 'Basal', descripcion: 'Proyectar escenarios de posibles impactos positivos y/o negativos de las innovaciones tecnológicas actuales en ámbitos personales, sociales, ambientales, legales, económicos u otros.' }
}, [
    [1, 'Unidad 1: Diagnóstico de impactos energéticos y materiales en perspectiva de sustentabilidad', [
        ['OA 01', [
            'Cuantifican y diagnostican problemáticas de consumo energético, hídrico o generación de residuos en su liceo o localidad.',
            'Identifican causas técnicas y hábitos cotidianos asociados a efectos perjudiciales en el uso de recursos materiales y energéticos.',
            'Fundamentan necesidades de intervención desde una perspectiva de sustentabilidad ambiental y social.'
        ]],
        ['OA 05', [
            'Evalúan críticamente innovaciones actuales (energías renovables, electromovilidad, IA, automatización) bajo criterios éticos y socioambientales.',
            'Analizan tensiones económicas, ambientales y sociales presentes en la adopción de tecnologías contemporáneas.',
            'Contrastan beneficios declarados de innovaciones actuales frente a sus costos ocultos en energía, materiales o equidad social.'
        ]],
        ['OA 06', [
            'Construyen escenarios futuros sobre oportunidades y riesgos sociales, legales y ambientales de tecnologías emergentes.',
            'Proyectan posibles impactos positivos y negativos en ámbitos personales y económicos derivados de innovaciones tecnológicas actuales.',
            'Fundamentan con evidencia técnica los supuestos utilizados al anticipar escenarios de transformación tecnológica.'
        ]]
    ]],
    [2, 'Unidad 2: Diseño colaborativo de soluciones tecnológicas para la eficiencia y economía circular', [
        ['OA 01', [
            'Priorizan con evidencia técnica una necesidad crítica de reducción de impacto energético o material.',
            'Establecen metas cuantificables de disminución de efectos perjudiciales acorde a la capacidad de intervención en su entorno.',
            'Relacionan la necesidad priorizada con principios de eficiencia energética y uso sostenible de recursos.'
        ]],
        ['OA 02', [
            'Desarrollan propuestas de solución sustentable empleando entornos TIC colaborativos de modelado, cálculo y gestión.',
            'Editan y co-construyen en línea documentos técnicos, modelos o planes de acción orientados a mitigar efectos perjudiciales.',
            'Integran criterios de economía circular, reutilización y eficiencia energética en la arquitectura de la solución propuesta.'
        ]],
        ['OA 04', [
            'Comunican avances técnicos y proyecciones de ahorro o mitigación ajustando formatos digitales a distintos públicos.',
            'Proyectan escenarios de cambio e impactos esperados utilizando herramientas TIC con rigor ético y veracidad.',
            'Incorporan medidas de cuidado, seguridad y respaldo normativo al presentar propuestas técnicas ante audiencias diversas.'
        ]]
    ]],
    [3, 'Unidad 3: Evaluación multidimensional (ética, legal, económica y socioambiental) de soluciones', [
        ['OA 02', [
            'Refinan prototipos, simulaciones o planes de eficiencia energética/material mediante plataformas colaborativas.',
            'Publican versiones iteradas de sus propuestas en entornos TIC compartidos incorporando retroalimentación de pares.',
            'Verifican que los recursos digitales empleados faciliten la edición conjunta y la trazabilidad técnica de la solución.'
        ]],
        ['OA 03', [
            'Evalúan factibilidad y dilemas éticos, normativos, económicos, sociales y ambientales de las soluciones diseñadas.',
            'Identifican posibles conflictos legales, laborales o de acceso comunitario asociados a la implementación de su propuesta.',
            'Ponderan costos económicos frente a beneficios ambientales y sociales para determinar la viabilidad integral de la solución.'
        ]],
        ['OA 05', [
            'Contrastan la sustentabilidad de su propuesta frente a tecnologías convencionales e innovaciones recientes.',
            'Evalúan críticamente qué aspectos éticos y ambientales quedan resueltos y cuáles requieren resguardos adicionales.',
            'Argumentan con criterios económicos y sociales la pertinencia de adoptar o adaptar tecnologías existentes.'
        ]]
    ]],
    [4, 'Unidad 4: Proyección de escenarios de cambio y comunicación ética a la comunidad', [
        ['OA 03', [
            'Optimizar la propuesta final integrando resultados de la evaluación técnica, legal y socioambiental.',
            'Documentan cómo las modificaciones finales reducen efectos perjudiciales sin vulnerar principios éticos ni normativos.',
            'Validan la consistencia económica y ambiental de la solución definitiva mediante matrices de evaluación multidimensional.'
        ]],
        ['OA 04', [
            'Difunden mediante campañas o repositorios digitales seguros sus soluciones y escenarios de mitigación de impacto.',
            'Comunican propuestas finales considerando distintos objetivos y audiencias mediante productos TIC responsables y seguros.',
            'Aplican normas de cuidado, seguridad digital, licenciamiento y ética informativa en toda publicación comunitaria.'
        ]],
        ['OA 06', [
            'Argumentan proyecciones de corto y mediano plazo sobre el impacto ambiental, económico y social de las soluciones propuestas.',
            'Proyectan escenarios comparativos con y sin implementación de la solución identificando efectos en ámbitos personales y legales.',
            'Sistematizan recomendaciones estratégicas para maximizar impactos positivos y prevenir riesgos futuros.'
        ]]
    ]]
]);

module.exports = oas;
