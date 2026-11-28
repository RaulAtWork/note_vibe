/*
 * Registro de cambios (changelog) de Note Vibe, de la versión más reciente a
 * la más antigua. Se muestra en la página de inicio.
 *
 * Versionado semántico (major.minor.patch). La versión actual está en
 * package.json y la primera entrada de esta lista debe coincidir con ella.
 *
 * Cada entrada: { version, fecha ('AAAA-MM-DD'), nuevo: [], cambios: [], arreglos: [] }
 * (las listas vacías se pueden omitir).
 */
export const CHANGELOG = [
  {
    version: '0.1.0',
    fecha: '2026-11-28',
    nuevo: [
      'Teoría: temas «Sensación de cada grado» (con ejemplos que suenan) y «Círculo de quintas».',
      'Ejercicios de Tonalidades y grados: «Adivinar el grado», de fácil a experto, con cadencia I–IV–V–I, clave de sol y de fa, tonalidad y octava aleatorias.',
      'Ejercicios de Dictado melódico: 10 dictados, desde tres notas por grados conjuntos hasta saltos de octava y melodías con ritmo en 4/4.',
      'Sección de Dictado rítmico (en construcción).',
      'Series de intentos según el nivel, con pantalla de resultado y progreso guardado en el navegador.',
      'Sonido de piano sintetizado y notación musical con la fuente Bravura.',
      'Número de versión en el header y novedades en la página de inicio.',
    ],
  },
]
