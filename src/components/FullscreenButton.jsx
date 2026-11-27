import { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCompress, faExpand } from '@fortawesome/free-solid-svg-icons'

// Safari en iPad usa todavía nombres con prefijo webkit en algunas versiones
function elementoEnPantallaCompleta() {
  return document.fullscreenElement ?? document.webkitFullscreenElement ?? null
}

function pantallaCompletaDisponible() {
  return Boolean(
    document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? false,
  )
}

function entrar() {
  const raiz = document.documentElement
  if (raiz.requestFullscreen) return raiz.requestFullscreen()
  if (raiz.webkitRequestFullscreen) return raiz.webkitRequestFullscreen()
}

function salir() {
  if (document.exitFullscreen) return document.exitFullscreen()
  if (document.webkitExitFullscreen) return document.webkitExitFullscreen()
}

function FullscreenButton() {
  const [activa, setActiva] = useState(() => elementoEnPantallaCompleta() !== null)

  useEffect(() => {
    const actualizar = () => setActiva(elementoEnPantallaCompleta() !== null)
    document.addEventListener('fullscreenchange', actualizar)
    document.addEventListener('webkitfullscreenchange', actualizar)
    return () => {
      document.removeEventListener('fullscreenchange', actualizar)
      document.removeEventListener('webkitfullscreenchange', actualizar)
    }
  }, [])

  // En dispositivos sin soporte (p. ej. iPhone) no se muestra el botón
  if (!pantallaCompletaDisponible()) return null

  const etiqueta = activa ? 'Salir de pantalla completa' : 'Pantalla completa'

  return (
    <button
      type="button"
      className="fullscreen-button"
      onClick={() => {
        // Si el navegador lo rechaza (p. ej. dentro de un iframe), no hacemos nada
        Promise.resolve(activa ? salir() : entrar()).catch(() => {})
      }}
      aria-label={etiqueta}
      title={etiqueta}
    >
      <FontAwesomeIcon icon={activa ? faCompress : faExpand} />
    </button>
  )
}

export default FullscreenButton
