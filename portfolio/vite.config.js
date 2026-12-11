import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative, so the build works on Vercel, Netlify,
// and GitHub Pages project sites (username.github.io/repo-name) without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
})
