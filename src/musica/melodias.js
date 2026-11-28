import { escalaMayor } from './teoria.js'

/*
 * Generación de melodías y ritmos al azar para los dictados.
 *
 * Una melodía es una lista de «pasos» de la escala relativos a la tónica:
 *   0 = I, 1 = II … 6 = VII, 7 = I de la octava superior,
 *   -1 = VII de la octava inferior, -3 = V de la octava inferior…
 *
 * Un ritmo es una lista de figuras { figura, duracion, haz? } con la
 * duración en corcheas (corchea 1, negra 2, blanca 4). Las corcheas que
 * forman un tiempo comparten `haz` (se dibujan unidas por una barra).
 */

// Grados del acorde de tónica (I, III, V), módulo 7
const NOTAS_ACORDE_TONICA = [0, 2, 4]

// Peso de cada intervalo (en pasos de escala): los saltos pequeños son más frecuentes
const PESOS_INTERVALO = { 1: 5, 2: 3, 3: 2, 4: 1.5, 5: 1, 7: 1 }

/** Grado (0..6) de un paso de escala. */
export const gradoDePaso = (paso) => ((paso % 7) + 7) % 7

/** Nota { letra, alteracion, octava } de un paso de escala en una tonalidad mayor. */
export function notaDePaso(tonalidad, octavaTonica, paso) {
  const octava = octavaTonica + Math.floor(paso / 7)
  return escalaMayor(tonalidad, octava)[gradoDePaso(paso)]
}

const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)]

function elegirConPeso(opciones, peso) {
  const total = opciones.reduce((s, o) => s + peso(o), 0)
  let r = Math.random() * total
  for (const o of opciones) {
    r -= peso(o)
    if (r <= 0) return o
  }
  return opciones.at(-1)
}

/**
 * Genera una melodía al azar.
 * @param {object} opciones
 * @param {number} opciones.notas Número de notas
 * @param {[number, number]} opciones.rango Paso más grave y más agudo
 * @param {number} opciones.saltoMax Intervalo máximo en pasos (1 = grados conjuntos,
 *                 2 = terceras, 3 = cuartas, 4 = quintas, 5 = sextas, 7 = octava;
 *                 la séptima nunca se usa)
 * @param {number[]} [opciones.inicio=[0]] Pasos con los que puede empezar
 * @param {number[]} [opciones.final] Grados (0..6) en los que debe terminar
 * @param {boolean} [opciones.arpegio] Los saltos solo se hacen entre notas del acorde de tónica
 * @param {number} [opciones.minSaltos=0] Saltos (intervalos de tercera o más) mínimos
 * @param {boolean} [opciones.resolverTendencias] El VII siempre va al I y el IV al III
 * @param {number[]} [opciones.incluir=[]] Grados (0..6) que deben aparecer
 * @param {number[]} [opciones.evitar] Melodía que no debe repetirse (la anterior)
 * @returns {number[]} Pasos de la melodía
 */
export function generarMelodia({
  notas,
  rango: [min, max],
  saltoMax,
  inicio = [0],
  final,
  arpegio = false,
  minSaltos = 0,
  resolverTendencias = false,
  incluir = [],
  evitar,
}) {
  const enAcorde = (p) => NOTAS_ACORDE_TONICA.includes(gradoDePaso(p))

  function siguientes(anterior, esUltima) {
    let candidatos = []
    for (let p = min; p <= max; p++) {
      const d = Math.abs(p - anterior)
      if (d === 0 || d === 6 || d > saltoMax) continue
      if (arpegio && d >= 2 && !(enAcorde(anterior) && enAcorde(p))) continue
      candidatos.push(p)
    }
    if (resolverTendencias) {
      const grado = gradoDePaso(anterior)
      if (grado === 6) candidatos = candidatos.filter((p) => p === anterior + 1)
      if (grado === 3) candidatos = candidatos.filter((p) => p === anterior - 1)
    }
    if (esUltima && final) candidatos = candidatos.filter((p) => final.includes(gradoDePaso(p)))
    return candidatos
  }

  function valida(melodia) {
    const saltos = melodia.slice(1).filter((p, i) => Math.abs(p - melodia[i]) >= 2).length
    if (saltos < minSaltos) return false
    if (!incluir.every((g) => melodia.some((p) => gradoDePaso(p) === g))) return false
    // Con resolución de tendencias, la última nota tampoco puede quedar en VII o IV
    if (resolverTendencias && [3, 6].includes(gradoDePaso(melodia.at(-1)))) return false
    if (evitar && evitar.join() === melodia.join()) return false
    return true
  }

  let ultimoIntento = null
  for (let intento = 0; intento < 2000; intento++) {
    const melodia = [alAzar(inicio)]
    while (melodia.length < notas) {
      const candidatos = siguientes(melodia.at(-1), melodia.length === notas - 1)
      if (candidatos.length === 0) break
      // Volver a la nota de hace dos (Do–Re–Do) se penaliza para que haya más variedad
      const peso = (p) =>
        (PESOS_INTERVALO[Math.abs(p - melodia.at(-1))] ?? 1) * (p === melodia.at(-2) ? 0.3 : 1)
      melodia.push(elegirConPeso(candidatos, peso))
    }
    if (melodia.length < notas) continue
    ultimoIntento = melodia
    if (valida(melodia)) return melodia
  }
  // No debería ocurrir con parámetros razonables
  return ultimoIntento ?? Array(notas).fill(inicio[0])
}

