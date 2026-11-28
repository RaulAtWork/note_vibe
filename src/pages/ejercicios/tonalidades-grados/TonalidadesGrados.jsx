import { Navigate, Route, Routes, useParams } from 'react-router'
import { CATEGORIAS, EJERCICIOS } from './ejercicios.js'
import AdivinarGrado from './AdivinarGrado.jsx'
import ListaEjercicios from '../../../components/ListaEjercicios.jsx'
import './TonalidadesGrados.css'

const RUTA_BASE = '/ejercicios/tonalidades-grados'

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
      <Route index element={<ListaEjercicios categorias={CATEGORIAS} rutaBase={RUTA_BASE} />} />
      <Route path=":ejercicioId" element={<PaginaEjercicio />} />
    </Routes>
  )
}

export default TonalidadesGrados
