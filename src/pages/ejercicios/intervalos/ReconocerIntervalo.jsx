import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faPlay, faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import { tocarNota } from '../../../audio/piano.js'
import {
  TONALIDADES_MAYORES,
  intervalo,
  midiDeNota,
  nombreNota,
  notaPorIntervalo,
} from '../../../musica/teoria.js'
import { notaDePaso } from '../../../musica/melodias.js'
import { registrarSerie } from '../../../progreso.js'
import MarcoEjercicio from '../../../components/MarcoEjercicio.jsx'
import Pentagrama from '../../../components/Pentagrama.jsx'
import ResultadoSerie from '../../../components/ResultadoSerie.jsx'
import { leerIntervalo } from './ejercicios.js'

/*
 * Ejercicio «Reconocer el intervalo» (de oído).
 *
 * Suenan dos notas de la escala de la tonalidad, una tras otra y hacia
 * arriba, y el usuario dice qué intervalo forman eligiendo entre los del
 * ejercicio. La primera nota se ve en el pentagrama desde el principio; la
 * segunda aparece al responder.
 *
 * Tras responder, cada botón de intervalo hace sonar ese intervalo desde la
 * misma nota grave, para comparar cómo suenan (y lo muestra en el pentagrama).
 *
 * Primero se elige el intervalo al azar (así todos salen con la misma
 * frecuencia) y luego una de las parejas de notas de la escala que lo forman.
 */

const SEGUNDOS_ENTRE_NOTAS = 0.8

// Todas las parejas de notas de la escala (empezando en la octava 4) que forman cada intervalo
function parejasPorIntervalo(tonalidad, intervalos) {
  const parejas = {}
  intervalos.forEach(({ id, numero, calidad }) => {
    parejas[id] = []
    for (let inicio = 0; inicio < 7; inicio++) {
      const grave = notaDePaso(tonalidad, 4, inicio)
      const aguda = notaDePaso(tonalidad, 4, inicio + numero - 1)
      const info = intervalo(grave, aguda)
      if (info.numero === numero && info.calidad === calidad) parejas[id].push([grave, aguda])
    }
  })
  return parejas
}

function tocarPareja([grave, aguda]) {
  tocarNota(midiDeNota(grave), { duracion: SEGUNDOS_ENTRE_NOTAS * 1.1 })
  tocarNota(midiDeNota(aguda), { retraso: SEGUNDOS_ENTRE_NOTAS, duracion: 1.4 })
}

const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)]

