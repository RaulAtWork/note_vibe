import { Link } from 'react-router'
import { TONALIDADES_MAYORES, escalaMayor, nombreNota } from '../../../musica/teoria.js'
import Pentagrama from '../../../components/Pentagrama.jsx'
import EjemploIntervalo from './EjemploIntervalo.jsx'

// Escala de Do mayor con la distancia desde la nota anterior (T = tono, S = semitono)
const DISTANCIAS = ['', 'T', 'T', 'S', 'T', 'T', 'T', 'S']
const ESCALA_DO = escalaMayor(TONALIDADES_MAYORES[0]).map((nota, i) => ({
  ...nota,
  texto: nombreNota(nota),
  subtexto: DISTANCIAS[i],
}))

function QueEsIntervalo() {
  return (
    <article>
      <h2>Qué es un intervalo</h2>
      <p>
        Un <strong>intervalo</strong> es la distancia de altura entre dos notas: cuánto más
        aguda o más grave es una que otra. Es la pieza básica de la música: las melodías son
        intervalos uno tras otro y los acordes son intervalos que suenan a la vez. Reconocerlos,
        escritos y de oído, es la base para leer, tocar de oído y entender la armonía.
      </p>

      <h3>Tono y semitono</h3>
      <p>
        El <strong>semitono</strong> es la distancia más pequeña entre dos notas en el piano: de
        una tecla a la de al lado, sea blanca o negra (Mi–Fa, Do–Do♯). Un <strong>tono</strong>{' '}
        son dos semitonos (Do–Re). Entre las notas naturales todas las distancias son de un tono
        salvo dos: <strong>Mi–Fa</strong> y <strong>Si–Do</strong>, que son de un semitono.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Mi4" a="Fa4" etiqueta="Semitono" detalle="Mi–Fa" />
        <EjemploIntervalo de="Do4" a="Do♯4" etiqueta="Semitono" detalle="Do–Do♯" />
        <EjemploIntervalo de="Do4" a="Re4" etiqueta="Tono" detalle="Do–Re" />
      </div>
      <p>
        Así se reparten tonos y semitonos en la escala de Do mayor (bajo cada nota, la distancia
        desde la anterior):
      </p>
      <div className="teoria-pentagrama">
        <Pentagrama notas={ESCALA_DO} />
      </div>

      <h3>Melódico y armónico</h3>
      <ul>
        <li>
          <strong>Melódico:</strong> las dos notas suenan una después de otra, como en una
          melodía. Se escriben una al lado de la otra.
        </li>
        <li>
          <strong>Armónico:</strong> las dos notas suenan a la vez, como en un acorde. Se escriben
          una encima de la otra.
        </li>
      </ul>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Do4" a="Sol4" etiqueta="Melódico" detalle="Do–Sol" />
        <EjemploIntervalo de="Do4" a="Sol4" armonico etiqueta="Armónico" detalle="Do–Sol" />
      </div>

      <h3>Ascendente y descendente</h3>
      <p>
        Un intervalo melódico es <strong>ascendente</strong> si la segunda nota es más aguda y{' '}
        <strong>descendente</strong> si es más grave. El nombre del intervalo es el mismo en los
        dos casos (Do–Sol y Sol–Do son una quinta justa), pero al oído suenan muy distintos, así
        que conviene practicar los dos.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Do4" a="Sol4" etiqueta="Ascendente" detalle="5.ª J" />
        <EjemploIntervalo de="Sol4" a="Do4" etiqueta="Descendente" detalle="5.ª J" />
      </div>

      <h3>Cómo se nombra un intervalo</h3>
      <p>
        Todo intervalo tiene dos partes: un <strong>número</strong> (segunda, tercera, cuarta…) y
        una <strong>calidad</strong> (mayor, menor, justa, aumentada o disminuida). Por ejemplo,
        Do–Mi es una <em>tercera mayor</em>, que se abrevia <strong>3.ª M</strong>.
      </p>
      <ul>
        <li>
          El número se calcula contando letras: lo ves en{' '}
          <Link to="/teoria/numero-intervalo">Número del intervalo</Link>.
        </li>
        <li>
          La calidad depende de los semitonos: lo ves en{' '}
          <Link to="/teoria/calidad-intervalo">Calidad del intervalo</Link>.
        </li>
      </ul>
    </article>
  )
}

export default QueEsIntervalo
