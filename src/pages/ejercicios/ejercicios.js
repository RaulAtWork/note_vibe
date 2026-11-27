import { faEarListen, faStairs } from '@fortawesome/free-solid-svg-icons'
import TonalidadesGrados from './tonalidades-grados/TonalidadesGrados.jsx'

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
    id: 'dictados',
    titulo: 'Dictados',
    descripcion: 'Escucha y escribe lo que oyes: entrena el oído.',
    icono: faEarListen,
    componente: null,
  },
]
