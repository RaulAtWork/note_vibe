import { NavLink } from 'react-router'

// Secciones del menú principal
const SECCIONES = [{ ruta: '/teoria', titulo: 'Teoría' }]

function Header() {
  return (
    <header>
      <h1>
        <span className="header-clef" aria-hidden="true">
          𝄞
        </span>
        Note Vibe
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
    </header>
  )
}

export default Header
