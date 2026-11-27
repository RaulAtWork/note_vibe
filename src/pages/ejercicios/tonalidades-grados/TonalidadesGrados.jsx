import { Link, Navigate, Route, Routes, useParams } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { CATEGORIAS, EJERCICIOS } from './ejercicios.js'
import { leerProgreso, porcentaje } from '../../../progreso.js'
import AdivinarGrado from './AdivinarGrado.jsx'
import EtiquetaNivel from '../../../components/EtiquetaNivel.jsx'
import './TonalidadesGrados.css'

const RUTA_BASE = '/ejercicios/tonalidades-grados'

// Lista de categorías; cada ejercicio es una fila con borde (card en forma de fila)
function ListaEjercicios() {
  return CATEGORIAS.map((categoria) => (
    <section key={categoria.id} className="categoria-ejercicios">
      <h3>{categoria.nombre}</h3>
      <ul className="filas-ejercicios">
        {categoria.ejercicios.map((ejercicio) => {
          const progreso = leerProgreso(ejercicio.id)
          return (
            <li key={ejercicio.id}>
              <Link to={`${RUTA_BASE}/${ejercicio.id}`} className="fila-ejercicio">
                <div className="fila-ejercicio-texto">
                  <span className="fila-ejercicio-titulo">
                    <strong>{ejercicio.titulo}</strong>
                    <EtiquetaNivel nivel={ejercicio.nivel} />
                    <span className="fila-ejercicio-intentos">
                      {ejercicio.intentos} intentos
                    </span>
                  </span>
                  <span>{ejercicio.descripcion}</span>
                </div>
                <span className="fila-ejercicio-progreso">
                  {progreso.mejor
                    ? `Mejor: ${progreso.mejor.aciertos}/${progreso.mejor.intentos} · Media: ${porcentaje(progreso)} %`
                    : 'Sin empezar'}
                </span>
                <FontAwesomeIcon icon={faChevronRight} className="fila-ejercicio-flecha" />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  ))
}

function PaginaEjercicio() {
  const { ejercicioId } = useParams()
  const ejercicio = EJERCICIOS.find((e) => e.id === ejercicioId)

  if (!ejercicio) return <Navigate to={RUTA_BASE} replace />

  // key: reinicia el ejercicio al cambiar de uno a otro
  return <AdivinarGrado key={ejercicio.id} ejercicio={ejercicio} volverA={RUTA_BASE} />
}

function TonalidadesGrados() {
  return (
    <Routes>
      <Route index element={<ListaEjercicios />} />
      <Route path=":ejercicioId" element={<PaginaEjercicio />} />
    </Routes>
  )
}

export default TonalidadesGrados
