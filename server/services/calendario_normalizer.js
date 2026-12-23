const CURSOS_CANONICOS = [
    'KINDER A', 'KINDER B',
    '1° BASICO A', '1° BASICO B',
    '2° BASICO A', '2° BASICO B',
    '3° BASICO A', '3° BASICO B',
    '4° BASICO A', '4° BASICO B',
    '5° BASICO A', '5° BASICO B',
    '6° BASICO A', '6° BASICO B',
    '7° BASICO A', '7° BASICO B',
    '8° BASICO A', '8° BASICO B',
    'I° MEDIO A', 'I° MEDIO B',
    'II° MEDIO A', 'II° MEDIO B',
    'III° MEDIO A', 'III° MEDIO B',
    'IV° MEDIO A', 'IV° MEDIO B'
];

const FAMILIAS_SEMANTICAS = {
    evaluacion: {
        familia: 'evaluacion',
        etiquetaFamilia: 'Evaluaciones y Plazos',
        etiquetaCorta: 'Evaluaciones',
        color: '#dc2626',
        bgColor: '#fef2f2',
        textColor: '#991b1b',
        borderColor: '#fecaca',
        iconoDefault: 'bi-pencil-square'
    },
    pedagogico: {
        familia: 'pedagogico',
        etiquetaFamilia: 'Hitos Pedagógicos',
        etiquetaCorta: 'Pedagógicos',
        color: '#2563eb',
        bgColor: '#eff6ff',
        textColor: '#1e40af',
        borderColor: '#bfdbfe',
        iconoDefault: 'bi-mortarboard-fill'
    },
    actividad: {
        familia: 'actividad',
        etiquetaFamilia: 'Actividades y Comunidad',
        etiquetaCorta: 'Actividades',
        color: '#16a34a',
        bgColor: '#f0fdf4',
        textColor: '#166534',
        borderColor: '#bbf7d0',
        iconoDefault: 'bi-compass-fill'
    },
    feriado: {
        familia: 'feriado',
        etiquetaFamilia: 'Feriados y Sin Clases',
        etiquetaCorta: 'Feriados',
        color: '#64748b',
        bgColor: '#f1f5f9',
        textColor: '#334155',
        borderColor: '#cbd5e1',
        iconoDefault: 'bi-calendar-x-fill'
    }
};

const SIGLAS_VALIDAS = new Set([
    'SIMCE', 'PAES', 'DIA', 'PIE', 'SAE', 'CCG', 'DPD', 'STEM', 'CEAL', 'FONDECYT',
    'UTP', 'PET', 'ETE', 'PFC', 'TIC', 'ABP', 'OA', 'OAT', 'DUA', 'MINEDUC', 'PDF',
    'I', 'II', 'III', 'IV', 'I°', 'II°', 'III°', 'IV°', 'U1', 'U2', 'U3', 'U4'
]);

const ARABIC_TO_ROMAN_MEDIO = { '1': 'I°', '2': 'II°', '3': 'III°', '4': 'IV°' };
const ORDEN_NIVELES = [
    'KINDER',
    '1° BASICO', '2° BASICO', '3° BASICO', '4° BASICO',
    '5° BASICO', '6° BASICO', '7° BASICO', '8° BASICO',
    'I° MEDIO', 'II° MEDIO', 'III° MEDIO', 'IV° MEDIO'
];

