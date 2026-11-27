import { GRADOS_ROMANOS, TONALIDADES_MAYORES } from '../../../musica/teoria.js'

/*
 * Ejercicios de «Tonalidades y grados», agrupados por categorías.
 * El `id` de cada ejercicio se usa en la URL y para guardar su progreso.
 *
 * Ejercicios de tipo «adivinar-grado»:
 *   tonalidad: id de una tonalidad de TONALIDADES_MAYORES (p. ej. 'Do'),
 *              o 'aleatoria' (se elige al azar y se mantiene toda la serie)
 *   grados: índices de los grados que pueden salir (0 = I … 6 = VII)
 *   nivel: 'facil' | 'normal' | 'avanzado' | 'experto' (ver EtiquetaNivel)
 *   octava: octava en la que suenan las notas (opcional, 4 por defecto)
 *   octavas: en lugar de `octava`, lista de octavas; cada pregunta usa una al azar
 *   intentos: preguntas por serie (opcional; por defecto según el nivel,
 *             ver INTENTOS_POR_NIVEL)
 */

function listaGrados(grados) {
  const romanos = grados.map((g) => GRADOS_ROMANOS[g])
  return romanos.length > 1
    ? `${romanos.slice(0, -1).join(', ')} y ${romanos.at(-1)}`
    : romanos[0]
}

// Número de preguntas por serie según el nivel, salvo que el ejercicio indique otro
const INTENTOS_POR_NIVEL = {
  facil: 10,
  normal: 20,
  avanzado: 20,
  experto: 20,
}

function ejercicioAdivinarGrado({
  id,
  tonalidad,
  grados,
  nivel,
  octava = 4,
  octavas,
  intentos = INTENTOS_POR_NIVEL[nivel],
}) {
  const nombreTonalidad =
    tonalidad === 'aleatoria'
      ? 'tonalidad aleatoria'
      : TONALIDADES_MAYORES.find((t) => t.id === tonalidad).nombre
  const textoGrados = grados.length === 7 ? 'del I al VII' : listaGrados(grados)
  const textoOctava = octavas ? ', octava aleatoria' : octava === 4 ? '' : `, octava ${octava}`
  const listaOctavas = octavas
    ? `${octavas.slice(0, -1).join(', ')} o ${octavas.at(-1)}`
    : ''
  return {
    id,
    tipo: 'adivinar-grado',
    tonalidad,
    grados,
    nivel,
    octava,
    octavas,
    intentos,
    titulo:
      grados.length === 7
        ? `Todos los grados en ${nombreTonalidad}${textoOctava}`
        : `Grados ${listaGrados(grados)} en ${nombreTonalidad}${textoOctava}`,
    descripcion:
      tonalidad === 'aleatoria'
        ? `Cada serie usa una tonalidad mayor al azar${
            octavas ? ` y cada nota una octava al azar (${listaOctavas})` : ''
          }. Di qué grado suena (${textoGrados}).`
        : `Escucha una nota de ${nombreTonalidad}${
            octavas
              ? ` en una octava al azar (${listaOctavas})`
              : octava === 4
                ? ''
                : ` en la octava ${octava}`
          } y di qué grado es (${textoGrados}).`,
  }
}

export const CATEGORIAS = [
  {
    id: 'adivinar-grado',
    nombre: 'Adivinar el grado',
    ejercicios: [
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-do-1-3-4-5',
        tonalidad: 'Do',
        grados: [0, 2, 3, 4],
        nivel: 'facil',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-do-1-3-4-5-octava-3',
        tonalidad: 'Do',
        grados: [0, 2, 3, 4],
        octava: 3,
        nivel: 'facil',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-do-1-3-4-5-octava-5',
        tonalidad: 'Do',
        grados: [0, 2, 3, 4],
        octava: 5,
        nivel: 'facil',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-do-todos',
        tonalidad: 'Do',
        grados: [0, 1, 2, 3, 4, 5, 6],
        nivel: 'normal',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-do-todos-octava-3',
        tonalidad: 'Do',
        grados: [0, 1, 2, 3, 4, 5, 6],
        octava: 3,
        nivel: 'normal',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-do-todos-octava-5',
        tonalidad: 'Do',
        grados: [0, 1, 2, 3, 4, 5, 6],
        octava: 5,
        nivel: 'normal',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-aleatoria-todos',
        tonalidad: 'aleatoria',
        grados: [0, 1, 2, 3, 4, 5, 6],
        nivel: 'avanzado',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-do-todos-octava-aleatoria',
        tonalidad: 'Do',
        grados: [0, 1, 2, 3, 4, 5, 6],
        octavas: [3, 4, 5],
        nivel: 'avanzado',
      }),
      ejercicioAdivinarGrado({
        id: 'adivinar-grado-aleatoria-todos-octava-aleatoria',
        tonalidad: 'aleatoria',
        grados: [0, 1, 2, 3, 4, 5, 6],
        octavas: [3, 4, 5],
        nivel: 'experto',
      }),
    ],
  },
]

export const EJERCICIOS = CATEGORIAS.flatMap((c) => c.ejercicios)
