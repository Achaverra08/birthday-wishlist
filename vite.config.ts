import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El sitio vive en https://achaverra08.github.io/birthday-wishlist/
export default defineConfig({ base: '/birthday-wishlist/', plugins: [react(), tailwindcss()] })
