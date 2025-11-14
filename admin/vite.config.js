import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
//admin and client should be in same port-- 5174
export default defineConfig({
  plugins: [tailwindcss(),
    react()],
  server: {port:5174}
})
