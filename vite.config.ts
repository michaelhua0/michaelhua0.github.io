import { existsSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const brooksideDir = new URL('./public/images/gallery/brookside/', import.meta.url)
const brooksideGalleryFiles = existsSync(brooksideDir)
  ? readdirSync(brooksideDir).map((name) => `gallery/brookside/${name}`)
  : []

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __BROOKSIDE_GALLERY_FILES__: JSON.stringify(brooksideGalleryFiles),
  },
})
