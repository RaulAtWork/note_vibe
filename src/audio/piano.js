/*
 * Módulo de sonido de piano.
 *
 * Genera las notas en el propio navegador con la Web Audio API (síntesis
 * aditiva), sin muestras de audio ni conexión a internet.
 *
 * Uso:
 *   import { tocarNota, tocarAcorde } from '../audio/piano.js'
 *   tocarNota(60)                 // Do central (MIDI 60)
 *   tocarAcorde([60, 64, 67])     // acorde de Do mayor
 *
 * Los navegadores solo permiten sonido tras una interacción del usuario
 * (clic, toque…), así que estas funciones deben llamarse desde un evento.
 */

let contexto = null
let salidaGeneral = null

function obtenerContexto() {
  if (!contexto) {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext
    contexto = new AudioContext()

    // Compresor suave para que los acordes no saturen
    const compresor = contexto.createDynamicsCompressor()
    compresor.threshold.value = -18
    compresor.ratio.value = 4

    salidaGeneral = contexto.createGain()
    salidaGeneral.gain.value = 0.6
    salidaGeneral.connect(compresor)
    compresor.connect(contexto.destination)
  }
  if (contexto.state === 'suspended') contexto.resume()
  return contexto
}

/** Frecuencia en Hz de una nota MIDI (La4 = 69 = 440 Hz). */
export function frecuencia(midi) {
  return 440 * 2 ** ((midi - 69) / 12)
}

// Intensidad relativa de cada armónico (1 = fundamental)
const ARMONICOS = [1, 0.55, 0.3, 0.2, 0.12, 0.08, 0.05, 0.03]
const SUMA_ARMONICOS = ARMONICOS.reduce((a, b) => a + b, 0)
// Inarmonicidad de las cuerdas de piano: los armónicos agudos suenan algo altos
const INARMONICIDAD = 0.0004

/**
 * Toca una nota de piano.
 * @param {number} midi Número MIDI de la nota (60 = Do4, Do central).
 * @param {object} [opciones]
 * @param {number} [opciones.duracion=1.5] Segundos que se mantiene pulsada.
 * @param {number} [opciones.volumen=0.8] Intensidad entre 0 y 1.
 * @param {number} [opciones.retraso=0] Segundos de espera antes de sonar.
 */
export function tocarNota(midi, { duracion = 1.5, volumen = 0.8, retraso = 0 } = {}) {
  const ctx = obtenerContexto()
  const inicio = ctx.currentTime + retraso
  const f0 = frecuencia(midi)

  // Las notas graves duran más que las agudas
  const caida = 1.6 * Math.min(2.5, Math.max(0.4, (261.6 / f0) ** 0.5))
  const fin = inicio + duracion
  const parada = fin + 1

  // Envolvente general: ataque rápido y apagado al soltar la tecla (apagador)
  const envolvente = ctx.createGain()
  envolvente.gain.setValueAtTime(0, inicio)
  envolvente.gain.linearRampToValueAtTime(volumen / SUMA_ARMONICOS, inicio + 0.004)
  envolvente.gain.setTargetAtTime(0, fin, 0.08)

  // Filtro: el sonido empieza brillante y se vuelve más oscuro
  const filtro = ctx.createBiquadFilter()
  filtro.type = 'lowpass'
  filtro.frequency.setValueAtTime(Math.min(f0 * 10 + 1500, 14000), inicio)
  filtro.frequency.exponentialRampToValueAtTime(Math.max(f0 * 2.5, 600), inicio + caida * 1.5)

  envolvente.connect(filtro)
  filtro.connect(salidaGeneral)

  ARMONICOS.forEach((intensidad, i) => {
    const n = i + 1
    const f = n * f0 * Math.sqrt(1 + INARMONICIDAD * n * n)
    if (f > ctx.sampleRate / 2) return

    const oscilador = ctx.createOscillator()
    oscilador.type = 'sine'
    oscilador.frequency.value = f

    // Cada armónico se apaga a su ritmo: los agudos antes
    const ganancia = ctx.createGain()
    ganancia.gain.setValueAtTime(intensidad, inicio)
    ganancia.gain.setTargetAtTime(0, inicio + 0.004, caida / n ** 0.7)

    oscilador.connect(ganancia)
    ganancia.connect(envolvente)
    oscilador.start(inicio)
    oscilador.stop(parada)
  })

  // Golpe del macillo: un ruido muy corto al principio
  const muestras = Math.floor(ctx.sampleRate * 0.03)
  const bufferRuido = ctx.createBuffer(1, muestras, ctx.sampleRate)
  const datos = bufferRuido.getChannelData(0)
  for (let i = 0; i < muestras; i++) {
    datos[i] = (Math.random() * 2 - 1) * (1 - i / muestras) ** 3
  }
  const ruido = ctx.createBufferSource()
  ruido.buffer = bufferRuido
  const filtroRuido = ctx.createBiquadFilter()
  filtroRuido.type = 'bandpass'
  filtroRuido.frequency.value = Math.min(f0 * 4, 5000)
  const gananciaRuido = ctx.createGain()
  gananciaRuido.gain.value = volumen * 0.15
  ruido.connect(filtroRuido)
  filtroRuido.connect(gananciaRuido)
  gananciaRuido.connect(salidaGeneral)
  ruido.start(inicio)
}

/**
 * Toca varias notas a la vez.
 * @param {number[]} notas Números MIDI.
 * @param {object} [opciones] Las mismas que `tocarNota`.
 */
export function tocarAcorde(notas, opciones = {}) {
  const volumen = (opciones.volumen ?? 0.8) / Math.sqrt(notas.length)
  notas.forEach((midi) => tocarNota(midi, { ...opciones, volumen }))
}
