import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import { intervalo, nombreNota, parsearNota } from '../../../musica/teoria.js'
import Pentagrama from '../../../components/Pentagrama.jsx'
import { textoSemitonos, tocarIntervalo } from './intervalos.js'

/*
 * Ejemplo de un intervalo para los temas de teoría: pentagrama con las dos
 * notas y, debajo, un botón para escucharlo y su nombre.
 *
 * Props:
 *   de, a: notas como texto con octava ('Do4', 'Mi♭4'…)
 *   armonico: dibuja y toca las dos notas a la vez
 *   etiqueta: texto en lugar de la abreviatura calculada (p. ej. «3.ª»)
 *   detalle: texto bajo la etiqueta (por defecto, los semitonos; false lo quita)
 *   clave: 'sol' (por defecto) o 'fa'
 */
function EjemploIntervalo({ de, a, armonico = false, etiqueta, detalle, clave = 'sol' }) {
  const notaA = parsearNota(de)
  const notaB = parsearNota(a)
  const info = intervalo(notaA, notaB)

  const notas = armonico
    ? [
        { ...notaA, texto: `${nombreNota(notaA)}–${nombreNota(notaB)}` },
        { ...notaB, simultanea: true },
      ]
    : [
        { ...notaA, texto: nombreNota(notaA) },
        { ...notaB, texto: nombreNota(notaB) },
      ]

  const textoDetalle = detalle === undefined ? textoSemitonos(info.semitonos) : detalle

  return (
    <figure className="ejemplo-intervalo">
      <Pentagrama notas={notas} clave={clave} minNotas={2} />
      <figcaption>
        <button
          type="button"
          onClick={() => tocarIntervalo(notaA, notaB, armonico)}
          title="Escuchar"
          aria-label={`Escuchar ${info.nombre}`}
        >
          <FontAwesomeIcon icon={faVolumeHigh} />
        </button>
        <span>
          <strong>{etiqueta ?? info.abreviatura}</strong>
          {textoDetalle && <small>{textoDetalle}</small>}
        </span>
      </figcaption>
    </figure>
  )
}

export default EjemploIntervalo
