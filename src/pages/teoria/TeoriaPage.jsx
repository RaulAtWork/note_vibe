import { Navigate, NavLink, useParams } from 'react-router'
import { CATEGORIAS, TEMAS } from './temas.js'
import './TeoriaPage.css'

function TeoriaPage() {
  const { temaId } = useParams()
  const tema = TEMAS.find((t) => t.id === temaId)

  // Sin tema o con uno que no existe: ir al primero
  if (!tema) {
    return <Navigate to={`/teoria/${TEMAS[0].id}`} replace />
  }

  const Contenido = tema.componente

  return (
    <div className="teoria">
      <nav className="teoria-sidebar" aria-label="Temas de teoría">
        {CATEGORIAS.map((categoria) => (
          <section key={categoria.nombre}>
            <h3 className="teoria-categoria">{categoria.nombre}</h3>
            <ul className="teoria-temas">
              {categoria.temas.map((t) => (
                <li key={t.id}>
                  <NavLink to={`/teoria/${t.id}`}>{t.titulo}</NavLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
      <div className="teoria-contenido">
        <Contenido />
      </div>
    </div>
  )
}

export default TeoriaPage
