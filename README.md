# note_vibe

Aplicación web en español para estudiar **teoría musical** y **piano**.

Es un proyecto de **uso personal**: una herramienta de estudio a medida, sin cuentas de usuario ni servidor.

## Objetivos

- Repasar y practicar teoría musical aplicada al piano.
- Seguir la evolución del estudio guardando el progreso en el propio navegador.
- Poder usarla cómodamente tanto en el ordenador como en una tablet.

## Funcionalidades

> Por definir. Los módulos de la aplicación se irán describiendo aquí a medida que se decidan.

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
- ESLint

## Puesta en marcha

Requisitos: [Node.js](https://nodejs.org/) y npm.

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm run build    # compilar para producción (carpeta dist/)
npm run preview  # previsualizar la compilación
npm run lint     # revisar el código con ESLint
```

## Estructura del proyecto

```
├── public/          # recursos estáticos
├── src/
│   ├── assets/      # imágenes y otros recursos importados
│   ├── App.jsx      # componente principal
│   └── main.jsx     # punto de entrada
├── index.html
└── vite.config.js
```
