import {
  faArrowsUpDown,
  faBookOpen,
  faDrum,
  faHandsClapping,
  faMusic,
  faStairs,
} from '@fortawesome/free-solid-svg-icons'
import LecturaMelodica from './lectura-melodica/LecturaMelodica.jsx'
import TonalidadesGrados from './tonalidades-grados/TonalidadesGrados.jsx'
import Intervalos from './intervalos/Intervalos.jsx'
import DictadosMelodicos from './dictado-melodico/DictadosMelodicos.jsx'
import DictadosRitmicos from './dictado-ritmico/DictadosRitmicos.jsx'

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
    id: 'intervalos',
    titulo: 'Intervalos',
    descripcion: 'Reconoce de oído la distancia entre dos notas.',
    icono: faArrowsUpDown,
    componente: Intervalos,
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
    componente: DictadosRitmicos,
  },
  {
    id: 'lectura-melodica',
    titulo: 'Lectura melódica',
    descripcion: 'Sigue la partitura y canta las notas en clave de sol y de fa.',
    icono: faBookOpen,
    componente: LecturaMelodica,
  },
  {
    id: 'lectura-ritmica',
    titulo: 'Lectura rítmica',
    descripcion: 'Sigue la partitura y marca el ritmo de sus figuras.',
    icono: faHandsClapping,
    componente: null,
  },
]