function stripAccents(str) {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function normalizarToken(str) {
    return stripAccents(str).toUpperCase().replace(/[ºª]/g, '°').replace(/\s+/g, ' ').trim();
}

function obtenerCicloDeCurso(curso) {
    const c = normalizarToken(curso);
    if (c.includes('KINDER') || c.includes('PRE')) return 'Ciclo Inicial';
    if (c.includes('MEDIO')) return 'Enseñanza Media';
    const m = c.match(/^(\d)/);
    if (m) {
        const n = parseInt(m[1], 10);
        if (n >= 1 && n <= 4) return 'Primer Ciclo';
        if (n >= 5 && n <= 8) return 'Segundo Ciclo';
    }
    return 'General';
}

function ordenarCursos(lista) {
    const rank = (curso) => {
        const c = normalizarToken(curso);
        const idx = CURSOS_CANONICOS.indexOf(c);
        if (idx !== -1) return idx;
        if (c.includes('KINDER')) return 0;
        if (c.includes('1° BAS')) return 2;
        if (c.includes('2° BAS')) return 4;
        if (c.includes('3° BAS')) return 6;
        if (c.includes('4° BAS')) return 8;
        if (c.includes('5° BAS')) return 10;
        if (c.includes('6° BAS')) return 12;
        if (c.includes('7° BAS')) return 14;
        if (c.includes('8° BAS')) return 16;
        if (/^I°\s*MED/.test(c)) return 18;
        if (/^II°\s*MED/.test(c)) return 20;
        if (/^III°\s*MED/.test(c)) return 22;
        if (/^IV°\s*MED/.test(c)) return 24;
        return 100;
    };
    return Array.from(new Set(lista)).sort((a, b) => {
        const diff = rank(a) - rank(b);
        return diff !== 0 ? diff : String(a).localeCompare(String(b), 'es');
    });
}

function formatearCursoHumano(curso) {
    const c = normalizarToken(curso);
    if (c.startsWith('KINDER')) return c.replace('KINDER', 'Kinder');
    if (c.includes('BASICO')) {
        return c.replace('BASICO', 'Básico');
    }
    if (c.includes('MEDIO')) {
        return c.replace('MEDIO', 'Medio');
    }
    return String(curso || '').trim();
}

function expandirNivel(nivelKey, cursosPool) {
    const normKey = normalizarToken(nivelKey);
    const matches = cursosPool.filter(c => {
        const cn = normalizarToken(c);
        return cn === normKey || cn.startsWith(normKey + ' ');
    });
    return matches.length > 0 ? matches : [`${normKey} A`, `${normKey} B`];
}

function clasificarFamiliaSemantica(categoria, titulo = '') {
    const catNorm = normalizarToken(categoria);
    const titNorm = stripAccents(titulo).toLowerCase();

    const esPlazoFatal = /\b(cierre|semestre cerrado|plazo|entrega de notas|publicacion resultados|cierre actas|declaracion repitencia)\b/i.test(titNorm);
    const esFeriadoTexto = /\b(feriado|sin clases|suspension de clases|interferiado|dia administrativo|receso invierno|fiestas patrias|glorias navales|viernes santo)\b/i.test(titNorm);

    let familiaKey = 'pedagogico';
    let icono = 'bi-mortarboard-fill';

    if (catNorm === 'FERIADO' || (esFeriadoTexto && catNorm !== 'ACTO')) {
        familiaKey = 'feriado';
        icono = 'bi-calendar-x-fill';
    } else if (
        catNorm.includes('EVAL') ||
        catNorm.includes('SIMCE') ||
        catNorm.includes('PAES') ||
        catNorm.includes('PRUEBA') ||
        catNorm.includes('PLAZO')
    ) {
        familiaKey = 'evaluacion';
        icono = esPlazoFatal ? 'bi-alarm-fill' : 'bi-pencil-square';
    } else if (esPlazoFatal && (catNorm === 'HITO' || catNorm.includes('COORDINACION'))) {
        familiaKey = 'evaluacion';
        icono = 'bi-alarm-fill';
    } else if (
        catNorm === 'ACTIVIDAD' ||
        catNorm === 'ACTO' ||
        catNorm === 'EXTENSION' ||
        catNorm.includes('APODERADO') ||
        catNorm.includes('CONVIVENCIA')
    ) {
        familiaKey = 'actividad';
        if (catNorm.includes('APODERADO')) {
            icono = 'bi-person-hearts';
        } else if (catNorm === 'ACTO' || /\b(aniversario|ceremonia|acto|dia del|despedida)\b/i.test(titNorm)) {
            icono = 'bi-stars';
        } else {
            icono = 'bi-compass-fill';
        }
    } else {
        familiaKey = 'pedagogico';
        if (catNorm.includes('CONSEJO') || /\b(consejo|reunion|taller)\b/i.test(titNorm)) {
            icono = 'bi-people-fill';
        } else if (catNorm.includes('RECUPERACION')) {
            icono = 'bi-arrow-repeat';
        } else {
            icono = 'bi-mortarboard-fill';
        }
    }

    const meta = FAMILIAS_SEMANTICAS[familiaKey];
    const esVentanaAdmEval = /\b(inicio\s+ev|inicio\s+evaluaciones|retroalimentacion|cierre\s+proceso|cierre\s+ev|cierre\s+monitoreo)\b/i.test(titNorm);
    const esCategoriaEvalReal =
        catNorm === 'EVALUACION INSTITUCIONAL' ||
        catNorm === 'EVALUACION DIA' ||
        catNorm === 'ENSAYOS SIMCE' ||
        catNorm === 'ENSAYOS PAES' ||
        catNorm === 'EVALUACION';
    const esEvaluacionConTope = esCategoriaEvalReal && !esVentanaAdmEval && !esPlazoFatal;

    return {
        familia: meta.familia,
        etiquetaFamilia: meta.etiquetaFamilia,
        etiquetaCorta: meta.etiquetaCorta,
        color: meta.color,
        bgColor: meta.bgColor,
        textColor: meta.textColor,
        borderColor: meta.borderColor,
        icono,
        esPlazoFatal,
        esEvaluacionConTope
    };
}

function detectarAsignaturas(titulo) {
    const t = stripAccents(titulo).toLowerCase();
    const out = [];
    if (/\b(ingles|english|spelling)\b/i.test(t)) out.push('INGLES');
    if (/\b(matematica|matematicas)\b/i.test(t)) out.push('MATEMATICA');
    if (/\b(lenguaje|lectura|dominio lect|lector)\b/i.test(t)) out.push('LENGUAJE');
    if (/\b(ciencias|stem|biologia|fisica|quimica)\b/i.test(t)) out.push('CIENCIAS');
    if (/\b(historia|ciudadan)\b/i.test(t)) out.push('HISTORIA');
    if (/\b(musica)\b/i.test(t)) out.push('MUSICA');
    return out;
}

function normalizarListaCursos(raw, pool) {
    if (!raw) return [];
    const tokens = String(raw).split(/[,;|]+/).map(s => normalizarToken(s)).filter(Boolean);
    const found = new Set();
    const poolNorm = new Map(pool.map(c => [normalizarToken(c), c]));

    for (const tok of tokens) {
        if (tok === 'TODOS' || tok === 'NINGUNO') continue;
        if (poolNorm.has(tok)) {
            found.add(poolNorm.get(tok));
            continue;
        }
        // Check Arabic -> Roman Medio conversion
        const mMedio = tok.match(/^([1-4])[°]?\s*(?:TO|RO|DO|MO)?\s*MEDIOS?\s*([AB])?$/);
        if (mMedio) {
            const rom = ARABIC_TO_ROMAN_MEDIO[mMedio[1]];
            if (mMedio[2]) found.add(`${rom} MEDIO ${mMedio[2]}`);
            else expandirNivel(`${rom} MEDIO`, pool).forEach(c => found.add(c));
            continue;
        }
        const mBas = tok.match(/^([1-8])[°]?\s*BASIC[OA]S?\s*([AB])?$/);
        if (mBas) {
            if (mBas[2]) found.add(`${mBas[1]}° BASICO ${mBas[2]}`);
            else expandirNivel(`${mBas[1]}° BASICO`, pool).forEach(c => found.add(c));
            continue;
        }
        const mKin = tok.match(/^KINDER\s*([AB])?$/);
        if (mKin) {
            if (mKin[1]) found.add(`KINDER ${mKin[1]}`);
            else expandirNivel('KINDER', pool).forEach(c => found.add(c));
            continue;
        }
        // Preserve unrecognized custom value cleanly
        found.add(tok);
    }
    return ordenarCursos(Array.from(found));
}

function generarCursoBadge(cursos, esGeneral) {
    if (esGeneral || !cursos || cursos.length === 0) return 'General';
    const sorted = ordenarCursos(cursos);
    if (sorted.length === 1) return formatearCursoHumano(sorted[0]);

    const set = new Set(sorted.map(normalizarToken));
    const hasAll = (arr) => arr.every(x => set.has(x));

    // Exact common ranges / cycles
    const k = ['KINDER A', 'KINDER B'];
    const p1 = ['1° BASICO A', '1° BASICO B', '2° BASICO A', '2° BASICO B', '3° BASICO A', '3° BASICO B', '4° BASICO A', '4° BASICO B'];
    const p2 = ['5° BASICO A', '5° BASICO B', '6° BASICO A', '6° BASICO B', '7° BASICO A', '7° BASICO B', '8° BASICO A', '8° BASICO B'];
    const r36 = ['3° BASICO A', '3° BASICO B', '4° BASICO A', '4° BASICO B', '5° BASICO A', '5° BASICO B', '6° BASICO A', '6° BASICO B'];
    const r72m = ['7° BASICO A', '7° BASICO B', '8° BASICO A', '8° BASICO B', 'I° MEDIO A', 'I° MEDIO B', 'II° MEDIO A', 'II° MEDIO B'];
    const r34m = ['III° MEDIO A', 'III° MEDIO B', 'IV° MEDIO A', 'IV° MEDIO B'];
    const med = ['I° MEDIO A', 'I° MEDIO B', 'II° MEDIO A', 'II° MEDIO B', 'III° MEDIO A', 'III° MEDIO B', 'IV° MEDIO A', 'IV° MEDIO B'];

    if (set.size === 2 && hasAll(k)) return 'Ciclo Inicial';
    if (set.size === p1.length && hasAll(p1)) return '1° a 4° Básico';
    if (set.size === p2.length && hasAll(p2)) return '5° a 8° Básico';
    if (set.size === r36.length && hasAll(r36)) return '3° a 6° Básico';
    if (set.size === r72m.length && hasAll(r72m)) return '7° Bás. a II° Medio';
    if (set.size === r34m.length && hasAll(r34m)) return 'III° y IV° Medio';
    if (set.size === med.length && hasAll(med)) return 'Ens. Media';

    // Single grade (both A & B)
    if (set.size === 2) {
        const a = normalizarToken(sorted[0]);
        const b = normalizarToken(sorted[1]);
        const baseA = a.replace(/\s+[AB]$/, '');
        const baseB = b.replace(/\s+[AB]$/, '');
        if (baseA === baseB && / [AB]$/.test(a) && / [AB]$/.test(b)) {
            return formatearCursoHumano(baseA);
        }
        return `${formatearCursoHumano(sorted[0])} · ${formatearCursoHumano(sorted[1])}`;
    }

    // Check if it's a mix of exact full grades
    if (set.size === p1.length + med.length && hasAll(p1) && hasAll(med)) {
        return '1°–4° Bás. y Media';
    }

    return `${sorted.length} cursos`;
}

function inferirAlcanceEvento(titulo, categoria, cursosRaw, cursosDisponibles = CURSOS_CANONICOS) {
    const pool = (Array.isArray(cursosDisponibles) && cursosDisponibles.length > 0)
        ? cursosDisponibles
        : CURSOS_CANONICOS;

    const asignaturasDetectadas = detectarAsignaturas(titulo);
    const rawTrim = normalizarToken(cursosRaw || '');

    if (rawTrim && rawTrim !== 'TODOS' && rawTrim !== 'NINGUNO') {
        const explicit = normalizarListaCursos(rawTrim, pool);
        if (explicit.length > 0) {
            const ciclos = Array.from(new Set(explicit.map(obtenerCicloDeCurso)));
            const esGeneral = explicit.length >= pool.length && pool.length >= 20;
            return {
                cursos: explicit,
                listaCursosHumanos: explicit.map(formatearCursoHumano),
                esGeneral,
                cursoBadge: generarCursoBadge(explicit, esGeneral),
                ciclos,
                asignaturasDetectadas,
                inferidoDesdeTexto: false
            };
        }
    }

    // Infer from title when cursosRaw is TODOS or empty
    const normTit = normalizarToken(titulo);
    const encontrados = new Set();

    const addNivel = (nivel) => {
        expandirNivel(nivel, pool).forEach(c => encontrados.add(c));
    };

    const addRango = (inicioIdx, finIdx) => {
        if (inicioIdx < 0 || finIdx < 0 || inicioIdx > finIdx) return;
        for (let i = inicioIdx; i <= finIdx; i++) {
            addNivel(ORDEN_NIVELES[i]);
        }
    };

    // 1. Ranges first (e.g., "1°-4° Básico", "3°-6° Básico", "7°-2° Medio", "3°-4° medio")
    if (/\b1\s*°?\s*(?:[-–a]|al)\s*4\s*°?\s*BASIC/i.test(normTit)) addRango(1, 4);
    if (/\b3\s*°?\s*(?:[-–a]|al)\s*6\s*°?\s*BASIC/i.test(normTit)) addRango(3, 6);
    if (/\b5\s*°?\s*(?:[-–a]|al)\s*8\s*°?\s*BASIC/i.test(normTit)) addRango(5, 8);
    if (/\b7\s*°?\s*(?:[-–a]|al)\s*(?:2\s*°?|II\s*°?)\s*MEDI/i.test(normTit)) addRango(7, 10);
    if (/\b(?:3\s*°?|III\s*°?)\s*(?:[-–a]|al)\s*(?:4\s*°?|IV\s*°?)\s*MEDI/i.test(normTit)) addRango(11, 12);
    if (/\b(?:1\s*°?|I\s*°?)\s*(?:[-–a]|al)\s*(?:4\s*°?|IV\s*°?)\s*MEDI/i.test(normTit)) addRango(9, 12);

    // 2. Specific courses with letter (e.g., "5° BASICO B", "II° MEDIO A", "KINDER A")
    const reBasico = /\b([1-8])\s*°?\s*BASIC[OA]S?\s+([AB])\b/g;
    let m;
    while ((m = reBasico.exec(normTit)) !== null) {
        encontrados.add(`${m[1]}° BASICO ${m[2]}`);
    }

    const reMedioRom = /\b(IV|III|II|I)\s*°?\s*MEDI[OA]S?\s+([AB])\b/g;
    while ((m = reMedioRom.exec(normTit)) !== null) {
        encontrados.add(`${m[1]}° MEDIO ${m[2]}`);
    }

    const reMedioNum = /\b([1-4])\s*°?\s*(?:TO|RO|DO|MO)?\s*MEDI[OA]S?\s+([AB])\b/g;
    while ((m = reMedioNum.exec(normTit)) !== null) {
        const rom = ARABIC_TO_ROMAN_MEDIO[m[1]];
        if (rom) encontrados.add(`${rom} MEDIO ${m[2]}`);
    }

    const reKinder = /\bKINDER\s+([AB])\b/g;
    while ((m = reKinder.exec(normTit)) !== null) {
        encontrados.add(`KINDER ${m[1]}`);
    }

    // 3. Whole grades without letter (only if no letter-specific match for that same grade)
    const reBasicoNivel = /\b([1-8])\s*°?\s*BASIC[OA]S?\b(?!\s+[AB]\b)/g;
    while ((m = reBasicoNivel.exec(normTit)) !== null) {
        const base = `${m[1]}° BASICO`;
        const alreadyHas = Array.from(encontrados).some(x => x.startsWith(base + ' '));
        const isPartOfRange = new RegExp(`[-–]\\s*${m[1]}\\s*°?\\s*BASIC`).test(normTit) ||
                              new RegExp(`\\b${m[1]}\\s*°?\\s*[-–]\\s*\\d+\\s*°?\\s*BASIC`).test(normTit);
        if (!alreadyHas && !isPartOfRange) addNivel(base);
    }

    const reMedioRomNivel = /\b(IV|III|II|I)\s*°?\s*MEDI[OA]S?\b(?!\s+[AB]\b)/g;
    while ((m = reMedioRomNivel.exec(normTit)) !== null) {
        const base = `${m[1]}° MEDIO`;
        const alreadyHas = Array.from(encontrados).some(x => x.startsWith(base + ' '));
        const isPartOfRange = new RegExp(`[-–]\\s*${m[1]}\\s*°?\\s*MEDI`).test(normTit);
        if (!alreadyHas && !isPartOfRange) addNivel(base);
    }

    const reMedioNumNivel = /\b([1-4])\s*(?:°|TO|RO|DO|MO)\s*MEDI[OA]S?\b(?!\s+[AB]\b)/g;
    while ((m = reMedioNumNivel.exec(normTit)) !== null) {
        const rom = ARABIC_TO_ROMAN_MEDIO[m[1]];
        if (!rom) continue;
        const base = `${rom} MEDIO`;
        const alreadyHas = Array.from(encontrados).some(x => x.startsWith(base + ' '));
        const isPartOfRange = new RegExp(`[-–]\\s*${m[1]}\\s*(?:°|TO|RO|DO|MO)\\s*MEDI`).test(normTit) ||
                              new RegExp(`\\b${m[1]}\\s*°?\\s*[-–]\\s*\\d+\\s*°?\\s*MEDI`).test(normTit);
        if (!alreadyHas && !isPartOfRange) addNivel(base);
    }

    // 4. Cycles mentioned in text
    if (/\bCICLO\s+INICIAL\b|\bKINDER\b(?!\s+[AB]\b)/i.test(normTit)) {
        const hasKinder = Array.from(encontrados).some(x => x.startsWith('KINDER '));
        if (!hasKinder) addNivel('KINDER');
    }
    if (/\bPRIMER\s+CICLO\b/i.test(normTit)) addRango(1, 4);
    if (/\bSEGUNDO\s+CICLO\b/i.test(normTit)) addRango(5, 8);
    if (/\bED\.?\s*MEDIA\b|\bENSENANZA\s+MEDIA\b/i.test(normTit)) addRango(9, 12);
    if (/\bCICLO\s+BASICA\b|\bCICLO\s+BASIC[OA]\b/i.test(normTit) && !/\bINTERM?E?DI[OA]\b/i.test(normTit)) {
        addRango(1, 8);
    } else if (/\bBASICA\s+INTERM?E?DI[OA]\b/i.test(normTit)) {
        addRango(5, 6);
    }

    const lista = ordenarCursos(Array.from(encontrados));
    const esGeneral = lista.length === 0 || (lista.length >= pool.length && pool.length >= 20);

    if (esGeneral) {
        return {
            cursos: [],
            listaCursosHumanos: ['Todo el colegio'],
            esGeneral: true,
            cursoBadge: 'General',
            ciclos: ['General'],
            asignaturasDetectadas,
            inferidoDesdeTexto: false
        };
    }

    return {
        cursos: lista,
        listaCursosHumanos: lista.map(formatearCursoHumano),
        esGeneral: false,
        cursoBadge: generarCursoBadge(lista, false),
        ciclos: Array.from(new Set(lista.map(obtenerCicloDeCurso))),
        asignaturasDetectadas,
        inferidoDesdeTexto: true
    };
}

function smartCapitalize(text) {
    return text.split(/(\s+)/).map(tok => {
        if (!tok.trim()) return tok;
        const cleanAlpha = tok.replace(/^["'¿¡(]+|["'.,;:!?)]+$/g, '');
        if (!cleanAlpha) return tok;
        if (SIGLAS_VALIDAS.has(cleanAlpha.toUpperCase())) return tok.toUpperCase();
        // Keep roman numerals with degree symbol
        if (/^(I|II|III|IV)[°º]$/i.test(cleanAlpha)) {
            return tok.replace(/[a-z]+/gi, s => s.toUpperCase()).replace('º', '°');
        }
        // Only lower words that are ALL CAPS and length >= 4
        if (cleanAlpha.length >= 4 && cleanAlpha === cleanAlpha.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(cleanAlpha)) {
            const lower = tok.toLowerCase();
            return lower;
        }
        return tok;
    }).join('');
}

function humanizarEvento(titulo, categoria, alcance = null, extras = {}) {
    const rawOriginal = String(titulo || '').replace(/\r\n/g, '\n').trim();
    const sem = clasificarFamiliaSemantica(categoria, rawOriginal);
    const alc = alcance || inferirAlcanceEvento(rawOriginal, categoria, extras.cursos || 'TODOS');

    let working = rawOriginal;
    let rangoDias = null;

    // 1. Extract [d1-d2] range tag
    const mRange = working.match(/^\[(\d+)-(\d+)\]\s*/);
    if (mRange) {
        rangoDias = { inicio: parseInt(mRange[1], 10), fin: parseInt(mRange[2], 10) };
        working = working.slice(mRange[0].length);
    }

    // 2. Extract embedded location / modality
    let ubicacionExtraida = '';
    const locPatterns = [
        { re: /\(\s*IMPRES[OA]\s+EN\s+SALA\s*\)/i, val: 'Impreso en sala' },
        { re: /\(\s*SALA\s+DE\s+COMPUTACI[OÓ]N\s*\)/i, val: 'Sala de Computación' },
        { re: /\(\s*LABORATORIO\s*\)/i, val: 'Laboratorio' },
        { re: /\(\s*AUDITORIO\s*\)/i, val: 'Auditorio' }
    ];
    for (const lp of locPatterns) {
        if (lp.re.test(working)) {
            if (!ubicacionExtraida) ubicacionExtraida = lp.val;
            working = working.replace(lp.re, ' ');
        }
    }
    if (!ubicacionExtraida && /\bLaboratorio\b/i.test(working)) {
        ubicacionExtraida = 'Laboratorio';
        working = working.replace(/\bLaboratorio\b/ig, ' ');
    }

    // 3. Extract embedded blocks info
    let bloquesExtraidos = '';
    const mBloq = working.match(/\bBloques?\s+(\d+(?:\s*(?:y|,|-|al)\s*\d+)*)\b/i);
    if (mBloq) {
        bloquesExtraidos = mBloq[1].replace(/\s+/g, ' ').trim();
        working = working.replace(mBloq[0], ' ');
    }

    // 4. Remove newlines/extra whitespace & fix common typos/abbreviations
    const textoSinSaltos = working.replace(/\n+/g, '. ').replace(/\s+/g, ' ').trim();
    let t = textoSinSaltos;

    // Internal codes like EV-INST-03-MAT
    const mCode = t.match(/^EV[-_]INST[-_]\d+[-_]?([A-Z]{2,5})?$/i);
    if (mCode) {
        const asigMap = { MAT: 'Matemática', LEN: 'Lenguaje', ING: 'Inglés', CIE: 'Ciencias', HIS: 'Historia', FIS: 'Física', QUI: 'Química', BIO: 'Biología' };
        const suf = mCode[1] && asigMap[mCode[1].toUpperCase()] ? `: ${asigMap[mCode[1].toUpperCase()]}` : '';
        t = `Evaluación Institucional${suf}`;
    }

    t = t
        .replace(/^Evaluaci[oó]n\s+Institucional\b/i, 'Evaluación Institucional')
        .replace(/^EV\s+INSTITUCIONAL\b/i, 'Evaluación Institucional')
        .replace(/^EVALUACI[OÓ]N\s+DIA\b/i, 'Diagnóstico DIA')
        .replace(/^Ensayos\s+(SIMCE|PAES)\b/i, (_, p1) => `Ensayo ${p1.toUpperCase()}`)
        .replace(/\bEnsayo\s+(\d+)\b/i, 'N°$1')
        .replace(/^Ev\.?\s+/i, 'Evaluación ')
        .replace(/\bI\.?\s*General\b/i, 'Inspectoría General')
        .replace(/\bP\.F\.C\.?:?\s*/i, 'Formación Ciudadana: ')
        .replace(/^C\.E\s+/i, 'Convivencia Escolar: ')
        .replace(/^Org\.?\s+/i, 'Organización ')
        .replace(/\bAjueste\b/ig, 'Ajuste')
        .replace(/\btënico\b/ig, 'Técnico')
        .replace(/\bintermdio\b/ig, 'intermedio')
        .replace(/^CONSEJO$/i, 'Consejo Técnico')
        .replace(/^FERIADO$/i, 'Feriado');

    // Remove redundant single course name from visible title when badge already shows it
    if (!alc.esGeneral && alc.cursos.length === 1) {
        t = t
            .replace(/\b[1-8]\s*[°º]?\s*B[AÁ]SICO\s+[AB]\b/gi, ' ')
            .replace(/\b(?:IV|III|II|I)\s*[°º]?\s*MEDIO\s+[AB]\b/gi, ' ')
            .replace(/\b[1-4]\s*[°º]?\s*MEDIO\s+[AB]\b/gi, ' ')
            .replace(/\bKINDER\s+[AB]\b/gi, ' ');
    }

    // Remove noisy quotes / double spaces / trailing punctuation
    t = t
        .replace(/^["“]+|["”]+$/g, '')
        .replace(/\(\s*([^)]*?):\s*\)/g, '($1)')
        .replace(/\s+/g, ' ')
        .replace(/\s+([.,;:])/g, '$1')
        .replace(/([:])\s*$/g, '')
        .replace(/:\s*\)/g, ')')
        .replace(/^[-–•·:]+\s*/, '')
        .replace(/\s*[-–•·]+$/, '')
        .replace(/\.$/, '')
        .trim();

    if (!t) {
        t = categoria ? String(categoria).trim() : rawOriginal;
    }

    t = smartCapitalize(t);
    // Capitalize first letter always
    if (t.length > 0) {
        t = t.charAt(0).toUpperCase() + t.slice(1);
    }

    // Shorten very long titles cleanly, preserving full text for the detail drawer
    let tituloLargoOriginal = '';
    if (t.length > 82) {
        tituloLargoOriginal = rawOriginal;
        const cutIdx = t.indexOf('. ');
        if (cutIdx > 22 && cutIdx <= 80) {
            t = t.slice(0, cutIdx).trim();
        } else {
            const sp = t.lastIndexOf(' ', 76);
            t = t.slice(0, sp > 25 ? sp : 76).trim() + '…';
        }
    }

    const ubicacionFinal = String(extras.ubicacion || '').trim() || ubicacionExtraida;
    const obsBase = String(extras.observaciones || '').trim();
    let observacionesEfectivas = obsBase;
    if (!observacionesEfectivas && (tituloLargoOriginal || rawOriginal.includes('\n'))) {
        observacionesEfectivas = rawOriginal.replace(/\n+/g, '\n').trim();
    }

    // Normalized base key for multi-course grouping on the same day
    const tituloBaseGrupo = t
        .replace(/\b(Lectura|Matem[aá]tica|Lenguaje|Ciencias|Historia|Ingl[eé]s)\b/i, '$1')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
    const claveAgrupacion = `${sem.familia}|${tituloBaseGrupo}`;

    return {
        tituloHumano: t,
        ubicacionExtraida,
        ubicacionFinal,
        bloquesExtraidos,
        rangoDias,
        observacionesEfectivas,
        claveAgrupacion
    };
}

function obtenerRangoSemanaIso(fechaIso) {
    const s = String(fechaIso || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    const [y, m, d] = s.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const day = dt.getUTCDay(); // 0=Sun, 1=Mon..6=Sat
    const diffToMon = day === 0 ? -6 : 1 - day;
    const mon = new Date(dt);
    mon.setUTCDate(dt.getUTCDate() + diffToMon);
    const fri = new Date(mon);
    fri.setUTCDate(mon.getUTCDate() + 4);
    const sun = new Date(mon);
    sun.setUTCDate(mon.getUTCDate() + 6);
    const fmt = (x) => `${x.getUTCFullYear()}-${String(x.getUTCMonth() + 1).padStart(2, '0')}-${String(x.getUTCDate()).padStart(2, '0')}`;
    return {
        inicio: fmt(mon),
        finViernes: fmt(fri),
        finDomingo: fmt(sun),
        claveSemana: fmt(mon)
    };
}

function expandirFechasEvento(fechaIso, titulo = '') {
    const s = String(fechaIso || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return [];
    const [y, m, d] = s.split('-').map(Number);

    const mRango = String(titulo || '').match(/^\s*\[(\d{1,2})-(\d{1,2})\]/);
    if (mRango) {
        const dIni = parseInt(mRango[1], 10);
        const dFin = parseInt(mRango[2], 10);
        const startDt = new Date(Date.UTC(y, m - 1, dIni));
        let endMonth = m - 1;
        let endYear = y;
        if (dFin < dIni) {
            // Cross-month range, e.g. [22-5] Receso Invierno -> Jun 22 to Jul 5
            endMonth = m;
            if (endMonth > 11) { endMonth = 0; endYear++; }
        }
        const endDt = new Date(Date.UTC(endYear, endMonth, dFin));
        const diffDays = Math.round((endDt - startDt) / 86400000);
        if (diffDays >= 0 && diffDays <= 45) {
            const out = [];
            for (let i = 0; i <= diffDays; i++) {
                const cur = new Date(startDt);
                cur.setUTCDate(startDt.getUTCDate() + i);
                out.push(`${cur.getUTCFullYear()}-${String(cur.getUTCMonth() + 1).padStart(2, '0')}-${String(cur.getUTCDate()).padStart(2, '0')}`);
            }
            if (out.length > 0) return out;
        }
    }
    return [s];
}

module.exports = {
    CURSOS_CANONICOS,
    FAMILIAS_SEMANTICAS,
    obtenerCicloDeCurso,
    ordenarCursos,
    formatearCursoHumano,
    clasificarFamiliaSemantica,
    inferirAlcanceEvento,
    humanizarEvento,
    obtenerRangoSemanaIso,
    expandirFechasEvento,
    normalizarToken,
    stripAccents
};
