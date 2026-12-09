import { Link } from 'react-router'
import { leerProgreso, porcentaje } from '../progreso.js'
import { ORDEN_NIVELES } from '../pages/ejercicios/niveles.js'
import EtiquetaNivel from './EtiquetaNivel.jsx'
import './ListaEjercicios.css'

/*
 * Lista de ejercicios de una sección: categorías y, dentro de cada una, los
 * ejercicios agrupados por dificultad; cada grupo muestra sus cards en
 * horizontal con el número de intentos y el progreso guardado.
 *
 * Props:
 *   categorias: [{ id, nombre, ejercicios: [{ id, titulo, descripcion, nivel, intentos, etiqueta? }] }]
 *               (`etiqueta` sustituye a «N intentos» en el recuadro gris; sin
 *               `intentos` no se muestra progreso: ejercicios sin corrección)
 *   rutaBase: ruta de la sección; cada card abre `${rutaBase}/${ejercicio.id}`
 */

function CardEjercicio({ ejercicio, rutaBase }) {
  const progreso = leerProgreso(ejercicio.id)
  return (
    <Link to={`${rutaBase}/${ejercicio.id}`} className="card-ejercicio">
      <strong className="card-ejercicio-titulo">{ejercicio.titulo}</strong>
      <span className="card-ejercicio-descripcion">{ejercicio.descripcion}</span>
      <span className="card-ejercicio-pie">
        <span className="card-ejercicio-intentos">
          {ejercicio.etiqueta ??
            `${ejercicio.intentos} ${ejercicio.intentos === 1 ? 'intento' : 'intentos'}`}
        </span>
        {ejercicio.intentos != null && (
          <span className="card-ejercicio-progreso">
            {progreso.mejor
              ? `Mejor: ${progreso.mejor.aciertos}/${progreso.mejor.intentos} · Media: ${porcentaje(progreso)} %`
              : 'Sin empezar'}
          </span>
        )}
      </span>
    </Link>
  )
}

function ListaEjercicios({ categorias, rutaBase }) {
  return categorias.map((categoria) => (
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
                <CardEjercicio key={ejercicio.id} ejercicio={ejercicio} rutaBase={rutaBase} />
              ))}
            </div>
          </div>
        )
      })}
    </section>
  ))
}

export default ListaEjercicios
