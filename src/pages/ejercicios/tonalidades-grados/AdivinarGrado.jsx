import { useState } from 'react'
import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faFlagCheckered,
  faMusic,
  faPlay,
  faRotateRight,
  faVolumeHigh,
} from '@fortawesome/free-solid-svg-icons'
import { tocarAcorde, tocarNota } from '../../../audio/piano.js'
import {
  GRADOS_ROMANOS,
  TONALIDADES_MAYORES,
  cadenciaPerfecta,
  escalaMayor,
  midiDeNota,
  nombreNota,
  tonalidadAleatoria,
} from '../../../musica/teoria.js'
import { porcentaje, registrarSerie } from '../../../progreso.js'
import MarcoEjercicio from '../../../components/MarcoEjercicio.jsx'
import Pentagrama from '../../../components/Pentagrama.jsx'

/*
 * Ejercicio «Adivinar el grado».
 *
 * Al empezar la serie suena la cadencia I–IV–V–I para situar la tonalidad y,
 * después, una nota de la escala; en las siguientes preguntas solo suena la
 * nota. El usuario puede volver a oír la cadencia o la nota con sus botones.
 * Se juega en series de `ejercicio.intentos` preguntas.
 *
 * Si `ejercicio.tonalidad` es 'aleatoria', se elige una tonalidad al azar que
 * se mantiene durante toda la serie.
 *
 * `ejercicio.octava` indica en qué octava suenan las notas del grado (4 por
 * defecto; la cadencia siempre suena alrededor de la octava 4). Si en su lugar
 * hay `ejercicio.octavas` (p. ej. [3, 4, 5]), cada pregunta usa una de ellas
 * al azar. Con octava 3 o inferior, el pentagrama se muestra en clave de fa.
 */

const SEGUNDOS_POR_ACORDE = 1
const DURACION_CADENCIA = 4 * SEGUNDOS_POR_ACORDE + 0.6

function gradoAleatorio(grados, anterior) {
  // Evita repetir el mismo grado dos veces seguidas
  const posibles = grados.length > 1 ? grados.filter((g) => g !== anterior) : grados
  return posibles[Math.floor(Math.random() * posibles.length)]
}

function listaGrados(grados) {
  if (grados.length === 7) return 'del I al VII'
  const romanos = grados.map((g) => GRADOS_ROMANOS[g])
  return `${romanos.slice(0, -1).join(', ')} o ${romanos.at(-1)}`
}

function elegirTonalidad(ejercicio) {
  return ejercicio.tonalidad === 'aleatoria'
    ? tonalidadAleatoria()
    : TONALIDADES_MAYORES.find((t) => t.id === ejercicio.tonalidad)
}

function tocarCadencia(tonalidad) {
  const tonica = midiDeNota(escalaMayor(tonalidad)[0])
  cadenciaPerfecta(tonica).forEach((acorde, i) =>
    tocarAcorde(acorde, { retraso: i * SEGUNDOS_POR_ACORDE, duracion: SEGUNDOS_POR_ACORDE * 0.9 }),
  )
}

function tocarGrado(tonalidad, octava, grado, retraso = 0) {
  tocarNota(midiDeNota(escalaMayor(tonalidad, octava)[grado]), { retraso, duracion: 1.5 })
}

function octavaInicial(octavas) {
  return octavas.includes(4) ? 4 : octavas[0]
}

