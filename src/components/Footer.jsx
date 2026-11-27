import viteLogo from '../assets/vite.svg'

function Footer() {
  return (
    <footer>
      <p>
        Hecho con{' '}
        <a href="https://vite.dev/">
          <img src={viteLogo} alt="" className="footer-logo" /> Vite
        </a>{' '}
        por Raúl Escabia · Licencia{' '}
        <a href="https://polyformproject.org/licenses/noncommercial/1.0.0/">
          PolyForm Noncommercial 1.0.0
        </a>
      </p>
    </footer>
  )
}

export default Footer
