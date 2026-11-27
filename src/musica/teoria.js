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
