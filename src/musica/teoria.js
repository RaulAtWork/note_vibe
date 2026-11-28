/*
 * Utilidades de teoría musical: nombres de notas, tonalidades y escalas.
 *
 * Una nota se representa como { letra, alteracion, octava }:
 *   - letra: 0..6 → Do, Re, Mi, Fa, Sol, La, Si
 *   - alteracion: -2 (doble bemol) … 0 (natural) … +2 (doble sostenido)
 *   - octava: índice científico (Do4 = Do central = MIDI 60)
 */

export const LETRAS = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si']

// Semitonos de cada letra natural desde Do
const SEMITONOS_LETRA = [0, 2, 4, 5, 7, 9, 11]

// Intervalos de la escala mayor en semitonos desde la tónica
const ESCALA_MAYOR = [0, 2, 4, 5, 7, 9, 11]

export const GRADOS_ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

const SIMBOLOS_ALTERACION = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' }

/** Nombre de una nota en español, p. ej. «Fa♯» o «Si♭». */
export function nombreNota({ letra, alteracion }) {
  return LETRAS[letra] + SIMBOLOS_ALTERACION[alteracion]
}

/** Número MIDI de una nota. */
export function midiDeNota({ letra, alteracion, octava }) {
  return 12 * (octava + 1) + SEMITONOS_LETRA[letra] + alteracion
}

/**
 * Tonalidades mayores en el orden del círculo de quintas: primero las de
 * sostenidos y después las de bemoles. La tónica se da en la octava 4.
 */
export const TONALIDADES_MAYORES = [
  { letra: 0, alteracion: 0 }, // Do
  { letra: 4, alteracion: 0 }, // Sol
  { letra: 1, alteracion: 0 }, // Re
  { letra: 5, alteracion: 0 }, // La
  { letra: 2, alteracion: 0 }, // Mi
  { letra: 6, alteracion: 0 }, // Si
  { letra: 3, alteracion: 1 }, // Fa♯
  { letra: 0, alteracion: 1 }, // Do♯
  { letra: 3, alteracion: 0 }, // Fa
  { letra: 6, alteracion: -1 }, // Si♭
  { letra: 2, alteracion: -1 }, // Mi♭
  { letra: 5, alteracion: -1 }, // La♭
  { letra: 1, alteracion: -1 }, // Re♭
  { letra: 4, alteracion: -1 }, // Sol♭
  { letra: 0, alteracion: -1 }, // Do♭
].map((tonica) => ({
  ...tonica,
  id: nombreNota(tonica),
  nombre: `${nombreNota(tonica)} mayor`,
}))

/** Tonalidad mayor elegida al azar (sin Do♯ ni Do♭, de 7 alteraciones). */
export function tonalidadAleatoria() {
  const posibles = TONALIDADES_MAYORES.filter((t) => t.id !== 'Do♯' && t.id !== 'Do♭')
  return posibles[Math.floor(Math.random() * posibles.length)]
}

/**
 * Cadencia perfecta I–IV–V–I en una tonalidad mayor, a cuatro voces con
 * enlaces suaves (bajo + tres voces cerca de la tónica).
 * @param {number} midiTonica MIDI de la tónica (p. ej. 60 para Do mayor)
 * @returns {number[][]} Cuatro acordes con sus notas MIDI
 */
export function cadenciaPerfecta(midiTonica) {
  const t = midiTonica
  return [
    [t - 12, t, t + 4, t + 7], // I
    [t - 7, t, t + 5, t + 9], // IV
    [t - 5, t - 1, t + 2, t + 7], // V
    [t - 12, t, t + 4, t + 7], // I
  ]
}

/**
 * Escala mayor ascendente desde la tónica, con la octava superior incluida:
 * 8 notas con su nombre correctamente escrito.
 * @param {object} tonica Tonalidad de TONALIDADES_MAYORES
 * @param {number} [octavaTonica=4] Octava en la que empieza la escala
 */
export function escalaMayor(tonica, octavaTonica = 4) {
  const semitonoTonica = SEMITONOS_LETRA[tonica.letra] + tonica.alteracion
  const intervalos = [...ESCALA_MAYOR, 12]

  return intervalos.map((intervalo, i) => {
    const letraAbsoluta = tonica.letra + i
    const letra = letraAbsoluta % 7
    const octava = octavaTonica + Math.floor(letraAbsoluta / 7)
    // Semitonos que debería tener la nota frente a los de la letra natural
    const objetivo = semitonoTonica + intervalo
    const natural = SEMITONOS_LETRA[letra] + 12 * (octava - octavaTonica)
    return { letra, alteracion: objetivo - natural, octava }
  })
}

const ALTERACIONES_TEXTO = { '𝄫': -2, bb: -2, '♭': -1, b: -1, '': 0, '♯': 1, '#': 1, '𝄪': 2, x: 2 }

/**
 * Nota a partir de su nombre con octava, p. ej. «Do4», «Mi♭4», «Fa♯3» o «Si𝄫2»
 * (también admite b y # en lugar de ♭ y ♯).
 */
export function parsearNota(texto) {
  const coincidencia = texto.match(/^(Do|Re|Mi|Fa|Sol|La|Si)(.*?)(-?\d)$/u)
  if (!coincidencia || !(coincidencia[2] in ALTERACIONES_TEXTO)) {
    throw new Error(`Nota no válida: ${texto}`)
  }
  const [, nombre, alteracion, octava] = coincidencia
  return {
    letra: LETRAS.indexOf(nombre),
    alteracion: ALTERACIONES_TEXTO[alteracion],
    octava: Number(octava),
  }
}

