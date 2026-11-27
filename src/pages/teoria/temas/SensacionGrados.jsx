// `principal`: grados de las funciones tonales principales (I, IV, V)
const GRADOS = [
  {
    grado: 'I',
    nombre: 'Tónica',
    principal: true,
    sensacion: 'Reposo total, estabilidad, «estar en casa». Es el centro de la tonalidad y el punto de llegada.',
    tendencia: 'Ninguna: es donde todo quiere resolver.',
  },
  {
    grado: 'II',
    nombre: 'Supertónica',
    sensacion: 'Movimiento suave, sensación de «estar de paso». Algo inacabado.',
    tendencia: 'Baja al I (o sube al III).',
  },
  {
    grado: 'III',
    nombre: 'Mediante',
    sensacion: 'Estable y luminosa, dulce. Es el grado que define si la tonalidad es mayor o menor.',
    tendencia: 'Bastante estable; puede bajar al II o al I.',
  },
  {
    grado: 'IV',
    nombre: 'Subdominante',
    principal: true,
    sensacion: 'Suspensión, apertura, sensación de alejarse de casa.',
    tendencia: 'Baja por semitono al III.',
  },
  {
    grado: 'V',
    nombre: 'Dominante',
    principal: true,
    sensacion: 'Firme y abierta, como una pregunta. Segundo punto de apoyo tras la tónica.',
    tendencia: 'Estable, pero llama a volver al I.',
  },
  {
    grado: 'VI',
    nombre: 'Superdominante',
    sensacion: 'Tierna, melancólica, nostálgica. Es la tónica de la tonalidad relativa menor.',
    tendencia: 'Baja al V.',
  },
  {
    grado: 'VII',
    nombre: 'Sensible',
    sensacion: 'Máxima tensión e inquietud; suena a que «falta algo».',
    tendencia: 'Sube por semitono al I con mucha fuerza.',
  },
]

function SensacionGrados() {
  return (
    <article>
      <h2>Sensación de cada grado</h2>
      <p>
        Dentro de una tonalidad, cada grado de la escala tiene un «carácter»
        propio que depende de su relación con la <strong>tónica</strong> (el
        grado I). Por eso una misma nota puede sonar a reposo o a tensión según
        la tonalidad en la que estemos: lo que importa es el grado, no la nota.
        Aprender a reconocer esa sensación ayuda a leer, improvisar y tocar de
        oído.
      </p>
      <p>
        La tabla describe los grados de una escala <strong>mayor</strong>.
      </p>

      <table>
        <thead>
          <tr>
            <th className="celda-centrada" style={{ width: '4.5em' }}>
              Grado
            </th>
            <th style={{ width: '9em' }}>Nombre</th>
            <th>Sensación</th>
            <th>Tendencia</th>
          </tr>
        </thead>
        <tbody>
          {GRADOS.map((g) => (
            <tr key={g.grado}>
              <td className="celda-centrada">
                <strong>{g.grado}</strong>
              </td>
              <td>
                {g.principal ? (
                  <span className="grado-principal">{g.nombre}</span>
                ) : (
                  g.nombre
                )}
              </td>
              <td>{g.sensacion}</td>
              <td>{g.tendencia}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Grados estables e inestables</h3>
      <ul>
        <li>
          <strong>Estables (I, III, V):</strong> forman el acorde de tónica. Al
          pararse en ellos, la música suena a reposo.
        </li>
        <li>
          <strong>Inestables (II, IV, VI, VII):</strong> crean tensión y piden
          moverse hacia un grado estable cercano. Los más «urgentes» son el VII
          (sube al I) y el IV (baja al III), porque están a un semitono de su
          resolución.
        </li>
      </ul>

      <h3>Cómo practicarlo</h3>
      <p>
        Elige una tonalidad, toca la tónica en el registro grave y mantenla
        sonando. Encima, toca cada grado de la escala y quédate unos segundos en
        él: fíjate en si te pide moverse o si te deja descansar, y hacia qué
        grado quiere ir.
      </p>
    </article>
  )
}

export default SensacionGrados
