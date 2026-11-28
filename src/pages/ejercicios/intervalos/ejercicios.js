import { abreviaturaIntervalo, nombreIntervalo } from '../../../musica/teoria.js'
import { INTENTOS_POR_NIVEL } from '../niveles.js'

/*
 * Ejercicios de «Intervalos», agrupados por categorías.
 * El `id` de cada ejercicio se usa en la URL y para guardar su progreso.
 *
 * Ejercicios de tipo «reconocer-intervalo» (de oído):
 *   intervalos: lista de intervalos posibles como 'númeroCalidad' ('2M', '5J'…)
 *   tonalidad: id de TONALIDADES_MAYORES; las dos notas son siempre de su
 *              escala (en la octava 4, la aguda puede llegar a la 5)
 *   ascendente: true (por ahora solo intervalos ascendentes)
 *   nivel: 'facil' | 'normal' | 'avanzado' | 'experto'
 *   intentos: preguntas por serie (opcional; por defecto según el nivel)
 */

/** '3M' → { id: '3M', numero: 3, calidad: 'M', abreviatura: '3.ª M', nombre: 'tercera mayor' } */
export function leerIntervalo(id) {
  const numero = Number(id.match(/^\d+/)[0])
  const calidad = id.slice(String(numero).length)
  return {
    id,
    numero,
    calidad,
    abreviatura: abreviaturaIntervalo(numero, calidad),
    nombre: nombreIntervalo(numero, calidad),
  }
}

function lista(textos) {
  return textos.length > 1 ? `${textos.slice(0, -1).join(', ')} o ${textos.at(-1)}` : textos[0]
}

function ejercicioReconocerIntervalo({
  id,
  titulo,
  intervalos,
  tonalidad = 'Do',
  nivel,
  intentos = INTENTOS_POR_NIVEL[nivel],
}) {
  const abreviaturas = intervalos.map((i) => leerIntervalo(i).abreviatura)
  return {
    id,
    tipo: 'reconocer-intervalo',
    titulo,
    descripcion: `Escucha un intervalo ascendente entre dos notas de ${tonalidad} mayor y di si es ${lista(abreviaturas)}.`,
    intervalos,
    tonalidad,
    ascendente: true,
    nivel,
    intentos,
  }
}

export const CATEGORIAS = [
  {
    id: 'oido',
    nombre: 'De oído',
    ejercicios: [
      ejercicioReconocerIntervalo({
        id: 'intervalos-2M-3M',
        titulo: 'Segunda mayor y tercera mayor',
        intervalos: ['2M', '3M'],
        nivel: 'facil',
      }),
      ejercicioReconocerIntervalo({
        id: 'intervalos-4J-5J',
        titulo: 'Cuarta justa y quinta justa',
        intervalos: ['4J', '5J'],
        nivel: 'facil',
      }),
      ejercicioReconocerIntervalo({
        id: 'intervalos-6M-7M-8J',
        titulo: 'Sexta mayor, séptima mayor y octava justa',
        intervalos: ['6M', '7M', '8J'],
        nivel: 'facil',
      }),
      ejercicioReconocerIntervalo({
        id: 'intervalos-mayores-y-justos',
        titulo: 'Todos los anteriores juntos',
        intervalos: ['2M', '3M', '4J', '5J', '6M', '7M', '8J'],
        nivel: 'facil',
      }),
      ejercicioReconocerIntervalo({
        id: 'intervalos-2m-2M-3m-3M',
        titulo: 'Segundas y terceras, mayores y menores',
        intervalos: ['2m', '2M', '3m', '3M'],
        nivel: 'normal',
      }),
      ejercicioReconocerIntervalo({
        id: 'intervalos-6m-6M-7m-7M-8J',
        titulo: 'Sextas y séptimas, mayores y menores, y octava justa',
        intervalos: ['6m', '6M', '7m', '7M', '8J'],
        nivel: 'normal',
      }),
      ejercicioReconocerIntervalo({
        id: 'intervalos-mayores-menores-y-justos',
        titulo: 'Todos los anteriores juntos',
        intervalos: ['2m', '2M', '3m', '3M', '4J', '5J', '6m', '6M', '7m', '7M', '8J'],
        nivel: 'normal',
      }),
    ],
  },
]

export const EJERCICIOS = CATEGORIAS.flatMap((c) => c.ejercicios)
