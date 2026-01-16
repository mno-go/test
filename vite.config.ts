import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Base path for GitHub Pages deployment
  // Set to repository name for project pages (e.g., '/my-repo/')
  // Set to '/' for user/organization pages
  base: process.env.GITHUB_PAGES_BASE || '/',
  build: {
    outDir: 'dist',
    // Generate source maps for easier debugging
    sourcemap: false,
  },
  define: {
    // Inject environment variables at build time
    'import.meta.env.VITE_OPENAI_API_KEY': JSON.stringify(process.env.VITE_OPENAI_API_KEY || ''),
  },
})
