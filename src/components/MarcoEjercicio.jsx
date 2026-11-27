import { useNavigate } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faRotateLeft } from '@fortawesome/free-solid-svg-icons'
import EtiquetaNivel from './EtiquetaNivel.jsx'
import './MarcoEjercicio.css'

/*
 * Marco común de todos los ejercicios.
 *
 * Barra superior, de izquierda a derecha:
 *   - botones «Volver» (cancela el ejercicio) y «Reiniciar»
 *   - título del ejercicio y, debajo, la descripción de lo que hay que hacer
 *   - panel con el contador de intentos y aciertos
 * Centro: el ejercicio en sí, sin distracciones.
 *
 * Props:
 *   titulo: título del ejercicio
 *   nivel: dificultad ('facil' | 'normal' | 'avanzado' | 'experto'), junto al título
 *   instrucciones: texto o nodo con lo que hay que hacer
 *   volverA: ruta de la lista de ejercicios
 *   intento: número de pregunta actual (0 antes de empezar)
 *   totalIntentos: número de preguntas de la serie
 *   aciertos: aciertos de la serie
 *   onReiniciar: vuelve a empezar el ejercicio desde cero
 *   puedeReiniciar: si es false, el botón de reiniciar se desactiva
 */
function MarcoEjercicio({
  titulo,
  nivel,
  instrucciones,
  volverA,
  intento,
  totalIntentos,
  aciertos,
  onReiniciar,
  puedeReiniciar = true,
  children,
}) {
  const navegar = useNavigate()

  return (
    <div className="marco-ejercicio">
      <div className="marco-ejercicio-barra">
        <div className="marco-ejercicio-acciones">
          <button
            type="button"
            className="marco-ejercicio-volver"
            onClick={() => navegar(volverA)}
          >
            <FontAwesomeIcon icon={faArrowLeft} /> Volver
          </button>
          {onReiniciar && (
            <button
              type="button"
              className="marco-ejercicio-reiniciar"
              onClick={onReiniciar}
              disabled={!puedeReiniciar}
              title="Reiniciar el ejercicio desde cero"
            >
              <FontAwesomeIcon icon={faRotateLeft} /> Reiniciar
            </button>
          )}
        </div>

        <div className="marco-ejercicio-cabecera">
          {titulo && (
            <h3 className="marco-ejercicio-titulo">
              {titulo} <EtiquetaNivel nivel={nivel} />
            </h3>
          )}
          {instrucciones && (
            <p className="marco-ejercicio-instrucciones">{instrucciones}</p>
          )}
        </div>

        <div className="marco-ejercicio-estado">
          <p className="marco-ejercicio-contador" aria-live="polite">
            <span>
              Intento <strong>{intento}</strong> / {totalIntentos}
            </span>
            <span>
              Aciertos <strong>{aciertos}</strong>
            </span>
          </p>
        </div>
      </div>
      <div className="marco-ejercicio-centro">{children}</div>
    </div>
  )
}

export default MarcoEjercicio
