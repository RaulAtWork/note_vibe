import { useNavigate } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import './BotonVolver.css'

/** Botón «Volver» (fondo blanco y texto azul oscuro) que navega a la ruta `a`. */
function BotonVolver({ a, texto = 'Volver' }) {
  const navegar = useNavigate()
  return (
    <button type="button" className="boton-volver" onClick={() => navegar(a)}>
      <FontAwesomeIcon icon={faArrowLeft} /> {texto}
    </button>
  )
}

export default BotonVolver
