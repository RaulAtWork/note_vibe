/*
 * Ejercicios de «Lectura de partituras», agrupados por clave.
 * El `id` de cada ejercicio se usa en la URL.
 *
 * Son ejercicios sin corrección: aparece una partitura generada al azar y
 * una barra la recorre al tempo indicado mientras el usuario canta las notas.
 * No hay intentos ni progreso guardado.
 *
 * Campos (ver generarMelodia y generarRitmo en src/musica/melodias.js):
 *   clave: 'sol' (tónica en la octava 4) o 'fa' (tónica en la octava 3)
 *   tonalidad: id de TONALIDADES_MAYORES o lista de ids (una al azar por partitura)
 *   melodia: opciones de generarMelodia (sin `notas`, que salen del ritmo)
 *   figuras: { corcheas, blancas } que pueden salir además de las negras
 *   ppm: tempo inicial en pulsos (negras) por minuto
 *   compases: compases de 4/4 de cada partitura (4 por defecto)
 *   nivel: 'facil' | 'normal' | 'avanzado' | 'experto'
 */

// Tonalidades mayores con hasta tres alteraciones
const HASTA_TRES_ALTERACIONES = ['Do', 'Sol', 'Re', 'La', 'Fa', 'Si♭', 'Mi♭']

function ejercicioLectura({ compases = 4, ...resto }) {
  return {
    tipo: 'lectura',
    compases,
    etiqueta: `${resto.ppm} ppm · ${compases} compases`,
    ...resto,
  }
}

// Mismos cuatro ejercicios en las dos claves; solo cambian ids y rangos
function ejerciciosDeClave(clave) {
  const sol = clave === 'sol'
  const nombreClave = sol ? 'clave de sol' : 'clave de fa'
  return [
    ejercicioLectura({
      id: `lectura-${clave}-grados-conjuntos`,
      titulo: 'Do a Sol por grados conjuntos',
      descripcion: `Negras en ${nombreClave}, de Do a Sol, siempre a la nota de al lado.`,
      clave,
      tonalidad: 'Do',
      melodia: { rango: [0, 4], saltoMax: 1, inicio: [0, 2, 4] },
      figuras: { corcheas: false, blancas: false },
      ppm: 60,
      nivel: 'facil',
    }),
    ejercicioLectura({
      id: `lectura-${clave}-escala-terceras`,
      titulo: 'Escala de Do con terceras',
      descripcion: `Negras y blancas en ${nombreClave}, de Do a Do, con saltos de tercera.`,
      clave,
      tonalidad: 'Do',
      melodia: { rango: [0, 7], saltoMax: 2, inicio: [0, 2, 4], final: [0] },
      figuras: { corcheas: false, blancas: true },
      ppm: 70,
      nivel: 'normal',
    }),
    ejercicioLectura({
      id: `lectura-${clave}-todo-el-pentagrama`,
      titulo: 'Todo el pentagrama',
      descripcion: `Negras, blancas y corcheas por todo el pentagrama en ${nombreClave}, con saltos de hasta quinta.`,
      clave,
      tonalidad: 'Do',
      // Sol: de Si3 a Fa5 · Fa: de Fa2 a Do4
      melodia: { rango: sol ? [-1, 10] : [-4, 7], saltoMax: 4, inicio: [0, 2, 4], final: [0] },
      figuras: { corcheas: true, blancas: true },
      ppm: 80,
      nivel: 'avanzado',
    }),
    ejercicioLectura({
      id: `lectura-${clave}-lineas-adicionales`,
      titulo: 'Líneas adicionales y alteraciones',
      descripcion: `Tonalidades de hasta tres alteraciones en ${nombreClave}, con notas en líneas adicionales y saltos de hasta sexta.`,
      clave,
      tonalidad: HASTA_TRES_ALTERACIONES,
      // Sol: de Sol3 a La5 · Fa: de Do2 a Mi4 (en la tonalidad de cada partitura)
      melodia: { rango: sol ? [-3, 12] : [-7, 9], saltoMax: 5, inicio: [0, 2, 4], final: [0] },
      figuras: { corcheas: true, blancas: true },
      ppm: 90,
      nivel: 'experto',
    }),
  ]
}

export const CATEGORIAS = [
  { id: 'clave-sol', nombre: 'Clave de sol', ejercicios: ejerciciosDeClave('sol') },
  { id: 'clave-fa', nombre: 'Clave de fa', ejercicios: ejerciciosDeClave('fa') },
]

export const EJERCICIOS = CATEGORIAS.flatMap((c) => c.ejercicios)
