import SensacionGrados from './temas/SensacionGrados.jsx'
import CirculoQuintas from './temas/CirculoQuintas.jsx'
import QueEsIntervalo from './temas/QueEsIntervalo.jsx'
import NumeroIntervalo from './temas/NumeroIntervalo.jsx'
import CalidadIntervalo from './temas/CalidadIntervalo.jsx'
import IntervalosEscalaMayor from './temas/IntervalosEscalaMayor.jsx'
import InversionIntervalos from './temas/InversionIntervalos.jsx'
import ConsonanciaDisonancia from './temas/ConsonanciaDisonancia.jsx'
import CancionesIntervalos from './temas/CancionesIntervalos.jsx'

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
  {
    nombre: 'Intervalos',
    temas: [
      { id: 'que-es-intervalo', titulo: 'Qué es un intervalo', componente: QueEsIntervalo },
      { id: 'numero-intervalo', titulo: 'Número del intervalo', componente: NumeroIntervalo },
      { id: 'calidad-intervalo', titulo: 'Calidad del intervalo', componente: CalidadIntervalo },
      {
        id: 'intervalos-escala-mayor',
        titulo: 'Intervalos y la escala mayor',
        componente: IntervalosEscalaMayor,
      },
      {
        id: 'inversion-intervalos',
        titulo: 'Inversión de intervalos',
        componente: InversionIntervalos,
      },
      {
        id: 'consonancia-disonancia',
        titulo: 'Consonancia y disonancia',
        componente: ConsonanciaDisonancia,
      },
      {
        id: 'canciones-intervalos',
        titulo: 'Canciones de referencia',
        componente: CancionesIntervalos,
      },
    ],
  },
]

export const TEMAS = CATEGORIAS.flatMap((categoria) => categoria.temas)
