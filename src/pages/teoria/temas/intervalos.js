import { tocarAcorde, tocarNota } from '../../../audio/piano.js'
import { midiDeNota } from '../../../musica/teoria.js'

/*
 * Utilidades compartidas por los temas de intervalos.
 */

/** Toca un intervalo: melódico (una nota tras otra) o armónico (a la vez). */
export function tocarIntervalo(a, b, armonico = false) {
  if (armonico) {
    tocarAcorde([midiDeNota(a), midiDeNota(b)], { duracion: 1.8 })
  } else {
    tocarNota(midiDeNota(a), { duracion: 0.9 })
    tocarNota(midiDeNota(b), { retraso: 0.8, duracion: 1.2 })
  }
}

/** «1 semitono», «3 semitonos»… */
export const textoSemitonos = (n) => `${n} ${n === 1 ? 'semitono' : 'semitonos'}`
