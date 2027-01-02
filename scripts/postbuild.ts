/**
 * Runs after the build. Writes every page as real HTML, so it appears before the scripts have loaded and
 * has its own title and preview. Also writes 404.html, robots.txt and the sitemap.
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { site } from '../src/config/profile.ts'
import { projects } from '../src/config/projects.ts'

const temp = resolve('node_modules/.prerender')
await build({ logLevel: 'error', build: { ssr: 'src/prerender.tsx', outDir: temp, emptyOutDir: true, copyPublicDir: false } })
const { renderPage } = (await import(pathToFileURL(resolve(temp, 'prerender.js')).href)) as typeof import('../src/prerender.tsx')

const base = new URL(site.url).pathname
// The two fonts on the first screen load together with the styles, so the text does not have to be laid out twice.
const fonts = readdirSync('dist/assets').filter((file) => /^(inter|space-grotesk)-latin-wght-normal/.test(file))
if (fonts.length !== 2) throw new Error(`Expected 2 fonts for the first screen, found ${fonts.length}`)
const preloads = fonts.map((file) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}assets/${file}" />`).join('\n    ')
const template = readFileSync('dist/index.html', 'utf8').replace('<link rel="icon"', () => `${preloads}\n    <link rel="icon"`)
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function swap(html: string, from: string, to: string) {
  if (!html.includes(from)) throw new Error(`Not found in index.html: ${from.slice(0, 60)}`)
  return html.replaceAll(from, () => to)
}
const withBody = async (html: string, path: string) => swap(html, '<div id="root"></div>', `<div id="root">${await renderPage(path)}</div>`)

const urls = [site.url]
for (const project of projects) {
  const path = `projects/${project.slug}/`
  const url = site.url + path
  const schema = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.title, description: project.tagline, url, keywords: project.stack.join(', '), author: { '@type': 'Person', name: 'M Pavan Kumar', url: site.url } }
  let html = swap(template, site.title, escape(`${project.title} | Pavan Kumar`))
  html = swap(html, site.description, escape(project.tagline))
  html = swap(html, `rel="canonical" href="${site.url}"`, `rel="canonical" href="${url}"`)
  html = swap(html, `property="og:url" content="${site.url}"`, `property="og:url" content="${url}"`)
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`)
  mkdirSync(`dist/${path}`, { recursive: true })
  writeFileSync(`dist/${path}index.html`, await withBody(html, base + path))
  urls.push(url)
}

const missing = swap(swap(template, site.title, 'Page not found | Pavan Kumar'), '<meta name="theme-color"', '<meta name="robots" content="noindex" />\n    <meta name="theme-color"')
writeFileSync('dist/404.html', await withBody(missing, `${base}404`))
writeFileSync('dist/index.html', await withBody(template, base))
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`)
rmSync(temp, { recursive: true, force: true })
console.log(`Wrote ${urls.length} pages, 404.html, robots.txt and sitemap.xml`)
