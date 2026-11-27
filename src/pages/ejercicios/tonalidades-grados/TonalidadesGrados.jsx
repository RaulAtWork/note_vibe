import { Link, Navigate, Route, Routes, useParams } from 'react-router'
import { CATEGORIAS, EJERCICIOS } from './ejercicios.js'
import { leerProgreso, porcentaje } from '../../../progreso.js'
import AdivinarGrado from './AdivinarGrado.jsx'
import EtiquetaNivel from '../../../components/EtiquetaNivel.jsx'
import './TonalidadesGrados.css'

const RUTA_BASE = '/ejercicios/tonalidades-grados'

// Orden en que se muestran los grupos de dificultad
const ORDEN_NIVELES = ['facil', 'normal', 'avanzado', 'experto']

function CardEjercicio({ ejercicio }) {
  const progreso = leerProgreso(ejercicio.id)
  return (
    <Link to={`${RUTA_BASE}/${ejercicio.id}`} className="card-ejercicio">
      <strong className="card-ejercicio-titulo">{ejercicio.titulo}</strong>
      <span className="card-ejercicio-descripcion">{ejercicio.descripcion}</span>
      <span className="card-ejercicio-pie">
        <span className="card-ejercicio-intentos">{ejercicio.intentos} intentos</span>
        <span className="card-ejercicio-progreso">
          {progreso.mejor
            ? `Mejor: ${progreso.mejor.aciertos}/${progreso.mejor.intentos} · Media: ${porcentaje(progreso)} %`
            : 'Sin empezar'}
        </span>
      </span>
    </Link>
  )
}

// Lista de categorías; dentro de cada una, los ejercicios se agrupan por
// dificultad y cada grupo muestra sus cards en horizontal
function ListaEjercicios() {
  return CATEGORIAS.map((categoria) => (
    <section key={categoria.id} className="categoria-ejercicios">
      <h3>{categoria.nombre}</h3>
      {ORDEN_NIVELES.map((nivel) => {
        const ejercicios = categoria.ejercicios.filter((e) => e.nivel === nivel)
        if (ejercicios.length === 0) return null
        return (
          <div key={nivel} className="grupo-nivel">
            <h4 className="grupo-nivel-titulo">
              <EtiquetaNivel nivel={nivel} />
            </h4>
            <div className="cards-ejercicios">
              {ejercicios.map((ejercicio) => (
                <CardEjercicio key={ejercicio.id} ejercicio={ejercicio} />
              ))}
            </div>
          </div>
        )
      })}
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
