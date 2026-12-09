import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faCheck,
  faDeleteLeft,
  faHeadphones,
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
 * botones de las notas de la escala (los botones no suenan: solo se puede
 * volver a oír la cadencia y la melodía). Con
 * «Comprobar» se corrige: la melodía cuenta como acierto si todas las notas
 * son correctas.
 *
 * Si el ejercicio tiene `ritmo`, la melodía va en 4/4 con negras, blancas y
 * corcheas (y, según el ejercicio, silencios, síncopas y contratiempos), suena
 * al tempo indicado precedida de un clic de entrada, y hay que elegir
 * también la figura de cada nota. Los silencios se escriben con sus propios
 * botones.
 *
 * Las melodías de más de dos compases se escriben en líneas de dos compases.
 * Con un solo intento (lo normal en los dictados), tras comprobar se ve la
 * corrección y el botón «Otro dictado»; no hay pantalla de resultado.
 *
 * La configuración de cada ejercicio está en ./ejercicios.js.
 */

const SEGUNDOS_POR_ACORDE = 1
const DURACION_CADENCIA = 4 * SEGUNDOS_POR_ACORDE + 0.6
const PPM_POR_DEFECTO = 86 // tempo si el ejercicio no indica `ritmo.ppm`
const CORCHEAS_POR_COMPAS = 8 // 4/4
const COMPASES_POR_LINEA = 2
const CORCHEAS_POR_LINEA = CORCHEAS_POR_COMPAS * COMPASES_POR_LINEA
const MAX_ELEMENTOS_POR_LINEA = 10 // notas y silencios como máximo en cada línea
const MIN_SONIDOS_POR_COMPAS = 2 // notas (sin silencios) como mínimo, de media por compás

// Glifos de Bravura de las figuras completas (con plica) y de los silencios, para los botones
const GLIFOS_FIGURA = { corchea: '', negra: '', blanca: '' }
const GLIFOS_SILENCIO = { negra: '', corchea: '' }
const NOMBRES_SILENCIO = { negra: 'Silencio de negra', corchea: 'Silencio de corchea' }

function elegirTonalidad(tonalidad) {
  if (tonalidad === 'aleatoria') return tonalidadAleatoria()
  const ids = Array.isArray(tonalidad) ? tonalidad : [tonalidad]
  const id = ids[Math.floor(Math.random() * ids.length)]
  return TONALIDADES_MAYORES.find((t) => t.id === id)
}

// Reparte una lista { figura } en líneas de COMPASES_POR_LINEA compases:
// [{ desde, hasta }] índices de cada línea (vacía si aún no tiene nada)
function lineasDe(entradas, numLineas) {
  const lineas = Array.from({ length: numLineas }, () => null)
  let posicion = 0
  entradas.forEach((e, i) => {
    const l = Math.floor(posicion / CORCHEAS_POR_LINEA)
    if (lineas[l]) lineas[l].hasta = i + 1
    else lineas[l] = { desde: i, hasta: i + 1 }
    posicion += FIGURAS[e.figura].duracion
  })
  return lineas.map((l) => l ?? { desde: entradas.length, hasta: entradas.length })
}

// Ritmo al azar con como mucho MAX_ELEMENTOS_POR_LINEA notas y silencios por línea
function nuevoRitmo({ compases, ...opciones }) {
  const numLineas = Math.ceil(compases / COMPASES_POR_LINEA)
  for (;;) {
    const ritmo = generarRitmo(compases, MAX_ELEMENTOS_POR_LINEA * numLineas, {
      minSonidos: MIN_SONIDOS_POR_COMPAS * compases,
      ...opciones,
    })
    const lineas = lineasDe(ritmo, numLineas)
    if (lineas.every(({ desde, hasta }) => hasta - desde <= MAX_ELEMENTOS_POR_LINEA)) return ritmo
  }
}

