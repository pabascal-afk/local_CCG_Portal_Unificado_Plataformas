/**
 * Catálogo Curricular Oficial MINEDUC — Formación Diferenciada Humanístico-Científica (III° y IV° Medio)
 * Decreto Supremo N° 193/2019 — Área Matemática y Ciencias:
 * 1. LÍMITES, DERIVADAS E INTEGRALES (MA-LDEI-3y4)
 * 2. PROBABILIDADES Y ESTADÍSTICA DESCRIPTIVA E INFERENCIAL (MA-PEDI-3y4)
 * 3. FÍSICA DIFERENCIADO (CN-FISI-3y4)
 * 4. QUÍMICA DIFERENCIADO (CN-QUIM-3y4)
 * 5. BIOLOGÍA CELULAR Y MOLECULAR (CN-BCMO-3y4)
 * 6. BIOLOGÍA DE LOS ECOSISTEMAS (CN-BECO-3y4)
 */

const DIFERENCIADOS_MAT_CIEN = [];

function registrarElectivo3y4(asignatura, mapaOAs, unidades) {
  for (const nivel of ['III° MEDIO', 'IV° MEDIO']) {
    const sufijo = nivel === 'III° MEDIO' ? 'en contextos de modelamiento e indagación inicial del ciclo.' : 'en desafíos de profundización y transferencia interdisciplinaria.';
    const usados = new Set();
    for (const [numUnidad, nombreUnidad, asignaciones] of unidades) {
      for (const [codigo, indsBase] of asignaciones) {
        const def = mapaOAs[codigo];
        if (!def) {
          throw new Error(`[Curriculo FDHC] OA no definido: ${asignatura} ${nivel} ${codigo}`);
        }
        usados.add(codigo);
        const indicadores = indsBase.map((txt, idx) => {
          if (nivel === 'III° MEDIO') return txt;
          // Diferenciar sutilmente el tercer indicador en IV° Medio para reflejar progresión de ciclo
          if (idx === indsBase.length - 1) {
            return txt.replace(/\.$/, '') + `, ${sufijo}`;
          }
          return txt;
        });
        DIFERENCIADOS_MAT_CIEN.push({
          nivel,
          asignatura,
          unidad: numUnidad,
          nombre_unidad: nombreUnidad,
          eje: def.eje,
          codigo,
          categoria: def.categoria || 'Basal',
          descripcion: def.descripcion,
          indicadores
        });
      }
    }
    for (const cod of Object.keys(mapaOAs)) {
      if (!usados.has(cod)) {
        throw new Error(`[Curriculo FDHC] OA sin unidad asignada: ${asignatura} ${cod}`);
      }
    }
  }
}

// =========================================================================
// 1. LÍMITES, DERIVADAS E INTEGRALES (5 OAs oficiales — MA-LDEI-3y4)
// =========================================================================
registrarElectivo3y4('LIMITES, DERIVADAS E INTEGRALES', {
  'OA 01': {
    eje: 'Álgebra y Funciones',
    categoria: 'Basal',
    descripcion: 'Utilizar diversas formas de representación al argumentar acerca de la resultante de la composición de funciones y la existencia de la función inversa de una función dada.'
  },
  'OA 02': {
    eje: 'Álgebra y Funciones',
    categoria: 'Basal',
    descripcion: 'Argumentar acerca de la existencia de límites de funciones en el infinito y en un punto para determinar convergencia y continuidad en contextos matemáticos, de las ciencias y de la vida diaria, en forma manuscrita y utilizando herramientas tecnológicas digitales.'
  },
  'OA 03': {
    eje: 'Álgebra y Funciones',
    categoria: 'Basal',
    descripcion: 'Modelar situaciones o fenómenos que involucren rapidez instantánea de cambio y evaluar la necesidad eventual de ajustar el modelo obtenido.'
  },
  'OA 04': {
    eje: 'Álgebra y Funciones',
    categoria: 'Basal',
    descripcion: 'Resolver problemas que involucren crecimiento o decrecimiento, concavidad, puntos máximos, mínimos o de inflexión de una función, a partir del cálculo de la primera y segunda derivada, en forma manuscrita y utilizando herramientas tecnológicas digitales.'
  },
  'OA 05': {
    eje: 'Álgebra y Funciones',
    categoria: 'Complementario',
    descripcion: 'Modelar situaciones o fenómenos que involucren el concepto de integral como área bajo la curva en contextos matemáticos, de las ciencias y de la vida diaria, en forma manuscrita y utilizando herramientas tecnológicas digitales, y evaluar la necesidad eventual de ajustar el modelo.'
  }
}, [
  [1, 'Unidad 1: Representar y modelar situaciones de cambio por medio de funciones', [
    ['OA 01', [
      'Determinan algebraica y gráficamente el dominio, recorrido y expresión resultante de la composición de dos funciones reales.',
      'Argumentan las condiciones de biyectividad necesarias para la existencia de la función inversa restringiendo dominios cuando corresponde.',
      'Representan funciones compuestas e inversas mediante tablas, gráficos cartesianos y software matemático para modelar procesos reversibles.'
    ]]
  ]],
  [2, 'Unidad 2: Reconociendo un patrón infinito y la noción de límite', [
    ['OA 02', [
      'Evalúan límites de sucesiones y funciones en un punto y en el infinito de forma algebraica, gráfica y mediante herramientas digitales.',
      'Determinan asíntotas verticales, horizontales y oblicuas analizando el comportamiento límite de funciones racionales y trascendentes.',
      'Argumentan la continuidad o clasificación de discontinuidades de una función en un intervalo aplicándola a fenómenos físicos y cotidianos.'
    ]]
  ]],
  [3, 'Unidad 3: Modelar situaciones de cambio con derivadas', [
    ['OA 03', [
      'Interpretan la derivada como pendiente de la recta tangente y como razón o rapidez instantánea de cambio en fenómenos cinemáticos y económicos.',
      'Construyen modelos de variación instantánea aplicando reglas de derivación y regla de la cadena a funciones compuestas.',
      'Evalúan la pertinencia y limitaciones del modelo diferencial obtenido contrastando sus predicciones con datos empíricos.'
    ]],
    ['OA 04', [
      'Determinan intervalos de crecimiento, decrecimiento y extremos relativos de una función mediante el criterio de la primera derivada.',
      'Analizan concavidad y localizan puntos de inflexión de funciones polinómicas y racionales aplicando el criterio de la segunda derivada.',
      'Resuelven problemas de optimización en contextos geométricos, científicos y económicos verificando resultados con software gráfico.'
    ]]
  ]],
  [4, 'Unidad 4: Comprendiendo la integral como proceso de reversibilidad y cálculo de áreas', [
    ['OA 05', [
      'Aproximan e interpretan la integral definida como límite de sumas de Riemann y como área neta bajo una curva positiva.',
      'Relacionan la antiderivada con el proceso inverso de la derivación aplicando el Teorema Fundamental del Cálculo en intervalos acotados.',
      'Modelan problemas de distancia recorrida, trabajo mecánico o acumulación total mediante integrales definidas con apoyo tecnológico.'
    ]]
  ]]
]);

