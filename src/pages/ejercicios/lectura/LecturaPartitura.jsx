import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCircleDot,
  faPlay,
  faRotateRight,
  faShuffle,
  faStop,
} from '@fortawesome/free-solid-svg-icons'
import { tocarNota } from '../../../audio/piano.js'
import { TONALIDADES_MAYORES, midiDeNota, nombreNota } from '../../../musica/teoria.js'
import {
  finalesDeCompas,
  generarMelodia,
  generarRitmo,
  notaDePaso,
} from '../../../musica/melodias.js'
import MarcoEjercicio from '../../../components/MarcoEjercicio.jsx'
import Pentagrama from '../../../components/Pentagrama.jsx'

/*
 * Ejercicio «Lectura de partituras» (sin corrección).
 *
 * Se genera una partitura al azar en 4/4. Al pulsar «Comenzar» suena un
 * compás de entrada (cuatro clics) y una barra recorre las notas al tempo
 * elegido mientras el usuario las canta. No se reconoce la voz: el ejercicio
 * consiste solo en seguir la partitura.
 *
 * Opciones (se recuerdan en localStorage):
 *   - Mostrar el nombre de cada nota cuando la barra llega a ella.
 *   - Que suenen las notas o no.
 * El tempo empieza en el del ejercicio y se puede cambiar.
 */

const CLAVE_OPCIONES = 'note-vibe:lectura-opciones'
const OPCIONES_POR_DEFECTO = { nombres: true, sonido: true }
const CORCHEAS_POR_COMPAS = 8
const PULSOS_ENTRADA = 4
const COMPASES_POR_LINEA = 2
const ANCHO_LINEA = 820 // ancho de cada línea en unidades del pentagrama (misma escala en todas)

function leerOpciones() {
  try {
    return { ...OPCIONES_POR_DEFECTO, ...JSON.parse(localStorage.getItem(CLAVE_OPCIONES)) }
  } catch {
    return OPCIONES_POR_DEFECTO
  }
}

function guardarOpciones(opciones) {
  try {
    localStorage.setItem(CLAVE_OPCIONES, JSON.stringify(opciones))
  } catch {
    // Almacenamiento bloqueado: las opciones no se recuerdan
  }
}

function elegirTonalidad(tonalidad) {
  const ids = Array.isArray(tonalidad) ? tonalidad : [tonalidad]
  const id = ids[Math.floor(Math.random() * ids.length)]
  return TONALIDADES_MAYORES.find((t) => t.id === id)
}

// Partitura nueva: tonalidad y lista de notas { nota, figura, haz, duracion, inicio }
function nuevaPartitura(ejercicio) {
  const tonalidad = elegirTonalidad(ejercicio.tonalidad)
  const octava = ejercicio.clave === 'sol' ? 4 : 3
  const ritmo = generarRitmo(ejercicio.compases, Infinity, ejercicio.figuras)
  const pasos = generarMelodia({ ...ejercicio.melodia, notas: ritmo.length })
  let inicio = 0
  const notas = ritmo.map((figura, i) => {
    const elemento = { ...figura, nota: notaDePaso(tonalidad, octava, pasos[i]), inicio }
    inicio += figura.duracion
    return elemento
  })
  return { tonalidad, notas, duracionTotal: inicio }
}

const tocarClic = (fuerte) =>
  tocarNota(fuerte ? 96 : 91, { duracion: 0.05, volumen: 0.35 })

