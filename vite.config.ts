import { existsSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vite'

// Keep unpublished originals and review materials off the development server.
export default defineConfig(({command}) => ({
  define: {
    __PHOTO_FILES__: JSON.stringify(command === 'serve' && existsSync('photo-preview')
      ? readdirSync('photo-preview').filter(file => /^IMG_\d+-\d+\.webp$/.test(file))
      : []),
  },
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/portfolio pics/**', '**/.local-only/**', '**/kathleen-portfolio/Kathleen_Carrasco_Resume.pdf'],
    },
  },
}))
