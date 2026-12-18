import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Deployed to GitHub Pages as a project site: https://<user>.github.io/lynn-liu-portfolio/
// The build uses the sub-path as its base; `npm run dev` stays at '/'.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/lynn-liu-portfolio/' : '/',
}))
