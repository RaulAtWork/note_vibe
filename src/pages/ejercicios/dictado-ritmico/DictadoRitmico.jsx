import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCheck,
  faDeleteLeft,
  faHeadphones,
  faPlay,
  faRotateRight,
  faVolumeHigh,
} from '@fortawesome/free-solid-svg-icons'
import { tocarNota } from '../../../audio/piano.js'
import { TONALIDADES_MAYORES, midiDeNota } from '../../../musica/teoria.js'
import {
  FIGURAS,
  agruparCorcheas,
  finalesDeCompas,
  generarMelodia,
  generarRitmo,
  notaDePaso,
  repartirEnLineas,
} from '../../../musica/melodias.js'
import { registrarSerie } from '../../../progreso.js'
import MarcoEjercicio from '../../../components/MarcoEjercicio.jsx'
import Pentagrama from '../../../components/Pentagrama.jsx'

/*
 * Ejercicio «Dictado rítmico».
 *
 * Suena un clic de entrada y un ritmo en 4/4 al tempo del ejercicio, con un
 * metrónomo de fondo que marca cada negra (más fuerte la primera del compás). Las
 * notas son de la pentatónica de Do mayor, pero la altura no importa: el
 * usuario escribe solo las figuras y los silencios en una línea rítmica,
 * pulsando sus botones. Con «Comprobar» se corrige; el dictado es un solo
 * intento y después se puede pedir otro.
 *
 * Los ritmos de más de dos compases se escriben en líneas de dos compases.
 * La configuración de cada ejercicio está en ./ejercicios.js.
 */

const CORCHEAS_POR_COMPAS = 8 // 4/4
const COMPASES_POR_LINEA = 2
const CORCHEAS_POR_LINEA = CORCHEAS_POR_COMPAS * COMPASES_POR_LINEA
const MIN_SONIDOS_POR_COMPAS = 2 // notas (sin silencios) como mínimo, de media por compás

// Do, Re, Mi, Sol y La (grados I, II, III, V y VI) de Do mayor, en la octava 4
const DO_MAYOR = TONALIDADES_MAYORES.find((t) => t.id === 'Do')
const PENTATONICA = [0, 1, 2, 4, 5]
const OCTAVA = 4

// Glifos de Bravura de las figuras completas (con plica) y de los silencios, para los botones
const GLIFOS_FIGURA = { blanca: '', negra: '', corchea: '', semicorchea: '' }
const GLIFOS_SILENCIO = { negra: '', corchea: '', semicorchea: '' }
const NOMBRES_SILENCIO = {
  negra: 'Silencio de negra',
  corchea: 'Silencio de corchea',
  semicorchea: 'Silencio de semicorchea',
}

const lineasDe = (entradas, numLineas) =>
  repartirEnLineas(entradas, CORCHEAS_POR_LINEA, numLineas)

const duracion = (entradas) => entradas.reduce((s, e) => s + FIGURAS[e.figura].duracion, 0)

// Ritmo al azar con como mucho `maxPorLinea` figuras y silencios en cada línea
function nuevoRitmo({ compases, maxPorLinea, figuras }) {
  const numLineas = Math.ceil(compases / COMPASES_POR_LINEA)
  for (;;) {
    const ritmo = generarRitmo(compases, maxPorLinea * numLineas, {
      ...figuras,
      minSonidos: MIN_SONIDOS_POR_COMPAS * compases,
    })
    const lineas = lineasDe(ritmo, numLineas)
    if (lineas.every(({ desde, hasta }) => hasta - desde <= maxPorLinea)) return ritmo
  }
}

// Ritmo nuevo: [{ figura, silencio? }], con una altura de la pentatónica en cada nota
function nuevaPregunta(ejercicio) {
  const ritmo = nuevoRitmo(ejercicio)
  const pasos = generarMelodia({
    notas: ritmo.filter((f) => !f.silencio).length,
    rango: [0, 5],
    grados: PENTATONICA,
    saltoMax: 2,
    inicio: [0, 2, 4],
  })
  let n = 0
  return ritmo.map(({ figura, silencio }) =>
    silencio ? { figura, silencio: true } : { figura, paso: pasos[n++] },
  )
}

// Clic de metrónomo: agudo en la primera negra del compás
const tocarClic = (retraso, fuerte) =>
  tocarNota(fuerte ? 96 : 91, { retraso, duracion: 0.05, volumen: fuerte ? 0.3 : 0.2 })

