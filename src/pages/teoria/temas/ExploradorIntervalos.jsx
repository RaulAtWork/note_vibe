import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import {
  LETRAS,
  abreviaturaIntervalo,
  intervalo,
  nombreIntervalo,
  nombreNota,
  notaPorIntervalo,
} from '../../../musica/teoria.js'
import Pentagrama from '../../../components/Pentagrama.jsx'
import { textoSemitonos, tocarIntervalo } from './intervalos.js'

/*
 * «Pruébalo» de los temas de intervalos: se elige una nota, un intervalo y una
 * dirección, y se ve la nota que resulta (correctamente escrita), dibujada en
 * melódico y en armónico, con su número de semitonos. Suena al cambiar algo.
 */

const ALTERACIONES = [
  { valor: -1, texto: '♭' },
  { valor: 0, texto: '♮' },
  { valor: 1, texto: '♯' },
]

// Intervalos simples que se pueden elegir
const INTERVALOS = [
  [2, 'm'],
  [2, 'M'],
  [3, 'm'],
  [3, 'M'],
  [4, 'J'],
  [4, 'A'],
  [5, 'd'],
  [5, 'J'],
  [6, 'm'],
  [6, 'M'],
  [7, 'm'],
  [7, 'M'],
  [8, 'J'],
].map(([numero, calidad]) => ({
  id: `${numero}${calidad}`,
  numero,
  calidad,
  texto: `${abreviaturaIntervalo(numero, calidad)} · ${nombreIntervalo(numero, calidad)}`,
}))

function ExploradorIntervalos() {
  const [letra, setLetra] = useState(0)
  const [alteracion, setAlteracion] = useState(0)
  const [intervaloId, setIntervaloId] = useState('3M')
  const [ascendente, setAscendente] = useState(true)

  const calcular = (l, alt, id, asc) => {
    const { numero, calidad } = INTERVALOS.find((i) => i.id === id)
    // Hacia abajo se parte de la octava 5 para no bajar demasiado
    const base = { letra: l, alteracion: alt, octava: asc ? 4 : 5 }
    return [base, notaPorIntervalo(base, numero, calidad, asc)]
  }

  const [base, destino] = calcular(letra, alteracion, intervaloId, ascendente)
  const info = intervalo(base, destino)

  // Cambia una opción y toca el intervalo resultante
  function cambiar({ l = letra, alt = alteracion, id = intervaloId, asc = ascendente }) {
    setLetra(l)
    setAlteracion(alt)
    setIntervaloId(id)
    setAscendente(asc)
    const [a, b] = calcular(l, alt, id, asc)
    tocarIntervalo(a, b)
  }

  const notas = [
    { ...base, texto: nombreNota(base) },
    { ...destino, texto: nombreNota(destino) },
    { ...base, texto: 'a la vez' },
    { ...destino, simultanea: true },
  ]

  return (
    <div className="explorador-intervalos">
      <div className="explorador-intervalos-controles">
        <span className="explorador-intervalos-etiqueta">Nota de partida</span>
        <div className="explorador-intervalos-botones" role="group" aria-label="Nota de partida">
          {LETRAS.map((nombre, l) => (
            <button
              key={nombre}
              type="button"
              aria-pressed={letra === l}
              className={letra === l ? 'activo' : undefined}
              onClick={() => cambiar({ l })}
            >
              {nombre}
            </button>
          ))}
        </div>
        <div
          className="explorador-intervalos-botones explorador-intervalos-alteraciones"
          role="group"
          aria-label="Alteración"
        >
          {ALTERACIONES.map(({ valor, texto }) => (
            <button
              key={valor}
              type="button"
              aria-pressed={alteracion === valor}
              className={alteracion === valor ? 'activo' : undefined}
              onClick={() => cambiar({ alt: valor })}
            >
              {texto}
            </button>
          ))}
        </div>

        <label htmlFor="explorador-intervalo">Intervalo</label>
        <select
          id="explorador-intervalo"
          value={intervaloId}
          onChange={(e) => cambiar({ id: e.target.value })}
        >
          {INTERVALOS.map((i) => (
            <option key={i.id} value={i.id}>
              {i.texto}
            </option>
          ))}
        </select>

        <div className="explorador-intervalos-botones" role="group" aria-label="Dirección">
          {[true, false].map((asc) => (
            <button
              key={String(asc)}
              type="button"
              aria-pressed={ascendente === asc}
              className={ascendente === asc ? 'activo' : undefined}
              onClick={() => cambiar({ asc })}
            >
              {asc ? 'Ascendente' : 'Descendente'}
            </button>
          ))}
        </div>
      </div>

      <div className="explorador-intervalos-resultado">
        <Pentagrama notas={notas} />
        <p>
          <strong>
            {nombreNota(base)} → {nombreNota(destino)}
          </strong>
          : {info.nombre} {ascendente ? 'ascendente' : 'descendente'} ·{' '}
          {textoSemitonos(info.semitonos)}
        </p>
        <div className="explorador-intervalos-escuchar">
          <button type="button" onClick={() => tocarIntervalo(base, destino)}>
            <FontAwesomeIcon icon={faVolumeHigh} /> Melódico
          </button>
          <button type="button" onClick={() => tocarIntervalo(base, destino, true)}>
            <FontAwesomeIcon icon={faVolumeHigh} /> Armónico
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExploradorIntervalos
