// Tonalidades en el orden del círculo, empezando por Do arriba y en sentido horario
const TONALIDADES = [
  { mayor: 'Do', menor: 'La m', armadura: '0' },
  { mayor: 'Sol', menor: 'Mi m', armadura: '1♯' },
  { mayor: 'Re', menor: 'Si m', armadura: '2♯' },
  { mayor: 'La', menor: 'Fa♯ m', armadura: '3♯' },
  { mayor: 'Mi', menor: 'Do♯ m', armadura: '4♯' },
  { mayor: 'Si', menor: 'Sol♯ m', armadura: '5♯' },
  { mayor: 'Fa♯ / Sol♭', menor: 'Re♯ m / Mi♭ m', armadura: '6♯ / 6♭' },
  { mayor: 'Re♭', menor: 'Si♭ m', armadura: '5♭' },
  { mayor: 'La♭', menor: 'Fa m', armadura: '4♭' },
  { mayor: 'Mi♭', menor: 'Do m', armadura: '3♭' },
  { mayor: 'Si♭', menor: 'Sol m', armadura: '2♭' },
  { mayor: 'Fa', menor: 'Re m', armadura: '1♭' },
]

const CENTRO = 200
const RADIO_MAYOR = 158
const RADIO_MENOR = 108
const RADIO_ARMADURA = 190

function punto(indice, radio) {
  const angulo = ((indice * 30 - 90) * Math.PI) / 180
  return {
    x: CENTRO + radio * Math.cos(angulo),
    y: CENTRO + radio * Math.sin(angulo),
  }
}

function DiagramaCirculo() {
  return (
    <svg
      className="circulo-quintas"
      viewBox="0 0 400 400"
      role="img"
      aria-label="Círculo de quintas con las tonalidades mayores en el anillo exterior y sus relativas menores en el interior"
    >
      <circle cx={CENTRO} cy={CENTRO} r={180} className="cq-anillo" />
      <circle cx={CENTRO} cy={CENTRO} r={130} className="cq-anillo" />
      <circle cx={CENTRO} cy={CENTRO} r={84} className="cq-anillo" />
      {TONALIDADES.map((t, i) => {
        const mayor = punto(i, RADIO_MAYOR)
        const menor = punto(i, RADIO_MENOR)
        const armadura = punto(i, RADIO_ARMADURA + 4)
        const enarmonica = t.mayor.includes('/')
        return (
          <g key={t.mayor}>
            <text
              x={mayor.x}
              y={mayor.y}
              className="cq-mayor"
              fontSize={enarmonica ? 11 : 17}
            >
              {t.mayor}
            </text>
            <text
              x={menor.x}
              y={menor.y}
              className="cq-menor"
              fontSize={enarmonica ? 8.5 : 12}
            >
              {t.menor}
            </text>
            <text x={armadura.x} y={armadura.y} className="cq-armadura">
              {t.armadura}
            </text>
          </g>
        )
      })}
      <text x={CENTRO} y={CENTRO - 8} className="cq-centro">
        Mayores fuera
      </text>
      <text x={CENTRO} y={CENTRO + 10} className="cq-centro">
        Menores dentro
      </text>
    </svg>
  )
}

function CirculoQuintas() {
  return (
    <article>
      <h2>Círculo de quintas</h2>
      <p>
        El círculo de quintas ordena las <strong>12 tonalidades</strong> de
        forma que cada una está a una <strong>quinta justa</strong> (7
        semitonos) de la siguiente. Es un mapa que muestra de un vistazo cuántas
        alteraciones tiene cada tonalidad y qué tonalidades son «vecinas».
      </p>

      <DiagramaCirculo />

      <h3>Cómo se lee</h3>
      <ul>
        <li>
          <strong>Arriba está Do mayor</strong>, sin alteraciones.
        </li>
        <li>
          <strong>En sentido horario</strong> se sube una quinta cada vez (Do →
          Sol → Re → La…) y se <strong>añade un sostenido</strong>.
        </li>
        <li>
          <strong>En sentido antihorario</strong> se sube una cuarta (o se baja
          una quinta: Do → Fa → Si♭ → Mi♭…) y se <strong>añade un bemol</strong>.
        </li>
        <li>
          <strong>Abajo</strong> las dos direcciones se encuentran: Fa♯ mayor y
          Sol♭ mayor suenan igual (son tonalidades <em>enarmónicas</em>).
        </li>
        <li>
          En el anillo interior está la <strong>relativa menor</strong> de cada
          tonalidad: comparte armadura con su mayor y está tres semitonos por
          debajo (Do mayor → La menor).
        </li>
      </ul>

      <h3>Orden de las alteraciones</h3>
      <p>
        Los sostenidos y los bemoles siempre aparecen en la armadura en el mismo
        orden, y también siguen el círculo:
      </p>
      <table>
        <tbody>
          <tr>
            <th style={{ width: '9em' }}>Sostenidos</th>
            <td>Fa♯ · Do♯ · Sol♯ · Re♯ · La♯ · Mi♯ · Si♯</td>
          </tr>
          <tr>
            <th>Bemoles</th>
            <td>Si♭ · Mi♭ · La♭ · Re♭ · Sol♭ · Do♭ · Fa♭</td>
          </tr>
        </tbody>
      </table>
      <p>
        Un truco: el orden de los bemoles es el de los sostenidos al revés. Y en
        las tonalidades con sostenidos, la tónica está un semitono por encima
        del último sostenido (3♯: Fa♯, Do♯, Sol♯ → La mayor). En las de bemoles,
        la tónica es el penúltimo bemol (3♭: Si♭, Mi♭, La♭ → Mi♭ mayor).
      </p>

      <h3>Para qué sirve</h3>
      <ul>
        <li>
          <strong>Saber la armadura</strong> de cualquier tonalidad sin
          memorizarla.
        </li>
        <li>
          <strong>Tonalidades vecinas:</strong> las que están al lado en el
          círculo comparten casi todas las notas (solo cambia una), por eso es
          fácil y natural modular entre ellas.
        </li>
        <li>
          <strong>Acordes de una tonalidad:</strong> la tónica y sus dos vecinas
          son los acordes principales. En Do mayor: Fa (IV), Do (I) y Sol (V); y
          justo debajo sus relativas menores: Re m (ii), La m (vi) y Mi m (iii).
        </li>
        <li>
          <strong>Progresiones:</strong> recorrer el círculo en sentido
          antihorario (Mi m → La m → Re m → Sol → Do) produce las cadenas de
          acordes más habituales, como el famoso ii – V – I.
        </li>
      </ul>
    </article>
  )
}

export default CirculoQuintas