/*
 * Intervalos.
 *
 * El número del intervalo se cuenta por letras (Do–Mi es una 3.ª, sea Mi, Mi♭
 * o Mi♯) y la calidad por semitonos, comparando con el intervalo mayor o
 * justo del mismo número (los que hay desde la tónica en la escala mayor).
 * Calidades: 'J' justa, 'M' mayor, 'm' menor, 'A' aumentada, 'd' disminuida,
 * 'AA' doble aumentada, 'dd' doble disminuida.
 */

export const NOMBRES_NUMERO_INTERVALO = [
  'unísono',
  'segunda',
  'tercera',
  'cuarta',
  'quinta',
  'sexta',
  'séptima',
  'octava',
  'novena',
  'décima',
  'undécima',
  'duodécima',
  'decimotercera',
  'decimocuarta',
  'decimoquinta',
]

// Nombre de cada calidad (en femenino: «tercera mayor»; el unísono va en masculino)
export const NOMBRES_CALIDAD = {
  dd: 'doble disminuida',
  d: 'disminuida',
  m: 'menor',
  M: 'mayor',
  J: 'justa',
  A: 'aumentada',
  AA: 'doble aumentada',
}

// Semitonos del intervalo mayor o justo de cada número simple (1.ª … 7.ª)
const SEMITONOS_REFERENCIA = [0, 2, 4, 5, 7, 9, 11]

// Diferencia en semitonos frente al intervalo mayor o justo, para cada calidad
const DESPLAZAMIENTO_JUSTOS = { dd: -2, d: -1, J: 0, A: 1, AA: 2 }
const DESPLAZAMIENTO_MAYORES = { dd: -3, d: -2, m: -1, M: 0, A: 1, AA: 2 }

/** true si el intervalo de ese número es de la familia de los justos (1.ª, 4.ª, 5.ª, 8.ª…). */
export function esJusto(numero) {
  return [1, 4, 5].includes(((numero - 1) % 7) + 1)
}

const pasoDiatonico = ({ letra, octava }) => letra + 7 * octava

/** Nombre completo de un intervalo, p. ej. «tercera menor» o «unísono justo». */
export function nombreIntervalo(numero, calidad) {
  const nombreCalidad =
    numero === 1 ? NOMBRES_CALIDAD[calidad].replace(/a$/, 'o') : NOMBRES_CALIDAD[calidad]
  return `${NOMBRES_NUMERO_INTERVALO[numero - 1]} ${nombreCalidad}`
}

/** Abreviatura de un intervalo, p. ej. «3.ª m» o «5.ª J». */
export function abreviaturaIntervalo(numero, calidad) {
  return `${numero}.ª ${calidad}`
}

/**
 * Intervalo entre dos notas (en cualquier orden).
 * @returns {{ numero, calidad, semitonos, ascendente, nombre, abreviatura }}
 *   `ascendente` indica si la segunda nota es más aguda que la primera.
 */
export function intervalo(a, b) {
  const pasoA = pasoDiatonico(a)
  const pasoB = pasoDiatonico(b)
  const ascendente = pasoB > pasoA || (pasoB === pasoA && midiDeNota(b) >= midiDeNota(a))
  const [grave, aguda] = ascendente ? [a, b] : [b, a]
  const pasos = Math.abs(pasoB - pasoA)
  const numero = pasos + 1
  const semitonos = midiDeNota(aguda) - midiDeNota(grave)
  const referencia = SEMITONOS_REFERENCIA[pasos % 7] + 12 * Math.floor(pasos / 7)
  const desplazamientos = esJusto(numero) ? DESPLAZAMIENTO_JUSTOS : DESPLAZAMIENTO_MAYORES
  const calidad = Object.keys(desplazamientos).find(
    (c) => desplazamientos[c] === semitonos - referencia,
  )
  return {
    numero,
    calidad,
    semitonos,
    ascendente,
    nombre: calidad ? nombreIntervalo(numero, calidad) : `${NOMBRES_NUMERO_INTERVALO[pasos]}`,
    abreviatura: calidad ? abreviaturaIntervalo(numero, calidad) : `${numero}.ª`,
  }
}

/**
 * Nota que forma un intervalo con otra, correctamente escrita
 * (p. ej. una 3.ª m ascendente sobre Re → Fa; una 2.ª A sobre Do → Re♯).
 * @param {object} nota Nota de partida
 * @param {number} numero Número del intervalo (1 = unísono, 8 = octava…)
 * @param {string} calidad 'J' | 'M' | 'm' | 'A' | 'd' | 'AA' | 'dd'
 * @param {boolean} [ascendente=true]
 */
export function notaPorIntervalo(nota, numero, calidad, ascendente = true) {
  const pasos = numero - 1
  const desplazamientos = esJusto(numero) ? DESPLAZAMIENTO_JUSTOS : DESPLAZAMIENTO_MAYORES
  const semitonos =
    SEMITONOS_REFERENCIA[pasos % 7] + 12 * Math.floor(pasos / 7) + desplazamientos[calidad]
  const signo = ascendente ? 1 : -1
  const pasoDestino = pasoDiatonico(nota) + signo * pasos
  const letra = ((pasoDestino % 7) + 7) % 7
  const octava = Math.floor(pasoDestino / 7)
  const midiDestino = midiDeNota(nota) + signo * semitonos
  return { letra, alteracion: midiDestino - midiDeNota({ letra, alteracion: 0, octava }), octava }
}