// =========================================================================
// 2. PROBABILIDADES Y ESTADÍSTICA DESCRIPTIVA E INFERENCIAL (4 OAs — MA-PEDI-3y4)
// =========================================================================
registrarElectivo3y4('PROBABILIDADES Y ESTADISTICA DESCRIPTIVA E INFERENCIAL', {
  'OA 01': {
    eje: 'Estadística y Probabilidades',
    categoria: 'Basal',
    descripcion: 'Argumentar y comunicar decisiones a partir del análisis crítico de información presente en histogramas, polígonos de frecuencia, frecuencia acumulada, diagramas de cajón y nube de puntos, incluyendo el uso de herramientas digitales.'
  },
  'OA 02': {
    eje: 'Estadística y Probabilidades',
    categoria: 'Basal',
    descripcion: 'Resolver problemas que involucren los conceptos de media muestral, desviación estándar, varianza, coeficiente de variación y correlación muestral entre dos variables, tanto de forma manuscrita como haciendo uso de herramientas tecnológicas digitales.'
  },
  'OA 03': {
    eje: 'Estadística y Probabilidades',
    categoria: 'Basal',
    descripcion: 'Modelar fenómenos o situaciones cotidianas del ámbito científico y del ámbito social que requieran el cálculo de probabilidades y la aplicación de las distribuciones binomial y normal.'
  },
  'OA 04': {
    eje: 'Estadística y Probabilidades',
    categoria: 'Complementario',
    descripcion: 'Argumentar inferencias acerca de parámetros (media y varianza) o características de una población, a partir de datos de una muestra aleatoria, bajo el supuesto de normalidad y aplicando procedimientos con base en intervalos de confianza o pruebas de hipótesis.'
  }
}, [
  [1, 'Unidad 1: ¿Qué dicen los gráficos? Análisis crítico de la información', [
    ['OA 01', [
      'Construyen e interpretan histogramas, polígonos de frecuencia acumulada, diagramas de cajón y nubes de puntos mediante planillas y software estadístico.',
      'Detectan sesgos visuales, datos atípicos y asimetrías en representaciones gráficas publicadas en medios de comunicación e informes técnicos.',
      'Argumentan y comunican decisiones fundamentadas comparando distribuciones empíricas a partir de múltiples registros gráficos.'
    ]]
  ]],
  [2, 'Unidad 2: Comprender la media muestral, las medidas de dispersión y la correlación', [
    ['OA 02', [
      'Calculan e interpretan media muestral, varianza, desviación estándar y coeficiente de variación para comparar la homogeneidad de dos o más muestras.',
      'Determinan e interpretan el coeficiente de correlación lineal de Pearson y la recta de regresión entre dos variables cuantitativas.',
      'Resuelven problemas contextualizados distinguiendo correlación estadística de relación causal con apoyo de herramientas digitales.'
    ]]
  ]],
  [3, 'Unidad 3: Modelaje de fenómenos mediante las probabilidades y las distribuciones binomial o normal', [
    ['OA 03', [
      'Modelan experimentos dicotómicos independientes mediante la distribución binomial calculando probabilidades puntuales y acumuladas.',
      'Aplican la distribución normal estándar y la tipificación de variables continuas para estimar probabilidades en fenómenos científicos y sociales.',
      'Evalúan cuándo aproximar una distribución binomial mediante un modelo normal verificando condiciones de tamaño muestral y proporción.'
    ]]
  ]],
  [4, 'Unidad 4: Hacer inferencia estadística', [
    ['OA 04', [
      'Construyen e interpretan intervalos de confianza para la media poblacional bajo supuesto de normalidad analizando el efecto del nivel de confianza y tamaño muestral.',
      'Formulan hipótesis nula y alternativa y ejecutan pruebas de hipótesis para la media poblacional identificando errores de tipo I y tipo II.',
      'Argumentan inferencias sobre parámetros poblacionales a partir de muestras aleatorias comunicando el margen de error con rigor estadístico.'
    ]]
  ]]
]);

