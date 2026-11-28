import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMusic, faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import { tocarNota } from '../../../audio/piano.js'
import { intervalo, midiDeNota, notaPorIntervalo, parsearNota } from '../../../musica/teoria.js'
import { tocarIntervalo } from './intervalos.js'

/*
 * Canciones de referencia: melodías conocidas que empiezan (o tienen al
 * principio) cada intervalo. Los ascendentes suenan desde Do4 y los
 * descendentes desde Do5.
 *
 * `contexto`: el principio de la melodía (unos dos compases) para oír el
 * intervalo dentro de la canción. En las canciones con derechos de autor es
 * solo el motivo inicial; las que no tienen una transcripción fiable no lo llevan.
 */

/**
 * Fragmento melódico a partir de un texto «nota:duración …» (duración en
 * pulsos; «-» es un silencio), p. ej. fragmento(100, 'Do4:1 Re4:1 -:0.5').
 */
function fragmento(pulsosPorMinuto, texto) {
  return {
    segundosPorPulso: 60 / pulsosPorMinuto,
    notas: texto
      .trim()
      .split(/\s+/)
      .map((elemento) => {
        const [nota, duracion] = elemento.split(':')
        return { nota: nota === '-' ? null : parsearNota(nota), duracion: Number(duracion) }
      }),
  }
}

function tocarFragmento({ segundosPorPulso, notas }) {
  let t = 0
  notas.forEach(({ nota, duracion }) => {
    const segundos = duracion * segundosPorPulso
    if (nota) tocarNota(midiDeNota(nota), { retraso: t, duracion: segundos * 0.9 })
    t += segundos
  })
}

const ASCENDENTES = [
  {
    numero: 2,
    calidad: 'm',
    cancion: 'Tiburón (tema de la película)',
    donde: 'las dos primeras notas',
    contexto: fragmento(
      90,
      'Mi3:1 Fa3:1 -:1 Mi3:1 Fa3:1 -:1 Mi3:0.5 Fa3:0.5 Mi3:0.5 Fa3:0.5 Mi3:0.5 Fa3:0.5 Mi3:0.5 Fa3:0.5',
    ),
  },
  {
    numero: 2,
    calidad: 'M',
    cancion: 'Cumpleaños feliz',
    donde: '«ple-a» (de la 2.ª a la 3.ª nota)',
    contexto: fragmento(
      110,
      'Sol4:0.75 Sol4:0.25 La4:1 Sol4:1 Do5:1 Si4:2 Sol4:0.75 Sol4:0.25 La4:1 Sol4:1 Re5:1 Do5:2',
    ),
  },
  {
    numero: 3,
    calidad: 'm',
    cancion: 'Greensleeves',
    donde: 'las dos primeras notas',
    contexto: fragmento(
      150,
      'La4:1 Do5:2 Re5:1 Mi5:1.5 Fa5:0.5 Mi5:1 Re5:2 Si4:1 Sol4:1.5 La4:0.5 Si4:1 Do5:2 La4:1 La4:1.5 Sol♯4:0.5 La4:1 Si4:2 Sol♯4:1 Mi4:2',
    ),
  },
  {
    numero: 3,
    calidad: 'M',
    cancion: 'When the Saints Go Marching In',
    donde: '«Oh, when»',
    contexto: fragmento(160, 'Do4:1 Mi4:1 Fa4:1 Sol4:5 Do4:1 Mi4:1 Fa4:1 Sol4:5'),
  },
  {
    numero: 4,
    calidad: 'J',
    cancion: 'Harry Potter (tema de Hedwig)',
    donde: 'las dos primeras notas',
    contexto: fragmento(100, 'Si4:1 Mi5:1.5 Sol5:0.5 Fa♯5:1 Mi5:2 Si5:1'),
  },
  {
    numero: 4,
    calidad: 'A',
    cancion: 'María (West Side Story)',
    donde: '«Ma-rí»',
    contexto: fragmento(70, 'Do4:0.75 Fa♯4:0.75 Sol4:2'),
  },
  {
    numero: 5,
    calidad: 'J',
    cancion: 'Estrellita, ¿dónde estás?',
    donde: '«Es-tre»',
    contexto: fragmento(
      120,
      'Do4:1 Do4:1 Sol4:1 Sol4:1 La4:1 La4:1 Sol4:2 Fa4:1 Fa4:1 Mi4:1 Mi4:1 Re4:1 Re4:1 Do4:2',
    ),
  },
  {
    numero: 6,
    calidad: 'm',
    cancion: 'The Entertainer (Joplin)',
    donde: 'de la 3.ª a la 4.ª nota',
    contexto: fragmento(
      75,
      'Re4:0.25 Re♯4:0.25 Mi4:0.25 Do5:0.5 Mi4:0.25 Do5:0.5 Mi4:0.25 Do5:1.25 Do5:0.25 Re5:0.25 Re♯5:0.25 Mi5:0.25 Do5:0.25 Re5:0.25 Mi5:0.5 Si4:0.25 Re5:0.5 Do5:1',
    ),
  },
  {
    numero: 6,
    calidad: 'M',
    cancion: 'Brasil (Aquarela do Brasil)',
    donde: '«Bra-sil»',
    contexto: fragmento(
      100,
      'Do4:1 La4:2 Do5:0.5 Do5:0.5 La4:1 La4:0.5 Sol4:0.5 Sol4:0.5 Fa4:0.5 Sol4:2',
    ),
  },
  { numero: 7, calidad: 'm', cancion: 'Somewhere (West Side Story)', donde: '«There’s a»' },
  {
    numero: 7,
    calidad: 'M',
    cancion: 'Superman (tema principal)',
    donde: 'de la 2.ª a la 3.ª nota',
    contexto: fragmento(100, 'Do4:0.5 Do4:0.5 Si4:2 Sol4:1'),
  },
  {
    numero: 8,
    calidad: 'J',
    cancion: 'Over the Rainbow',
    donde: '«Some-where»',
    contexto: fragmento(80, 'Do4:2 Do5:2 Si4:1 Sol4:0.5 La4:0.5 Si4:1 Do5:1'),
  },
]

