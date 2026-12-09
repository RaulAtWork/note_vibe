import './Pentagrama.css'

/*
 * Pentagrama en clave de sol o de fa que dibuja una serie de notas.
 *
 * Usa la fuente musical Bravura (estándar SMuFL): con un tamaño de fuente de
 * 4 espacios de pentagrama, la línea base de cada glifo coincide con la
 * posición vertical de la nota.
 *
 * Props:
 *   notas: [{ letra, alteracion, octava, texto?, subtexto?, figura?, haz?, clase? }]
 *          (formato de src/musica/teoria.js; texto y subtexto se escriben debajo)
 *          figura: 'redonda' (por defecto) | 'blanca' | 'negra' | 'corchea' | 'semicorchea'
 *          haz: las corcheas y semicorcheas seguidas con el mismo valor de `haz`
 *               se unen con una barra (las semicorcheas, con una segunda barra);
 *               sin `haz`, cada una lleva su corchete
 *          clase: clase CSS extra de la nota ('correcta' | 'incorrecta' | 'dada')
 *          silencio: es un silencio de la figura indicada ('negra', 'corchea' o 'semicorchea');
 *                    no necesita letra, alteración ni octava
 *          simultanea: suena a la vez que la nota anterior (intervalo armónico o
 *                      acorde); se dibuja en su misma posición. Pensado para
 *                      redondas: el texto conviene ponerlo en una sola de ellas
 *   resaltada: índice de la nota a resaltar (o null)
 *   clave: 'sol' (por defecto) o 'fa'
 *   ritmica: en lugar del pentagrama dibuja una sola línea con la clave de
 *            percusión; todas las notas van en ella con la plica hacia arriba
 *            (para dictados y lecturas de ritmo: la altura no importa)
 *   compas: indicación de compás que se dibuja tras la clave (p. ej. '4/4')
 *   barras: índices de las notas tras las que va una barra de compás
 *   minNotas: reserva el ancho de al menos este número de notas, para que el
 *             dibujo no cambie de escala al ir añadiendo notas
 *   cursor: barra vertical de seguimiento { indice, fraccion }: está justo
 *           delante de la nota `indice` y avanza hacia la siguiente según
 *           `fraccion` (0..1); con indice = notas.length queda al final
 *   anchoTotal: ancho fijo del dibujo; las notas se reparten para ocuparlo
 *               (útil para que varias líneas de una partitura tengan la misma escala)
 */

const MARGEN_CURSOR = 14 // distancia del cursor a la nota cuando esta empieza a sonar
const MARGEN_FINAL = 35 // espacio tras la última nota

const ESPACIO = 10 // distancia entre líneas
const TAMANO_FUENTE = ESPACIO * 4
const Y_LINEA_INFERIOR = 80

// Por clave: paso diatónico de la línea inferior y de la línea donde va la clave
const CLAVES = {
  sol: { pasoLineaInferior: 2 + 7 * 4, pasoClave: 4 + 7 * 4 }, // Mi4 · Sol4
  fa: { pasoLineaInferior: 4 + 7 * 2, pasoClave: 3 + 7 * 3 }, // Sol2 · Fa3
}
const X_PRIMERA_NOTA = 75
const ANCHO_COMPAS = 24 // espacio extra para la indicación de compás
const SEPARACION_NOTAS = 48

// Plicas: media anchura de la cabeza, longitud y grosor de la barra de corcheas
const MEDIA_CABEZA = 5.3
const ANCHO_CABEZA = 13 // desplazamiento de la cabeza en una 2.ª simultánea
const LONGITUD_PLICA = 35
const GROSOR_BARRA = 5

const GLIFOS = {
  claveSol: '',
  claveFa: '',
  cabezas: {
    redonda: '',
    blanca: '',
    negra: '',
    corchea: '',
    semicorchea: '',
  },
  clavePercusion: '', // unpitchedPercussionClef1
  silencios: {
    negra: '', // restQuarter
    corchea: '', // rest8th
    semicorchea: '', // rest16th
  },
  corcheteArriba: '',
  corcheteAbajo: '',
  corcheteSemicorcheaArriba: '', // flag16thUp
  corcheteSemicorcheaAbajo: '', // flag16thDown
  cifras: '', // timeSig0; las demás cifras van seguidas
  alteraciones: {
    '-2': '',
    '-1': '',
    1: '',
    2: '',
  },
}

