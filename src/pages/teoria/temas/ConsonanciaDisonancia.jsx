import { Link } from 'react-router'
import EjemploIntervalo from './EjemploIntervalo.jsx'

// Intervalos armónicos de cada grupo, desde Do
const GRUPOS = [
  {
    titulo: 'Consonancias perfectas',
    descripcion:
      'Unísono, 8.ª J y 5.ª J. Suenan a reposo total, «vacías» o muy estables: las dos notas casi se funden en una.',
    intervalos: ['Do4', 'Sol4', 'Do5'],
  },
  {
    titulo: 'Consonancias imperfectas',
    descripcion:
      'Las 3.ª y 6.ª, mayores y menores. Estables pero con color: son las que dan dulzura a la música y forman los acordes.',
    intervalos: ['Mi♭4', 'Mi4', 'La♭4', 'La4'],
  },
  {
    titulo: 'Disonancias',
    descripcion:
      'Las 2.ª y 7.ª, y todos los intervalos aumentados y disminuidos (el tritono). Suenan a tensión y piden moverse hacia una consonancia.',
    intervalos: ['Re♭4', 'Re4', 'Fa♯4', 'Si♭4', 'Si4'],
  },
]

function ConsonanciaDisonancia() {
  return (
    <article>
      <h2>Consonancia y disonancia</h2>
      <p>
        Al sonar a la vez, algunos intervalos dan sensación de <strong>reposo</strong> y otros de{' '}
        <strong>tensión</strong>. Los primeros son <strong>consonancias</strong> y los segundos{' '}
        <strong>disonancias</strong>. Que una disonancia suene «mal» o «bien» depende del estilo:
        en la música tonal no se evitan, sino que crean tensión que luego se resuelve en una
        consonancia. Esa alternancia de tensión y reposo es lo que hace avanzar la música.
      </p>
      <p>
        Escucha cada grupo en armónico (las dos notas a la vez) y fíjate en la sensación.
      </p>

      {GRUPOS.map(({ titulo, descripcion, intervalos }) => (
        <section key={titulo}>
          <h3>{titulo}</h3>
          <p>{descripcion}</p>
          <div className="ejemplos-intervalos">
            {intervalos.map((a) => (
              <EjemploIntervalo key={a} de="Do4" a={a} armonico detalle={false} />
            ))}
          </div>
        </section>
      ))}

      <h3>El caso de la cuarta justa</h3>
      <p>
        La 4.ª J es una consonancia perfecta en una melodía o entre voces agudas, pero en la
        armonía clásica se trata como disonancia cuando la nota grave es el bajo (por ejemplo, en
        el acorde de «cuarta y sexta»), porque pide resolver.
      </p>

      <h3>Relación con los grados</h3>
      <p>
        En la escala mayor, el IV y el VII forman un tritono (Fa–Si en Do mayor). Por eso son los
        grados con más tendencia a moverse: el VII sube al I y el IV baja al III, y el tritono se
        resuelve en una consonancia (Mi–Do). Lo puedes escuchar en{' '}
        <Link to="/teoria/sensacion-grados">Sensación de cada grado</Link>.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Fa4" a="Si4" armonico detalle="Tensión" />
        <EjemploIntervalo de="Mi4" a="Do5" armonico detalle="Resolución" />
      </div>
    </article>
  )
}

export default ConsonanciaDisonancia
