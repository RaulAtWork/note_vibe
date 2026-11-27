import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Puerto fijo para que la URL de desarrollo no cambie
    port: 5173,
    strictPort: true,
    // Accesible desde otros dispositivos de la red local (p. ej. la tablet)
    host: true,
  },
})
