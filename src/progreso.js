/*
 * Progreso del usuario guardado en localStorage (solo en este navegador).
 *
 * Solo se guardan las series completadas (un ejercicio cancelado no cuenta).
 * Estructura: { [ejercicioId]: { series, intentos, aciertos, mejor } }
 *   - series: series completadas
 *   - intentos / aciertos: acumulados de todas las series
 *   - mejor: mejor resultado en una serie { aciertos, intentos }
 */

const CLAVE = 'note-vibe:progreso'
const VACIO = { series: 0, intentos: 0, aciertos: 0, mejor: null }

function leerTodo() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? {}
  } catch {
    return {}
  }
}

/** Progreso acumulado de un ejercicio. */
export function leerProgreso(ejercicioId) {
  return { ...VACIO, ...leerTodo()[ejercicioId] }
}

/** Guarda una serie completada y devuelve el progreso actualizado. */
export function registrarSerie(ejercicioId, aciertos, intentos) {
  const todo = leerTodo()
  const actual = { ...VACIO, ...todo[ejercicioId] }
  const esMejor =
    !actual.mejor || aciertos / intentos > actual.mejor.aciertos / actual.mejor.intentos
  const nuevo = {
    series: actual.series + 1,
    intentos: actual.intentos + intentos,
    aciertos: actual.aciertos + aciertos,
    mejor: esMejor ? { aciertos, intentos } : actual.mejor,
  }
  todo[ejercicioId] = nuevo
  try {
    localStorage.setItem(CLAVE, JSON.stringify(todo))
  } catch {
    // Sin espacio o almacenamiento bloqueado: el progreso no se guarda
  }
  return nuevo
}

/** Porcentaje de aciertos redondeado (0 si no hay intentos). */
export function porcentaje({ intentos, aciertos }) {
  return intentos === 0 ? 0 : Math.round((aciertos / intentos) * 100)
}
