import './Pentagrama.css'

/*
 * Pentagrama en clave de sol o de fa que dibuja una serie de notas redondas.
 *
 * Usa la fuente musical Bravura (estándar SMuFL): con un tamaño de fuente de
 * 4 espacios de pentagrama, la línea base de cada glifo coincide con la
 * posición vertical de la nota.
 *
 * Props:
 *   notas: [{ letra, alteracion, octava, texto?, subtexto? }]
 *          (formato de src/musica/teoria.js; texto y subtexto se escriben debajo)
 *   resaltada: índice de la nota a resaltar (o null)
 *   clave: 'sol' (por defecto) o 'fa'
 */

const ESPACIO = 10 // distancia entre líneas
const TAMANO_FUENTE = ESPACIO * 4
const Y_LINEA_INFERIOR = 80

// Por clave: paso diatónico de la línea inferior y de la línea donde va la clave
const CLAVES = {
  sol: { pasoLineaInferior: 2 + 7 * 4, pasoClave: 4 + 7 * 4 }, // Mi4 · Sol4
  fa: { pasoLineaInferior: 4 + 7 * 2, pasoClave: 3 + 7 * 3 }, // Sol2 · Fa3
}
const X_PRIMERA_NOTA = 75
const SEPARACION_NOTAS = 48

const GLIFOS = {
  claveSol: '',
  claveFa: '',
  redonda: '',
  alteraciones: {
    '-2': '',
    '-1': '',
    1: '',
    2: '',
  },
}

// Posición diatónica: un paso por cada línea o espacio
const paso = ({ letra, octava }) => letra + 7 * octava

function Pentagrama({ notas, resaltada = null, clave = 'sol' }) {
  const { pasoLineaInferior, pasoClave } = CLAVES[clave]
  const pasoLineaSuperior = pasoLineaInferior + 8
  const yDePaso = (p) => Y_LINEA_INFERIOR - ((p - pasoLineaInferior) * ESPACIO) / 2

  function lineasAdicionales(p) {
    const lineas = []
    for (let l = pasoLineaInferior - 2; l >= p; l -= 2) lineas.push(l)
    for (let l = pasoLineaSuperior + 2; l <= p; l += 2) lineas.push(l)
    return lineas
  }

  const ancho = X_PRIMERA_NOTA + (notas.length - 1) * SEPARACION_NOTAS + 35
  // Si hay notas muy agudas, el dibujo crece hacia arriba para que quepan
  const yMasAlta = Math.min(...notas.map((n) => yDePaso(paso(n))))
  const yInicio = Math.min(0, Math.floor(yMasAlta - 12))
  const lineas = [0, 1, 2, 3, 4].map((i) => Y_LINEA_INFERIOR - i * ESPACIO)

  return (
    <svg
      className="pentagrama"
      viewBox={`0 ${yInicio} ${ancho} ${134 - yInicio}`}
      role="img"
      aria-label={`Pentagrama: ${notas.map((n) => n.texto).filter(Boolean).join(', ')}`}
    >
      {lineas.map((y) => (
        <line key={y} x1={4} x2={ancho - 4} y1={y} y2={y} className="pentagrama-linea" />
      ))}

      <text x={8} y={yDePaso(pasoClave)} fontSize={TAMANO_FUENTE} className="pentagrama-glifo">
        {clave === 'fa' ? GLIFOS.claveFa : GLIFOS.claveSol}
      </text>

      {notas.map((nota, i) => {
        const x = X_PRIMERA_NOTA + i * SEPARACION_NOTAS
        const p = paso(nota)
        const y = yDePaso(p)
        const clase = i === resaltada ? 'pentagrama-nota resaltada' : 'pentagrama-nota'
        return (
          <g key={i} className={clase}>
            {lineasAdicionales(p).map((l) => (
              <line
                key={l}
                x1={x - 13}
                x2={x + 13}
                y1={yDePaso(l)}
                y2={yDePaso(l)}
                className="pentagrama-linea"
              />
            ))}
            {nota.alteracion !== 0 && (
              <text
                x={x - 11}
                y={y}
                fontSize={TAMANO_FUENTE}
                textAnchor="end"
                className="pentagrama-glifo"
              >
                {GLIFOS.alteraciones[nota.alteracion]}
              </text>
            )}
            <text
              x={x}
              y={y}
              fontSize={TAMANO_FUENTE}
              textAnchor="middle"
              className="pentagrama-glifo"
            >
              {GLIFOS.redonda}
            </text>
            {nota.texto && (
              <text x={x} y={112} textAnchor="middle" className="pentagrama-texto">
                {nota.texto}
              </text>
            )}
            {nota.subtexto && (
              <text x={x} y={127} textAnchor="middle" className="pentagrama-subtexto">
                {nota.subtexto}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export default Pentagrama
