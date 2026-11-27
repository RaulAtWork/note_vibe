import { Navigate, useParams } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPersonDigging } from '@fortawesome/free-solid-svg-icons'
import BotonVolver from '../../components/BotonVolver.jsx'
import { EJERCICIOS } from './ejercicios.js'
import './EjerciciosPage.css'

// Página de un tipo de ejercicio (/ejercicios/:ejercicioId/…)
function EjercicioPage() {
  const { ejercicioId, '*': subruta } = useParams()
  const ejercicio = EJERCICIOS.find((e) => e.id === ejercicioId)

  if (!ejercicio) return <Navigate to="/ejercicios" replace />

  const Contenido = ejercicio.componente

  // Dentro de un ejercicio concreto (subruta) no se muestra la cabecera:
  // el propio ejercicio ocupa todo el espacio
  if (Contenido && subruta) {
    return (
      <div className="ejercicios">
        <Contenido />
      </div>
    )
  }

  return (
    <div className="ejercicios">
      <div className="ejercicio-volver">
        <BotonVolver a="/ejercicios" />
      </div>
      <h2>{ejercicio.titulo}</h2>
      {Contenido ? (
        <Contenido />
      ) : (
        <p className="ejercicio-pendiente">
          <FontAwesomeIcon icon={faPersonDigging} /> Este ejercicio está en
          construcción.
        </p>
      )}
    </div>
  )
}

export default EjercicioPage
