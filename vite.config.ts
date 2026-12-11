import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

/**
 * GitHub Pages is served under /movie-advent-calendar/, but local dev uses /
 * so `npm run dev` works at http://localhost:5173/ without path mismatches.
 */
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/movie-advent-calendar/' : '/',
  plugins: [react(), tailwindcss()],
}))
