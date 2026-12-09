/*
 * Ejercicios de «Dictado rítmico». El `id` de cada ejercicio se usa en la URL
 * y para guardar su progreso.
 *
 * Suena un ritmo en 4/4 (con notas de la pentatónica de Do mayor) y el
 * usuario escribe sus figuras y silencios. Cada dictado es un solo intento.
 *
 * Campos de cada ejercicio:
 *   compases: compases de 4/4 (en líneas de dos)
 *   ppm: tempo en negras por minuto
 *   figuras: opciones de generarRitmo (src/musica/melodias.js): corcheas,
 *            blancas, silencios, semicorcheas, silenciosSemicorchea
 *   maxPorLinea: figuras y silencios como máximo en cada línea de dos compases
 *   nivel: 'facil' | 'normal' | 'avanzado' | 'experto'
 */

const PPM = 50

const BASICAS = { corcheas: true, blancas: true }
const CON_SILENCIOS = { ...BASICAS, silencios: true }
const CON_SEMICORCHEAS = { ...CON_SILENCIOS, semicorcheas: true }
const CON_SILENCIO_SEMICORCHEA = { ...CON_SEMICORCHEAS, silenciosSemicorchea: true }

function ejercicioRitmico({ compases, ppm = PPM, maxPorLinea = 12, ...resto }) {
  return {
    tipo: 'dictado-ritmico',
    compases,
    ppm,
    maxPorLinea,
    intentos: 1,
    etiqueta: `${compases} compases · negra = ${ppm}`,
    ...resto,
  }
}

const EJERCICIOS_4_4 = [
  ejercicioRitmico({
    id: 'dictado-ritmico-basico-2',
    titulo: 'Blancas, negras y corcheas',
    descripcion: 'Dos compases con blancas, negras y corcheas.',
    compases: 2,
    figuras: BASICAS,
    nivel: 'facil',
  }),
  ejercicioRitmico({
    id: 'dictado-ritmico-basico-4',
    titulo: 'Blancas, negras y corcheas (4 compases)',
    descripcion: 'Cuatro compases con blancas, negras y corcheas.',
    compases: 4,
    figuras: BASICAS,
    nivel: 'facil',
  }),
  ejercicioRitmico({
    id: 'dictado-ritmico-silencios-2',
    titulo: 'Con silencios',
    descripcion: 'Dos compases con blancas, negras, corcheas y silencios de negra y de corchea.',
    compases: 2,
    figuras: CON_SILENCIOS,
    nivel: 'normal',
  }),
  ejercicioRitmico({
    id: 'dictado-ritmico-silencios-4',
    titulo: 'Con silencios (4 compases)',
    descripcion:
      'Cuatro compases con blancas, negras, corcheas y silencios de negra y de corchea.',
    compases: 4,
    figuras: CON_SILENCIOS,
    nivel: 'normal',
  }),
  ejercicioRitmico({
    id: 'dictado-ritmico-semicorcheas',
    titulo: 'Semicorcheas',
    descripcion:
      'Dos compases con blancas, negras, corcheas, semicorcheas y silencios de negra y de corchea.',
    compases: 2,
    figuras: CON_SEMICORCHEAS,
    maxPorLinea: 16,
    nivel: 'avanzado',
  }),
  ejercicioRitmico({
    id: 'dictado-ritmico-silencio-semicorchea',
    titulo: 'Silencio de semicorchea',
    descripcion:
      'Dos compases con todo lo anterior y además silencios de semicorchea.',
    compases: 2,
    figuras: CON_SILENCIO_SEMICORCHEA,
    maxPorLinea: 16,
    nivel: 'avanzado',
  }),
]

export const CATEGORIAS = [{ id: 'compas-4-4', nombre: 'Compás de 4/4', ejercicios: EJERCICIOS_4_4 }]

export const EJERCICIOS = CATEGORIAS.flatMap((c) => c.ejercicios)
