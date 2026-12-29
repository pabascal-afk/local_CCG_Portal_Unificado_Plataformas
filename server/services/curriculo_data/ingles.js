/**
 * Catálogo Curricular Oficial MINEDUC — Idioma Extranjero: Inglés (1° Básico a IV° Medio)
 * - 1° a 4° Básico: Propuesta Curricular MINEDUC (14 OAs oficiales por nivel: OA 01 a OA 14)
 * - 5° a 8° Básico: Bases Curriculares Básica (16 OAs oficiales por nivel: OA 01 a OA 16)
 * - I° y II° Medio: Bases Curriculares Media (16 OAs oficiales por nivel: OA 01 a OA 16)
 * - III° y IV° Medio: Bases Curriculares FG Decreto 193/2019 (4 OAs oficiales por nivel: OA 01 a OA 04)
 */

const ingles1a4 = require('./ingles_1_4');
const ingles5a8 = require('./ingles_5_8');
const inglesMedia = require('./ingles_media');

module.exports = [
    ...ingles1a4,
    ...ingles5a8,
    ...inglesMedia
];
