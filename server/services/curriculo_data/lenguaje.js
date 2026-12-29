/**
 * Catálogo Oficial Curricular MINEDUC - Lenguaje y Comunicación (1° a 6° Básico)
 * y Lengua y Literatura (7° Básico a IV° Medio).
 */
const { LENGUAJE_1_2 } = require('./lenguaje_1_2');
const { LENGUAJE_3_4 } = require('./lenguaje_3_4');
const { LENGUAJE_5_6 } = require('./lenguaje_5_6');
const { LENGUAJE_MEDIA } = require('./lenguaje_media');

const LENGUAJE_CURRICULO = [
  ...LENGUAJE_1_2,
  ...LENGUAJE_3_4,
  ...LENGUAJE_5_6,
  ...LENGUAJE_MEDIA
];

module.exports = LENGUAJE_CURRICULO;
