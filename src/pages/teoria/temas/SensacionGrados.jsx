const GRADOS = [
  {
    grado: 'I',
    nota: 'Do',
    nombre: 'Tónica',
    sensacion: 'Reposo total, estabilidad, «estar en casa». Es el punto de llegada.',
    tendencia: 'Ninguna: es donde todo quiere resolver.',
  },
  {
    grado: 'II',
    nota: 'Re',
    nombre: 'Supertónica',
    sensacion: 'Movimiento suave, sensación de «estar de paso». Algo inacabado.',
    tendencia: 'Baja a Do (o sube a Mi).',
  },
  {
    grado: 'III',
    nota: 'Mi',
    nombre: 'Mediante',
    sensacion: 'Estable y luminosa, dulce. Es la nota que da el color «mayor».',
    tendencia: 'Bastante estable; puede bajar a Re o a Do.',
  },
  {
    grado: 'IV',
    nota: 'Fa',
    nombre: 'Subdominante',
    sensacion: 'Suspensión, apertura, sensación de alejarse de casa.',
    tendencia: 'Baja por semitono a Mi.',
  },
  {
    grado: 'V',
    nota: 'Sol',
    nombre: 'Dominante',
    sensacion: 'Firme y abierta, como una pregunta. Segundo punto de apoyo tras la tónica.',
    tendencia: 'Estable, pero llama a volver a Do.',
  },
  {
    grado: 'VI',
    nota: 'La',
    nombre: 'Superdominante',
    sensacion: 'Tierna, melancólica, nostálgica. Recuerda al modo menor (La es la relativa menor).',
    tendencia: 'Baja a Sol.',
  },
  {
    grado: 'VII',
    nota: 'Si',
    nombre: 'Sensible',
    sensacion: 'Máxima tensión e inquietud; suena a que «falta algo».',
    tendencia: 'Sube por semitono a Do con mucha fuerza.',
  },
]

function SensacionGrados() {
  return (
    <article>
      <h2>Sensación de cada grado</h2>
      <p>
        Dentro de una tonalidad, cada nota de la escala tiene un «carácter»
        propio que depende de su relación con la <strong>tónica</strong>. Una
        misma nota puede sonar a reposo o a tensión según la tonalidad en la que
        estemos. Aprender a reconocer esa sensación ayuda a leer, improvisar y
        tocar de oído.
      </p>
      <p>
        Los ejemplos están en <strong>Do mayor</strong>, pero la sensación es la
        misma en cualquier tonalidad mayor: lo que importa es el grado, no la
        nota.
      </p>

      <table>
        <thead>
          <tr>
            <th style={{ width: '4.5em' }}>Grado</th>
            <th style={{ width: '4.5em' }}>Nota</th>
            <th style={{ width: '9em' }}>Nombre</th>
            <th>Sensación</th>
            <th>Tendencia</th>
          </tr>
        </thead>
        <tbody>
          {GRADOS.map((g) => (
            <tr key={g.grado}>
              <td>
                <strong>{g.grado}</strong>
              </td>
              <td>{g.nota}</td>
              <td>{g.nombre}</td>
              <td>{g.sensacion}</td>
              <td>{g.tendencia}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Notas estables e inestables</h3>
      <ul>
        <li>
          <strong>Estables (I, III, V):</strong> forman el acorde de tónica. Al
          pararse en ellas, la música suena a reposo.
        </li>
        <li>
          <strong>Inestables (II, IV, VI, VII):</strong> crean tensión y piden
          moverse hacia una nota estable cercana. Las más «urgentes» son el VII
          (sube a Do) y el IV (baja a Mi), porque están a un semitono de su
          resolución.
        </li>
      </ul>

      <h3>Cómo practicarlo</h3>
      <p>
        Toca la tónica (Do) en el registro grave y mantenla sonando. Encima, toca
        cada grado de la escala y quédate unos segundos en él: fíjate en si te
        pide moverse o si te deja descansar, y hacia dónde quiere ir.
      </p>
    </article>
  )
}

export default SensacionGrados
