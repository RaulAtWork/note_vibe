import {
  TONALIDADES_MAYORES,
  escalaMayor,
  intervalo,
  nombreNota,
} from '../../../musica/teoria.js'
import Pentagrama from '../../../components/Pentagrama.jsx'
import EjemploIntervalo from './EjemploIntervalo.jsx'

// Escala de Do mayor con el intervalo de cada nota respecto a la tónica
const ESCALA_DO = escalaMayor(TONALIDADES_MAYORES[0])
const NOTAS_ESCALA = ESCALA_DO.map((nota) => ({
  ...nota,
  texto: nombreNota(nota),
  subtexto: intervalo(ESCALA_DO[0], nota).abreviatura,
}))

// Ejemplos resueltos con el método de la escala mayor
const EJEMPLOS = [
  {
    de: 'Mi4',
    a: 'Sol4',
    razonamiento: 'Mi–Sol es una 3.ª. En Mi mayor la 3.ª es Sol♯ (3.ª M); Sol es un semitono menos.',
  },
  {
    de: 'Re4',
    a: 'La♭4',
    razonamiento: 'Re–La es una 5.ª. En Re mayor la 5.ª es La (5.ª J); La♭ es un semitono menos.',
  },
  {
    de: 'Fa4',
    a: 'Si4',
    razonamiento: 'Fa–Si es una 4.ª. En Fa mayor la 4.ª es Si♭ (4.ª J); Si es un semitono más.',
  },
  {
    de: 'La4',
    a: 'Fa5',
    razonamiento: 'La–Fa es una 6.ª. En La mayor la 6.ª es Fa♯ (6.ª M); Fa es un semitono menos.',
  },
  {
    de: 'Si3',
    a: 'La4',
    razonamiento: 'Si–La es una 7.ª. En Si mayor la 7.ª es La♯ (7.ª M); La es un semitono menos.',
  },
]

function IntervalosEscalaMayor() {
  return (
    <article>
      <h2>Intervalos y la escala mayor</h2>
      <p>
        Hay un truco muy útil para calcular cualquier intervalo sin memorizar semitonos: en una
        escala mayor, todos los intervalos <strong>desde la tónica</strong> son{' '}
        <strong>mayores o justos</strong>.
      </p>
      <div className="teoria-pentagrama">
        <Pentagrama notas={NOTAS_ESCALA} />
      </div>
      <p>
        Las 2.ª, 3.ª, 6.ª y 7.ª son mayores; el unísono, la 4.ª, la 5.ª y la 8.ª son justos. Y
        esto vale para cualquier tonalidad mayor: en Re mayor, Re–Fa♯ es una 3.ª M y Re–Do♯ una
        7.ª M.
      </p>

      <h3>Método en tres pasos</h3>
      <ol>
        <li>
          Cuenta las letras para saber el <strong>número</strong> del intervalo.
        </li>
        <li>
          Piensa en la <strong>escala mayor de la nota grave</strong> (con su armadura).
        </li>
        <li>
          Si la nota aguda está en esa escala, el intervalo es <strong>mayor o justo</strong>.
          Si no, compara:
          <ul>
            <li>
              Un semitono <strong>menos</strong>: el mayor pasa a <strong>menor</strong> y el
              justo a <strong>disminuido</strong>.
            </li>
            <li>
              Dos semitonos menos (solo en 2.ª, 3.ª, 6.ª y 7.ª): <strong>disminuido</strong>.
            </li>
            <li>
              Un semitono <strong>más</strong>: <strong>aumentado</strong> (tanto si era mayor
              como justo).
            </li>
          </ul>
        </li>
      </ol>

      <h3>Ejemplos resueltos</h3>
      <div className="ejemplos-resueltos">
        {EJEMPLOS.map(({ de, a, razonamiento }) => (
          <div key={de + a} className="ejemplo-resuelto">
            <EjemploIntervalo de={de} a={a} />
            <p>{razonamiento}</p>
          </div>
        ))}
      </div>

      <h3>Si la nota grave tiene una escala difícil</h3>
      <p>
        Si la nota grave es, por ejemplo, Re♯ (cuya escala mayor tiene dobles sostenidos), quita
        la misma alteración a las dos notas: el intervalo no cambia. Re♯–La♯ es lo mismo que
        Re–La, una <strong>5.ª J</strong>. Y Re♯–La sería Re–La♭: una <strong>5.ª d</strong>.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Re4" a="La4" />
        <EjemploIntervalo de="Re♯4" a="La♯4" />
        <EjemploIntervalo de="Re♯4" a="La4" />
      </div>
    </article>
  )
}

export default IntervalosEscalaMayor