// =========================================================================
// 3. FÍSICA DIFERENCIADO (6 OAs oficiales — CN-FISI-3y4)
// =========================================================================
registrarElectivo3y4('FISICA DIFERENCIADO', {
  'OA 01': {
    eje: 'Cambio Climático y Sistemas Naturales',
    categoria: 'Basal',
    descripcion: 'Analizar, con base en datos científicos actuales e históricos, el fenómeno del cambio climático global, considerando los patrones observados, sus causas probables, efectos actuales y posibles consecuencias futuras sobre la Tierra, los sistemas naturales y la sociedad.'
  },
  'OA 02': {
    eje: 'Cosmología y Universo',
    categoria: 'Basal',
    descripcion: 'Comprender, basándose en el estudio historiográfico, las explicaciones científicas sobre el origen y la evolución del universo.'
  },
  'OA 03': {
    eje: 'Fuerzas Centrales y Mecánica Clásica',
    categoria: 'Basal',
    descripcion: 'Analizar el movimiento de cuerpos bajo la acción de una fuerza central en diversas situaciones cotidianas o fenómenos naturales, con base en conceptos y modelos de la mecánica clásica.'
  },
  'OA 04': {
    eje: 'Física Moderna',
    categoria: 'Basal',
    descripcion: 'Evaluar la contribución de la física moderna y sus teorías estructuradoras (como la relatividad y la mecánica cuántica) al debate sobre la naturaleza de la realidad, así como su impacto sobre la sociedad, la tecnología y los sistemas naturales.'
  },
  'OA 05': {
    eje: 'Física de Sistemas Naturales',
    categoria: 'Complementario',
    descripcion: 'Investigar y aplicar conocimientos de la física (como mecánica de fluidos, electromagnetismo y termodinámica) para la comprensión de fenómenos y procesos que ocurren en sistemas naturales, tales como los océanos, el interior de la Tierra, la atmósfera, las aguas dulces y los suelos.'
  },
  'OA 06': {
    eje: 'Integración Científica y Sociedad',
    categoria: 'Complementario',
    descripcion: 'Valorar la importancia de la integración de los conocimientos de la física con otras ciencias para el análisis y la propuesta de soluciones a problemas actuales, considerando las implicancias éticas, sociales y ambientales.'
  }
}, [
  [1, 'Unidad 1: Cosmos: ¿en qué momento y lugar del universo nos encontramos?', [
    ['OA 02', [
      'Contrastan historiográficamente cosmovisiones ancestrales y modelos geocéntrico y heliocéntrico hasta la cosmología contemporánea.',
      'Analizan las evidencias observacionales del Big Bang (expansión métrica/ley de Hubble, radiación de fondo cósmico y abundancia de elementos ligeros).',
      'Explican modelos actuales sobre evolución estelar, materia oscura y energía oscura evaluando el carácter dinámico del conocimiento cosmológico.'
    ]]
  ]],
  [2, 'Unidad 2: Fuerzas centrales: ¿de qué tratan y cómo se manifiestan en mi vida?', [
    ['OA 03', [
      'Analizan cuantitativa y vectorialmente la aceleración y fuerza centrípeta en movimientos circulares cotidianos, viales y astronómicos.',
      'Aplican la ley de gravitación universal de Newton y las leyes de Kepler para describir órbitas planetarias y de satélites artificiales.',
      'Explican la conservación del momento angular en sistemas sometidos a fuerzas centrales mediante modelos físicos y simulaciones.'
    ]],
    ['OA 06', [
      'Relacionan principios de mecánica orbital y gravitación con aplicaciones satelitales en geodesia, telecomunicaciones y monitoreo ambiental.',
      'Evalúan implicancias tecnológicas, éticas y ambientales de la exploración espacial y la basura orbital proponiendo criterios de sostenibilidad.',
      'Integran modelos matemáticos, físicos y computacionales para resolver problemas reales asociados a fuerzas centrales.'
    ]]
  ]],
  [3, 'Unidad 3: Cambio climático: del saber a la acción sostenible', [
    ['OA 01', [
      'Analizan series temporales de temperatura global, concentración de gases de efecto invernadero, albedo y nivel del mar a partir de bases de datos científicas.',
      'Distinguen forzamientos climáticos naturales de causas antropogénicas evaluando proyecciones y escenarios de impacto en Chile y el planeta.',
      'Proponen estrategias locales de mitigación y adaptación energética fundamentadas en evidencia física.'
    ]],
    ['OA 05', [
      'Aplican principios de termodinámica y transferencia de calor (radiación, convección y conducción) al balance energético atmósfera-océano.',
      'Explican dinámicas de corrientes oceánicas, circulación atmosférica y campo geomagnético empleando mecánica de fluidos y electromagnetismo.',
      'Investigan experimental o documentalmente propiedades físicas de suelos, glaciares y aguas continentales ante variaciones térmicas.'
    ]]
  ]],
  [4, 'Unidad 4: Física moderna: ¿qué sabemos de lo más pequeño y lo más grande de la naturaleza?', [
    ['OA 04', [
      'Explican los postulados de la relatividad especial (dilatación del tiempo, contracción de la longitud y equivalencia masa-energía) y la curvatura espacio-temporal.',
      'Analizan fenómenos fundacionales de la mecánica cuántica (efecto fotoeléctrico, cuantización energética, dualidad onda-corpúsculo y principio de incertidumbre).',
      'Evalúan el impacto tecnológico y filosófico de la física moderna en semiconductores, láseres, GPS, medicina nuclear y concepción de la realidad.'
    ]],
    ['OA 06', [
      'Argumentan cómo la convergencia entre física cuántica, química, biología e ingeniería impulsa innovaciones médicas y energéticas limpias.',
      'Evalúan dilemas éticos, sociales y ambientales asociados a tecnologías nucleares y cuánticas contemporáneas.',
      'Diseñan propuestas divulgativas interdisciplinarias que acerquen conceptos de física moderna a problemáticas ciudadanas actuales.'
    ]]
  ]]
]);

