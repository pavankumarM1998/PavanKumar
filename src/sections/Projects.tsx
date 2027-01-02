import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { FlowPicture } from '../components/FlowDiagram'
import { GitHubIcon } from '../components/icons'
import { Link } from '../components/Link'
import { Reveal, Section, Status, Tags, trackGlow } from '../components/ui'
import { profile } from '../config/profile'
import { projectFilters, projects } from '../config/projects'
import { href, projectHref } from '../lib/router'
import type { Project } from '../types'

function ProjectCard({ project }: { project: Project }) {
  const image = project.images?.[0]
  const large = project.featured
  return (
    <article onPointerMove={trackGlow} className="glass glow group flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden border-b border-line bg-[#0a1326] ${large ? 'h-44 sm:h-52' : 'h-44'}`}>
        {image ? (
          <img src={href(image.src)} alt="" width={image.width} height={image.height} loading="lazy" className="h-full w-full object-cover object-top-left opacity-90 transition-transform duration-500 group-hover:scale-[1.04]" />
        ) : (
          <div className="grid h-full place-items-center bg-[radial-gradient(60%_90%_at_50%_100%,rgb(36_107_253/0.32),transparent)] px-5 sm:px-8"><FlowPicture steps={project.flow} /></div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Status {...project.status} />
        <h3 className={`mt-3 ${large ? 'text-2xl' : 'text-xl'}`}>
          <Link href={projectHref(project.slug)} className="after:absolute after:inset-0 after:content-['']">{project.title}</Link>
        </h3>
        <p className="mt-2 text-muted">{project.tagline}</p>
        <Tags items={large ? project.highlights : project.stack.slice(0, 4)} className="mt-5" />
        <p aria-hidden="true" className="mt-auto flex items-center gap-2 pt-6 font-semibold text-[#8fdcff]">Read the case study <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></p>
      </div>
    </article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]['id']>('all')
  const list = projects.filter((p) => filter === 'all' || p.categories.includes(filter))
  return (
    <Section id="projects" nav="projects" title="Featured Projects" intro="Client work, platforms and live apps. Each one opens a case study, and the label says whether it is live, open source or still being built.">
      <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {projectFilters.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-11 rounded-xl border px-4 text-sm font-medium transition-colors ${filter === id ? 'border-blue bg-blue/25 text-text' : 'border-line text-muted hover:border-cyan hover:text-text'}`}>{label}</button>
          ))}
        </div>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 font-medium text-[#8fdcff] hover:text-white"><GitHubIcon size={18} /> All repositories</a>
      </Reveal>
      <p className="sr-only" role="status">{list.length} projects shown</p>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((project, i) => (
            <m.li
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`min-w-0 ${project.featured ? 'lg:col-span-6' : 'lg:col-span-4 xl:col-span-3'}`}
            >
              <ProjectCard project={project} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  )
}
