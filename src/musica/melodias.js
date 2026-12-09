import { escalaMayor } from './teoria.js'

/*
 * Generación de melodías y ritmos al azar para los dictados.
 *
 * Una melodía es una lista de «pasos» de la escala relativos a la tónica:
 *   0 = I, 1 = II … 6 = VII, 7 = I de la octava superior,
 *   -1 = VII de la octava inferior, -3 = V de la octava inferior…
 *
 * Un ritmo es una lista de figuras { figura, duracion, haz? } con la
 * duración en corcheas (semicorchea 0,5, corchea 1, negra 2, blanca 4). Las
 * corcheas y semicorcheas seguidas dentro de un mismo tiempo comparten `haz`
 * (se dibujan unidas por una barra). Los silencios llevan `silencio: true`
 * (de negra, de corchea o de semicorchea).
 */

// Grados del acorde de tónica (I, III, V), módulo 7
const NOTAS_ACORDE_TONICA = [0, 2, 4]

// Semitonos de cada grado de la escala mayor sobre la tónica
const SEMITONOS_GRADO = [0, 2, 4, 5, 7, 9, 11]

// Peso de cada intervalo (en pasos de escala): los saltos pequeños son más frecuentes
const PESOS_INTERVALO = { 1: 5, 2: 3, 3: 2, 4: 1.5, 5: 1, 7: 1 }

/** Grado (0..6) de un paso de escala. */
export const gradoDePaso = (paso) => ((paso % 7) + 7) % 7

// Semitonos de un paso de escala (mayor) respecto a la tónica
const semitonosDePaso = (paso) => 12 * Math.floor(paso / 7) + SEMITONOS_GRADO[gradoDePaso(paso)]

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
 *                 2 = terceras, 3 = cuartas, 4 = quintas, 5 = sextas, 6 = séptimas,
 *                 7 = octava; la séptima solo con `septimas`)
 * @param {number[]} [opciones.grados] Grados (0..6) que se pueden usar (todos por defecto)
 * @param {boolean} [opciones.septimas] Permite saltos de séptima
 * @param {boolean} [opciones.evitarTritono] Sin 4.ª aumentada ni 5.ª disminuida (Fa–Si, Si–Fa)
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
  grados,
  septimas = false,
  evitarTritono = false,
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
      if (d === 0 || (d === 6 && !septimas) || d > saltoMax) continue
      if (grados && !grados.includes(gradoDePaso(p))) continue
      if (evitarTritono && Math.abs(semitonosDePaso(p) - semitonosDePaso(anterior)) === 6) continue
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
  semicorchea: { nombre: 'Semicorchea', duracion: 0.5 },
  corchea: { nombre: 'Corchea', duracion: 1 },
  negra: { nombre: 'Negra', duracion: 2 },
  blanca: { nombre: 'Blanca', duracion: 4 },
}

/**
 * Añade `haz` a las corcheas y semicorcheas seguidas dentro de un mismo tiempo
 * (de negra), para dibujarlas unidas; el valor es la posición del tiempo. Un
 * silencio corta el grupo. Las que quedan solas (síncopas, contratiempos,
 * junto a un silencio) llevan corchete.
 * @param {(string | { figura: string, silencio?: boolean })[]} figuras Nombres de
 *        figura de FIGURAS, u objetos con la figura y si es un silencio
 * @returns {{ figura: string, duracion: number, haz?: number, silencio?: true }[]}
 */
export function agruparCorcheas(figuras) {
  let posicion = 0
  const resultado = figuras.map((f) => {
    const { figura, silencio } = typeof f === 'string' ? { figura: f } : f
    const elemento = { figura, duracion: FIGURAS[figura].duracion, posicion }
    if (silencio) elemento.silencio = true
    posicion += elemento.duracion
    return elemento
  })
  const conHaz = (e) => ['corchea', 'semicorchea'].includes(e.figura) && !e.silencio
  // Tiempo (de negra) en el que empieza y acaba cada figura
  const tiempo = (e) => Math.floor(e.posicion / 2)
  const tiempoFinal = (e) => Math.floor((e.posicion + e.duracion - 0.001) / 2)
  let grupo = []
  const cerrarGrupo = () => {
    if (grupo.length > 1) grupo.forEach((e) => (e.haz = tiempo(grupo[0]) * 2))
    grupo = []
  }
  resultado.forEach((e) => {
    const cabeEnGrupo =
      conHaz(e) && tiempo(e) === tiempoFinal(e) && (grupo.length === 0 || tiempo(grupo[0]) === tiempo(e))
    if (!cabeEnGrupo) cerrarGrupo()
    if (conHaz(e) && tiempo(e) === tiempoFinal(e)) grupo.push(e)
  })
  cerrarGrupo()
  resultado.forEach((e) => delete e.posicion)
  return resultado
}

/**
 * Reparte una lista de figuras { figura } en líneas de `corcheasPorLinea`:
 * devuelve [{ desde, hasta }], los índices de cada línea (una línea aún vacía
 * queda como { desde: n, hasta: n }).
 */