function AdivinarGrado({ ejercicio, volverA }) {
  const aleatoria = ejercicio.tonalidad === 'aleatoria'
  const totalIntentos = ejercicio.intentos
  const octavas = ejercicio.octavas ?? [ejercicio.octava ?? 4]

  const [tonalidad, setTonalidad] = useState(() => elegirTonalidad(ejercicio))
  // 'inicio' | 'pregunta' | 'respondida' | 'terminado'
  const [fase, setFase] = useState('inicio')
  const [numero, setNumero] = useState(0) // pregunta actual (1..totalIntentos)
  const [grado, setGrado] = useState(null)
  const [respuesta, setRespuesta] = useState(null)
  const [aciertos, setAciertos] = useState(0)
  const [progreso, setProgreso] = useState(null) // progreso guardado al terminar
  const [octava, setOctava] = useState(() => octavaInicial(octavas)) // de la pregunta actual

  const escala = escalaMayor(tonalidad, octava)

  function preguntar(siguienteNumero, t = tonalidad, conCadencia = false) {
    const g = gradoAleatorio(ejercicio.grados, grado)
    const o = octavas[Math.floor(Math.random() * octavas.length)]
    setNumero(siguienteNumero)
    setGrado(g)
    setOctava(o)
    setRespuesta(null)
    setFase('pregunta')
    if (conCadencia) tocarCadencia(t)
    tocarGrado(t, o, g, conCadencia ? DURACION_CADENCIA : 0)
  }

  function empezarSerie(t = tonalidad) {
    setAciertos(0)
    setProgreso(null)
    preguntar(1, t, true)
  }

  // Vuelve al estado inicial: la serie en curso se descarta (no se guarda).
  // Con tonalidad aleatoria, se elige otra.
  function reiniciar() {
    setTonalidad(elegirTonalidad(ejercicio))
    setFase('inicio')
    setNumero(0)
    setGrado(null)
    setOctava(octavaInicial(octavas))
    setRespuesta(null)
    setAciertos(0)
    setProgreso(null)
  }

  function otraSerie() {
    const t = elegirTonalidad(ejercicio)
    setTonalidad(t)
    empezarSerie(t)
  }

  function responder(g) {
    if (fase !== 'pregunta') return
    const correcta = g === grado
    const nuevosAciertos = aciertos + (correcta ? 1 : 0)
    setRespuesta(g)
    setAciertos(nuevosAciertos)
    setFase('respondida')
    if (numero === totalIntentos) {
      setProgreso(registrarSerie(ejercicio.id, nuevosAciertos, totalIntentos))
    }
  }

  function claseOpcion(g) {
    if (fase !== 'respondida') return undefined
    if (g === grado) return 'correcta'
    if (g === respuesta) return 'incorrecta'
    return undefined
  }

  const notasPentagrama = escala.slice(0, 7).map((nota, i) => ({
    ...nota,
    texto: nombreNota(nota),
    subtexto: GRADOS_ROMANOS[i],
  }))

  const hayPregunta = fase === 'pregunta' || fase === 'respondida'

  const instrucciones = (
    <>
      {aleatoria && (
        <>
          Tonalidad de esta serie: <strong>{tonalidad.nombre}</strong>.{' '}
        </>
      )}
      Escucha la cadencia I–IV–V–I
      {!aleatoria && (
        <>
          {' '}de <strong>{tonalidad.nombre}</strong>
        </>
      )}{' '}
      y después una nota. ¿Qué grado es?{' '}
      <span style={{ whiteSpace: 'nowrap' }}>({listaGrados(ejercicio.grados)})</span>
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
        <div className="adivinar-grado-final">
          <FontAwesomeIcon icon={faFlagCheckered} className="adivinar-grado-final-icono" />
          <h3>Serie completada</h3>
          <p className="adivinar-grado-final-nota">
            {aciertos} / {totalIntentos}
          </p>
          {progreso && (
            <p className="adivinar-grado-final-detalle">
              Mejor serie: {progreso.mejor.aciertos} / {progreso.mejor.intentos} ·
              Media: {porcentaje(progreso)} % en {progreso.series}{' '}
              {progreso.series === 1 ? 'serie' : 'series'}
            </p>
          )}
          <div className="adivinar-grado-final-acciones">
            <button type="button" onClick={otraSerie}>
              <FontAwesomeIcon icon={faRotateRight} /> Otra serie
            </button>
            <Link to={volverA}>Volver a la lista</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="adivinar-grado-accion">
            {fase === 'inicio' && (
              <button type="button" onClick={() => empezarSerie()}>
                <FontAwesomeIcon icon={faPlay} /> Empezar
              </button>
            )}
            {hayPregunta && (
              <>
                <button type="button" onClick={() => tocarCadencia(tonalidad)}>
                  <FontAwesomeIcon icon={faMusic} /> Cadencia
                </button>
                <button type="button" onClick={() => tocarGrado(tonalidad, octava, grado)}>
                  <FontAwesomeIcon icon={faVolumeHigh} /> Repetir nota
                </button>
              </>
            )}
            {fase === 'respondida' && numero < totalIntentos && (
              <button
                type="button"
                className="adivinar-grado-siguiente"
                onClick={() => preguntar(numero + 1)}
              >
                Siguiente <FontAwesomeIcon icon={faArrowRight} />
              </button>
            )}
            {fase === 'respondida' && numero === totalIntentos && (
              <button
                type="button"
                className="adivinar-grado-siguiente"
                onClick={() => setFase('terminado')}
              >
                Ver resultado <FontAwesomeIcon icon={faArrowRight} />
              </button>
            )}
          </div>

          <div className="adivinar-grado-opciones" role="group" aria-label="Respuesta">
            {ejercicio.grados.map((g) => (
              <button
                key={g}
                type="button"
                className={claseOpcion(g)}
                disabled={fase !== 'pregunta'}
                onClick={() => responder(g)}
              >
                {GRADOS_ROMANOS[g]}
              </button>
            ))}
          </div>

          <p
            className={`adivinar-grado-resultado ${
              fase === 'respondida' ? (respuesta === grado ? 'acierto' : 'fallo') : ''
            }`}
            role="status"
          >
            {fase === 'respondida' &&
              `${respuesta === grado ? '¡Correcto!' : 'No.'} Era el ${
                GRADOS_ROMANOS[grado]
              } (${nombreNota(escala[grado])}).`}
          </p>

          <div className="adivinar-grado-pentagrama">
            <Pentagrama
              clave={octava <= 3 ? 'fa' : 'sol'}
              notas={notasPentagrama}
              resaltada={fase === 'respondida' ? grado : null}
            />
          </div>
        </>
      )}
    </MarcoEjercicio>
  )
}

export default AdivinarGrado
