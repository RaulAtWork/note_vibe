import EjemploIntervalo from './EjemploIntervalo.jsx'

// Parejas de intervalo e inversión (la nota grave sube una octava)
const PAREJAS = [
  { original: ['Do4', 'Mi4'], invertido: ['Mi4', 'Do5'] },
  { original: ['Do4', 'Sol4'], invertido: ['Sol4', 'Do5'] },
  { original: ['Re4', 'Do5'], invertido: ['Do5', 'Re5'] },
  { original: ['Fa4', 'Si4'], invertido: ['Si4', 'Fa5'] },
]

const NUMEROS = [
  ['1.ª', '8.ª'],
  ['2.ª', '7.ª'],
  ['3.ª', '6.ª'],
  ['4.ª', '5.ª'],
]

const CALIDADES = [
  ['Mayor (M)', 'Menor (m)'],
  ['Aumentado (A)', 'Disminuido (d)'],
  ['Justo (J)', 'Justo (J)'],
]

function InversionIntervalos() {
  return (
    <article>
      <h2>Inversión de intervalos</h2>
      <p>
        <strong>Invertir</strong> un intervalo es poner la nota grave una octava más arriba (o la
        aguda una octava más abajo), de modo que cambian de posición. Do–Mi invertido es Mi–Do:
        las mismas notas, pero ahora Do está arriba.
      </p>

      <h3>Reglas</h3>
      <div className="tablas-inversion">
        <table>
          <caption>El número: suman 9</caption>
          <thead>
            <tr>
              <th className="celda-centrada">Intervalo</th>
              <th className="celda-centrada">Inversión</th>
            </tr>
          </thead>
          <tbody>
            {NUMEROS.map(([a, b]) => (
              <tr key={a}>
                <td className="celda-centrada">{a}</td>
                <td className="celda-centrada">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>La calidad: se da la vuelta</caption>
          <thead>
            <tr>
              <th className="celda-centrada">Intervalo</th>
              <th className="celda-centrada">Inversión</th>
            </tr>
          </thead>
          <tbody>
            {CALIDADES.map(([a, b]) => (
              <tr key={a}>
                <td className="celda-centrada">{a}</td>
                <td className="celda-centrada">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Además, los semitonos de un intervalo y de su inversión <strong>suman 12</strong> (una
        octava): una 3.ª M (4 semitonos) se invierte en una 6.ª m (8 semitonos).
      </p>

      <h3>Ejemplos</h3>
      <div className="parejas-inversion">
        {PAREJAS.map(({ original, invertido }) => (
          <div key={original.join()} className="pareja-inversion">
            <EjemploIntervalo de={original[0]} a={original[1]} />
            <span className="flecha" aria-hidden="true">
              ⇄
            </span>
            <EjemploIntervalo de={invertido[0]} a={invertido[1]} />
          </div>
        ))}
      </div>

      <h3>Para qué sirve</h3>
      <p>
        Es un atajo para calcular intervalos grandes. ¿Qué intervalo hay de Mi a Do (hacia
        arriba)? Es más fácil pensar en su inversión, Do–Mi, que es una 3.ª M: por tanto, Mi–Do
        es una <strong>6.ª m</strong>. Lo mismo con las séptimas: Re–Do es la inversión de Do–Re
        (2.ª M), así que es una <strong>7.ª m</strong>.
      </p>
      <p>
        Al oído también ayuda: una 6.ª suena «emparentada» con una 3.ª, y una 7.ª con una 2.ª,
        porque son sus inversiones.
      </p>
    </article>
  )
}

export default InversionIntervalos
