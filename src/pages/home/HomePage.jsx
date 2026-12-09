import { CHANGELOG } from '../../changelog.js'
import './HomePage.css'

// Títulos de cada tipo de cambio, en el orden en que se muestran
const TIPOS_CAMBIO = [
  { clave: 'nuevo', titulo: 'Nuevo' },
  { clave: 'cambios', titulo: 'Cambios' },
  { clave: 'arreglos', titulo: 'Arreglos' },
]

function formatearFecha(fecha) {
  return new Date(`${fecha}T12:00:00`).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function CambiosVersion({ entrada }) {
  return TIPOS_CAMBIO.filter(({ clave }) => entrada[clave]?.length).map(({ clave, titulo }) => (
    <div key={clave} className="changelog-tipo">
      <h4>{titulo}</h4>
      <ul>
        {entrada[clave].map((texto) => (
          <li key={texto}>{texto}</li>
        ))}
      </ul>
    </div>
  ))
}

// Novedades: la última versión desplegada y las anteriores plegadas
function Changelog() {
  const [ultima, ...anteriores] = CHANGELOG
  return (
    <section className="changelog" aria-labelledby="changelog-titulo">
      <h3 id="changelog-titulo">
        {ultima.version ? `Novedades de la versión ${ultima.version}` : 'Novedades aún sin versión'}
        <span className="changelog-fecha">{formatearFecha(ultima.fecha)}</span>
      </h3>
      <CambiosVersion entrada={ultima} />
      {anteriores.length > 0 && (
        <details>
          <summary>Versiones anteriores</summary>
          {anteriores.map((entrada) => (
            <div key={entrada.version} className="changelog-anterior">
              <h4>
                Versión {entrada.version}
                <span className="changelog-fecha">{formatearFecha(entrada.fecha)}</span>
              </h4>
              <CambiosVersion entrada={entrada} />
            </div>
          ))}
        </details>
      )}
    </section>
  )
}

function HomePage() {
  return (
    <div className="home">
      <h2>Bienvenido de nuevo</h2>
      <p>¿Qué hacemos hoy?</p>
      <Changelog />
    </div>
  )
}

export default HomePage