function ReconocerIntervalo({ ejercicio, volverA }) {
  const totalIntentos = ejercicio.intentos
  const tonalidad = TONALIDADES_MAYORES.find((t) => t.id === ejercicio.tonalidad)
  const intervalos = ejercicio.intervalos.map(leerIntervalo)
  const parejas = parejasPorIntervalo(tonalidad, intervalos)

  // 'inicio' | 'pregunta' | 'respondida' | 'terminado'
  const [fase, setFase] = useState('inicio')
  const [numero, setNumero] = useState(0) // pregunta actual (1..totalIntentos)
  const [pregunta, setPregunta] = useState(null) // { intervaloId, pareja }
  const [respuesta, setRespuesta] = useState(null) // id del intervalo elegido
  const [comparando, setComparando] = useState(null) // id del intervalo escuchado tras responder
  const [aciertos, setAciertos] = useState(0)
  const [progreso, setProgreso] = useState(null) // progreso guardado al terminar

  function preguntar(siguienteNumero) {
    // Evita repetir exactamente la misma pareja de notas dos veces seguidas
    let nueva
    do {
      const intervaloId = alAzar(ejercicio.intervalos)
      nueva = { intervaloId, pareja: alAzar(parejas[intervaloId]) }
    } while (
      pregunta &&
      nueva.intervaloId === pregunta.intervaloId &&
      nueva.pareja === pregunta.pareja &&
      Object.values(parejas).flat().length > 1
    )
    setNumero(siguienteNumero)
    setPregunta(nueva)
    setRespuesta(null)
    setComparando(null)
    setFase('pregunta')
    tocarPareja(nueva.pareja)
  }

  function empezarSerie() {
    setAciertos(0)
    setProgreso(null)
    preguntar(1)
  }

  // Vuelve al estado inicial: la serie en curso se descarta (no se guarda)
  function reiniciar() {
    setFase('inicio')
    setNumero(0)
    setPregunta(null)
    setRespuesta(null)
    setComparando(null)
    setAciertos(0)
    setProgreso(null)
  }

  function responder(id) {
    if (fase !== 'pregunta') return
    const nuevosAciertos = aciertos + (id === pregunta.intervaloId ? 1 : 0)
    setRespuesta(id)
    setAciertos(nuevosAciertos)
    setFase('respondida')
    if (numero === totalIntentos) {
      setProgreso(registrarSerie(ejercicio.id, nuevosAciertos, totalIntentos))
    }
  }

  // Pareja de notas de un intervalo cualquiera desde la nota grave de la pregunta
  function parejaDesdeBase(id) {
    const { numero: num, calidad } = leerIntervalo(id)
    const base = pregunta.pareja[0]
    return [base, notaPorIntervalo(base, num, calidad)]
  }

  // Tras responder, los botones sirven para escuchar cada intervalo desde la misma nota
  function escuchar(id) {
    setComparando(id)
    tocarPareja(parejaDesdeBase(id))
  }

  function repetirIntervalo() {
    setComparando(null)
    tocarPareja(pregunta.pareja)
  }

  function claseOpcion(id) {
    if (fase !== 'respondida') return undefined
    const clases = []
    if (id === pregunta.intervaloId) clases.push('correcta')
    else if (id === respuesta) clases.push('incorrecta')
    if (id === comparando) clases.push('sonando')
    return clases.join(' ') || undefined
  }

  const hayPregunta = fase === 'pregunta' || fase === 'respondida'
  const acertada = fase === 'respondida' && respuesta === pregunta.intervaloId
  const correcto = pregunta && leerIntervalo(pregunta.intervaloId)

  // Pentagrama: la primera nota siempre; la segunda, al responder (o la del
  // intervalo que se está comparando)
  const parejaVisible =
    pregunta && fase === 'respondida' && comparando ? parejaDesdeBase(comparando) : pregunta?.pareja
  const notasPentagrama = pregunta
    ? parejaVisible
        .slice(0, fase === 'respondida' ? 2 : 1)
        .map((nota) => ({ ...nota, texto: nombreNota(nota) }))
    : []

  const instrucciones = (
    <>
      Escucha dos notas de <strong>{tonalidad.nombre}</strong>, la segunda más aguda. ¿Qué
      intervalo forman?{' '}
      <span style={{ whiteSpace: 'nowrap' }}>
        ({intervalos.map((i) => i.abreviatura).join(', ')})
      </span>
    </>
  )

  return (
    <MarcoEjercicio
      titulo={ejercicio.titulo}
      nivel={ejercicio.nivel}
      volverA={volverA}
      instrucciones={instrucciones}
      intento={numero}
      totalIntentos={totalIntentos}
      aciertos={aciertos}
      onReiniciar={reiniciar}
      puedeReiniciar={fase !== 'inicio'}
    >
      {fase === 'terminado' ? (
        <ResultadoSerie
          aciertos={aciertos}
          totalIntentos={totalIntentos}
          progreso={progreso}
          onOtraSerie={empezarSerie}
          volverA={volverA}
        />
      ) : (
        <>
          <div className="intervalo-accion">
            {fase === 'inicio' && (
              <button type="button" onClick={empezarSerie}>
                <FontAwesomeIcon icon={faPlay} /> Empezar
              </button>
            )}
            {hayPregunta && (
              <button type="button" onClick={repetirIntervalo}>
                <FontAwesomeIcon icon={faVolumeHigh} /> Repetir intervalo
              </button>
            )}
            {fase === 'respondida' && (
              <button
                type="button"
                className="intervalo-siguiente"
                onClick={() =>
                  numero < totalIntentos ? preguntar(numero + 1) : setFase('terminado')
                }
              >
                {numero < totalIntentos ? 'Siguiente' : 'Ver resultado'}{' '}
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            )}
          </div>

          <div className="intervalo-opciones" role="group" aria-label="Respuesta">
            {intervalos.map((i) => (
              <button
                key={i.id}
                type="button"
                className={claseOpcion(i.id)}
                disabled={fase !== 'pregunta' && fase !== 'respondida'}
                onClick={() => (fase === 'respondida' ? escuchar(i.id) : responder(i.id))}
                title={
                  fase === 'respondida'
                    ? `Escuchar ${i.nombre} desde ${nombreNota(pregunta.pareja[0])}`
                    : undefined
                }
              >
                <span className="intervalo-opcion-abreviatura">{i.abreviatura}</span>
                <span className="intervalo-opcion-nombre">{i.nombre}</span>
              </button>
            ))}
          </div>

          <p
            className={`intervalo-resultado ${
              fase === 'respondida' ? (acertada ? 'acierto' : 'fallo') : ''
            }`}
            role="status"
          >
            {fase === 'respondida' &&
              `${acertada ? '¡Correcto!' : 'No.'} ${nombreNota(pregunta.pareja[0])}–${nombreNota(
                pregunta.pareja[1],
              )} es una ${correcto.nombre} (${correcto.abreviatura}).`}
          </p>

          <p className="intervalo-comparar">
            {fase === 'respondida' &&
              (comparando
                ? `Sonando: ${nombreNota(pregunta.pareja[0])}–${nombreNota(
                    parejaDesdeBase(comparando)[1],
                  )}, ${leerIntervalo(comparando).nombre} (${leerIntervalo(comparando).abreviatura}).`
                : `Pulsa cualquier intervalo para escucharlo desde ${nombreNota(pregunta.pareja[0])}.`)}
          </p>

          <div className="intervalo-pentagrama">
            <Pentagrama notas={notasPentagrama} minNotas={2} />
          </div>
        </>
      )}
    </MarcoEjercicio>
  )
}

export default ReconocerIntervalo