export const FIGURAS = {
  corchea: { nombre: 'Corchea', duracion: 1 },
  negra: { nombre: 'Negra', duracion: 2 },
  blanca: { nombre: 'Blanca', duracion: 4 },
}

/**
 * Añade `haz` a las corcheas que forman un tiempo completo (dos corcheas
 * seguidas empezando en un tiempo), para dibujarlas unidas.
 * @param {string[]} figuras Nombres de figura de FIGURAS
 * @returns {{ figura: string, duracion: number, haz?: number }[]}
 */
export function agruparCorcheas(figuras) {
  let posicion = 0
  const resultado = figuras.map((figura) => {
    const elemento = { figura, duracion: FIGURAS[figura].duracion, posicion }
    posicion += elemento.duracion
    return elemento
  })
  resultado.forEach((e, i) => {
    const siguiente = resultado[i + 1]
    if (e.figura === 'corchea' && e.posicion % 2 === 0 && siguiente?.figura === 'corchea') {
      e.haz = e.posicion
      siguiente.haz = e.posicion
    }
  })
  resultado.forEach((e) => delete e.posicion)
  return resultado
}

/**
 * Índices de las figuras que cierran cada compás (salvo el último), para
 * dibujar las barras de compás.
 */
export function finalesDeCompas(duraciones, duracionCompas) {
  const finales = []
  let total = 0
  duraciones.forEach((d, i) => {
    total += d
    if (total % duracionCompas === 0 && i < duraciones.length - 1) finales.push(i)
  })
  return finales
}

/**
 * Ritmo al azar en 4/4 con negras, blancas y parejas de corcheas.
 * La blanca empieza siempre en el 1.º o 3.º tiempo, y el último tiempo es
 * una negra o una blanca para que la melodía «cierre».
 * @param {number} compases
 * @param {number} [maxNotas=10]
 * @param {object} [figurasPermitidas] Figuras que pueden salir además de la negra
 * @param {boolean} [figurasPermitidas.corcheas=true]
 * @param {boolean} [figurasPermitidas.blancas=true]
 */
export function generarRitmo(compases, maxNotas = 10, { corcheas = true, blancas = true } = {}) {
  for (;;) {
    const figuras = []
    for (let c = 0; c < compases; c++) {
      const ultimoCompas = c === compases - 1
      let tiempo = 0
      while (tiempo < 4) {
        const opciones = [{ figuras: ['negra'], tiempos: 1, peso: 3 }]
        if (corcheas && !(ultimoCompas && tiempo === 3)) {
          opciones.push({ figuras: ['corchea', 'corchea'], tiempos: 1, peso: 2.5 })
        }
        if (blancas && tiempo % 2 === 0) {
          opciones.push({ figuras: ['blanca'], tiempos: 2, peso: 1.5 })
        }
        const elegida = elegirConPeso(opciones, (o) => o.peso)
        figuras.push(...elegida.figuras)
        tiempo += elegida.tiempos
      }
    }
    if (figuras.length <= maxNotas) return agruparCorcheas(figuras)
  }
}
