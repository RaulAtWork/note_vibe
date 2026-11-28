import { faDrum, faMusic, faStairs } from '@fortawesome/free-solid-svg-icons'
import TonalidadesGrados from './tonalidades-grados/TonalidadesGrados.jsx'
import DictadosMelodicos from './dictado-melodico/DictadosMelodicos.jsx'

/*
 * Índice de la sección Ejercicios: cada entrada es una card.
 * El `id` se usa en la URL: /ejercicios/<id>
 * (el componente puede tener sus propias subrutas: /ejercicios/<id>/…)
 * `componente` es la página del ejercicio; si aún no existe (null), se
 * muestra un aviso de «en construcción».
 */
export const EJERCICIOS = [
  {
    id: 'tonalidades-grados',
    titulo: 'Tonalidades y grados',
    descripcion: 'Practica las tonalidades y reconoce los grados de la escala.',
    icono: faStairs,
    componente: TonalidadesGrados,
  },
  {
    id: 'dictado-melodico',
    titulo: 'Dictado melódico',
    descripcion: 'Escucha una melodía y escribe sus notas.',
    icono: faMusic,
    componente: DictadosMelodicos,
  },
  {
    id: 'dictado-ritmico',
    titulo: 'Dictado rítmico',
    descripcion: 'Escucha un ritmo y escribe sus figuras.',
    icono: faDrum,
    componente: null,
  },
]
