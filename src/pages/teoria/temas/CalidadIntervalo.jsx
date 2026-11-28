import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import {
  intervalo,
  nombreNota,
  notaPorIntervalo,
  parsearNota,
} from '../../../musica/teoria.js'
import EjemploIntervalo from './EjemploIntervalo.jsx'
import { tocarIntervalo } from './intervalos.js'
import ExploradorIntervalos from './ExploradorIntervalos.jsx'

const DO4 = parsearNota('Do4')

// Intervalos simples desde Do, de menor a mayor
const TABLA = [
  [1, 'J'],
  [2, 'm'],
  [2, 'M'],
  [3, 'm'],
  [3, 'M'],
  [4, 'J'],
  [4, 'A'],
  [5, 'd'],
  [5, 'J'],
  [6, 'm'],
  [6, 'M'],
  [7, 'm'],
  [7, 'M'],
  [8, 'J'],
].map(([numero, calidad]) => {
  const nota = notaPorIntervalo(DO4, numero, calidad)
  return { nota, ...intervalo(DO4, nota) }
})

function CalidadIntervalo() {
  return (
    <article>
      <h2>Calidad del intervalo</h2>
      <p>
        Dos intervalos con el mismo número pueden tener tamaños distintos: Do–Mi y Do–Mi♭ son
        terceras, pero la primera tiene 4 semitonos y la segunda 3. La{' '}
        <strong>calidad</strong> indica ese tamaño exacto. Hay dos familias de intervalos:
      </p>

      <div className="familias-intervalos">
        <section>
          <h3>Justos</h3>
          <p>
            <strong>1.ª, 4.ª, 5.ª y 8.ª</strong>. Solo pueden ser justos, aumentados o
            disminuidos.
          </p>
          <p className="escalera-calidades" aria-label="disminuido, justo, aumentado">
            <span>d</span>
            <span className="flecha">←</span>
            <span className="central">J</span>
            <span className="flecha">→</span>
            <span>A</span>
          </p>
        </section>
        <section>
          <h3>Mayores y menores</h3>
          <p>
            <strong>2.ª, 3.ª, 6.ª y 7.ª</strong>. Pueden ser mayores, menores, aumentados o
            disminuidos.
          </p>
          <p className="escalera-calidades" aria-label="disminuido, menor, mayor, aumentado">
            <span>d</span>
            <span className="flecha">←</span>
            <span>m</span>
            <span className="flecha">←</span>
            <span className="central">M</span>
            <span className="flecha">→</span>
            <span>A</span>
          </p>
        </section>
      </div>
      <p>
        Cada flecha es <strong>un semitono</strong>. Un intervalo justo con un semitono más es
        aumentado y con uno menos, disminuido. Uno mayor con un semitono menos es menor, y con
        dos menos, disminuido; con un semitono más es aumentado. Las abreviaturas son{' '}
        <strong>J</strong> (justo), <strong>M</strong> (mayor), <strong>m</strong> (menor),{' '}
        <strong>A</strong> (aumentado) y <strong>d</strong> (disminuido).
      </p>

      <h3>Tabla de intervalos simples</h3>
      <table>
        <thead>
          <tr>
            <th>Intervalo</th>
            <th className="celda-centrada">Abreviatura</th>
            <th className="celda-centrada">Semitonos</th>
            <th className="celda-centrada">Desde Do</th>
            <th className="celda-centrada">Escuchar</th>
          </tr>
        </thead>
        <tbody>
          {TABLA.map((fila) => (
            <tr key={fila.abreviatura}>
              <td>{fila.nombre[0].toUpperCase() + fila.nombre.slice(1)}</td>
              <td className="celda-centrada">
                <strong>{fila.abreviatura}</strong>
              </td>
              <td className="celda-centrada">{fila.semitonos}</td>
              <td className="celda-centrada">Do–{nombreNota(fila.nota)}</td>
              <td className="celda-centrada">
                <button
                  type="button"
                  className="boton-escuchar"
                  onClick={() => tocarIntervalo(DO4, fila.nota)}
                  aria-label={`Escuchar ${fila.nombre}`}
                >
                  <FontAwesomeIcon icon={faVolumeHigh} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>El tritono</h3>
      <p>
        La 4.ª aumentada y la 5.ª disminuida tienen los dos <strong>6 semitonos</strong> (tres
        tonos, de ahí el nombre de <em>tritono</em>). Suenan igual pero se escriben distinto:
        Fa–Si es una 4.ª A y Si–Fa es una 5.ª d. Es el intervalo más inestable de la escala
        mayor.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Fa4" a="Si4" />
        <EjemploIntervalo de="Si4" a="Fa5" />
      </div>

      <h3>Mismo sonido, distinto nombre</h3>
      <p>
        Como el número se cuenta por letras, dos intervalos pueden sonar igual y llamarse
        distinto (son <strong>enarmónicos</strong>). Do–Re♯ y Do–Mi♭ tienen 3 semitonos, pero el
        primero es una 2.ª aumentada (Do–Re: dos letras) y el segundo una 3.ª menor (Do–Mi: tres
        letras). El nombre correcto depende de cómo esté escrita la nota.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Do4" a="Re♯4" />
        <EjemploIntervalo de="Do4" a="Mi♭4" />
      </div>

      <h3>Pruébalo</h3>
      <p>
        Elige una nota, un intervalo y una dirección: verás qué nota sale, bien escrita, en
        melódico y en armónico.
      </p>
      <ExploradorIntervalos />
    </article>
  )
}

export default CalidadIntervalo
