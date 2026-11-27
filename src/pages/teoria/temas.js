import SensacionGrados from './temas/SensacionGrados.jsx'
import CirculoQuintas from './temas/CirculoQuintas.jsx'

/*
 * Índice de la sección Teoría: categorías y, dentro de cada una, sus temas.
 * Para añadir un tema nuevo: crear su componente en ./temas/ y añadirlo aquí.
 * El `id` se usa en la URL: /teoria/<id>
 */
export const CATEGORIAS = [
  {
    nombre: 'Grados y tonalidades',
    temas: [
      {
        id: 'sensacion-grados',
        titulo: 'Sensación de cada grado',
        componente: SensacionGrados,
      },
      {
        id: 'circulo-quintas',
        titulo: 'Círculo de quintas',
        componente: CirculoQuintas,
      },
    ],
  },
]

export const TEMAS = CATEGORIAS.flatMap((categoria) => categoria.temas)
