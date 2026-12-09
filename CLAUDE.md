# Note Vibe — guía para Claude

App en español para estudiar teoría musical y piano (React 19 + Vite). Uso personal.

## Convenciones

- **Idioma:** interfaz, contenidos y comentarios en español.
- **Notas:** sistema latino (Do, Re, Mi, Fa, Sol, La, Si) con ♯ y ♭.
- **Plataforma:** web y tablet, diseñada para modo apaisado.
- **Persistencia:** progreso en `localStorage`; sin backend.

## Estilos

- La base de estilos es **water.css** (`src/styles/water.css`), importado en `src/main.jsx` antes que `src/index.css`.
- Usar siempre que se pueda el HTML semántico con los estilos de water.css (botones, formularios, tablas, `details`, `dialog`…) en lugar de escribir CSS propio.
- Solo sobrescribir cuando haga falta: ajustes globales en `src/index.css`, y estilos de componentes en su propio CSS. Reutilizar las variables de water.css (`--background`, `--text-main`, `--links`, `--border`…) para respetar el tema claro/oscuro.
- No modificar `src/styles/water.css` directamente.
- Tipografía: **Poppins** para todo (`src/assets/fonts/`, pesos 400, 600 y 700, declarados con `@font-face` en `src/index.css`). Única excepción: símbolos musicales que Poppins no tiene (p. ej. la clave 𝄞).
- Notación musical (pentagramas, claves, figuras, alteraciones): fuente **Bravura** (SMuFL, `src/assets/fonts/Bravura.woff2`, licencia OFL). Usar el componente `src/components/Pentagrama.jsx` (clave de sol o de fa con la prop `clave`; figuras redonda, blanca, negra, corchea y semicorchea (unidas por tiempos con `haz`, ver `agruparCorcheas`), silencios de negra, corchea y semicorchea (`silencio: true`), línea rítmica de una sola línea con clave de percusión (prop `ritmica`), barras de compás, indicación de compás y notas `simultanea` para intervalos armónicos y acordes).

## Música y sonido

- `src/musica/teoria.js`: notas `{ letra, alteracion, octava }`, nombres en español, MIDI, tonalidades mayores y escalas correctamente escritas; `parsearNota('Mi♭4')`; intervalos: `intervalo(a, b)` (número, calidad, semitonos, nombre y abreviatura «3.ª m») y `notaPorIntervalo(nota, numero, calidad, ascendente)`, que respetan la ortografía (Do–Re♯ es 2.ª A). Reutilizarlo en vez de duplicar lógica.
- `src/audio/piano.js`: sonido de piano sintetizado con Web Audio (`tocarNota(midi)`, `tocarAcorde([...])`). Llamar siempre desde un evento del usuario.

## Iconos

- Usar siempre **Font Awesome** (`@fortawesome/react-fontawesome` con `free-solid-svg-icons`, `free-regular-svg-icons` o `free-brands-svg-icons`), importando cada icono por separado: `import { faBolt } from '@fortawesome/free-solid-svg-icons'`.
- Excepción: logos de marca que Font Awesome no tiene (p. ej. Vite) van como SVG oficial en `src/assets/`.

## Estructura y navegación

