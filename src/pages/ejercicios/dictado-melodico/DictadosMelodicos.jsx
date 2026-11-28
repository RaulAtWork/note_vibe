import { Navigate, Route, Routes, useParams } from 'react-router'
import { CATEGORIAS, EJERCICIOS } from './ejercicios.js'
import DictadoMelodico from './DictadoMelodico.jsx'
import ListaEjercicios from '../../../components/ListaEjercicios.jsx'
import './DictadoMelodico.css'

const RUTA_BASE = '/ejercicios/dictado-melodico'

function PaginaEjercicio() {
  const { ejercicioId } = useParams()
  const ejercicio = EJERCICIOS.find((e) => e.id === ejercicioId)

  if (!ejercicio) return <Navigate to={RUTA_BASE} replace />

  // key: reinicia el ejercicio al cambiar de uno a otro
  return <DictadoMelodico key={ejercicio.id} ejercicio={ejercicio} volverA={RUTA_BASE} />
}

function DictadosMelodicos() {
  return (
    <Routes>
      <Route index element={<ListaEjercicios categorias={CATEGORIAS} rutaBase={RUTA_BASE} />} />
      <Route path=":ejercicioId" element={<PaginaEjercicio />} />
    </Routes>
  )
}

export default DictadosMelodicos