function LecturaPartitura({ ejercicio, volverA }) {
  const [partitura, setPartitura] = useState(() => nuevaPartitura(ejercicio))
  const [opciones, setOpciones] = useState(leerOpciones)
  const [ppm, setPpm] = useState(ejercicio.ppm)
  // 'parado' | 'entrada' | 'tocando' | 'terminado'
  const [fase, setFase] = useState('parado')
  const [cuenta, setCuenta] = useState(0) // pulso del compás de entrada (1..4)
  const [cursor, setCursor] = useState(null) // { indice, fraccion }

  const animacion = useRef(null)
  // La opción de sonido se lee en cada fotograma: se puede cambiar mientras suena
  const sonido = useRef(opciones.sonido)

  useEffect(() => () => cancelAnimationFrame(animacion.current), [])

  function cambiarOpcion(nombre, valor) {
    const nuevas = { ...opciones, [nombre]: valor }
    setOpciones(nuevas)
    guardarOpciones(nuevas)
    if (nombre === 'sonido') sonido.current = valor
  }

  function detener() {
    cancelAnimationFrame(animacion.current)
    setFase('parado')
    setCursor(null)
    setCuenta(0)
  }

  function comenzar() {
    cancelAnimationFrame(animacion.current)
    const { notas, duracionTotal } = partitura
    const segundosPorPulso = 60 / ppm
    const segundosPorCorchea = segundosPorPulso / 2
    const duracionEntrada = PULSOS_ENTRADA * segundosPorPulso
    const comienzo = performance.now()
    let siguienteClic = 0
    let siguienteNota = 0

    setFase('entrada')
    setCursor({ indice: 0, fraccion: 0 })

    function fotograma(ahora) {
      const t = (ahora - comienzo) / 1000

      // Compás de entrada: cuatro clics
      while (siguienteClic < PULSOS_ENTRADA && t >= siguienteClic * segundosPorPulso) {
        tocarClic(siguienteClic === 0)
        siguienteClic++
      }
      if (t < duracionEntrada) {
        setCuenta(Math.floor(t / segundosPorPulso) + 1)
        animacion.current = requestAnimationFrame(fotograma)
        return
      }

      // Partitura: posición en corcheas desde la primera nota
      const posicion = (t - duracionEntrada) / segundosPorCorchea
      if (posicion >= duracionTotal) {
        setCursor({ indice: notas.length, fraccion: 0 })
        setFase('terminado')
        return
      }
      const indice = notas.findLastIndex((n) => n.inicio <= posicion)
      while (siguienteNota <= indice) {
        const { nota, duracion } = notas[siguienteNota]
        if (sonido.current) {
          tocarNota(midiDeNota(nota), { duracion: duracion * segundosPorCorchea * 0.9 })
        }
        siguienteNota++
      }
      setFase('tocando')
      setCursor({ indice, fraccion: (posicion - notas[indice].inicio) / notas[indice].duracion })
      animacion.current = requestAnimationFrame(fotograma)
    }

    animacion.current = requestAnimationFrame(fotograma)
  }

  function otraPartitura() {
    detener()
    setPartitura(nuevaPartitura(ejercicio))
  }

  const enMarcha = fase === 'entrada' || fase === 'tocando'
  const { notas, tonalidad } = partitura
  const indiceActual = fase === 'tocando' ? cursor.indice : null
  // Notas cuyo nombre se muestra: las ya alcanzadas por la barra (todas al terminar)
  const alcanzadas = fase === 'terminado' ? notas.length : indiceActual === null ? 0 : indiceActual + 1

  // Líneas (sistemas) de COMPASES_POR_LINEA compases: { desde, hasta } índices de nota
  const lineas = []
  notas.forEach((n, i) => {
    const linea = Math.floor(n.inicio / (CORCHEAS_POR_COMPAS * COMPASES_POR_LINEA))
    if (!lineas[linea]) lineas[linea] = { desde: i, hasta: i + 1 }
    else lineas[linea].hasta = i + 1
  })

  const notasPentagrama = notas.map(({ nota, figura, haz }, i) => ({
    ...nota,
    figura,
    haz,
    texto: opciones.nombres && i < alcanzadas ? nombreNota(nota) : undefined,
  }))

  const instrucciones = (
    <>
      {Array.isArray(ejercicio.tonalidad) && (
        <>
          Tonalidad: <strong>{tonalidad.nombre}</strong>.{' '}
        </>
      )}
      Pulsa <strong>Comenzar</strong>: tras un compás de entrada, la barra recorre la partitura.
      Canta cada nota cuando la barra llegue a ella.
    </>
  )

  return (
    <MarcoEjercicio
      titulo={ejercicio.titulo}
      nivel={ejercicio.nivel}
      volverA={volverA}
      instrucciones={instrucciones}
      onReiniciar={detener}
      puedeReiniciar={fase !== 'parado'}
    >
      <div className="lectura-opciones">
        <label>
          <input
            type="checkbox"
            checked={opciones.nombres}
            onChange={(e) => cambiarOpcion('nombres', e.target.checked)}
          />
          Mostrar el nombre de la nota
        </label>
        <label>
          <input
            type="checkbox"
            checked={opciones.sonido}
            onChange={(e) => cambiarOpcion('sonido', e.target.checked)}
          />
          Sonido de las notas
        </label>
        <label className="lectura-tempo">
          Tempo
          <input
            type="range"
            min={40}
            max={160}
            step={5}
            value={ppm}
            disabled={enMarcha}
            onChange={(e) => setPpm(Number(e.target.value))}
          />
          <span>{ppm} ppm</span>
        </label>
      </div>

      <div className="lectura-accion">
        {enMarcha ? (
          <button type="button" onClick={detener}>
            <FontAwesomeIcon icon={faStop} /> Detener
          </button>
        ) : (
          <button type="button" className="lectura-comenzar" onClick={comenzar}>
            <FontAwesomeIcon icon={fase === 'terminado' ? faRotateRight : faPlay} />{' '}
            {fase === 'terminado' ? 'Otra vez' : 'Comenzar'}
          </button>
        )}
        <button type="button" onClick={otraPartitura}>
          <FontAwesomeIcon icon={faShuffle} /> Nueva partitura
        </button>
        <button
          type="button"
          onClick={() => tocarNota(midiDeNota(notas[0].nota), { duracion: 1.2 })}
        >
          <FontAwesomeIcon icon={faCircleDot} /> Nota inicial
        </button>
      </div>

      {/* Indicador grande: cuenta de entrada o nombre de la nota que suena */}
      <p className="lectura-indicador" aria-live="polite">
        {fase === 'entrada' && <span className="lectura-cuenta">{cuenta}</span>}
        {fase === 'tocando' && opciones.nombres && nombreNota(notas[indiceActual].nota)}
        {fase === 'terminado' && <span className="lectura-fin">¡Fin!</span>}
      </p>

      <div className="lectura-pentagrama">
        {lineas.map(({ desde, hasta }, l) => {
          const notasLinea = notasPentagrama.slice(desde, hasta)
          // El cursor solo se dibuja en la línea donde está
          const cursorLinea =
            cursor && cursor.indice >= desde && (cursor.indice < hasta || l === lineas.length - 1)
              ? { indice: cursor.indice - desde, fraccion: cursor.fraccion }
              : null
          return (
            <Pentagrama
              key={desde}
              clave={ejercicio.clave}
              compas={l === 0 ? '4/4' : null}
              notas={notasLinea}
              barras={finalesDeCompas(
                notas.slice(desde, hasta).map((n) => n.duracion),
                CORCHEAS_POR_COMPAS,
              )}
              resaltada={indiceActual !== null ? indiceActual - desde : null}
              cursor={cursorLinea}
              anchoTotal={ANCHO_LINEA}
            />
          )
        })}
      </div>
    </MarcoEjercicio>
  )
}

export default LecturaPartitura
