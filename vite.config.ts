import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { site } from './src/config/profile.ts'

/** Puts the address, title and description from src/config/profile.ts into index.html. */
const siteDetails: Plugin = {
  name: 'site-details',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replaceAll('%SITE_URL%', site.url).replaceAll('%SITE_TITLE%', site.title).replaceAll('%SITE_DESCRIPTION%', site.description),
  },
}

export default defineConfig({
  // GitHub Pages serves the site in a folder named after the repository.
  base: new URL(site.url).pathname,
  plugins: [siteDetails, react(), tailwindcss()],
  build: {
    target: 'es2022',
    // Three.js is about this size. It is loaded on its own, only on screens that show the 3D scene.
    chunkSizeWarningLimit: 950,
  },
})
