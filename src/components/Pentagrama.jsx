import './Pentagrama.css'

/*
 * Pentagrama en clave de sol que dibuja una serie de notas redondas.
 *
 * Usa la fuente musical Bravura (estándar SMuFL): con un tamaño de fuente de
 * 4 espacios de pentagrama, la línea base de cada glifo coincide con la
 * posición vertical de la nota.
 *
 * Props:
 *   notas: [{ letra, alteracion, octava, texto?, subtexto? }]
 *          (formato de src/musica/teoria.js; texto y subtexto se escriben debajo)
 *   resaltada: índice de la nota a resaltar (o null)
 */

const ESPACIO = 10 // distancia entre líneas
const TAMANO_FUENTE = ESPACIO * 4
const Y_LINEA_INFERIOR = 80 // Mi4
const PASO_LINEA_INFERIOR = 2 + 7 * 4 // Mi4
const PASO_LINEA_SUPERIOR = PASO_LINEA_INFERIOR + 8 // Fa5
const X_PRIMERA_NOTA = 75
const SEPARACION_NOTAS = 48

const GLIFOS = {
  claveSol: '',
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
const yDePaso = (p) => Y_LINEA_INFERIOR - ((p - PASO_LINEA_INFERIOR) * ESPACIO) / 2

function lineasAdicionales(p) {
  const lineas = []
  for (let l = PASO_LINEA_INFERIOR - 2; l >= p; l -= 2) lineas.push(l)
  for (let l = PASO_LINEA_SUPERIOR + 2; l <= p; l += 2) lineas.push(l)
  return lineas
}

function Pentagrama({ notas, resaltada = null }) {
  const ancho = X_PRIMERA_NOTA + (notas.length - 1) * SEPARACION_NOTAS + 35
  const lineas = [0, 1, 2, 3, 4].map((i) => Y_LINEA_INFERIOR - i * ESPACIO)

  return (
    <svg
      className="pentagrama"
      viewBox={`0 0 ${ancho} 134`}
      role="img"
      aria-label={`Pentagrama: ${notas.map((n) => n.texto).filter(Boolean).join(', ')}`}
    >
      {lineas.map((y) => (
        <line key={y} x1={4} x2={ancho - 4} y1={y} y2={y} className="pentagrama-linea" />
      ))}

      <text x={8} y={yDePaso(4 + 7 * 4)} fontSize={TAMANO_FUENTE} className="pentagrama-glifo">
        {GLIFOS.claveSol}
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
