import EjemploIntervalo from './EjemploIntervalo.jsx'

// De Do4 a cada nota de la escala: unísono … octava
const NUMEROS = [
  { a: 'Do4', numero: '1.ª', nombre: 'Unísono' },
  { a: 'Re4', numero: '2.ª', nombre: 'Segunda' },
  { a: 'Mi4', numero: '3.ª', nombre: 'Tercera' },
  { a: 'Fa4', numero: '4.ª', nombre: 'Cuarta' },
  { a: 'Sol4', numero: '5.ª', nombre: 'Quinta' },
  { a: 'La4', numero: '6.ª', nombre: 'Sexta' },
  { a: 'Si4', numero: '7.ª', nombre: 'Séptima' },
  { a: 'Do5', numero: '8.ª', nombre: 'Octava' },
]

function NumeroIntervalo() {
  return (
    <article>
      <h2>Número del intervalo</h2>
      <p>
        El número de un intervalo se obtiene <strong>contando las letras</strong> que hay desde
        la nota más grave hasta la más aguda, <strong>incluidas las dos</strong>. Por ejemplo,
        de Do a Mi: Do (1), Re (2), Mi (3) → es una <strong>tercera</strong>. De Re a La: Re,
        Mi, Fa, Sol, La → <strong>quinta</strong>.
      </p>
      <p>Estos son los números de los intervalos simples, todos desde Do:</p>
      <div className="ejemplos-intervalos">
        {NUMEROS.map(({ a, numero, nombre }) => (
          <EjemploIntervalo key={a} de="Do4" a={a} etiqueta={numero} detalle={nombre} />
        ))}
      </div>

      <h3>Las alteraciones no cambian el número</h3>
      <p>
        El número solo depende de las letras, no de los sostenidos ni de los bemoles. Do–Mi♭,
        Do–Mi y Do–Mi♯ son las tres <strong>terceras</strong>, aunque cada una tenga un tamaño
        distinto: esa diferencia es la <em>calidad</em> del intervalo.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Do4" a="Mi♭4" />
        <EjemploIntervalo de="Do4" a="Mi4" />
        <EjemploIntervalo de="Do4" a="Mi♯4" />
      </div>

      <h3>Truco visual en el pentagrama</h3>
      <ul>
        <li>
          Si las dos notas están en <strong>línea y línea</strong> o en{' '}
          <strong>espacio y espacio</strong>, el número es impar: 3.ª, 5.ª, 7.ª…
        </li>
        <li>
          Si una está en <strong>línea</strong> y la otra en <strong>espacio</strong>, el número
          es par: 2.ª, 4.ª, 6.ª, 8.ª…
        </li>
        <li>
          Cada línea o espacio que subes suma uno: de una línea a la siguiente hay una 3.ª, y de
          una línea a la de dos más arriba, una 5.ª.
        </li>
      </ul>

      <h3>Intervalos simples y compuestos</h3>
      <p>
        Los intervalos de hasta una octava son <strong>simples</strong>. Los mayores que una
        octava son <strong>compuestos</strong>: una octava más un intervalo simple. Para saber a
        qué simple equivalen, se <strong>resta 7</strong>: la 9.ª es una 2.ª más una octava, la
        10.ª una 3.ª, y la 12.ª una 5.ª. La calidad es la misma que la del intervalo simple.
      </p>
      <div className="ejemplos-intervalos">
        <EjemploIntervalo de="Do4" a="Re5" detalle="2.ª + 8.ª" />
        <EjemploIntervalo de="Do4" a="Mi5" detalle="3.ª + 8.ª" />
        <EjemploIntervalo de="Do4" a="Sol5" detalle="5.ª + 8.ª" />
      </div>
    </article>
  )
}

export default NumeroIntervalo
