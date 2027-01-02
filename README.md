# Pavan Kumar: AI and Data Intelligence Portfolio

The source of my portfolio site: <https://pavankumarm1998.github.io/PavanKumar-Portfolio/>

It shows my experience, skills and projects, with an interactive 3D scene, skills in groups that show what works together, a walk through the data engineering lifecycle, and a case study page for every project.

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Three Fiber (Three.js), Recharts and Lucide.

## Run it

You need Node.js 24 or newer.

```bash
npm install
npm run dev
```

Open the address that it prints, ending in `/PavanKumar-Portfolio/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads it while you edit |
| `npm run build` | Checks the types and writes the finished site to `dist/` |
| `npm run preview` | Serves `dist/`, to check the finished site |
| `npm run resume` | Makes the resume PDF again from the settings below (needs Chrome or Edge) |

## Change the content

All text and links are in `src/config/`. The pages read from these files.

| File | Content |
| --- | --- |
| `profile.ts` | Name, role, links, availability, hero and About text, resume path, contact form address |
| `experience.ts` | Employers, titles, dates and contributions |
| `skills.ts` | Skill groups, skills, what each one works with and where it is used |
| `projects.ts` | Project cards and case studies |
| `architecture.ts` | The stages of the data engineering lifecycle |
| `achievements.ts` | Figures and certifications |

**Add a project:** copy an entry in `projects.ts`, give it a new `slug`, choose its `group` (Data Engineering, Power BI, or AI and Apps), and put its pictures in `public/images/`. Its page, its preview for social media and its sitemap entry are made by the build.

**Resume:** `npm run resume` writes `public/resume/Pavan-Kumar-Resume.pdf` from these files. It leaves out the phone number because the file is public. To use your own PDF, replace that file.

**Address, title or description of the site:** change `site` in `profile.ts`. If you rename the repository, change `url` there too, because GitHub Pages uses the repository name in the address.

**Contact form:** without an address, the form opens the visitor's email app with the message filled in. To send messages directly, create a form at a service such as Formspree and put its public address in `contact.endpoint` in `profile.ts`. Never put an API key in this repository.

## How it is organized

```text
src/config/      Content
src/sections/    Home page sections
src/pages/       Case study page
src/components/  Shared parts: navigation, flow diagrams, icons
src/scene/       3D scene and the still picture used in its place
src/lib/         Router, scroll position, device check
scripts/         Page and sitemap generation, resume PDF
```

- **3D scene:** it loads after the page is ready. Phones, slow devices and visitors who prefer reduced motion get a still picture, and Three.js is not downloaded.
- **Project pages:** each one is a real page at `/projects/<name>/` with its own title and description, so links can be shared.

## Publish

GitHub Actions (`.github/workflows/deploy.yml`) builds every push and publishes `main` only.

**Before the first publish:** in the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**. With the older "Deploy from a branch" setting, GitHub would serve the source files and the page would be blank.

`robots.txt` is included for a move to a custom domain. On `github.io`, search engines only read the one at the root of the domain.