function nuevaPregunta(ejercicio, anterior) {
  const ritmo = ejercicio.ritmo
    ? nuevoRitmo(ejercicio.ritmo)
    : Array.from({ length: ejercicio.melodia.notas }, () => ({ figura: 'negra' }))
  const pasos = generarMelodia({
    ...ejercicio.melodia,
    notas: ritmo.filter((f) => !f.silencio).length,
    evitar: anterior?.filter((e) => !e.silencio).map((e) => e.paso),
  })
  // Lista de notas { paso, figura } y silencios { paso: null, figura, silencio: true }
  let n = 0
  return ritmo.map(({ figura, silencio }) =>
    silencio ? { paso: null, figura, silencio: true } : { paso: pasos[n++], figura },
  )
}

const duracion = (entradas) => entradas.reduce((s, e) => s + FIGURAS[e.figura].duracion, 0)

function tocarCadencia(tonalidad) {
  const tonica = midiDeNota(escalaMayor(tonalidad)[0])
  cadenciaPerfecta(tonica).forEach((acorde, i) =>
    tocarAcorde(acorde, { retraso: i * SEGUNDOS_POR_ACORDE, duracion: SEGUNDOS_POR_ACORDE * 0.9 }),
  )
}

// Toca una melodía al tempo `ppm`; con `claqueta`, antes suena un clic y la
// melodía empieza un pulso después. Los silencios solo dejan pasar su tiempo.
function tocarMelodia(
  tonalidad,
  octava,
  entradas,
  { retraso = 0, claqueta = false, ppm = PPM_POR_DEFECTO } = {},
) {
  const segundosPorNegra = 60 / ppm
  const segundosPorCorchea = segundosPorNegra / 2
  let t = retraso
  if (claqueta) {
    tocarNota(96, { retraso: t, duracion: 0.05, volumen: 0.35 })
    t += segundosPorNegra
  }
  entradas.forEach(({ paso, figura, silencio }) => {
    const segundos = FIGURAS[figura].duracion * segundosPorCorchea
    if (!silencio) {
      tocarNota(midiDeNota(notaDePaso(tonalidad, octava, paso)), {
        retraso: t,
        duracion: segundos * 0.9,
      })
    }
    t += segundos
  })
}