// =========================================================================
// 4. QUÍMICA DIFERENCIADO (7 OAs oficiales — CN-QUIM-3y4)
// =========================================================================
registrarElectivo3y4('QUIMICA DIFERENCIADO', {
  'OA 01': {
    eje: 'Química y Tecnología',
    categoria: 'Basal',
    descripcion: 'Evaluar el desarrollo del conocimiento científico y tecnológico en nanoquímica y química de polímeros, considerando sus aplicaciones y consecuencias en ámbitos tales como el ambiental, médico, agrícola e industrial.'
  },
  'OA 02': {
    eje: 'Fenómenos Químicos del Entorno',
    categoria: 'Basal',
    descripcion: 'Explicar, por medio de investigaciones experimentales y no experimentales, fenómenos ácido-base, de óxido-reducción y de polimerización-despolimerización presentes en sistemas naturales y en aplicaciones tecnológicas.'
  },
  'OA 03': {
    eje: 'Termodinámica y Cinética Química',
    categoria: 'Basal',
    descripcion: 'Argumentar y comunicar, con base en evidencia científica, cómo la termodinámica y la cinética de reacciones químicas contribuyen a comprender el funcionamiento de los sistemas naturales y sus respuestas a cambios ejercidos sobre estos.'
  },
  'OA 04': {
    eje: 'Química y Sustentabilidad',
    categoria: 'Basal',
    descripcion: 'Explicar efectos del cambio climático sobre los ciclos biogeoquímicos y los equilibrios químicos que ocurren en los océanos, la atmósfera, las aguas dulces y los suelos, así como sus consecuencias sobre el bienestar de las personas y el desarrollo sostenible.'
  },
  'OA 05': {
    eje: 'Química Ambiental',
    categoria: 'Complementario',
    descripcion: 'Analizar el origen, las vías de exposición, los efectos y las propiedades de contaminantes químicos provenientes de actividades domésticas e industriales (como minería, agricultura y desarrollo urbano) sobre los sistemas naturales y los servicios ecosistémicos.'
  },
  'OA 06': {
    eje: 'Química y Sustentabilidad',
    categoria: 'Basal',
    descripcion: 'Evaluar la contribución de la química y sus aplicaciones tecnológicas en el entendimiento, la prevención y mitigación de efectos derivados del cambio climático y la restauración de los sistemas naturales afectados.'
  },
  'OA 07': {
    eje: 'Integración Científica',
    categoria: 'Complementario',
    descripcion: 'Valorar la importancia de la integración de los conocimientos de la química con otras ciencias para el análisis y la propuesta de soluciones a problemas de relevancia local y global.'
  }
}, [
  [1, 'Unidad 1: Fenómenos químicos del entorno y sus efectos', [
    ['OA 02', [
      'Determinan experimentalmente pH, capacidad tampón y reacciones de neutralización ácido-base en muestras biológicas, suelos y aguas.',
      'Explican procesos de óxido-reducción (corrosión, celdas electroquímicas y respiración) identificando agentes oxidantes, reductores y transferencia electrónica.',
      'Comparan mecanismos de polimerización y degradación de macromoléculas naturales y sintéticas en contextos industriales y cotidianos.'
    ]],
    ['OA 05', [
      'Clasifican contaminantes químicos orgánicos e inorgánicos (metales pesados, plaguicidas, MP2,5) según persistencia, toxicidad y bioacumulación.',
      'Analizan vías de transporte y exposición a contaminantes derivados de actividades mineras, agrícolas y urbanas en cuencas nacionales.',
      'Evalúan efectos ecotoxicológicos de contaminantes sobre servicios ecosistémicos y salud pública a partir de normas ambientales vigentes.'
    ]]
  ]],
  [2, 'Unidad 2: Química y tecnología: aplicaciones para la vida', [
    ['OA 01', [
      'Relacionan la estructura a escala nanométrica y macromolecular con las propiedades físicas, mecánicas y catalíticas de nanomateriales y polímeros.',
      'Evalúan aplicaciones de nanoquímica y polímeros biodegradables en farmacología, energías limpias, remediación ambiental e industria.',
      'Argumentan críticamente acerca del ciclo de vida de plásticos sintéticos y las implicancias éticas y ambientales de las nanotecnologías.'
    ]],
    ['OA 07', [
      'Integran conceptos de química, biología, física e ingeniería de materiales al analizar innovaciones tecnológicas de uso médico e industrial.',
      'Formulan propuestas colaborativas frente a desafíos locales de gestión de residuos poliméricos o materiales sustentables.',
      'Comunican con lenguaje técnico riguroso los alcances interdisciplinarios de investigaciones químicas contemporáneas.'
    ]]
  ]],
  [3, 'Unidad 3: Reacciones químicas: espontaneidad y cinética', [
    ['OA 03', [
      'Calculan e interpretan variaciones de entalpía, entropía y energía libre de Gibbs para predecir la espontaneidad de reacciones químicas y biológicas.',
      'Determinan experimental y gráficamente el efecto de concentración, temperatura y catalizadores sobre la velocidad y energía de activación de una reacción.',
      'Argumentan cómo el acoplamiento termodinámico y la catálisis enzimática o industrial regulan sistemas naturales y procesos productivos.'
    ]]
  ]],
  [4, 'Unidad 4: Química para la sustentabilidad', [
    ['OA 04', [
      'Explican desplazamientos del equilibrio químico carbonato-bicarbonato y el proceso de acidificación oceánica por aumento de CO2 atmosférico.',
      'Analizan alteraciones en los ciclos biogeoquímicos del carbono, nitrógeno y fósforo inducidas por el calentamiento global y emisiones antrópicas.',
      'Evalúan consecuencias químicas del cambio climático sobre disponibilidad hídrica, fertilidad de suelos y seguridad alimentaria.'
    ]],
    ['OA 06', [
      'Evalúan tecnologías basadas en los doce principios de la Química Verde, captura de carbono, hidrógeno verde y biorremediación.',
      'Diseñan proyectos experimentales o prototipos locales orientados a mitigar impactos químicos ambientales o restaurar aguas y suelos.',
      'Argumentan la viabilidad técnica, social y ambiental de soluciones químicas sostenibles frente a la crisis climática.'
    ]]
  ]]
]);

