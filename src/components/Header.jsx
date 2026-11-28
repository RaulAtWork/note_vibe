import { Link, NavLink } from 'react-router'
import FullscreenButton from './FullscreenButton.jsx'
import { version } from '../../package.json'

// Secciones del menú principal
const SECCIONES = [
  { ruta: '/teoria', titulo: 'Teoría' },
  { ruta: '/ejercicios', titulo: 'Ejercicios' },
]

function Header() {
  return (
    <header>
      <h1>
        <Link to="/" className="header-home">
          <span className="header-clef" aria-hidden="true">
            𝄞
          </span>
          Note Vibe
        </Link>
        <span className="header-version" title="Versión de Note Vibe">
          v{version}
        </span>
      </h1>
      <nav className="header-menu" aria-label="Menú principal">
        <ul>
          {SECCIONES.map((s) => (
            <li key={s.ruta}>
              <NavLink to={s.ruta}>{s.titulo}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <FullscreenButton />
    </header>
  )
}

export default Header
