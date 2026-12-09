/*
 * Registro de cambios (changelog) de Note Vibe, de la versión más reciente a
 * la más antigua. Se muestra en la página de inicio.
 *
 * Versionado semántico (major.minor.patch). La versión actual está en
 * package.json y la primera entrada de esta lista debe coincidir con ella.
 * Excepción: una primera entrada con `version: null` recoge cambios aún sin
 * versión; al subir la versión se le pone el número y la fecha.
 *
 * Cada entrada: { version, fecha ('AAAA-MM-DD'), nuevo: [], cambios: [], arreglos: [] }
 * (las listas vacías se pueden omitir).
 */
export const CHANGELOG = [
  {
    version: '0.1.2',
    fecha: '2026-12-09',
    nuevo: [
      'Intervalos: tras responder, puedes pulsar cualquier intervalo para escucharlo desde la misma nota grave y verlo en el pentagrama.',
      'Dictado melódico: siete dictados nuevos de notas y ritmo en clave de sol y Do mayor, empezando siempre en el Do grave: tres fáciles (pentacordo y escala, por grados conjuntos y terceras), tres normales (pentatónica, silencios y saltos de hasta quinta justa) y uno avanzado (síncopas, contratiempos y saltos de hasta octava).',
      'Dictado melódico: tempo propio de cada ejercicio: negra = 40 en los fáciles, 50 en los dos primeros normales y 60 en el último normal y el avanzado, que tienen 4 compases (escritos en dos líneas).',
      'Dictado rítmico: seis dictados en 4/4 a negra = 50. Escuchas un ritmo, con un metrónomo que marca cada negra, y escribes sus figuras y silencios en una línea rítmica: blancas, negras y corcheas (fácil), con silencios de negra y de corchea (normal), y con semicorcheas y silencio de semicorchea (avanzado).',
      'Silencios de negra, corchea y semicorchea en el pentagrama y en los dictados; semicorcheas unidas por tiempos y línea rítmica con clave de percusión.',
      'Sección de Lectura rítmica (en construcción).',
    ],
    cambios: [
      '«Lectura de partituras» pasa a llamarse «Lectura melódica».',
      'Dictado melódico: se retiran los dictados anteriores y todos los ejercicios pasan a una sola categoría, «Clave de sol».',
      'Dictado melódico: cada dictado es un solo intento; al comprobarlo se ve la corrección y el botón «Otro dictado».',
      'Dictado melódico: los botones de nota ya no suenan al pulsarlos y se quita el botón «Nota inicial»; solo se pueden repetir la cadencia y la melodía.',
      'Dictado melódico: antes de la melodía suena un solo clic de entrada en lugar de cuatro.',
    ],
  },
  {
    version: '0.1.1',
    fecha: '2026-11-28',
    nuevo: [
      'Teoría: categoría «Intervalos» con siete temas (qué es un intervalo, número, calidad, intervalos y la escala mayor, inversión, consonancia y disonancia, y canciones de referencia), con ejemplos que suenan y un «Pruébalo» para construir cualquier intervalo.',
      'Canciones de referencia: botón para escuchar cada intervalo y columna «Contexto» con el principio de la melodía.',
      'Ejercicios de Intervalos de oído en Do mayor y ascendentes: cuatro de nivel fácil (mayores y justos) y tres de nivel normal (con los menores).',
      'Ejercicios de Lectura de partituras en clave de sol y de fa: una barra recorre la partitura al tempo mientras cantas, con opciones para mostrar el nombre de las notas y para que suenen o no.',
    ],
    cambios: [
      'El pentagrama dibuja intervalos armónicos (notas a la vez) y partituras en varias líneas.',
    ],
  },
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