// =========================================================================
// 5. BIOLOGÍA CELULAR Y MOLECULAR (7 OAs oficiales — CN-BCMO-3y4)
// =========================================================================
registrarElectivo3y4('BIOLOGÍA CELULAR Y MOLECULAR', {
  'OA 01': {
    eje: 'Biología Celular y Molecular',
    categoria: 'Complementario',
    descripcion: 'Investigar el desarrollo del conocimiento de biología celular y molecular a lo largo de la historia y su relación con diversas disciplinas como la química, la física y la matemática, entre otras.'
  },
  'OA 02': {
    eje: 'Biología Celular y Molecular',
    categoria: 'Basal',
    descripcion: 'Explicar la estructura y organización de la célula, basada en biomoléculas, membranas y organelos, su reproducción, mantención y recambio, en procesos de metabolismo, motilidad y comunicación, como fundamento de la continuidad y evolución del fenómeno de la vida.'
  },
  'OA 03': {
    eje: 'Genética Molecular',
    categoria: 'Basal',
    descripcion: 'Analizar críticamente el significado biológico del dogma central de la biología molecular en relación con el flujo de la información genética en células desde el ADN al ARN y a las proteínas.'
  },
  'OA 04': {
    eje: 'Genética Molecular',
    categoria: 'Basal',
    descripcion: 'Describir, sobre la base de evidencia, los mecanismos de regulación génica y explicar su relación con los procesos de diferenciación y proliferación celular en respuesta a estímulos ambientales, el envejecimiento y las enfermedades como el cáncer.'
  },
  'OA 05': {
    eje: 'Bioquímica y Proteínas',
    categoria: 'Basal',
    descripcion: 'Explicar las relaciones entre estructuras y funciones de proteínas en procesos como la actividad enzimática, flujo de iones a través de membranas y cambios conformacionales en procesos de motilidad celular y contracción muscular.'
  },
  'OA 06': {
    eje: 'Biotecnología y Sociedad',
    categoria: 'Complementario',
    descripcion: 'Analizar el desarrollo del conocimiento de biología celular y molecular en Chile y el mundo, considerando diversas líneas de investigación y la relación entre ciencia, tecnología y sociedad.'
  },
  'OA 07': {
    eje: 'Biotecnología y Sociedad',
    categoria: 'Basal',
    descripcion: 'Analizar aplicaciones biotecnológicas en diversas áreas, como tratamientos para el cáncer, preservación y uso de células madre, y producción de organismos transgénicos, entre otros, y evaluar sus implicancias éticas, sociales y legales.'
  }
}, [
  [1, 'Unidad 1: Comprendiendo la estructura y función de la célula', [
    ['OA 01', [
      'Construyen hitos históricos de la teoría celular y la biología molecular destacando el aporte instrumental de la óptica, la física y la bioquímica.',
      'Explican cómo técnicas interdisciplinarias (microscopía electrónica, cristalografía de rayos X y bioinformática) transformaron el estudio celular.',
      'Evalúan el carácter colaborativo y dinámico de las ciencias moleculares a partir de investigaciones clásicas y contemporáneas.'
    ]],
    ['OA 02', [
      'Relacionan la composición supramolecular de biomembranas y organelos con el transporte, la compartimentalización metabólica y la señalización celular.',
      'Modelan procesos de recambio celular, autofagia, apoptosis, motilidad del citoesqueleto y comunicación intercelular en tejidos eucariontes.',
      'Explican la continuidad evolutiva de la vida comparando organización metabólica y estructural entre células procariontes y eucariontes.'
    ]]
  ]],
  [2, 'Unidad 2: Estudiando la versatilidad de las proteínas', [
    ['OA 05', [
      'Relacionan los niveles estructurales (primario a cuaternario) de las proteínas con su especificidad funcional y desnaturalización por pH o temperatura.',
      'Analizan experimental y gráficamente la cinética enzimática evaluando el efecto de concentración de sustrato, cofactores e inhibidores.',
      'Explican mediante modelos moleculares el funcionamiento de canales iónicos en el potencial de membrana y la interacción actina-miosina en la contracción muscular.'
    ]]
  ]],
  [3, 'Unidad 3: Analizando la relación entre expresión y regulación génica', [
    ['OA 03', [
      'Explican molecularmente las etapas de replicación del ADN, transcripción, maduración del ARNm y traducción ribosómica del código genético.',
      'Analizan críticamente alcances y excepciones al dogma central de la biología molecular (retrotranscripción viral, priones y ARN no codificantes).',
      'Predicen el efecto molecular y fenotípico de mutaciones puntuales o de corrimiento del marco de lectura sobre la secuencia polipeptídica.'
    ]],
    ['OA 04', [
      'Describen mecanismos transcripcionales y epigenéticos (metilación del ADN, acetilación de histonas y factores de transcripción) que regulan la expresión génica.',
      'Explican cómo la expresión diferencial de un mismo genoma origina tipos celulares especializados durante el desarrollo embrionario.',
      'Relacionan alteraciones en protooncogenes, genes supresores de tumores y telómeros con el envejecimiento celular y la carcinogénesis.'
    ]]
  ]],
  [4, 'Unidad 4: Analizando aplicaciones en biología celular y molecular', [
    ['OA 06', [
      'Investigan líneas de vanguardia desarrolladas por centros científicos chilenos e internacionales en biomedicina, genómica y biotecnología.',
      'Analizan el vínculo entre políticas de financiamiento científico, transferencia tecnológica y solución de problemáticas sanitarias o productivas del país.',
      'Comunican mediante artículos o pósteres científicos el aporte de investigadores nacionales al conocimiento celular y molecular.'
    ]],
    ['OA 07', [
      'Explican fundamentos moleculares de terapias dirigidas contra el cáncer, inmunoterapia, edición génica CRISPR-Cas9, PCR y cultivo de células madre.',
      'Contrastan beneficios productivos, sanitarios y ambientales del uso de organismos genéticamente modificados frente a sus riesgos potenciales.',
      'Argumentan posturas bioéticas fundamentadas ante dilemas legales y sociales de la manipulación genética, clonación y patentes biotecnológicas.'
    ]]
  ]]
]);

