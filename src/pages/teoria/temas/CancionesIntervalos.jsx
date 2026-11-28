import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import { intervalo, notaPorIntervalo, parsearNota } from '../../../musica/teoria.js'
import { tocarIntervalo } from './intervalos.js'

/*
 * Canciones de referencia: melodías conocidas que empiezan (o tienen al
 * principio) cada intervalo. Los ascendentes suenan desde Do4 y los
 * descendentes desde Do5.
 */

const ASCENDENTES = [
  { numero: 2, calidad: 'm', cancion: 'Tiburón (tema de la película)', donde: 'las dos primeras notas' },
  { numero: 2, calidad: 'M', cancion: 'Martinillo', donde: '«Mar-ti»' },
  { numero: 3, calidad: 'm', cancion: 'Greensleeves', donde: 'las dos primeras notas' },
  { numero: 3, calidad: 'M', cancion: 'When the Saints Go Marching In', donde: '«Oh, when»' },
  { numero: 4, calidad: 'J', cancion: 'Marcha nupcial (Wagner)', donde: 'las dos primeras notas' },
  { numero: 4, calidad: 'A', cancion: 'María (West Side Story)', donde: '«Ma-rí»' },
  { numero: 5, calidad: 'J', cancion: 'Estrellita, ¿dónde estás?', donde: '«Es-tre»' },
  { numero: 6, calidad: 'm', cancion: 'The Entertainer (Joplin)', donde: 'de la 3.ª a la 4.ª nota' },
  { numero: 6, calidad: 'M', cancion: 'My Bonnie', donde: '«My Bon»' },
  { numero: 7, calidad: 'm', cancion: 'Somewhere (West Side Story)', donde: '«There’s a»' },
  { numero: 7, calidad: 'M', cancion: 'Take On Me (a-ha), estribillo', donde: '«Take on»' },
  { numero: 8, calidad: 'J', cancion: 'Over the Rainbow', donde: '«Some-where»' },
]

const DESCENDENTES = [
  { numero: 2, calidad: 'm', cancion: 'Para Elisa (Beethoven)', donde: 'las dos primeras notas' },
  { numero: 2, calidad: 'M', cancion: 'Yesterday (The Beatles)', donde: '«Yes-ter»' },
  { numero: 3, calidad: 'm', cancion: 'Hey Jude (The Beatles)', donde: '«Hey Jude»' },
  { numero: 3, calidad: 'M', cancion: '5.ª Sinfonía (Beethoven)', donde: 'de la 3.ª a la 4.ª nota' },
  { numero: 4, calidad: 'J', cancion: 'Pequeña serenata nocturna (Mozart)', donde: 'las dos primeras notas' },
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
          </tr>
        </thead>
        <tbody>
          {filas(lista, ascendente).map(({ base, nota, info, cancion, donde }) => (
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

      <TablaCanciones titulo="Ascendentes" lista={ASCENDENTES} ascendente />
      <TablaCanciones titulo="Descendentes" lista={DESCENDENTES} ascendente={false} />
    </article>
  )
}

export default CancionesIntervalos
