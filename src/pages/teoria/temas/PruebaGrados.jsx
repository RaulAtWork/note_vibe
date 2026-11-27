import { useState } from 'react'
import { tocarNota } from '../../../audio/piano.js'
import {
  GRADOS_ROMANOS,
  TONALIDADES_MAYORES,
  escalaMayor,
  midiDeNota,
  nombreNota,
} from '../../../musica/teoria.js'
import Pentagrama from '../../../components/Pentagrama.jsx'

// Los 7 grados de la escala más el VIII (la tónica una octava más arriba)
const GRADOS = [...GRADOS_ROMANOS, 'VIII']

/*
 * «Pruébalo» del tema Sensación de cada grado: se elige una tonalidad y, al
 * pulsar un grado, suena esa nota y se resalta en el pentagrama de la escala.
 */
function PruebaGrados() {
  const [tonalidadId, setTonalidadId] = useState(TONALIDADES_MAYORES[0].id)
  const [grado, setGrado] = useState(null) // índice 0..7

  const tonalidad = TONALIDADES_MAYORES.find((t) => t.id === tonalidadId)
  const escala = escalaMayor(tonalidad)

  const notasPentagrama = escala.map((nota, i) => ({
    ...nota,
    texto: nombreNota(nota),
    subtexto: GRADOS[i],
  }))

  function tocarGrado(indice) {
    setGrado(indice)
    tocarNota(midiDeNota(escala[indice]))
  }

  return (
    <div className="prueba-grados">
      <div className="prueba-grados-controles">
        <label htmlFor="prueba-tonalidad">Tonalidad</label>
        <select
          id="prueba-tonalidad"
          value={tonalidadId}
          onChange={(e) => setTonalidadId(e.target.value)}
        >
          {TONALIDADES_MAYORES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre}
            </option>
          ))}
        </select>

        <span className="prueba-grados-etiqueta">Grado</span>
        <div className="prueba-grados-botones" role="group" aria-label="Grado">
          {GRADOS.map((romano, i) => (
            <button
              key={romano}
              type="button"
              className={i === grado ? 'activo' : undefined}
              aria-pressed={i === grado}
              onClick={() => tocarGrado(i)}
            >
              {romano}
            </button>
          ))}
        </div>
      </div>

      <div className="prueba-grados-pentagrama">
        <Pentagrama notas={notasPentagrama} resaltada={grado} />
      </div>
    </div>
  )
}

export default PruebaGrados
