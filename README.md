# Note Vibe

Aplicación web en español para estudiar **teoría musical** y **piano**.

Es un proyecto de **uso personal**: una herramienta de estudio a medida, sin cuentas de usuario ni servidor.

## Objetivos

- Repasar y practicar teoría musical aplicada al piano.
- Seguir la evolución del estudio guardando el progreso en el propio navegador.
- Poder usarla cómodamente tanto en el ordenador como en una tablet.

## Funcionalidades

> Los módulos de la aplicación se irán describiendo aquí a medida que se decidan.

### Home

Página de inicio con un mensaje de bienvenida. Se accede al abrir la app o pulsando el título «Note Vibe» del header.

### Teoría

Sección con una barra lateral de temas organizados por categorías:

- **Grados y tonalidades**
  - Sensación de cada grado (con un «Pruébalo»: eliges tonalidad y grado, suena la nota y se resalta en el pentagrama de la escala)
  - Círculo de quintas

### Ejercicios

Sección con una card por tipo de ejercicio:

- **Tonalidades y grados**
  - *Adivinar el grado:* al empezar suena la cadencia I–IV–V–I y después una nota; hay que decir qué grado es. Se puede volver a escuchar la cadencia o la nota. Ejercicios:
    - Grados I, III, IV y V en Do mayor (fácil)
    - Grados I, III, IV y V en Do mayor, octava 3 (fácil)
    - Grados I, III, IV y V en Do mayor, octava 5 (fácil)
    - Todos los grados en Do mayor (normal)
    - Todos los grados en Do mayor, octava 3 (normal)
    - Todos los grados en Do mayor, octava 5 (normal)
    - Todos los grados en tonalidad aleatoria, la misma durante toda la serie (avanzado)
    - Todos los grados en Do mayor, octava aleatoria (3, 4 o 5) en cada pregunta (avanzado)
    - Todos los grados en tonalidad aleatoria y octava aleatoria (experto)
- **Dictados** (en construcción)

Cada ejercicio tiene una etiqueta de dificultad (fácil, normal, avanzado o experto) y se juega en series de 10 intentos (fácil) o 20 (normal, avanzado y experto); las series completadas se guardan en `localStorage`.

Todos los ejercicios comparten el mismo marco: una barra superior con los botones «Volver» y «Reiniciar» a la izquierda, el título y la descripción del ejercicio en el centro, y el panel de intentos y aciertos a la derecha. El centro queda libre para el ejercicio.

### Sonido de piano

Las notas de piano se generan en el propio navegador con la Web Audio API (síntesis, sin muestras de audio ni conexión a internet). Módulo: `src/audio/piano.js`.

## Convenciones

- **Idioma:** toda la interfaz y los contenidos están en español.
- **Nombres de las notas:** sistema latino (Do, Re, Mi, Fa, Sol, La, Si), con alteraciones ♯ (sostenido) y ♭ (bemol).

## Requisitos de la plataforma

- **Dispositivos:** navegador web de escritorio y tablet.
- **Orientación:** diseñada para usarse en **modo apaisado (horizontal)**, especialmente en tablet.
- **Persistencia:** el progreso del usuario se guarda en `localStorage`. No hay backend; los datos se quedan en el dispositivo y navegador donde se usa la app.

## Tecnologías

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) para la navegación entre secciones.
- ESLint
- [Poppins](https://fonts.google.com/specimen/Poppins) como tipografía (`src/assets/fonts/`, licencia SIL Open Font License).
- [Bravura](https://github.com/steinbergmedia/bravura) para la notación musical (`src/assets/fonts/`, licencia SIL Open Font License).
- [Font Awesome](https://fontawesome.com/) para los iconos.
- [water.css](https://watercss.kognise.dev/) como base de estilos (`src/styles/water.css`). Se usan sus estilos por defecto y solo se sobrescriben cuando es necesario, en `src/index.css` o en el CSS de cada componente.

## Puesta en marcha

Requisitos: [Node.js](https://nodejs.org/) y npm.

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm run build    # compilar para producción (carpeta dist/)
npm run preview  # previsualizar la compilación
npm run lint     # revisar el código con ESLint
```

## Despliegue

Pendiente de decidir. La opción más probable es [Vercel](https://vercel.com/), que detecta automáticamente los proyectos de Vite (`npm run build` → `dist/`).

## Estructura del proyecto

```
├── public/          # recursos estáticos
├── src/
│   ├── assets/      # imágenes, logos (SVG) y fuentes (fonts/)
│   ├── audio/       # sonido de piano (Web Audio)
│   ├── components/  # componentes de React (Header, Footer, Pentagrama…)
│   ├── musica/      # teoría musical: notas, tonalidades y escalas
│   ├── pages/       # una carpeta por sección (teoria/…)
│   ├── styles/      # water.css (base de estilos, no se edita)
│   ├── index.css    # sobrescrituras globales de estilos
│   ├── App.jsx      # componente principal
│   └── main.jsx     # punto de entrada
├── index.html
├── vercel.json      # redirección de rutas para Vercel
└── vite.config.js
```

## Licencia

Este proyecto se distribuye bajo la licencia [PolyForm Noncommercial 1.0.0](LICENSE.md).

El código es público y puede usarse, modificarse y compartirse libremente con **fines no comerciales**. No está permitido su uso comercial sin el permiso del autor.