// Posición diatónica: un paso por cada línea o espacio
const paso = ({ letra, octava }) => letra + 7 * octava

const cifra = (texto) =>
  [...texto].map((c) => String.fromCharCode(GLIFOS.cifras.charCodeAt(0) + Number(c))).join('')

function Pentagrama({
  notas,
  resaltada = null,
  clave = 'sol',
  ritmica = false,
  compas = null,
  barras = [],
  minNotas = 0,
  cursor = null,
  anchoTotal = null,
}) {
  const { pasoLineaInferior, pasoClave } = CLAVES[clave]
  const pasoLineaSuperior = pasoLineaInferior + 8
  const pasoLineaCentral = pasoLineaInferior + 4
  // Los silencios (y todas las notas, en una línea rítmica) van en la línea central
  const pasoDe = (nota) => (nota.silencio || ritmica ? pasoLineaCentral : paso(nota))
  const yDePaso = (p) => Y_LINEA_INFERIOR - ((p - pasoLineaInferior) * ESPACIO) / 2

  function lineasAdicionales(p) {
    const lineas = []
    for (let l = pasoLineaInferior - 2; l >= p; l -= 2) lineas.push(l)
    for (let l = pasoLineaSuperior + 2; l <= p; l += 2) lineas.push(l)
    return lineas
  }

  // Hueco (posición horizontal) de cada nota: las simultáneas comparten el de
  // la nota anterior
  const huecoDe = []
  notas.forEach((nota, i) => huecoDe.push(i === 0 ? 0 : huecoDe[i - 1] + (nota.simultanea ? 0 : 1)))
  const barrasHuecos = barras.map((i) => huecoDe[i])

  // Posición horizontal de cada hueco: las barras de compás añaden medio hueco
  const xPrimera = X_PRIMERA_NOTA + (compas ? ANCHO_COMPAS : 0)
  const huecos = Math.max((huecoDe.at(-1) ?? -1) + 1, minNotas, 1)
  // Con `anchoTotal`, la separación se ajusta para ocupar justo ese ancho
  const unidades =
    huecos - 1 + 0.5 * barrasHuecos.filter((i) => i < huecos - 1).length
  const separacion =
    anchoTotal && unidades > 0 ? (anchoTotal - MARGEN_FINAL - xPrimera) / unidades : SEPARACION_NOTAS
  const xDeHueco = []
  for (let i = 0, x = xPrimera; i < huecos; i++) {
    xDeHueco.push(x)
    x += separacion * (barrasHuecos.includes(i) ? 1.5 : 1)
  }
  const xBarras = barrasHuecos
    .filter((i) => i < huecos - 1)
    .map((i) => (xDeHueco[i] + xDeHueco[i + 1]) / 2)

  // En notas simultáneas a distancia de 2.ª, la de arriba se desplaza a la
  // derecha; si las dos llevan alteración cerca, la de arriba se aparta a la izquierda
  const xNota = notas.map((nota, i) => {
    const anterior = notas[i - 1]
    const segunda = nota.simultanea && anterior && Math.abs(pasoDe(nota) - pasoDe(anterior)) === 1
    return xDeHueco[huecoDe[i]] + (segunda ? ANCHO_CABEZA : 0)
  })
  const xAlteracion = notas.map((nota, i) => {
    const anterior = notas[i - 1]
    const choca =
      nota.simultanea &&
      anterior &&
      anterior.alteracion &&
      Math.abs(pasoDe(nota) - pasoDe(anterior)) < 6
    return xDeHueco[huecoDe[i]] - 11 - (choca ? 12 : 0)
  })

  const ancho = anchoTotal ?? xDeHueco.at(-1) + MARGEN_FINAL
  // Si hay notas muy agudas, el dibujo crece hacia arriba para que quepan
  const yMasAlta = Math.min(Y_LINEA_INFERIOR, ...notas.map((n) => yDePaso(pasoDe(n))))
  const yInicio = Math.min(0, Math.floor(yMasAlta - 12))
  const lineas = ritmica
    ? [yDePaso(pasoLineaCentral)]
    : [0, 1, 2, 3, 4].map((i) => Y_LINEA_INFERIOR - i * ESPACIO)
  const yLineaSuperior = Y_LINEA_INFERIOR - 4 * ESPACIO

  // Plicas: dirección y extremo de cada nota con plica. Las corcheas unidas por
  // una barra comparten dirección y la barra queda horizontal.
  const plicas = notas.map((nota) => {
    const figura = nota.figura ?? 'redonda'
    if (figura === 'redonda' || nota.silencio) return null
    const y = yDePaso(pasoDe(nota))
    const arriba = ritmica || pasoDe(nota) < pasoLineaCentral
    const corchete = figura === 'corchea' || figura === 'semicorchea'
    return { arriba, extremo: arriba ? y - LONGITUD_PLICA : y + LONGITUD_PLICA, y, corchete }
  })
  const grupos = [] // [{ desde, hasta }] de corcheas y semicorcheas unidas
  notas.forEach((nota, i) => {
    if (!['corchea', 'semicorchea'].includes(nota.figura) || nota.silencio || nota.haz == null) return
    const ultimo = grupos.at(-1)
    if (ultimo && ultimo.hasta === i - 1 && notas[i - 1].haz === nota.haz) ultimo.hasta = i
    else grupos.push({ desde: i, hasta: i })
  })
  const barrasCorcheas = grupos
    .filter((g) => g.hasta > g.desde)
    .map(({ desde, hasta }) => {
      const indices = Array.from({ length: hasta - desde + 1 }, (_, k) => desde + k)
      const media = indices.reduce((s, i) => s + pasoDe(notas[i]), 0) / indices.length
      const arriba = ritmica || media < pasoLineaCentral
      indices.forEach((i) => {
        plicas[i].arriba = arriba
        plicas[i].corchete = false
      })
      const extremos = indices.map((i) =>
        arriba ? plicas[i].y - LONGITUD_PLICA : plicas[i].y + LONGITUD_PLICA,
      )
      const y = arriba ? Math.min(...extremos) : Math.max(...extremos)
      indices.forEach((i) => (plicas[i].extremo = y))
      return { desde, hasta, y, arriba }
    })
  const xPlica = (i) => xNota[i] + (plicas[i].arriba ? MEDIA_CABEZA : -MEDIA_CABEZA)

  // Segundas barras de las semicorcheas de cada grupo: sobre las seguidas, y un
  // trozo corto hacia la nota vecina si una semicorchea queda sola
  const barrasSemicorcheas = barrasCorcheas.flatMap(({ desde, hasta, y, arriba }) => {
    const ySegunda = arriba ? y + GROSOR_BARRA + 3 : y - 2 * GROSOR_BARRA - 3
    const esSemi = (i) => notas[i].figura === 'semicorchea'
    const tramos = []
    for (let i = desde; i <= hasta; i++) {
      if (!esSemi(i)) continue
      let fin = i
      while (fin < hasta && esSemi(fin + 1)) fin++
      if (fin > i) tramos.push({ x1: xPlica(i), x2: xPlica(fin), y: ySegunda, desde })
      else if (i === hasta) tramos.push({ x1: xPlica(i) - 9, x2: xPlica(i), y: ySegunda, desde })
      else tramos.push({ x1: xPlica(i), x2: xPlica(i) + 9, y: ySegunda, desde })
      i = fin
    }
    return tramos
  })

  // Posición del cursor: interpolada entre la nota actual y la siguiente
  let xCursor = null
  if (cursor) {
    const xInicioNota = (i) => (i < notas.length ? xNota[i] - MARGEN_CURSOR : ancho - 8)
    const { indice, fraccion = 0 } = cursor
    xCursor =
      indice >= notas.length
        ? ancho - 8
        : xInicioNota(indice) + fraccion * (xInicioNota(indice + 1) - xInicioNota(indice))
  }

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

      <text
        x={ritmica ? 20 : 8}
        y={yDePaso(ritmica ? pasoLineaCentral : pasoClave)}
        fontSize={TAMANO_FUENTE} className="pentagrama-glifo">
        {ritmica ? GLIFOS.clavePercusion : clave === 'fa' ? GLIFOS.claveFa : GLIFOS.claveSol}
      </text>

      {compas &&
        compas.split('/').map((numero, i) => (
          <text
            key={i}
            x={X_PRIMERA_NOTA - 18}
            y={Y_LINEA_INFERIOR - (i === 0 ? 3 : 1) * ESPACIO}
            fontSize={TAMANO_FUENTE}
            className="pentagrama-glifo"
          >
            {cifra(numero)}
          </text>
        ))}

      {xBarras.map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1={yLineaSuperior}
          y2={Y_LINEA_INFERIOR}
          className="pentagrama-linea"
        />
      ))}

      {notas.map((nota, i) => {
        const x = xNota[i]
        const figura = nota.figura ?? 'redonda'
        const clase = ['pentagrama-nota', i === resaltada && 'resaltada', nota.clase]
          .filter(Boolean)
          .join(' ')
        if (nota.silencio) {
          return (
            <g key={i} className={clase}>
              <text
                x={x}
                y={yDePaso(pasoLineaCentral)}
                fontSize={TAMANO_FUENTE}
                textAnchor="middle"
                className="pentagrama-glifo"
              >
                {GLIFOS.silencios[figura]}
              </text>
              {nota.texto && (
                <text x={x} y={112} textAnchor="middle" className="pentagrama-texto">
                  {nota.texto}
                </text>
              )}
            </g>
          )
        }
        const p = pasoDe(nota)
        const y = yDePaso(p)
        const plica = plicas[i]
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
            {!ritmica && Boolean(nota.alteracion) && (
              <text
                x={xAlteracion[i]}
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
              {GLIFOS.cabezas[figura]}
            </text>
            {plica && (
              <line
                x1={xPlica(i)}
                x2={xPlica(i)}
                y1={plica.arriba ? y - 1.5 : y + 1.5}
                y2={plica.extremo}
                className="pentagrama-plica"
              />
            )}
            {plica?.corchete && (
              <text
                x={xPlica(i) - 0.6}
                y={plica.extremo}
                fontSize={TAMANO_FUENTE}
                className="pentagrama-glifo"
              >
                {figura === 'semicorchea'
                  ? plica.arriba
                    ? GLIFOS.corcheteSemicorcheaArriba
                    : GLIFOS.corcheteSemicorcheaAbajo
                  : plica.arriba
                    ? GLIFOS.corcheteArriba
                    : GLIFOS.corcheteAbajo}
              </text>
            )}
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

      {barrasCorcheas.map(({ desde, hasta, y, arriba }) => (
        <rect
          key={desde}
          x={xPlica(desde) - 0.6}
          y={arriba ? y : y - GROSOR_BARRA}
          width={xPlica(hasta) - xPlica(desde) + 1.2}
          height={GROSOR_BARRA}
          className={['pentagrama-barra-corcheas', notas[desde].clase].filter(Boolean).join(' ')}
        />
      ))}

      {barrasSemicorcheas.map(({ x1, x2, y, desde }) => (
        <rect
          key={`${x1}-${y}`}
          x={x1 - 0.6}
          y={y}
          width={x2 - x1 + 1.2}
          height={GROSOR_BARRA}
          className={['pentagrama-barra-corcheas', notas[desde].clase].filter(Boolean).join(' ')}
        />
      ))}

      {xCursor !== null && (
        <line
          x1={xCursor}
          x2={xCursor}
          y1={yLineaSuperior - 14}
          y2={Y_LINEA_INFERIOR + 14}
          className="pentagrama-cursor"
        />
      )}
    </svg>
  )
}

export default Pentagrama