const DESCENDENTES = [
  {
    numero: 2,
    calidad: 'm',
    cancion: 'Para Elisa (Beethoven)',
    donde: 'las dos primeras notas',
    contexto: fragmento(
      110,
      'Mi5:0.5 Re♯5:0.5 Mi5:0.5 Re♯5:0.5 Mi5:0.5 Si4:0.5 Re5:0.5 Do5:0.5 La4:1.5 Do4:0.5 Mi4:0.5 La4:0.5 Si4:1.5',
    ),
  },
  {
    numero: 2,
    calidad: 'M',
    cancion: 'Yesterday (The Beatles)',
    donde: '«Yes-ter»',
    contexto: fragmento(90, 'Sol4:0.5 Fa4:0.5 Fa4:2.5'),
  },
  {
    numero: 3,
    calidad: 'm',
    cancion: 'Hey Jude (The Beatles)',
    donde: '«Hey Jude»',
    contexto: fragmento(72, 'Do5:1 La4:2 -:0.5 La4:0.5 Do5:0.5 Re5:0.5 Sol4:2'),
  },
  {
    numero: 3,
    calidad: 'M',
    cancion: '5.ª Sinfonía (Beethoven)',
    donde: 'de la 3.ª a la 4.ª nota',
    contexto: fragmento(
      110,
      '-:0.5 Sol4:0.5 Sol4:0.5 Sol4:0.5 Mi♭4:3 -:0.5 Fa4:0.5 Fa4:0.5 Fa4:0.5 Re4:3',
    ),
  },
  {
    numero: 4,
    calidad: 'J',
    cancion: 'Pequeña serenata nocturna (Mozart)',
    donde: 'las dos primeras notas',
    contexto: fragmento(
      130,
      'Sol4:1 -:0.5 Re4:0.5 Sol4:1 -:0.5 Re4:0.5 Sol4:0.5 Re4:0.5 Sol4:0.5 Si4:0.5 Re5:2',
    ),
  },
  { numero: 5, calidad: 'J', cancion: 'Los Picapiedra', donde: '«Flint-stones»' },
]

function filas(lista, ascendente) {
  const base = parsearNota(ascendente ? 'Do4' : 'Do5')
  return lista.map((fila) => {
    const nota = notaPorIntervalo(base, fila.numero, fila.calidad, ascendente)
    return { ...fila, base, nota, info: intervalo(base, nota) }
  })
}

function TablaCanciones({ titulo, lista, ascendente }) {
  return (
    <>
      <h3>{titulo}</h3>
      <table>
        <thead>
          <tr>
            <th>Intervalo</th>
            <th>Canción</th>
            <th>Dónde</th>
            <th className="celda-centrada">Escuchar</th>
            <th className="celda-centrada">Contexto</th>
          </tr>
        </thead>
        <tbody>
          {filas(lista, ascendente).map(({ base, nota, info, cancion, donde, contexto }) => (
            <tr key={info.abreviatura}>
              <td>
                <strong>{info.abreviatura}</strong>
                {info.semitonos === 6 && ' (tritono)'}
              </td>
              <td>{cancion}</td>
              <td>{donde}</td>
              <td className="celda-centrada">
                <button
                  type="button"
                  className="boton-escuchar"
                  onClick={() => tocarIntervalo(base, nota)}
                  aria-label={`Escuchar ${info.nombre} ${ascendente ? 'ascendente' : 'descendente'}`}
                >
                  <FontAwesomeIcon icon={faVolumeHigh} />
                </button>
              </td>
              <td className="celda-centrada">
                {contexto ? (
                  <button
                    type="button"
                    className="boton-escuchar"
                    onClick={() => tocarFragmento(contexto)}
                    aria-label={`Escuchar el principio de ${cancion}`}
                    title="Principio de la melodía"
                  >
                    <FontAwesomeIcon icon={faMusic} />
                  </button>
                ) : (
                  <span className="sin-contexto" title="Sin fragmento: falta una transcripción fiable">
                    —
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

function CancionesIntervalos() {
  return (
    <article>
      <h2>Canciones de referencia</h2>
      <p>
        Una forma muy eficaz de reconocer intervalos de oído es asociar cada uno al principio de
        una melodía que ya conoces. Cuando oigas un intervalo, cántalo por dentro y pregúntate a
        qué canción se parece.
      </p>
      <p>
        Pulsa el botón para escuchar el intervalo y compáralo con cómo empieza la canción (la
        canción puede estar en otra tonalidad: lo que importa es la distancia). Si alguna no te
        sirve, cámbiala por otra que te resulte más familiar: la mejor referencia es la que tú
        reconoces al instante.
      </p>
      <p>
        Con el botón de <strong>Contexto</strong> suena el principio de la melodía, para oír el
        intervalo dentro de la canción. Las que no lo tienen están pendientes de una
        transcripción fiable.
      </p>

      <TablaCanciones titulo="Ascendentes" lista={ASCENDENTES} ascendente />
      <TablaCanciones titulo="Descendentes" lista={DESCENDENTES} ascendente={false} />
    </article>
  )
}

export default CancionesIntervalos
