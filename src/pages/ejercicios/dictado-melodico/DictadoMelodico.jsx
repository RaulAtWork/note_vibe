import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faCheck,
  faCircleDot,
  faDeleteLeft,
  faHeadphones,
  faMusic,
  faPlay,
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
import {
  FIGURAS,
  agruparCorcheas,
  finalesDeCompas,
  generarMelodia,
  generarRitmo,
  gradoDePaso,
  notaDePaso,
} from '../../../musica/melodias.js'
import { registrarSerie } from '../../../progreso.js'
import MarcoEjercicio from '../../../components/MarcoEjercicio.jsx'
import Pentagrama from '../../../components/Pentagrama.jsx'
import ResultadoSerie from '../../../components/ResultadoSerie.jsx'

/*
 * Ejercicio «Dictado melódico».
 *
 * Al empezar la serie suena la cadencia I–IV–V–I para situar la tonalidad y
 * después la melodía; en las siguientes preguntas solo suena la melodía. La
 * primera nota se da escrita y el usuario escribe el resto pulsando los
 * botones de las notas de la escala (cada botón suena al pulsarlo). Con
 * «Comprobar» se corrige: la melodía cuenta como acierto si todas las notas
 * son correctas.
 *
 * Si el ejercicio tiene `ritmo`, la melodía va en 4/4 con negras, blancas y
 * corcheas, suena precedida de cuatro clics de entrada, y hay que elegir
 * también la figura de cada nota.
 *
 * La configuración de cada ejercicio está en ./ejercicios.js.
 */

const SEGUNDOS_POR_ACORDE = 1
const DURACION_CADENCIA = 4 * SEGUNDOS_POR_ACORDE + 0.6
const SEGUNDOS_POR_NEGRA = 0.7
const SEGUNDOS_POR_CORCHEA = SEGUNDOS_POR_NEGRA / 2
const CORCHEAS_POR_COMPAS = 8 // 4/4

// Glifos de Bravura de las figuras completas (con plica), para los botones
const GLIFOS_FIGURA = { corchea: '', negra: '', blanca: '' }

function elegirTonalidad(tonalidad) {
  if (tonalidad === 'aleatoria') return tonalidadAleatoria()
  const ids = Array.isArray(tonalidad) ? tonalidad : [tonalidad]
  const id = ids[Math.floor(Math.random() * ids.length)]
  return TONALIDADES_MAYORES.find((t) => t.id === id)
}

function nuevaPregunta(ejercicio, anterior) {
  const ritmo = ejercicio.ritmo ? generarRitmo(ejercicio.ritmo.compases) : null
  const pasos = generarMelodia({
    ...ejercicio.melodia,
    notas: ritmo ? ritmo.length : ejercicio.melodia.notas,
    evitar: anterior?.map((e) => e.paso),
  })
  // Lista de notas { paso, figura }
  return pasos.map((paso, i) => ({ paso, figura: ritmo ? ritmo[i].figura : 'negra' }))
}

const duracion = (entradas) => entradas.reduce((s, e) => s + FIGURAS[e.figura].duracion, 0)

function tocarCadencia(tonalidad) {
  const tonica = midiDeNota(escalaMayor(tonalidad)[0])
  cadenciaPerfecta(tonica).forEach((acorde, i) =>
    tocarAcorde(acorde, { retraso: i * SEGUNDOS_POR_ACORDE, duracion: SEGUNDOS_POR_ACORDE * 0.9 }),
  )
}

// Toca una melodía; con `claqueta`, antes suenan cuatro clics (un compás de 4/4)
function tocarMelodia(tonalidad, octava, entradas, { retraso = 0, claqueta = false } = {}) {
  let t = retraso
  if (claqueta) {
    for (let i = 0; i < 4; i++) {
      tocarNota(i === 0 ? 96 : 91, { retraso: t, duracion: 0.05, volumen: 0.35 })
      t += SEGUNDOS_POR_NEGRA
    }
  }
  entradas.forEach(({ paso, figura }) => {
    const segundos = FIGURAS[figura].duracion * SEGUNDOS_POR_CORCHEA
    tocarNota(midiDeNota(notaDePaso(tonalidad, octava, paso)), {
      retraso: t,
      duracion: segundos * 0.9,
    })
    t += segundos
  })
}

