import { Navigate, Route, Routes, useParams } from 'react-router'
import { CATEGORIAS, EJERCICIOS } from './ejercicios.js'
import LecturaPartitura from './LecturaPartitura.jsx'
import ListaEjercicios from '../../../components/ListaEjercicios.jsx'
import './LecturaMelodica.css'

const RUTA_BASE = '/ejercicios/lectura-melodica'

function PaginaEjercicio() {
  const { ejercicioId } = useParams()
  const ejercicio = EJERCICIOS.find((e) => e.id === ejercicioId)

  if (!ejercicio) return <Navigate to={RUTA_BASE} replace />

  // key: reinicia el ejercicio al cambiar de uno a otro
  return <LecturaPartitura key={ejercicio.id} ejercicio={ejercicio} volverA={RUTA_BASE} />
}

function LecturaMelodica() {
  return (
    <Routes>
      <Route index element={<ListaEjercicios categorias={CATEGORIAS} rutaBase={RUTA_BASE} />} />
      <Route path=":ejercicioId" element={<PaginaEjercicio />} />
    </Routes>
  )
}

export default LecturaMelodica
