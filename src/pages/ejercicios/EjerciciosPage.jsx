import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { EJERCICIOS } from './ejercicios.js'
import './EjerciciosPage.css'

function EjerciciosPage() {
  return (
    <div className="ejercicios">
      <h2>Ejercicios</h2>
      <div className="ejercicios-cards">
        {EJERCICIOS.map((ejercicio) => (
          <Link
            key={ejercicio.id}
            to={`/ejercicios/${ejercicio.id}`}
            className="ejercicio-card"
          >
            <FontAwesomeIcon icon={ejercicio.icono} className="ejercicio-card-icono" />
            <h3>{ejercicio.titulo}</h3>
            <p>{ejercicio.descripcion}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default EjerciciosPage
