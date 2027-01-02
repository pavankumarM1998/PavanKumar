/**
 * Makes public/resume/Pavan-Kumar-Resume.pdf from the files in src/config, with Chrome or Edge.
 * It has no phone number, because this file is public. Run: npm run resume
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { certifications } from '../src/config/achievements.ts'
import { roles } from '../src/config/experience.ts'
import { profile, site } from '../src/config/profile.ts'
import { projects } from '../src/config/projects.ts'
import { skillCategories } from '../src/config/skills.ts'

const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]
const browser = browsers.find((path) => path && existsSync(path))
if (!browser) throw new Error('Chrome was not found. Set CHROME_PATH to its location.')

const resumeProjects = ['veyro', 'business-insights-360', 'customer-360', 'fraud-detection']
const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const list = (items: string[]) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
const link = (url: string, text = short(url)) => `<a href="${url}">${esc(text)}</a>`

const chosen = resumeProjects.map((slug) => {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`No project "${slug}" in src/config/projects.ts`)
  return project
})

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${profile.name} - Resume</title><style>
@page { size: A4; margin: 14mm 15mm }
* { box-sizing: border-box }
body { margin: 0; font: 9.6pt/1.42 "Segoe UI", Arial, sans-serif; color: #1b2436 }
h1 { margin: 0; font-size: 22pt; line-height: 1.1; color: #0b1324 }
h2 { margin: 13pt 0 5pt; padding-bottom: 2.5pt; border-bottom: 1.2pt solid #246bfd; font-size: 11.5pt; color: #0b1324; break-after: avoid }
h3 { margin: 0; font-size: 10.2pt; color: #0b1324 }
p { margin: 3pt 0 0 } ul { margin: 3pt 0 0; padding-left: 13pt } li { margin: 1.4pt 0 }
a { color: #1a4fc4; text-decoration: none }
.role { font-size: 11.5pt; color: #1a4fc4; font-weight: 600 } .line { display: flex; justify-content: space-between; gap: 12pt } .line span { color: #56627a; white-space: nowrap }
.item { margin-top: 7.5pt; break-inside: avoid } .skills p { margin-top: 2pt }
</style></head><body>
<h1>${profile.name}</h1><p class="role">${esc(profile.role)}</p>
<p>${profile.location} | ${link(`mailto:${profile.email}`, profile.email)} | ${link(profile.linkedin)}<br>${link(profile.github)} | ${link(site.url)}</p>
<h2>Experience</h2>
${roles.map((r) => `<div class="item"><div class="line"><h3>${esc(r.company)} | ${esc(r.title)}</h3><span>${r.start} – ${r.end}</span></div>${list([...r.contributions, ...r.achievements])}</div>`).join('')}
<h2>Skills</h2><div class="skills">${skillCategories.map((c) => `<p><b>${esc(c.name)}:</b> ${esc(c.skills.map((s) => s.name).join(', '))}</p>`).join('')}</div>
<h2>Projects</h2>
${chosen.map((p) => `<div class="item"><h3>${esc(p.title)}</h3><p>${esc(p.tagline)} ${link(`${site.url}projects/${p.slug}/`, 'Case study')}</p></div>`).join('')}
<h2>Certifications</h2>${list(certifications.map((c) => `${c.name}, ${c.issuer} (${c.code})`))}
<h2>Education</h2><p>${esc(profile.education)}</p>
</body></html>`

const folder = mkdtempSync(join(tmpdir(), 'resume-'))
try {
  const page = join(folder, 'resume.html')
  const pdf = resolve('public/resume/Pavan-Kumar-Resume.pdf')
  writeFileSync(page, html)
  execFileSync(browser, ['--headless=new', '--disable-gpu', `--user-data-dir=${join(folder, 'profile')}`, '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(page).href], { stdio: 'ignore', timeout: 60_000 })
  console.log(`Wrote ${pdf}`)
} finally {
  rmSync(folder, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 })
}
