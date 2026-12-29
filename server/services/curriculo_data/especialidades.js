/**
 * Catálogo Curricular Oficial MINEDUC — Especialidades y Formación Integral:
 * - Filosofía (III° y IV° Medio)
 * - Artes Visuales (1° Básico a II° Medio)
 * - Música (1° Básico a II° Medio)
 * - Educación Física y Salud (1° Básico a IV° Medio)
 * - Tecnología (1° Básico a II° Medio)
 * - Orientación (1° Básico a II° Medio)
 */

const artesMusicaFilosofia = require('./artes_musica_filosofia');
const educacionFisica = require('./educacion_fisica');
const tecnologia = require('./tecnologia');
const orientacion = require('./orientacion');

module.exports = [
    ...artesMusicaFilosofia,
    ...educacionFisica,
    ...tecnologia,
    ...orientacion
];
