import { INTENTOS_POR_NIVEL } from '../niveles.js'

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
 *            notas, rango, saltoMax, inicio, final, arpegio, minSaltos,
 *            resolverTendencias, incluir
 *   ritmo: si existe ({ compases }), la melodía lleva ritmo en 4/4 y hay que
 *          escribir también la figura de cada nota; si no, todas son negras
 *   nivel: 'facil' | 'normal' | 'avanzado' | 'experto'
 *   intentos: melodías por serie (opcional; por defecto según el nivel)
 */

// Tonalidades mayores con hasta tres alteraciones
const HASTA_TRES_ALTERACIONES = ['Do', 'Sol', 'Re', 'La', 'Fa', 'Si♭', 'Mi♭']

function ejercicioDictado({ nivel, intentos = INTENTOS_POR_NIVEL[nivel], octava = 4, ...resto }) {
  return { tipo: 'dictado-melodico', nivel, intentos, octava, ...resto }
}

export const CATEGORIAS = [
  {
    id: 'notas',
    nombre: 'Notas',
    ejercicios: [
      ejercicioDictado({
        id: 'dictado-melodico-tres-notas',
        titulo: 'Tres notas por grados conjuntos',
        descripcion: 'Melodías de 3 notas con los grados I, II y III de Do mayor.',
        tonalidad: 'Do',
        melodia: { notas: 3, rango: [0, 2], saltoMax: 1, inicio: [0, 1, 2] },
        nivel: 'facil',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-pentacordo',
        titulo: 'Pentacordo',
        descripcion: 'Melodías de 4 notas por grados conjuntos, del I al V de Do mayor.',
        tonalidad: 'Do',
        melodia: { notas: 4, rango: [0, 4], saltoMax: 1, inicio: [0, 2, 4] },
        nivel: 'facil',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-primeros-saltos',
        titulo: 'Primeros saltos',
        descripcion: 'Melodías de 4 notas del I al V de Do mayor, con saltos de tercera.',
        tonalidad: 'Do',
        melodia: { notas: 4, rango: [0, 4], saltoMax: 2, inicio: [0, 2, 4], minSaltos: 1 },
        nivel: 'facil',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-escala-completa',
        titulo: 'Escala completa',
        descripcion:
          'Melodías de 5 notas en Do, Sol o Fa mayor, por grados conjuntos y terceras. Terminan en la tónica.',
        tonalidad: ['Do', 'Sol', 'Fa'],
        melodia: { notas: 5, rango: [0, 7], saltoMax: 2, final: [0] },
        nivel: 'normal',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-arpegio',
        titulo: 'Arpegio de tónica',
        descripcion:
          'Melodías de 5 notas en Do, Sol o Fa mayor que saltan entre las notas del acorde I–III–V.',
        tonalidad: ['Do', 'Sol', 'Fa'],
        melodia: { notas: 5, rango: [0, 7], saltoMax: 7, arpegio: true, minSaltos: 2, final: [0] },
        nivel: 'normal',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-clave-fa',
        titulo: 'Escala completa en clave de fa',
        descripcion:
          'Melodías graves de 5 notas en Do, Sol o Fa mayor, por grados conjuntos y terceras, en clave de fa.',
        tonalidad: ['Do', 'Sol', 'Fa'],
        octava: 3,
        melodia: { notas: 5, rango: [-3, 4], saltoMax: 2, final: [0] },
        nivel: 'normal',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-tonalidad-aleatoria',
        titulo: 'Tonalidad aleatoria',
        descripcion:
          'Melodías de 6 notas en una tonalidad de hasta tres alteraciones, con saltos de hasta quinta.',
        tonalidad: HASTA_TRES_ALTERACIONES,
        melodia: { notas: 6, rango: [0, 7], saltoMax: 4, inicio: [0, 2, 4], final: [0] },
        nivel: 'avanzado',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-sensible',
        titulo: 'Sensible y resolución',
        descripcion:
          'Melodías de 6 notas que pasan por el VII y el IV: el VII resuelve al I y el IV al III.',
        tonalidad: HASTA_TRES_ALTERACIONES,
        melodia: {
          notas: 6,
          rango: [-1, 7],
          saltoMax: 4,
          inicio: [0, 2, 4],
          final: [0],
          resolverTendencias: true,
          incluir: [6, 3],
        },
        nivel: 'avanzado',
      }),
      ejercicioDictado({
        id: 'dictado-melodico-saltos-amplios',
        titulo: 'Saltos amplios en dos octavas',
        descripcion:
          'Melodías de 8 notas en cualquier tonalidad mayor, con saltos de hasta una octava.',
        tonalidad: 'aleatoria',
        melodia: { notas: 8, rango: [-3, 10], saltoMax: 7, inicio: [0, 2, 4], minSaltos: 3, final: [0] },
        nivel: 'experto',
      }),
    ],
  },
  {
    id: 'notas-y-ritmo',
    nombre: 'Notas y ritmo',
    ejercicios: [
      ejercicioDictado({
        id: 'dictado-melodico-con-ritmo',
        titulo: 'Melodía con ritmo',
        descripcion:
          'Dos compases en 4/4 con negras, blancas y corcheas: escribe la nota y la figura de cada sonido.',
        tonalidad: 'aleatoria',
        melodia: { rango: [0, 7], saltoMax: 4, inicio: [0, 2, 4], final: [0] },
        ritmo: { compases: 2 },
        nivel: 'experto',
      }),
    ],
  },
]

export const EJERCICIOS = CATEGORIAS.flatMap((c) => c.ejercicios)