function DictadoMelodico({ ejercicio, volverA }) {
  const { octava, ritmo } = ejercicio
  const totalIntentos = ejercicio.intentos
  const variasTonalidades = ejercicio.tonalidad === 'aleatoria' || Array.isArray(ejercicio.tonalidad)
  const duracionTotal = ritmo ? ritmo.compases * CORCHEAS_POR_COMPAS : null

  const [tonalidad, setTonalidad] = useState(() => elegirTonalidad(ejercicio.tonalidad))
  // 'inicio' | 'pregunta' | 'respondida' | 'terminado'
  const [fase, setFase] = useState('inicio')
  const [numero, setNumero] = useState(0) // pregunta actual (1..totalIntentos)
  const [solucion, setSolucion] = useState(null) // [{ paso, figura }]
  const [respuesta, setRespuesta] = useState([]) // [{ paso, figura }]
  const [figura, setFigura] = useState('negra') // figura elegida (solo con ritmo)
  const [aciertos, setAciertos] = useState(0)
  const [progreso, setProgreso] = useState(null) // progreso guardado al terminar

  const hayPregunta = fase === 'pregunta' || fase === 'respondida'
  const usado = duracion(respuesta)
  const completa = solucion
    ? ritmo
      ? usado === duracionTotal
      : respuesta.length === solucion.length
    : false

  // Con ritmo, una figura cabe si no se pasa del compás actual
  const cabe = (f) => {
    const d = FIGURAS[f].duracion
    return (usado % CORCHEAS_POR_COMPAS) + d <= CORCHEAS_POR_COMPAS && usado + d <= duracionTotal
  }

  const notaCorrecta = (e, i) =>
    solucion[i] && e.paso === solucion[i].paso && (!ritmo || e.figura === solucion[i].figura)
  const acertada =
    fase === 'respondida' &&
    respuesta.length === solucion.length &&
    respuesta.every(notaCorrecta)

  function preguntar(siguienteNumero, t = tonalidad, conCadencia = false) {
    const nueva = nuevaPregunta(ejercicio, solucion)
    setNumero(siguienteNumero)
    setSolucion(nueva)
    setRespuesta([nueva[0]]) // la primera nota se da escrita
    setFigura('negra')
    setFase('pregunta')
    if (conCadencia) tocarCadencia(t)
    tocarMelodia(t, octava, nueva, {
      retraso: conCadencia ? DURACION_CADENCIA : 0,
      claqueta: Boolean(ritmo),
    })
  }

  function empezarSerie(t = tonalidad) {
    setAciertos(0)
    setProgreso(null)
    preguntar(1, t, true)
  }

  // Vuelve al estado inicial: la serie en curso se descarta (no se guarda)
  function reiniciar() {
    setTonalidad(elegirTonalidad(ejercicio.tonalidad))
    setFase('inicio')
    setNumero(0)
    setSolucion(null)
    setRespuesta([])
    setFigura('negra')
    setAciertos(0)
    setProgreso(null)
  }

  function otraSerie() {
    const t = elegirTonalidad(ejercicio.tonalidad)
    setTonalidad(t)
    empezarSerie(t)
  }

  function anadirNota(paso) {
    if (fase !== 'pregunta' || completa) return
    const f = ritmo ? figura : 'negra'
    if (ritmo && !cabe(f)) return
    tocarNota(midiDeNota(notaDePaso(tonalidad, octava, paso)), { duracion: 0.8 })
    setRespuesta([...respuesta, { paso, figura: f }])
  }

  function borrarNota() {
    if (fase !== 'pregunta' || respuesta.length <= 1) return
    setRespuesta(respuesta.slice(0, -1))
  }

  function comprobar() {
    if (fase !== 'pregunta' || !completa) return
    const correcta = respuesta.length === solucion.length && respuesta.every(notaCorrecta)
    const nuevosAciertos = aciertos + (correcta ? 1 : 0)
    setAciertos(nuevosAciertos)
    setFase('respondida')
    if (numero === totalIntentos) {
      setProgreso(registrarSerie(ejercicio.id, nuevosAciertos, totalIntentos))
    }
  }

  // Notas para el pentagrama a partir de una lista { paso, figura }
  function paraPentagrama(entradas, { clases = [], conGrados = false } = {}) {
    const agrupadas = agruparCorcheas(entradas.map((e) => e.figura))
    return entradas.map((e, i) => {
      const nota = notaDePaso(tonalidad, octava, e.paso)
      return {
        ...nota,
        figura: e.figura,
        haz: agrupadas[i].haz,
        texto: nombreNota(nota),
        subtexto: conGrados ? GRADOS_ROMANOS[gradoDePaso(e.paso)] : undefined,
        clase: clases[i],
      }
    })
  }

  const barrasDe = (entradas) =>
    ritmo
      ? finalesDeCompas(
          entradas.map((e) => FIGURAS[e.figura].duracion),
          CORCHEAS_POR_COMPAS,
        )
      : []

  const clave = octava <= 3 ? 'fa' : 'sol'
  // Ancho reservado del pentagrama: el número de notas (o el máximo, con ritmo)
  const huecos = ritmo ? 10 : ejercicio.melodia.notas
  const estiloPentagrama = { maxWidth: `${(huecos * 48 + 130) * 1.25}px` }

  const clasesRespuesta = respuesta.map((e, i) =>
    i === 0 ? 'dada' : fase === 'respondida' ? (notaCorrecta(e, i) ? 'correcta' : 'incorrecta') : undefined,
  )

  // Botones de las notas de la escala dentro del rango del ejercicio
  const [pasoMin, pasoMax] = ejercicio.melodia.rango
  const teclas = []
  for (let paso = pasoMin; paso <= pasoMax; paso++) {
    const nota = notaDePaso(tonalidad, octava, paso)
    teclas.push({ paso, nota, nombre: nombreNota(nota) })
  }
  const nombreRepetido = (nombre) => teclas.filter((t) => t.nombre === nombre).length > 1

  const notasEnTexto = ritmo
    ? `una melodía de ${ritmo.compases} compases en 4/4 (antes suenan cuatro clics de entrada)`
    : `una melodía de ${ejercicio.melodia.notas} notas`

  const instrucciones = (
    <>
      {variasTonalidades ? 'Tonalidad de esta serie' : 'Tonalidad'}:{' '}
      <strong>{tonalidad.nombre}</strong>. Escucha la cadencia I–IV–V–I y {notasEnTexto}. La
      primera nota ya está escrita:{' '}
      {ritmo ? 'escribe la figura y la nota de cada sonido.' : 'escribe el resto.'}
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
          onOtraSerie={otraSerie}
          volverA={volverA}
        />
      ) : (
        <>
          <div className="dictado-accion">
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
                <button
                  type="button"
                  onClick={() => tocarMelodia(tonalidad, octava, solucion, { claqueta: Boolean(ritmo) })}
                >
                  <FontAwesomeIcon icon={faVolumeHigh} /> Repetir melodía
                </button>
                <button type="button" onClick={() => tocarMelodia(tonalidad, octava, solucion.slice(0, 1))}>
                  <FontAwesomeIcon icon={faCircleDot} /> Nota inicial
                </button>
              </>
            )}
            {fase === 'respondida' && (
              <button
                type="button"
                onClick={() => tocarMelodia(tonalidad, octava, respuesta, { claqueta: Boolean(ritmo) })}
              >
                <FontAwesomeIcon icon={faHeadphones} /> Mi respuesta
              </button>
            )}
            {fase === 'respondida' && (
              <button
                type="button"
                className="dictado-siguiente"
                onClick={() =>
                  numero < totalIntentos ? preguntar(numero + 1) : setFase('terminado')
                }
              >
                {numero < totalIntentos ? 'Siguiente' : 'Ver resultado'}{' '}
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            )}
          </div>

          {hayPregunta && (
            <div className="dictado-pentagrama" style={estiloPentagrama}>
              <Pentagrama
                clave={clave}
                compas={ritmo ? '4/4' : null}
                notas={paraPentagrama(respuesta, { clases: clasesRespuesta })}
                barras={barrasDe(respuesta)}
                minNotas={huecos}
              />
            </div>
          )}

          {fase === 'respondida' && (
            <p className={`dictado-resultado ${acertada ? 'acierto' : 'fallo'}`} role="status">
              {acertada ? '¡Correcto!' : 'No. Así era la melodía:'}
            </p>
          )}

          {fase === 'respondida' && !acertada && (
            <div className="dictado-pentagrama" style={estiloPentagrama}>
              <Pentagrama
                clave={clave}
                compas={ritmo ? '4/4' : null}
                notas={paraPentagrama(solucion, { conGrados: true })}
                barras={barrasDe(solucion)}
                minNotas={huecos}
              />
            </div>
          )}

          {fase === 'pregunta' && (
            <div className="dictado-entrada">
              {ritmo && (
                <div className="dictado-figuras" role="group" aria-label="Figura">
                  {['corchea', 'negra', 'blanca'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={figura === f}
                      className={figura === f ? 'activa' : undefined}
                      disabled={fase !== 'pregunta' || !cabe(f)}
                      onClick={() => setFigura(f)}
                      title={FIGURAS[f].nombre}
                    >
                      <span className="dictado-figura-glifo" aria-hidden="true">
                        {GLIFOS_FIGURA[f]}
                      </span>
                      {FIGURAS[f].nombre}
                    </button>
                  ))}
                </div>
              )}

              <div className="dictado-teclas" role="group" aria-label="Notas">
                {teclas.map(({ paso, nota, nombre }) => (
                  <button
                    key={paso}
                    type="button"
                    disabled={fase !== 'pregunta' || completa || (ritmo && !cabe(figura))}
                    onClick={() => anadirNota(paso)}
                  >
                    <span className="dictado-tecla-nombre">
                      {nombre}
                      {nombreRepetido(nombre) && <sub>{nota.octava}</sub>}
                    </span>
                    <span className="dictado-tecla-grado">{GRADOS_ROMANOS[gradoDePaso(paso)]}</span>
                  </button>
                ))}
              </div>

              <div className="dictado-edicion">
                <button
                  type="button"
                  disabled={fase !== 'pregunta' || respuesta.length <= 1}
                  onClick={borrarNota}
                >
                  <FontAwesomeIcon icon={faDeleteLeft} /> Borrar
                </button>
                <button
                  type="button"
                  className="dictado-comprobar"
                  disabled={fase !== 'pregunta' || !completa}
                  onClick={comprobar}
                >
                  <FontAwesomeIcon icon={faCheck} /> Comprobar
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </MarcoEjercicio>
  )
}

export default DictadoMelodico