// Toca un ritmo al tempo `ppm`: un clic de entrada y, un pulso después, las
// notas con el metrónomo marcando cada negra. `alturas` da la altura (paso) de
// cada nota, en orden.
function tocarRitmo(entradas, alturas, ppm, compases) {
  const segundosPorNegra = 60 / ppm
  const segundosPorCorchea = segundosPorNegra / 2
  tocarClic(0, true)
  for (let pulso = 0; pulso < compases * 4; pulso++) {
    tocarClic(segundosPorNegra * (pulso + 1), pulso % 4 === 0)
  }
  let t = segundosPorNegra
  let n = 0
  entradas.forEach(({ figura, silencio }) => {
    const segundos = FIGURAS[figura].duracion * segundosPorCorchea
    if (!silencio) {
      const paso = alturas[n++] ?? 0
      tocarNota(midiDeNota(notaDePaso(DO_MAYOR, OCTAVA, paso)), {
        retraso: t,
        duracion: segundos * 0.9,
      })
    }
    t += segundos
  })
}

function DictadoRitmico({ ejercicio, volverA }) {
  const { compases, ppm, figuras, maxPorLinea } = ejercicio
  const totalIntentos = ejercicio.intentos
  const duracionTotal = compases * CORCHEAS_POR_COMPAS
  const numLineas = Math.ceil(compases / COMPASES_POR_LINEA)

  // 'inicio' | 'pregunta' | 'respondida'
  const [fase, setFase] = useState('inicio')
  const [numero, setNumero] = useState(0)
  const [solucion, setSolucion] = useState(null) // [{ figura, silencio?, paso? }]
  const [respuesta, setRespuesta] = useState([]) // [{ figura, silencio? }]
  const [aciertos, setAciertos] = useState(0)

  const hayPregunta = fase === 'pregunta' || fase === 'respondida'
  const usado = duracion(respuesta)
  const completa = usado === duracionTotal
  const alturas = solucion ? solucion.filter((e) => !e.silencio).map((e) => e.paso) : []

  // Botones: figuras con sonido y silencios que pueden salir en el ejercicio
  const botonesNota = ['blanca', 'negra', 'corchea', ...(figuras.semicorcheas ? ['semicorchea'] : [])]
  const botonesSilencio = [
    ...(figuras.silencios ? ['negra', 'corchea'] : []),
    ...(figuras.silenciosSemicorchea ? ['semicorchea'] : []),
  ]

  // Una figura cabe si no se pasa del compás actual
  const cabe = (f) => {
    const d = FIGURAS[f].duracion
    return (usado % CORCHEAS_POR_COMPAS) + d <= CORCHEAS_POR_COMPAS && usado + d <= duracionTotal
  }

  const elementoCorrecto = (e, i) =>
    solucion[i] &&
    e.figura === solucion[i].figura &&
    Boolean(e.silencio) === Boolean(solucion[i].silencio)
  const acertada =
    fase === 'respondida' &&
    respuesta.length === solucion.length &&
    respuesta.every(elementoCorrecto)

  function nuevoDictado(siguienteNumero) {
    const nueva = nuevaPregunta(ejercicio)
    setNumero(siguienteNumero)
    setSolucion(nueva)
    setRespuesta([])
    setFase('pregunta')
    tocarRitmo(nueva, nueva.filter((e) => !e.silencio).map((e) => e.paso), ppm, compases)
  }

  function empezar() {
    setAciertos(0)
    nuevoDictado(1)
  }

  // Vuelve al estado inicial: el dictado en curso se descarta (no se guarda)
  function reiniciar() {
    setFase('inicio')
    setNumero(0)
    setSolucion(null)
    setRespuesta([])
    setAciertos(0)
  }

  function anadir(figura, silencio = false) {
    if (fase !== 'pregunta' || completa || !cabe(figura)) return
    setRespuesta([...respuesta, silencio ? { figura, silencio: true } : { figura }])
  }

  function borrar() {
    if (fase !== 'pregunta' || respuesta.length === 0) return
    setRespuesta(respuesta.slice(0, -1))
  }

  function comprobar() {
    if (fase !== 'pregunta' || !completa) return
    const correcta = respuesta.length === solucion.length && respuesta.every(elementoCorrecto)
    const nuevosAciertos = aciertos + (correcta ? 1 : 0)
    setAciertos(nuevosAciertos)
    setFase('respondida')
    if (numero === totalIntentos) registrarSerie(ejercicio.id, nuevosAciertos, totalIntentos)
  }

  // Ritmo en una o varias líneas rítmicas (la indicación de compás, solo en la primera)
  function partitura(entradas, clases = []) {
    const agrupadas = agruparCorcheas(entradas)
    const notas = entradas.map((e, i) => ({
      figura: e.figura,
      silencio: e.silencio,
      haz: agrupadas[i].haz,
      clase: clases[i],
    }))
    return (
      <div className="ritmico-pentagrama">
        {lineasDe(entradas, numLineas).map(({ desde, hasta }, l) => (
          <Pentagrama
            key={l}
            ritmica
            compas={l === 0 ? '4/4' : null}
            notas={notas.slice(desde, hasta)}
            barras={finalesDeCompas(
              entradas.slice(desde, hasta).map((e) => FIGURAS[e.figura].duracion),
              CORCHEAS_POR_COMPAS,
            )}
            minNotas={maxPorLinea}
          />
        ))}
      </div>
    )
  }

  const clasesRespuesta = respuesta.map((e, i) =>
    fase === 'respondida' ? (elementoCorrecto(e, i) ? 'correcta' : 'incorrecta') : undefined,
  )

  const instrucciones = (
    <>
      Escucha un ritmo de {compases} compases en 4/4 a negra = {ppm} (antes suena un clic de
      entrada y un metrónomo marca cada negra) y escribe sus figuras{botonesSilencio.length > 0 ? ' y silencios' : ''}.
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
      <div className="ritmico-accion">
        {fase === 'inicio' && (
          <button type="button" onClick={empezar}>
            <FontAwesomeIcon icon={faPlay} /> Empezar
          </button>
        )}
        {hayPregunta && (
          <button type="button" onClick={() => tocarRitmo(solucion, alturas, ppm, compases)}>
            <FontAwesomeIcon icon={faVolumeHigh} /> Repetir ritmo
          </button>
        )}
        {fase === 'respondida' && (
          <>
            <button type="button" onClick={() => tocarRitmo(respuesta, alturas, ppm, compases)}>
              <FontAwesomeIcon icon={faHeadphones} /> Mi respuesta
            </button>
            <button type="button" className="ritmico-siguiente" onClick={empezar}>
              <FontAwesomeIcon icon={faRotateRight} /> Otro dictado
            </button>
          </>
        )}
      </div>

      {hayPregunta && partitura(respuesta, clasesRespuesta)}

      {fase === 'respondida' && (
        <p className={`ritmico-resultado ${acertada ? 'acierto' : 'fallo'}`} role="status">
          {acertada ? '¡Correcto!' : 'No. Así era el ritmo:'}
        </p>
      )}

      {fase === 'respondida' && !acertada && partitura(solucion)}

      {fase === 'pregunta' && (
        <div className="ritmico-entrada">
          <div className="ritmico-figuras" role="group" aria-label="Figuras">
            {botonesNota.map((f) => (
              <button
                key={f}
                type="button"
                disabled={completa || !cabe(f)}
                onClick={() => anadir(f)}
                title={`Añadir una ${FIGURAS[f].nombre.toLowerCase()}`}
              >
                <span className="ritmico-glifo" aria-hidden="true">
                  {GLIFOS_FIGURA[f]}
                </span>
                {FIGURAS[f].nombre}
              </button>
            ))}
          </div>
          {botonesSilencio.length > 0 && (
            <div className="ritmico-figuras" role="group" aria-label="Silencios">
              {botonesSilencio.map((f) => (
                <button
                  key={f}
                  type="button"
                  disabled={completa || !cabe(f)}
                  onClick={() => anadir(f, true)}
                  title={`Añadir un ${NOMBRES_SILENCIO[f].toLowerCase()}`}
                >
                  <span className="ritmico-glifo silencio" aria-hidden="true">
                    {GLIFOS_SILENCIO[f]}
                  </span>
                  {NOMBRES_SILENCIO[f]}
                </button>
              ))}
            </div>
          )}
          <div className="ritmico-edicion">
            <button type="button" disabled={respuesta.length === 0} onClick={borrar}>
              <FontAwesomeIcon icon={faDeleteLeft} /> Borrar
            </button>
            <button
              type="button"
              className="ritmico-comprobar"
              disabled={!completa}
              onClick={comprobar}
            >
              <FontAwesomeIcon icon={faCheck} /> Comprobar
            </button>
          </div>
        </div>
      )}
    </MarcoEjercicio>
  )
}

export default DictadoRitmico