- Rutas con **React Router** (`react-router`), definidas en `src/App.jsx`. El menú principal está en `src/components/Header.jsx` (array `SECCIONES`).
- Cada sección es una página en `src/pages/<seccion>/`.
- **Home** (`/`): página de inicio con las novedades (changelog); no aparece en el menú; se llega desde el título «Note Vibe» del header. Cualquier ruta desconocida redirige a `/`.
- **Teoría** (`/teoria/:temaId`): barra lateral con categorías (negrita) y temas (sangrados). El índice está en `src/pages/teoria/temas.js`; cada tema es un componente en `src/pages/teoria/temas/`. Para añadir un tema: crear el componente y registrarlo en `temas.js`.
- **Ejercicios** (`/ejercicios`): rejilla de cards. El índice está en `src/pages/ejercicios/ejercicios.js` (id, título, descripción, icono de Font Awesome y `componente`). Cada card abre `/ejercicios/:ejercicioId`; si `componente` es `null` se muestra «en construcción». Un componente puede tener subrutas propias (`/ejercicios/:ejercicioId/*`).
- **Tonalidades y grados** (`src/pages/ejercicios/tonalidades-grados/`): categorías; dentro de cada una, los ejercicios se agrupan por dificultad (Fácil, Normal, Avanzado, Experto, en ese orden) y cada grupo muestra sus cards en horizontal. Se definen en `ejercicios.js` de esa carpeta; los de tipo «adivinar-grado» solo necesitan `id`, `tonalidad` (o `'aleatoria'`: una al azar por serie), `grados` (índices 0 = I … 6 = VII), `nivel` y opcionalmente `octava` (4 por defecto; con 3 o menos el pentagrama usa clave de fa) u `octavas` (lista; cada pregunta usa una al azar). Al empezar la serie suena la cadencia I–IV–V–I (`cadenciaPerfecta` en `teoria.js`) y luego la nota; hay botones «Cadencia» y «Repetir nota».
- **Dictado melódico** (`src/pages/ejercicios/dictado-melodico/`): misma estructura (categorías y grupos por nivel), con los ejercicios definidos en su `ejercicios.js`. Una sola categoría, «Clave de sol» (el dictado no se hace en clave de fa). Suena la cadencia y una melodía generada al azar (`generarMelodia` en `src/musica/melodias.js`, con pasos de escala relativos a la tónica); la primera nota se da escrita y el usuario escribe el resto con botones de nota, que no suenan; solo se puede volver a oír la cadencia y la melodía (no hay botón de nota inicial). Con `ritmo` la melodía va en 4/4 (`generarRitmo`) al tempo `ppm` y hay que elegir también la figura; `generarRitmo` puede añadir silencios (con botones propios para escribirlos), síncopas y contratiempos, y `generarMelodia` limitar los grados (`grados`), permitir séptimas (`septimas`) o evitar el tritono (`evitarTritono`). Los de «Clave de sol» van en Do mayor: los fáciles, 2 compases a negra = 40; los dos primeros normales, 2 compases a negra = 50; el último normal y el avanzado, 4 compases a negra = 60, y empiezan siempre en el Do grave. Cada dictado es **un solo intento**: tras comprobar se ve la corrección y «Otro dictado», sin pantalla de resultado. Las melodías de más de 2 compases se escriben en líneas de 2 compases.
- **Dictado rítmico** (`src/pages/ejercicios/dictado-ritmico/`): categoría «Compás de 4/4», con los ejercicios en su `ejercicios.js` (`compases`, `ppm`, `figuras` con las opciones de `generarRitmo` y `maxPorLinea`). Suena un clic de entrada y un ritmo, con un metrónomo de fondo en cada negra, con notas de la pentatónica de Do mayor (la altura no importa); el usuario escribe solo figuras y silencios en una línea rítmica, en líneas de 2 compases. Un solo intento, como el dictado melódico.
- **Intervalos** (`src/pages/ejercicios/intervalos/`): misma estructura, con los ejercicios en su `ejercicios.js`. Los de tipo «reconocer-intervalo» (de oído) solo necesitan `id`, `titulo`, `intervalos` (como `'3M'`, `'5J'`…), `tonalidad` (`'Do'` por defecto) y `nivel`; suenan dos notas de la escala, una tras otra y hacia arriba, y se elige el intervalo.
- **Lectura melódica** (`src/pages/ejercicios/lectura-melodica/`): categorías «Clave de sol» y «Clave de fa». Ejercicios **sin corrección**: se genera una partitura al azar en 4/4 (líneas de 2 compases), suena un compás de entrada y una barra (`cursor` de `Pentagrama`) recorre las notas al tempo mientras el usuario canta. No hay reconocimiento de voz, ni intentos, ni progreso guardado. Opciones recordadas en `localStorage`: mostrar el nombre de cada nota al llegar a ella y que suenen o no las notas; el tempo se puede cambiar.
- **Lectura rítmica** (`/ejercicios/lectura-ritmica`): en construcción (`componente: null`).
- Las listas de ejercicios usan `src/components/ListaEjercicios.jsx` y la pantalla final `src/components/ResultadoSerie.jsx`. `ORDEN_NIVELES` e `INTENTOS_POR_NIVEL` están en `src/pages/ejercicios/niveles.js`.
- **Nivel de dificultad:** todo ejercicio lleva `nivel` (`'facil' | 'normal' | 'avanzado' | 'experto'`), mostrado con `src/components/EtiquetaNivel.jsx` como cabecera de cada grupo en la lista y junto al título del ejercicio.
- **Todo ejercicio** se envuelve en `src/components/MarcoEjercicio.jsx`: barra superior con los botones «Volver» (cancela) y «Reiniciar» a la izquierda, título y descripción en el centro, y el panel de intentos/aciertos a la derecha. El centro queda solo para el ejercicio. Dentro de un ejercicio no se muestra la cabecera de la sección.
- Los ejercicios con corrección se juegan en **series de intentos según el nivel**: 10 en fácil y 20 en normal, avanzado y experto (`INTENTOS_POR_NIVEL`; un ejercicio puede fijar otro con `intentos`; los dictados melódicos son de 1). El número se muestra en cada fila de la lista y terminan con una pantalla de resultado.
- **Progreso:** `src/progreso.js` guarda en `localStorage` solo las series completadas (`registrarSerie`): series, intentos, aciertos y mejor serie. Reiniciar o salir descarta la serie en curso.
- Despliegue en **Netlify** con `netlify.toml` (build `npm run build`, publica `dist`, Node 24 y redirección de todas las rutas a `index.html`, necesaria para las rutas del SPA). `vercel.json` hace lo mismo si se despliega en Vercel.

## Versiones y changelog

- Versionado semántico con tres números **major.minor.patch** (p. ej. `0.1.0`). La versión está en `package.json` (campo `version`, también en `package-lock.json`) y se muestra en el header, a la derecha de «Note Vibe».
- **Solo subir la versión cuando el usuario lo pida.** Antes de subirla, preguntarle siempre si es **major, minor o patch**.
- Al subir la versión, añadir siempre una entrada al principio de `src/changelog.js` (versión, fecha y listas `nuevo`, `cambios`, `arreglos`) con lo cambiado desde la versión anterior. La página de inicio muestra la última versión y las anteriores plegadas.

## Desarrollo

- El usuario arranca él mismo el servidor con `npm run dev` (puerto 5173, HMR activo). No lanzar servidores propios salvo que lo pida.
