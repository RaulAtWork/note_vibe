/*
 * Ejercicios de «Dictado melódico», agrupados por categorías.
 * El `id` de cada ejercicio se usa en la URL y para guardar su progreso.
 *
 * Al empezar la serie suena la cadencia I–IV–V–I y luego la melodía. La
 * primera nota se da escrita; el usuario escribe el resto pulsando las notas.
 *
 * Campos de cada ejercicio (ver generarMelodia en src/musica/melodias.js):
 *   tonalidad: id de TONALIDADES_MAYORES (p. ej. 'Do'), lista de ids (una al
 *              azar por serie) o 'aleatoria'
 *   octava: octava de la tónica (4 por defecto; con 3 o menos, clave de fa)
 *   melodia: opciones de generarMelodia (salvo `notas` si hay ritmo):
 *            notas, rango, saltoMax, grados, septimas, evitarTritono, inicio,
 *            final, arpegio, minSaltos, resolverTendencias, incluir
 *   ritmo: si existe, la melodía lleva ritmo en 4/4 y hay que escribir también
 *          la figura de cada nota; si no, todas son negras. Campos: compases,
 *          ppm (tempo) y las opciones de generarRitmo (corcheas, blancas,
 *          silencios, sincopas, contratiempos)
 *   nivel: 'facil' | 'normal' | 'avanzado' | 'experto'
 *   intentos: melodías por serie (opcional; por defecto 1: cada dictado es un
 *             solo intento y termina al comprobarlo)
 */

function ejercicioDictado({ nivel, intentos = 1, octava = 4, ...resto }) {
  // En la card: compases y tempo en lugar del número de intentos
  const etiqueta = resto.ritmo
    ? `${resto.ritmo.compases} compases · negra = ${resto.ritmo.ppm}`
    : undefined
  return { tipo: 'dictado-melodico', nivel, intentos, octava, etiqueta, ...resto }
}

// Do, Re, Mi, Sol y La (grados I, II, III, V y VI)
const PENTATONICA = [0, 1, 2, 4, 5]

// Ritmo de los dictados: 2 compases de 4/4 a negra = 40 (los normales y el
// avanzado cambian el tempo)
const RITMO = { compases: 2, ppm: 40 }
const CON_SILENCIOS = { ...RITMO, silencios: true }
// Los dos últimos (normal y avanzado): 4 compases a negra = 60
const CON_SILENCIOS_4_COMPASES = { ...CON_SILENCIOS, compases: 4, ppm: 60 }

// Dictados en clave de sol: todos en Do mayor y empezando en el Do grave
const CLAVE_SOL = [
  ejercicioDictado({
    id: 'dictado-sol-ritmo-pentacordo',
    titulo: 'Pentacordo por grados conjuntos',
    descripcion: 'De Do a Sol por grados conjuntos, con blancas, negras y corcheas.',
    tonalidad: 'Do',
    melodia: { rango: [0, 4], saltoMax: 1 },
    ritmo: RITMO,
    nivel: 'facil',
  }),
  ejercicioDictado({
    id: 'dictado-sol-ritmo-pentacordo-terceras',
    titulo: 'Pentacordo con terceras',
    descripcion: 'De Do a Sol por grados conjuntos y terceras, con blancas, negras y corcheas.',
    tonalidad: 'Do',
    melodia: { rango: [0, 4], saltoMax: 2 },
    ritmo: RITMO,
    nivel: 'facil',
  }),
  ejercicioDictado({
    id: 'dictado-sol-ritmo-escala-terceras',
    titulo: 'Escala de Do con terceras',
    descripcion: 'De Do a Do por grados conjuntos y terceras, con blancas, negras y corcheas.',
    tonalidad: 'Do',
    melodia: { rango: [0, 7], saltoMax: 2 },
    ritmo: RITMO,
    nivel: 'facil',
  }),
  ejercicioDictado({
    id: 'dictado-sol-ritmo-pentatonica',
    titulo: 'Pentatónica',
    descripcion: 'Do, Re, Mi, Sol y La por grados conjuntos y terceras, con blancas, negras y corcheas.',
    tonalidad: 'Do',
    melodia: { rango: [0, 5], grados: PENTATONICA, saltoMax: 2 },
    ritmo: { ...RITMO, ppm: 50 },
    nivel: 'normal',
  }),
  ejercicioDictado({
    id: 'dictado-sol-ritmo-pentatonica-silencios',
    titulo: 'Pentatónica con silencios',
    descripcion:
      'Do, Re, Mi, Sol y La con saltos de hasta quinta justa, y silencios de negra y de corchea.',
    tonalidad: 'Do',
    melodia: { rango: [0, 5], grados: PENTATONICA, saltoMax: 4 },
    ritmo: { ...CON_SILENCIOS, ppm: 50 },
    nivel: 'normal',
  }),
  ejercicioDictado({
    id: 'dictado-sol-ritmo-escala-silencios',
    titulo: 'Escala de Do con silencios',
    descripcion:
      'De Do a Do con saltos de hasta quinta justa (sin Fa–Si), y silencios de negra y de corchea.',
    tonalidad: 'Do',
    melodia: { rango: [0, 7], saltoMax: 4, evitarTritono: true },
    ritmo: CON_SILENCIOS_4_COMPASES,
    nivel: 'normal',
  }),
  ejercicioDictado({
    id: 'dictado-sol-ritmo-sincopas',
    titulo: 'Síncopas y contratiempos',
    descripcion:
      'De Do a Do con saltos de hasta octava, silencios, síncopas y contratiempos.',
    tonalidad: 'Do',
    melodia: { rango: [0, 7], saltoMax: 7, septimas: true },
    ritmo: { ...CON_SILENCIOS_4_COMPASES, sincopas: true, contratiempos: true },
    nivel: 'avanzado',
  }),
]

export const CATEGORIAS = [
  { id: 'clave-sol', nombre: 'Clave de sol', ejercicios: CLAVE_SOL },
]

export const EJERCICIOS = CATEGORIAS.flatMap((c) => c.ejercicios)
