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
        ['OA 05', ['Dibujan líneas, figuras geométricas y escenas simples en software de dibujo aplicando relleno de color y borrador con guía docente.']],
        ['OA 06', ['Abren, utilizan y cierran libros digitales y juegos educativos interactivos cuidando los equipos computacionales.']]
    ]],
    [2, 'Unidad 2: Diseño a mano alzada de objetos tecnológicos cotidianos', [
        ['OA 01', ['Dibujan a mano alzada soluciones simples para ordenar sus útiles o juguetes a partir de experiencias cotidianas.']],
        ['OA 02', ['Ordenan en secuencia simple los pasos, materiales y herramientas necesarios antes de construir un objeto.']],
        ['OA 05', ['Representan digitalmente la forma y colores de un objeto diseñado usando herramientas básicas de dibujo.']]
    ]],
    [3, 'Unidad 3: Elaboración guiada de objetos simples con papeles, fibras y materiales reciclados', [
        ['OA 02', ['Seleccionan papeles, cartulinas, envases limpios, tijeras y pegamento adecuados para cada tarea de construcción.']],
        ['OA 03', ['Elaboran un objeto sencillo aplicando técnicas básicas de plegado, recorte, unión y pintado con seguridad.']],
        ['OA 04', ['Prueban si el objeto construido cumple su propósito y comentan oralmente sus resultados.']]
    ]],
    [4, 'Unidad 4: Proyecto tecnológico integrado: diseñar, construir y probar soluciones', [
        ['OA 01', ['Representan mediante bocetos o modelos concretos en plasticina/cartón una idea para resolver un desafío del aula.']],
        ['OA 03', ['Construyen en parejas un objeto tecnológico simple combinando materiales de desecho y técnicas de unión.']],
        ['OA 04', ['Explican qué funcionó bien en su trabajo y en el de sus pares y qué harían de otra manera.']],
        ['OA 06', ['Interactúan con simuladores o recursos digitales educativos relacionados con los objetos del entorno.']]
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
        ['OA 05', ['Crean ilustraciones digitales combinando formas, pinceles, colores y texto breve para representar ideas.']],
        ['OA 06', ['Escriben oraciones breves en procesador de textos, corrigen palabras y guardan su archivo en una carpeta indicada.']],
        ['OA 07', ['Acceden a sitios web educativos seleccionados por el docente extrayendo imágenes o datos simples de forma segura.']]
    ]],
    [2, 'Unidad 2: Diseño y organización de tareas para objetos vinculados a otras asignaturas', [
        ['OA 01', ['Diseñan a mano alzada y con modelos simples objetos útiles vinculados a temas de Ciencias o Historia escolar.']],
        ['OA 02', ['Organizan en una ficha simple la secuencia de acciones, materiales y herramientas requeridas.']],
        ['OA 05', ['Utilizan software de dibujo para bocetar vistas simples del objeto a elaborar.']]
    ]],
    [3, 'Unidad 3: Construcción y prueba de objetos tecnológicos simples', [
        ['OA 02', ['Distribuyen tareas y preparan materiales reciclados y herramientas escolares antes de elaborar su objeto.']],
        ['OA 03', ['Miden con regla, cortan, pliegan, unen y pintan papeles, plásticos y desechos siguiendo indicaciones de seguridad.']],
        ['OA 04', ['Prueban la resistencia y utilidad de sus objetos explicando las dificultades encontradas durante su armado.']]
    ]],
    [4, 'Unidad 4: Desafío tecnológico completo y registro digital del proyecto', [
        ['OA 01', ['Proponen diseños creativos mediante bocetos y maquetas concretas frente a una necesidad del curso.']],
        ['OA 03', ['Elaboran el objeto diseñado mejorando las uniones y terminaciones con materiales diversos.']],
        ['OA 04', ['Dialogan en equipo evaluando los resultados propios y de sus compañeros con respeto.']],
        ['OA 06', ['Escriben y guardan en procesador de textos una breve ficha descriptiva del objeto construido.']],
        ['OA 07', ['Consultan con guía docente referentes visuales en sitios seguros para enriquecer su proyecto.']]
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
        ['OA 05', ['Crean diapositivas con títulos, textos breves e imágenes ordenadas para comunicar un tema escolar.']],
        ['OA 06', ['Aplican formatos de fuente, tamaño, color y alineación en documentos creados y guardados en procesador de textos.']],
        ['OA 07', ['Utilizan buscadores con palabras clave simples para localizar y guardar información de fuentes confiables.']]
    ]],
    [2, 'Unidad 2: Exploración y combinación de objetos existentes para diseñar soluciones', [
        ['OA 01', ['Diseñan objetos o sistemas simples combinando características de productos existentes mediante bocetos y TIC.']],
        ['OA 02', ['Planifican paso a paso la elaboración especificando materiales, herramientas, técnicas y normas de seguridad.']],
        ['OA 07', ['Investigan en fuentes seguras ejemplos de objetos tecnológicos que resuelven problemas cotidianos.']]
    ]],
    [3, 'Unidad 3: Elaboración con dominio de técnicas y evaluación de calidad y seguridad', [
        ['OA 02', ['Verifican medidas de seguridad y disponibilidad de materiales (cartones, fibras, plásticos, cerámicos en frío) antes de construir.']],
        ['OA 03', ['Miden, marcan, cortan, pliegan, unen y pintan con prolijidad para construir un objeto funcional.']],
        ['OA 04', ['Evalúan el objeto construido aplicando criterios técnicos, de seguridad y de aprovechamiento de materiales reciclados.']]
    ]],
    [4, 'Unidad 4: Proyecto tecnológico escolar y comunicación digital de resultados', [
        ['OA 01', ['Representan mediante dibujos a mano alzada y modelos concretos una solución a un problema del entorno escolar.']],
        ['OA 03', ['Construyen en equipo el prototipo seleccionando herramientas y materiales pertinentes.']],
        ['OA 04', ['Prueban el prototipo y proponen mejoras técnicas y medioambientales tras dialogar con el curso.']],
        ['OA 05', ['Exponen el proceso y resultado de su proyecto apoyándose en una presentación digital breve.']],
        ['OA 06', ['Elaboran en procesador de textos el instructivo de uso y cuidado del objeto creado.']]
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
        ['OA 05', ['Ordenan datos en tablas de hojas de cálculo generando gráficos simples e integran diagramas en presentaciones.']],
        ['OA 06', ['Incorporan tablas, imágenes y elementos de diseño con formato ordenado en documentos de texto.']],
        ['OA 07', ['Localizan, evalúan confiabilidad básica y almacenan información digital respetando seguridad en línea.']]
    ]],
    [2, 'Unidad 2: Iniciación al dibujo técnico (vistas) y transformación sustentable de objetos', [
        ['OA 01', ['Transforman objetos existentes representando sus diseños mediante bocetos y vistas básicas de dibujo técnico (frente, planta, perfil).']],
        ['OA 02', ['Planifican acciones, herramientas y medidas de seguridad discutiendo el impacto ambiental de los materiales elegidos.']],
        ['OA 07', ['Investigan materiales reutilizables y soluciones tecnológicas simples en fuentes digitales confiables.']]
    ]],
    [3, 'Unidad 3: Elaboración de objetos con maderas, cartones y materiales mixtos', [
        ['OA 02', ['Organizan puestos de trabajo seguros priorizando el uso eficiente y responsable de recursos materiales.']],
        ['OA 03', ['Demuestran dominio al medir, marcar, cortar, perforar, unir y dar acabado a cartones, maderas livianas, plásticos y desechos.']],
        ['OA 04', ['Prueban el funcionamiento real del objeto evaluando calidad técnica, seguridad e impacto ambiental.']]
    ]],
    [4, 'Unidad 4: Desarrollo integral de una solución tecnológica y reporte digital de pruebas', [
        ['OA 01', ['Diseñan un sistema u objeto simple con vistas acotadas básicas o apoyo TIC para resolver un problema concreto.']],
        ['OA 03', ['Construyen colaborativamente el objeto aplicando técnicas seguras de corte, unión y terminación.']],
        ['OA 04', ['Registran pruebas de funcionamiento y formulan mejoras concretas tras evaluar con el curso.']],
        ['OA 05', ['Grafican en hoja de cálculo resultados de pruebas o encuestas de uso y los exponen en software de presentación.']],
        ['OA 06', ['Redactan una ficha técnica con diseño claro en procesador de textos documentando materiales y pasos.']]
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
        ['OA 05', ['Construyen tablas de doble entrada y gráficos de barra y línea en hojas de cálculo y comunican hallazgos en presentaciones.']],
        ['OA 06', ['Elaboran informes estructurados en procesador de textos incorporando portada, tablas, imágenes y estilos.']],
        ['OA 07', ['Comparten información académica en entornos digitales escolares resguardando datos personales y verificando fuentes.']]
    ]],
    [2, 'Unidad 2: Análisis y modificación de productos tecnológicos mediante dibujo técnico', [
        ['OA 01', ['Analizan objetos cotidianos desde criterios anatómicos, funcionales y técnicos proponiendo mejoras mediante vistas y perspectivas.']],
        ['OA 02', ['Planifican secuencias constructivas y materiales alternativos evaluando implicancias ambientales y sociales.']],
        ['OA 05', ['Sistematizan el análisis comparativo de productos existentes en tablas y esquemas digitales.']]
    ]],
    [3, 'Unidad 3: Planificación y construcción de objetos tecnológicos funcionales', [
        ['OA 02', ['Organizan cronogramas de taller definiendo herramientas, insumos alternativos y protocolos de seguridad.']],
        ['OA 03', ['Aplican con precisión técnicas de medición, corte, lijado, perforación, unión y acabado en madera, cartón, plástico o metal liviano.']],
        ['OA 04', ['Someten sus prototipos a pruebas aplicando criterios estéticos, técnicos, funcionales, ambientales y de seguridad.']]
    ]],
    [4, 'Unidad 4: Diseño, elaboración y comunicación integral de una solución tecnológica', [
        ['OA 01', ['Diseñan un objeto o sistema simple (ej. circuito o mecanismo escolar) utilizando dibujo técnico y TIC.']],
        ['OA 03', ['Construyen en equipo el producto tecnológico resolviendo ajustes constructivos con seguridad.']],
        ['OA 04', ['Evalúan integralmente la calidad del producto y proponen mejoras fundamentadas.']],
        ['OA 06', ['Documentan memoria técnica del proyecto en procesador de textos.']],
        ['OA 07', ['Difunden responsablemente sus resultados en canales escolares respetando normas de privacidad y autoría.']]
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
        ['OA 05', ['Elaboran tablas de doble entrada y gráficos de barra doble, circulares y de línea interpretándolos en presentaciones.']],
        ['OA 06', ['Crean, dan formato, revisan ortografía/diseño y guardan informes técnicos completos en procesador de textos.']],
        ['OA 07', ['Publican y comparten recursos digitales aplicando licencias de uso, citación de fuentes y resguardo de privacidad.']]
    ]],
    [2, 'Unidad 2: Innovación en diseño de objetos y sistemas y planificación con tiempos y costos', [
        ['OA 01', ['Diseñan innovaciones de objetos o sistemas tecnológicos empleando vistas normalizadas, perspectiva isométrica o software.']],
        ['OA 02', ['Planifican proyectos incorporando cartas Gantt simples, estimación de costos, tiempos e impactos socioambientales.']],
        ['OA 05', ['Calculan presupuestos básicos de materiales en hojas de cálculo.']]
    ]],
    [3, 'Unidad 3: Construcción de prototipos innovadores y aplicación de correcciones técnicas', [
        ['OA 02', ['Gestionan tiempos, recursos alternativos y normas de higiene y seguridad durante el trabajo de taller.']],
        ['OA 03', ['Construyen sistemas u objetos integrando maderas, metales livianos, plásticos o componentes mecánicos/eléctricos simples.']],
        ['OA 04', ['Evalúan prototipos según funcionamiento, estética, sustentabilidad y seguridad, aplicando correcciones efectivas.']]
    ]],
    [4, 'Unidad 4: Proyecto de innovación tecnológica y difusión digital a la comunidad escolar', [
        ['OA 01', ['Desarrollan el diseño definitivo de un objeto o servicio innovador vinculado a desafíos energéticos o ambientales.']],
        ['OA 03', ['Elaboran el producto final demostrando dominio técnico en medición, corte, unión y terminaciones.']],
        ['OA 04', ['Verifican las mejoras aplicadas mediante pruebas de usuario documentadas.']],
        ['OA 06', ['Editan y revisan el manual técnico y bitácora del proyecto en procesador de textos.']],
        ['OA 07', ['Comunican y publican digitalmente los resultados del proyecto respetando normas éticas y de privacidad.']]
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
        ['OA 01', ['Levantan información mediante observación y encuestas sobre objetos o espacios escolares que requieren reparación o adaptación.']],
        ['OA 05', ['Contrastan cómo distintas épocas y contextos han reparado o adaptado objetos cotidianos para prolongar su vida útil.']],
        ['OA 06', ['Caracterizan beneficios sociales y ambientales de la reutilización, reparación y reducción de residuos frente a la obsolescencia.']]
    ]],
    [2, 'Unidad 2: Diseño y planificación eficiente de soluciones de adaptación o mejora', [
        ['OA 01', ['Priorizan una necesidad grupal justificando el aporte concreto de la adaptación o mejora propuesta.']],
        ['OA 02', ['Diseñan bocetos técnicos y planifican el uso eficiente de materiales, energía y recursos digitales para la intervención.']],
        ['OA 04', ['Comunican la propuesta de diseño y planificación empleando presentaciones o infografías digitales éticas y claras.']]
    ]],
    [3, 'Unidad 3: Implementación y evaluación técnica de soluciones de reparación o adaptación', [
        ['OA 02', ['Implementan la reparación, adaptación o mejora de un objeto o espacio escolar aplicando normas de seguridad y eficiencia.']],
        ['OA 03', ['Evalúan la solución implementada mediante pruebas funcionales aplicando criterios técnicos, ergonómicos y de durabilidad.']],
        ['OA 06', ['Analizan cómo la solución implementada reduce desechos o mejora la accesibilidad y convivencia en su entorno.']]
    ]],
    [4, 'Unidad 4: Comunicación multimodal y valoración socioambiental de las mejoras tecnológicas', [
        ['OA 03', ['Sistematizan fortalezas y oportunidades de optimización tras contrastar resultados con los usuarios del entorno cercano.']],
        ['OA 04', ['Exponen el proceso completo del proyecto adaptando recursos TIC al público escolar y citando fuentes éticamente.']],
        ['OA 05', ['Comparan su solución con otras alternativas existentes según contexto, materiales y efectividad.']],
        ['OA 06', ['Evalúan los impactos sociales y ambientales positivos derivados de extender el ciclo de vida de los objetos.']]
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
        ['OA 01', ['Detectan necesidades u oportunidades de su comunidad local utilizando instrumentos digitales de recolección de datos.']],
        ['OA 05', ['Examinan productos tecnológicos existentes analizando perfil de usuarios, materialidad, ergonomía y funcionamiento.']],
        ['OA 06', ['Determinan impactos éticos, sociales y huella ambiental a lo largo del ciclo de vida de productos existentes.']]
    ]],
    [2, 'Unidad 2: Diseño sustentable de un producto tecnológico con apoyo de herramientas TIC', [
        ['OA 01', ['Definen requerimientos de diseño y justifican el aporte comunitario del nuevo producto tecnológico.']],
        ['OA 02', ['Modelan el diseño técnico y planifican costos, tiempos y materiales bajo criterios de eficiencia y sustentabilidad con TIC.']],
        ['OA 04', ['Presentan el anteproyecto técnico adaptando el lenguaje visual y digital a distintos destinatarios.']]
    ]],
    [3, 'Unidad 3: Creación del prototipo y evaluación de procesos y producto final', [
        ['OA 02', ['Construyen el producto tecnológico integrando técnicas seguras de fabricación y uso sustentable de energía e insumos.']],
        ['OA 03', ['Evalúan el prototipo mediante matrices técnicas y de usuario, proponiendo mejoras al proceso productivo y al objeto.']],
        ['OA 05', ['Contrastan el desempeño funcional de su prototipo frente a referentes existentes.']]
    ]],
    [4, 'Unidad 4: Difusión ética del producto tecnológico y evaluación de impactos socioambientales', [
        ['OA 03', ['Documentan iteraciones de mejora técnica y de proceso aplicadas al producto final.']],
        ['OA 04', ['Difunden el proyecto mediante soportes multimediales o web respetando propiedad intelectual y veracidad informativa.']],
        ['OA 06', ['Evalúan los impactos sociales, éticos y ambientales proyectados para la fabricación, uso y disposición final de su producto.']]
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
        ['OA 01', ['Identifican mediante formularios digitales y observación necesidades locales abordables mediante la creación de un servicio.']],
        ['OA 05', ['Analizan hitos evolutivos de objetos, servicios y entornos tecnológicos identificando factores científicos, económicos y culturales.']],
        ['OA 06', ['Infieren efectos sociales, laborales y culturales positivos y negativos derivados de la evolución tecnológica y digital.']]
    ]],
    [2, 'Unidad 2: Diseño y planificación ética de un servicio apoyado en recursos digitales', [
        ['OA 01', ['Definen usuarios, propuesta de valor y flujo de atención del servicio requerido por su comunidad escolar o barrial.']],
        ['OA 02', ['Diseñan la arquitectura del servicio integrando plataformas digitales, protección de datos y normas de seguridad.']],
        ['OA 04', ['Comunican diagramas de flujo, cartas Gantt y prototipos del servicio adecuando herramientas TIC a la audiencia.']]
    ]],
    [3, 'Unidad 3: Implementación y puesta en marcha piloto del servicio', [
        ['OA 02', ['Implementan el servicio utilizando herramientas digitales colaborativas resguardando privacidad, ética y seguridad de usuarios.']],
        ['OA 03', ['Miden calidad de respuesta, accesibilidad y satisfacción de usuarios aplicando criterios técnicos y valóricos.']],
        ['OA 05', ['Relacionan las tecnologías empleadas en su servicio con tendencias contemporáneas de transformación digital.']]
    ]],
    [4, 'Unidad 4: Evaluación integral, mejora continua y comunicación pública del servicio', [
        ['OA 03', ['Proponen mejoras al flujo operativo y a la experiencia final del servicio a partir de la retroalimentación obtenida.']],
        ['OA 04', ['Presentan públicamente resultados, métricas e aprendizajes del servicio mediante recursos multimediales éticos.']],
        ['OA 06', ['Evalúan críticamente los efectos sociales y comunitarios generados por la implementación del servicio.']]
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
        ['OA 01', ['Cuantifican y diagnostican problemáticas de consumo energético, hídrico o generación de residuos en su liceo o localidad.']],
        ['OA 05', ['Evalúan críticamente innovaciones actuales (energías renovables, electromovilidad, IA, automatización) bajo criterios éticos y socioambientales.']],
        ['OA 06', ['Construyen escenarios futuros sobre oportunidades y riesgos sociales, legales y ambientales de tecnologías emergentes.']]
    ]],
    [2, 'Unidad 2: Diseño colaborativo de soluciones tecnológicas para la eficiencia y economía circular', [
        ['OA 01', ['Priorizan con evidencia técnica una necesidad crítica de reducción de impacto energético o material.']],
        ['OA 02', ['Desarrollan propuestas de solución sustentable empleando entornos TIC colaborativos de modelado, cálculo y gestión.']],
        ['OA 04', ['Comunican avances técnicos y proyecciones de ahorro o mitigación ajustando formatos digitales a distintos públicos.']]
    ]],
    [3, 'Unidad 3: Evaluación multidimensional (ética, legal, económica y socioambiental) de soluciones', [
        ['OA 02', ['Refinan prototipos, simulaciones o planes de eficiencia energética/material mediante plataformas colaborativas.']],
        ['OA 03', ['Evalúan factibilidad y dilemas éticos, normativos, económicos, sociales y ambientales de las soluciones diseñadas.']],
        ['OA 05', ['Contrastan la sustentabilidad de su propuesta frente a tecnologías convencionales e innovaciones recientes.']]
    ]],
    [4, 'Unidad 4: Proyección de escenarios de cambio y comunicación ética a la comunidad', [
        ['OA 03', ['Optimizar la propuesta final integrando resultados de la evaluación técnica, legal y socioambiental.']],
        ['OA 04', ['Difunden mediante campañas o repositorios digitales seguros sus soluciones y escenarios de mitigación de impacto.']],
        ['OA 06', ['Argumentan proyecciones de corto y mediano plazo sobre el impacto ambiental, económico y social de las soluciones propuestas.']]
    ]]
]);

module.exports = oas;
