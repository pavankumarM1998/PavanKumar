import { m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { FlowPicture } from '../components/FlowDiagram'
import { GitHubIcon } from '../components/icons'
import { Link } from '../components/Link'
import { Reveal, Status, trackGlow } from '../components/ui'
import { profile } from '../config/profile'
import { projectGroups, projects } from '../config/projects'
import { href, projectHref } from '../lib/router'
import type { Project } from '../types'

const groups = projectGroups
  .map((group) => ({ ...group, list: projects.filter((p) => p.group === group.id) }))
  .filter((group) => group.list.length > 0)

/** The open tab. Kept here, so the Back button on a project page returns to the same tab. */
let lastOpen = 0

/** Phones and tablets show a row with a small picture. Wide screens put the picture on top. */
function ProjectCard({ project }: { project: Project }) {
  const image = project.images?.[0]
  return (
    <article onPointerMove={trackGlow} className="glass glow group flex h-full gap-4 p-3 sm:gap-6 lg:flex-col lg:gap-0 lg:p-0">
      <div className="w-28 shrink-0 self-start overflow-hidden rounded-lg border border-line bg-[#0a1326] sm:w-56 lg:w-full lg:rounded-t-[1.2rem] lg:rounded-b-none lg:border-0 lg:border-b">
        {image ? (
          <img src={href(image.src)} alt="" width={image.width} height={image.height} loading="lazy" className={`aspect-video h-auto w-full object-top ${image.width / image.height > 16 / 9 ? 'object-contain' : 'object-cover'}`} />
        ) : (
          <div className="grid aspect-video place-items-center px-5"><FlowPicture steps={project.flow} /></div>
        )}
      </div>
      <div className="flex flex-1 flex-col lg:p-5 lg:short:p-4">
        <h3 className="text-lg xl:text-xl">
          <Link href={projectHref(project.slug)} className="after:absolute after:inset-0 after:content-['']">{project.title}</Link>
        </h3>
        <p className="mt-1.5 text-sm text-[#b7c5db] sm:text-[0.95rem] lg:mt-2">{project.tagline}</p>
        <div className="mt-auto flex items-center justify-between pt-2.5 lg:pt-4">
          <Status {...project.status} />
          <ArrowRight size={18} aria-hidden="true" className="text-[#8fdcff] transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </article>
  )
}

/** One tab for each group. On wide screens the whole section fits on one screen. */
export function Projects() {
  const [current, setCurrent] = useState(lastOpen)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const group = groups[current]

  const open = (index: number) => {
    lastOpen = index
    setCurrent(index)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? groups.length - 1 : step ? (current + step + groups.length) % groups.length : null
    if (next === null) return
    e.preventDefault()
    open(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="projects" data-nav="projects" aria-labelledby="projects-title" className="py-14 lg:grid lg:min-h-[calc(100svh-5.5rem)] lg:content-center lg:py-6 lg:short:py-3">
      <div className="wrap">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h2 id="projects-title" className="text-4xl md:text-5xl lg:short:text-4xl">Projects</h2>
          <div role="tablist" aria-label="Project groups" onKeyDown={onKeyDown} className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-[#0b1324] p-1 lg:flex">
            {groups.map(({ id, title, list }, i) => (
              <button
                key={id}
                ref={(el) => { tabs.current[i] = el }}
                type="button"
                role="tab"
                id={`projects-tab-${id}`}
                aria-selected={i === current}
                aria-controls="projects-panel"
                tabIndex={i === current ? 0 : -1}
                onClick={() => open(i)}
                className={`flex min-h-11 items-center justify-center gap-2.5 rounded-xl px-2 text-sm leading-tight font-semibold transition-colors sm:px-5 sm:text-base ${i === current ? 'bg-blue text-white' : 'text-muted hover:bg-panel hover:text-text'}`}
              >
                {title}<span className={`hidden font-mono text-sm sm:inline ${i === current ? 'text-white' : 'text-[#8fdcff]'}`}>{list.length}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <div id="projects-panel" role="tabpanel" aria-labelledby={`projects-tab-${group.id}`} className="mt-5 lg:mt-7 lg:short:mt-3">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 lg:short:mb-2">
            <p className="text-muted">{group.text}</p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center gap-2 font-medium text-[#8fdcff] hover:text-white lg:flex"><GitHubIcon size={18} /> All repositories</a>
          </div>
          <m.ul key={group.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className={`grid gap-3 lg:gap-5 ${group.list.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {group.list.map((project) => <li key={project.slug} className="min-w-0"><ProjectCard project={project} /></li>)}
          </m.ul>
        </div>
      </div>
    </section>
  )
}