export function repartirEnLineas(entradas, corcheasPorLinea, numLineas) {
  const lineas = Array.from({ length: numLineas }, () => null)
  let posicion = 0
  entradas.forEach((e, i) => {
    const l = Math.floor(posicion / corcheasPorLinea)
    if (lineas[l]) lineas[l].hasta = i + 1
    else lineas[l] = { desde: i, hasta: i + 1 }
    posicion += FIGURAS[e.figura].duracion
  })
  return lineas.map((l) => l ?? { desde: entradas.length, hasta: entradas.length })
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

const NOTA = (figura) => ({ figura })
const SILENCIO = (figura) => ({ figura, silencio: true })

/**
 * Ritmo al azar en 4/4 con negras, blancas y parejas de corcheas, y
 * opcionalmente silencios, síncopas y contratiempos.
 * La blanca empieza siempre en el 1.º o 3.º tiempo; el último tiempo es una
 * negra, una blanca o un silencio de negra para que la melodía «cierre», y
 * nunca se empieza con un silencio.
 * @param {number} compases
 * @param {number} [maxNotas=10] Máximo de elementos (notas y silencios)
 * @param {object} [opciones] Figuras que pueden salir además de la negra
 * @param {boolean} [opciones.corcheas=true] Parejas de corcheas en un tiempo
 * @param {boolean} [opciones.blancas=true]
 * @param {boolean} [opciones.silencios=false] Silencio de negra, y corchea + silencio de corchea
 * @param {boolean} [opciones.sincopas=false] Corchea–negra–corchea (en el 1.º o 3.º tiempo)
 * @param {boolean} [opciones.contratiempos=false] Silencio de corchea + corchea
 * @param {boolean} [opciones.semicorcheas=false] Cuatro semicorcheas, corchea + dos
 *        semicorcheas y dos semicorcheas + corchea
 * @param {boolean} [opciones.silenciosSemicorchea=false] Silencio de semicorchea + tres
 *        semicorcheas, y tres semicorcheas + silencio de semicorchea
 * @param {number} [opciones.minSonidos=1] Mínimo de notas (sin contar silencios)
 */
export function generarRitmo(
  compases,
  maxNotas = 10,
  {
    corcheas = true,
    blancas = true,
    silencios = false,
    sincopas = false,
    contratiempos = false,
    semicorcheas = false,
    silenciosSemicorchea = false,
    minSonidos = 1,
  } = {},
) {
  for (;;) {
    const figuras = []
    for (let c = 0; c < compases; c++) {
      const ultimoCompas = c === compases - 1
      let tiempo = 0
      while (tiempo < 4) {
        const alPrincipio = c === 0 && tiempo === 0
        // Último tiempo de la melodía: solo figuras que «cierran»
        const alFinal = ultimoCompas && tiempo === 3
        const opciones = [{ figuras: [NOTA('negra')], tiempos: 1, peso: 3 }]
        if (corcheas && !alFinal) {
          opciones.push({ figuras: [NOTA('corchea'), NOTA('corchea')], tiempos: 1, peso: 2.5 })
        }
        if (blancas && tiempo % 2 === 0) {
          opciones.push({ figuras: [NOTA('blanca')], tiempos: 2, peso: 1.5 })
        }
        if (silencios && !alPrincipio) {
          opciones.push({ figuras: [SILENCIO('negra')], tiempos: 1, peso: 0.8 })
        }
        if (silencios && !alFinal) {
          opciones.push({ figuras: [NOTA('corchea'), SILENCIO('corchea')], tiempos: 1, peso: 0.6 })
        }
        if (contratiempos && !alPrincipio && !alFinal) {
          opciones.push({ figuras: [SILENCIO('corchea'), NOTA('corchea')], tiempos: 1, peso: 0.8 })
        }
        if (semicorcheas && !alFinal) {
          const s = NOTA('semicorchea')
          opciones.push(
            { figuras: [s, s, s, s], tiempos: 1, peso: 1.2 },
            { figuras: [NOTA('corchea'), s, s], tiempos: 1, peso: 1 },
            { figuras: [s, s, NOTA('corchea')], tiempos: 1, peso: 1 },
          )
        }
        if (silenciosSemicorchea && !alFinal) {
          const s = NOTA('semicorchea')
          if (!alPrincipio) {
            opciones.push({ figuras: [SILENCIO('semicorchea'), s, s, s], tiempos: 1, peso: 0.7 })
          }
          opciones.push({ figuras: [s, s, s, SILENCIO('semicorchea')], tiempos: 1, peso: 0.7 })
        }
        if (sincopas && tiempo % 2 === 0 && !(ultimoCompas && tiempo === 2)) {
          opciones.push({
            figuras: [NOTA('corchea'), NOTA('negra'), NOTA('corchea')],
            tiempos: 2,
            peso: 0.8,
          })
        }
        const elegida = elegirConPeso(opciones, (o) => o.peso)
        figuras.push(...elegida.figuras)
        tiempo += elegida.tiempos
      }
    }
    const sonidos = figuras.filter((f) => !f.silencio).length
    if (figuras.length <= maxNotas && sonidos >= minSonidos) return agruparCorcheas(figuras)
  }
}
