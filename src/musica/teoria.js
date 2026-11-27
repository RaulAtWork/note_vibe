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

/**
 * Escala mayor ascendente desde la tónica (en la octava 4), con la octava
 * superior incluida: 8 notas con su nombre correctamente escrito.
 */
export function escalaMayor(tonica) {
  const semitonoTonica = SEMITONOS_LETRA[tonica.letra] + tonica.alteracion
  const intervalos = [...ESCALA_MAYOR, 12]

  return intervalos.map((intervalo, i) => {
    const letraAbsoluta = tonica.letra + i
    const letra = letraAbsoluta % 7
    const octava = 4 + Math.floor(letraAbsoluta / 7)
    // Semitonos que debería tener la nota frente a los de la letra natural
    const objetivo = semitonoTonica + intervalo
    const natural = SEMITONOS_LETRA[letra] + 12 * (octava - 4)
    return { letra, alteracion: objetivo - natural, octava }
  })
}
