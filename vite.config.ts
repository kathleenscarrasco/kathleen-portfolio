import { defineConfig } from 'vite'

// Keep unpublished originals and review materials off the development server.
export default defineConfig({
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/.git/**', '**/portfolio pics/**', '**/.local-only/**', '**/photo-preview/**', '**/kathleen-portfolio/Kathleen_Carrasco_Resume.pdf'],
    },
  },
})