// =========================================================================
// 6. BIOLOGÍA DE LOS ECOSISTEMAS (5 OAC + 9 OAH oficiales — CN-BECO-3y4)
// =========================================================================
registrarElectivo3y4('BIOLOGIA DE LOS ECOSISTEMAS', {
  'OA 01': {
    eje: 'Biodiversidad y Evolución',
    categoria: 'Basal',
    descripcion: 'Explicar el estado de la biodiversidad actual a partir de teorías y evidencias científicas sobre el origen de la vida, la evolución y la intervención humana.'
  },
  'OA 02': {
    eje: 'Sistemas Naturales y Servicios Ecosistémicos',
    categoria: 'Basal',
    descripcion: 'Comprender la relación entre la biodiversidad, el funcionamiento de los sistemas naturales y la provisión de servicios que estos brindan al bienestar de las personas y la sociedad, considerando aspectos de bioenergética, dinámica de poblaciones y flujos de materia y energía como factores explicativos subyacentes.'
  },
  'OA 03': {
    eje: 'Cambio Climático y Resiliencia Ecosistémica',
    categoria: 'Basal',
    descripcion: 'Explicar los efectos del cambio climático sobre la biodiversidad, la productividad biológica y la resiliencia de los ecosistemas, así como sus consecuencias sobre los recursos naturales, las personas y el desarrollo sostenible.'
  },
  'OA 04': {
    eje: 'Ciencia, Tecnología y Mitigación',
    categoria: 'Basal',
    descripcion: 'Investigar y comunicar cómo la sociedad, mediante la ciencia y la tecnología, puede prevenir, mitigar o reparar los efectos del cambio climático sobre los componentes y procesos biológicos de los sistemas naturales.'
  },
  'OA 05': {
    eje: 'Integración Científica Socioambiental',
    categoria: 'Complementario',
    descripcion: 'Valorar la importancia de la integración de los conocimientos de la biología con otras ciencias para el análisis y la propuesta de soluciones a problemas actuales presentes en sistemas naturales, considerando las implicancias éticas, sociales y ambientales.'
  },
  'OA a': {
    eje: 'Planificar y conducir una investigación',
    categoria: 'Basal',
    descripcion: 'Formular preguntas y problemas sobre tópicos científicos de interés, a partir de la observación de fenómenos y/o la exploración de diversas fuentes.'
  },
  'OA b': {
    eje: 'Planificar y conducir una investigación',
    categoria: 'Basal',
    descripcion: 'Planificar y desarrollar investigaciones que permitan recoger evidencias y contrastar hipótesis, con apoyo de herramientas tecnológicas y matemáticas.'
  },
  'OA c': {
    eje: 'Analizar e interpretar datos',
    categoria: 'Basal',
    descripcion: 'Describir patrones, tendencias y relaciones entre datos, información y variables.'
  },
  'OA d': {
    eje: 'Analizar e interpretar datos',
    categoria: 'Basal',
    descripcion: 'Analizar las relaciones entre las partes de un sistema en fenómenos y problemas de interés, a partir de tablas, gráficos, diagramas y modelos.'
  },
  'OA e': {
    eje: 'Construir explicaciones y diseñar soluciones',
    categoria: 'Basal',
    descripcion: 'Construir, usar y comunicar argumentos científicos.'
  },
  'OA f': {
    eje: 'Construir explicaciones y diseñar soluciones',
    categoria: 'Basal',
    descripcion: 'Desarrollar y usar modelos basados en evidencia, para predecir y explicar mecanismos y fenómenos naturales.'
  },
  'OA g': {
    eje: 'Construir explicaciones y diseñar soluciones',
    categoria: 'Basal',
    descripcion: 'Diseñar proyectos para encontrar soluciones a problemas, usando la imaginación y la creatividad.'
  },
  'OA h': {
    eje: 'Evaluar',
    categoria: 'Basal',
    descripcion: 'Evaluar la validez de información proveniente de diversas fuentes, distinguiendo entre evidencia científica e interpretación, y analizar sus alcances y limitaciones.'
  },
  'OA i': {
    eje: 'Evaluar',
    categoria: 'Basal',
    descripcion: 'Analizar críticamente implicancias sociales, económicas, éticas y ambientales de problemas relacionados con controversias públicas que involucran ciencia y tecnología.'
  }
}, [
  [1, 'Unidad 1: Analizando el estado actual de la biodiversidad', [
    ['OA 01', [
      'Formulan preguntas sobre el origen de la vida y la evolución de organismos.',
      'Describen teorías y evidencias que explican el origen de la vida y la evolución de organismos.',
      'Analizan las relaciones entre las condiciones ambientales y los procesos de especiación y extinción.',
      'Explican la importancia de la biodiversidad para el sostenimiento de la vida en el planeta.',
      'Analizan evidencias sobre el estado actual de la biodiversidad a escala local y global.'
    ]],
    ['OA a', [
      'Formulan preguntas y problemas científicos sobre el origen de la vida, la evolución y la conservación de la biodiversidad.'
    ]],
    ['OA d', [
      'Analizan relaciones entre condiciones ambientales, niveles de biodiversidad y procesos de especiación o extinción a partir de tablas, gráficos y diagramas.'
    ]],
    ['OA e', [
      'Construyen y comunican argumentos científicos sobre la importancia de la biodiversidad para el sostenimiento de la vida.'
    ]],
    ['OA f', [
      'Comparan, mediante el uso de modelos basados en evidencia, la biodiversidad pasada y presente.'
    ]],
    ['OA i', [
      'Analizan críticamente implicancias sociales, económicas, éticas y ambientales de las acciones humanas en los ecosistemas, considerando datos de extinción de especies.'
    ]]
  ]],
  [2, 'Unidad 2: Analizando la relación entre los servicios ecosistémicos y la sociedad', [
    ['OA 02', [
      'Describen relaciones entre la bioenergética celular de organismos fotosintéticos y los beneficios que estos brindan a la comunidad.',
      'Representan con modelos los flujos y transformaciones de la energía y la materia en los ecosistemas, considerando la bioenergética celular y los ciclos biogeoquímicos.',
      'Analizan relaciones entre las variaciones en el crecimiento de las poblaciones en el tiempo y factores de cambio que influyen en ellas.',
      'Argumentan cómo los ecosistemas brindan bienestar a las personas mediante servicios de provisión, regulación, culturales y de soporte.'
    ]],
    ['OA b', [
      'Planifican y desarrollan investigaciones experimentales con transformaciones energéticas a nivel celular y productividad primaria.'
    ]],
    ['OA c', [
      'Describen patrones, tendencias y relaciones entre variables en curvas de crecimiento poblacional y tasas fotosintéticas.'
    ]],
    ['OA d', [
      'Analizan relaciones sistémicas entre tramas tróficas, ciclos biogeoquímicos y dinámica de poblaciones mediante tablas y gráficos.'
    ]],
    ['OA e', [
      'Argumentan científicamente cómo la integridad de los ecosistemas de Chile sustenta servicios ecosistémicos esenciales para el bienestar social.'
    ]],
    ['OA f', [
      'Desarrollan y usan modelos (pirámides ecológicas, mesocosmos) para explicar flujos de materia y energía en sistemas naturales.'
    ]]
  ]],
  [3, 'Unidad 3: Investigando evidencias del cambio climático para generar conciencia ambiental', [
    ['OA 03', [
      'Explican el cambio climático a partir de modelos, analizando relaciones entre cambios globales, contaminación, efecto invernadero y actividad humana.',
      'Describen los principales efectos del cambio climático en la atmósfera, la litósfera y la hidrósfera.',
      'Explican cómo la diversidad biológica aporta resiliencia a los ecosistemas ante cambios ambientales a diferentes escalas.',
      'Analizan efectos del cambio climático en la productividad biológica de especies y las políticas para el desarrollo sostenible.'
    ]],
    ['OA 04', [
      'Investigan cómo la ciencia y la tecnología se inspiran en la naturaleza para crear soluciones innovadoras a efectos del cambio climático.',
      'Diseñan y comunican soluciones en contextos locales para la prevención, mitigación y adaptación frente a los efectos del cambio climático.'
    ]],
    ['OA c', [
      'Describen patrones y tendencias en series temporales de temperatura, gases de efecto invernadero y huella de carbono.'
    ]],
    ['OA d', [
      'Analizan interacciones entre biosfera, atmósfera e hidrósfera frente al forzamiento climático a partir de gráficos y proyecciones.'
    ]],
    ['OA f', [
      'Utilizan simulaciones y modelos climáticos basados en evidencia para explicar y proyectar efectos del cambio climático.'
    ]],
    ['OA g', [
      'Diseñan proyectos creativos de biomímesis, ecodiseño o reducción de huella de carbono para mitigar impactos climáticos locales.'
    ]],
    ['OA h', [
      'Investigan el fenómeno del cambio climático evaluando la validez de información de diversas fuentes y distinguiendo evidencia científica de interpretación.'
    ]],
    ['OA i', [
      'Analizan críticamente las implicancias éticas, económicas, sociales y ambientales de la actividad científica y tecnológica frente al cambio climático.'
    ]]
  ]],
  [4, 'Unidad 4: Integrando la biología con otras ciencias para dar solución a problemas', [
    ['OA 05', [
      'Investigan problemas socioambientales que afecten a los ecosistemas y la biodiversidad, y posibles soluciones para su mitigación.',
      'Relacionan diversos conceptos, principios y modelos de las ciencias biológicas para explicar la dinámica sistémica del medio ambiente.',
      'Describen problemas y controversias públicas relacionadas con los sistemas naturales considerando perspectivas desde diversas disciplinas.'
    ]],
    ['OA a', [
      'Formulan preguntas sobre problemas actuales presentes en sistemas naturales a partir de la observación de fenómenos locales y regionales.'
    ]],
    ['OA b', [
      'Planifican y desarrollan investigaciones interdisciplinarias que permiten recoger evidencias y contrastar hipótesis socioambientales.'
    ]],
    ['OA d', [
      'Analizan relaciones sistémicas en problemáticas ambientales integrando datos biológicos, químicos, físicos y geográficos.'
    ]],
    ['OA e', [
      'Argumentan la importancia de integrar conocimientos de las ciencias biológicas con otras ciencias para comprender y abordar problemas socioambientales.'
    ]],
    ['OA f', [
      'Usan modelos basados en evidencia para explicar dinámicas sistémicas del medio ambiente y evaluar propuestas de intervención.'
    ]],
    ['OA g', [
      'Diseñan proyectos colaborativos para encontrar soluciones a problemas ambientales que afectan a los sistemas naturales, la sociedad y las personas.'
    ]],
    ['OA i', [
      'Analizan críticamente posibles soluciones a problemas asociados a sistemas naturales considerando implicancias éticas, económicas, sociales y ambientales.'
    ]]
  ]]
]);

module.exports = {
  DIFERENCIADOS_MAT_CIEN
};