function DictadoMelodico({ ejercicio, volverA }) {
  const { octava, ritmo } = ejercicio
  const totalIntentos = ejercicio.intentos
  const variasTonalidades = ejercicio.tonalidad === 'aleatoria' || Array.isArray(ejercicio.tonalidad)
  const duracionTotal = ritmo ? ritmo.compases * CORCHEAS_POR_COMPAS : null
  const ppm = ritmo?.ppm ?? PPM_POR_DEFECTO
  const numLineas = ritmo ? Math.ceil(ritmo.compases / COMPASES_POR_LINEA) : 1
  const unSoloIntento = totalIntentos === 1
  // Opciones para tocar la melodía completa (claqueta solo con ritmo)
  const comoMelodia = { claqueta: Boolean(ritmo), ppm }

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
    solucion[i] &&
    Boolean(e.silencio) === Boolean(solucion[i].silencio) &&
    e.paso === solucion[i].paso &&
    (!ritmo || e.figura === solucion[i].figura)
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
      ...comoMelodia,
      retraso: conCadencia ? DURACION_CADENCIA : 0,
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
    setRespuesta([...respuesta, { paso, figura: f }])
  }

  function anadirSilencio(f) {
    if (fase !== 'pregunta' || completa || !cabe(f)) return
    setRespuesta([...respuesta, { paso: null, figura: f, silencio: true }])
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
    const agrupadas = agruparCorcheas(entradas)
    return entradas.map((e, i) => {
      if (e.silencio) return { silencio: true, figura: e.figura, clase: clases[i] }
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
  // Ancho reservado de cada línea: el número de notas (o el máximo, con ritmo)
  const huecos = ritmo ? MAX_ELEMENTOS_POR_LINEA : ejercicio.melodia.notas
  const estiloPentagrama = { maxWidth: `${(huecos * 48 + 130) * 1.25}px` }

  // Melodía en una o varias líneas de pentagrama (la indicación de compás, solo en la primera)
  function partitura(entradas, opciones) {
    const notas = paraPentagrama(entradas, opciones)
    const lineas = ritmo ? lineasDe(entradas, numLineas) : [{ desde: 0, hasta: entradas.length }]
    return (
      <div className="dictado-pentagrama" style={estiloPentagrama}>
        {lineas.map(({ desde, hasta }, l) => (
          <Pentagrama
            key={l}
            clave={clave}
            compas={ritmo && l === 0 ? '4/4' : null}
            notas={notas.slice(desde, hasta)}
            barras={barrasDe(entradas.slice(desde, hasta))}
            minNotas={huecos}
          />
        ))}
      </div>
    )
  }

  const clasesRespuesta = respuesta.map((e, i) =>
    i === 0 ? 'dada' : fase === 'respondida' ? (notaCorrecta(e, i) ? 'correcta' : 'incorrecta') : undefined,
  )

  // Botones de las notas de la escala dentro del rango del ejercicio
  // (solo los grados permitidos, si el ejercicio los limita)
  const [pasoMin, pasoMax] = ejercicio.melodia.rango
  const { grados } = ejercicio.melodia
  const teclas = []
  for (let paso = pasoMin; paso <= pasoMax; paso++) {
    if (grados && !grados.includes(gradoDePaso(paso))) continue
    const nota = notaDePaso(tonalidad, octava, paso)
    teclas.push({ paso, nota, nombre: nombreNota(nota) })
  }
  const nombreRepetido = (nombre) => teclas.filter((t) => t.nombre === nombre).length > 1

  const notasEnTexto = ritmo
    ? `una melodía de ${ritmo.compases} compases en 4/4 a negra = ${ppm} (antes suena un clic de entrada)`
    : `una melodía de ${ejercicio.melodia.notas} notas`

  const instrucciones = (
    <>
      {variasTonalidades ? 'Tonalidad de esta serie' : 'Tonalidad'}:{' '}
      <strong>{tonalidad.nombre}</strong>. Escucha la cadencia I–IV–V–I y {notasEnTexto}. La
      primera nota ya está escrita:{' '}
      {ritmo
        ? `escribe la figura y la nota de cada sonido${ritmo.silencios ? ', y los silencios' : ''}.`
        : 'escribe el resto.'}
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
                  onClick={() => tocarMelodia(tonalidad, octava, solucion, comoMelodia)}
                >
                  <FontAwesomeIcon icon={faVolumeHigh} /> Repetir melodía
                </button>
              </>
            )}
            {fase === 'respondida' && (
              <button
                type="button"
                onClick={() => tocarMelodia(tonalidad, octava, respuesta, comoMelodia)}
              >
                <FontAwesomeIcon icon={faHeadphones} /> Mi respuesta
              </button>
            )}
            {fase === 'respondida' &&
              (unSoloIntento ? (
                <button type="button" className="dictado-siguiente" onClick={otraSerie}>
                  <FontAwesomeIcon icon={faRotateRight} /> Otro dictado
                </button>
              ) : (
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
              ))}
          </div>

          {hayPregunta && partitura(respuesta, { clases: clasesRespuesta })}

          {fase === 'respondida' && (
            <p className={`dictado-resultado ${acertada ? 'acierto' : 'fallo'}`} role="status">
              {acertada ? '¡Correcto!' : 'No. Así era la melodía:'}
            </p>
          )}

          {fase === 'respondida' && !acertada && partitura(solucion, { conGrados: true })}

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
                  {ritmo.silencios &&
                    ['corchea', 'negra'].map((f) => (
                      <button
                        key={`silencio-${f}`}
                        type="button"
                        className="dictado-silencio"
                        disabled={fase !== 'pregunta' || completa || !cabe(f)}
                        onClick={() => anadirSilencio(f)}
                        title={`Añadir un ${NOMBRES_SILENCIO[f].toLowerCase()}`}
                      >
                        <span className="dictado-figura-glifo silencio" aria-hidden="true">
                          {GLIFOS_SILENCIO[f]}
                        </span>
                        {NOMBRES_SILENCIO[f]}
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
