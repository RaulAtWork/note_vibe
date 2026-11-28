import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFlagCheckered, faRotateRight } from '@fortawesome/free-solid-svg-icons'
import { porcentaje } from '../progreso.js'
import './ResultadoSerie.css'

/*
 * Pantalla final de una serie de ejercicios.
 *
 * Props:
 *   aciertos / totalIntentos: resultado de la serie
 *   progreso: progreso guardado (devuelto por registrarSerie) o null
 *   onOtraSerie: empieza una serie nueva
 *   volverA: ruta de la lista de ejercicios
 */
function ResultadoSerie({ aciertos, totalIntentos, progreso, onOtraSerie, volverA }) {
  return (
    <div className="resultado-serie">
      <FontAwesomeIcon icon={faFlagCheckered} className="resultado-serie-icono" />
      <h3>Serie completada</h3>
      <p className="resultado-serie-nota">
        {aciertos} / {totalIntentos}
      </p>
      {progreso && (
        <p className="resultado-serie-detalle">
          Mejor serie: {progreso.mejor.aciertos} / {progreso.mejor.intentos} · Media:{' '}
          {porcentaje(progreso)} % en {progreso.series}{' '}
          {progreso.series === 1 ? 'serie' : 'series'}
        </p>
      )}
      <div className="resultado-serie-acciones">
        <button type="button" onClick={onOtraSerie}>
          <FontAwesomeIcon icon={faRotateRight} /> Otra serie
        </button>
        <Link to={volverA}>Volver a la lista</Link>
      </div>
    </div>
  )
}

export default ResultadoSerie
