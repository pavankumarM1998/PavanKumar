import { ArrowRight, Check } from 'lucide-react'
import { FlowPicture } from '../components/FlowDiagram'
import { GitHubIcon } from '../components/icons'
import { Link } from '../components/Link'
import { Reveal, Section, Status, Tags, trackGlow } from '../components/ui'
import { profile } from '../config/profile'
import { projectGroups, projects } from '../config/projects'
import { href, projectHref } from '../lib/router'
import type { Project } from '../types'

const groups = projectGroups
  .map((group) => ({ ...group, list: projects.filter((p) => p.group === group.id) }))
  .filter((group) => group.list.length > 0)

/** Tablets show the picture beside the text. On wide screens only a lead card does, and the others put it on top. */
function ProjectCard({ project, lead }: { project: Project; lead: boolean }) {
  const image = project.images?.[0]
  return (
    <article onPointerMove={trackGlow} className={`glass glow group flex h-full flex-col overflow-hidden md:grid ${lead ? 'md:grid-cols-2 lg:grid-cols-[1.35fr_1fr]' : 'md:grid-cols-2 lg:flex'}`}>
      <div className={`grid shrink-0 items-center overflow-hidden border-b border-line bg-[#0a1326] md:border-r md:border-b-0 ${lead ? '' : 'lg:border-r-0 lg:border-b'}`}>
        {image ? (
          <img src={href(image.src)} alt="" width={image.width} height={image.height} loading="lazy" className={`aspect-video h-auto w-full object-top ${image.width / image.height > 16 / 9 ? 'object-contain' : 'object-cover'}`} />
        ) : (
          <div className="grid aspect-video place-items-center bg-[radial-gradient(60%_90%_at_50%_100%,rgb(36_107_253/0.32),transparent)] px-5 sm:px-8"><FlowPicture steps={project.flow} /></div>
        )}
      </div>
      <div className={`flex flex-1 flex-col p-6 ${lead ? 'lg:justify-center lg:p-8 xl:p-10' : ''}`}>
        <Status {...project.status} />
        <h4 className={`mt-3 text-2xl ${lead ? 'xl:text-4xl' : ''}`}>
          <Link href={projectHref(project.slug)} className="after:absolute after:inset-0 after:content-['']">{project.title}</Link>
        </h4>
        <p className={`mt-3 text-[#b7c5db] ${lead ? 'xl:text-lg' : ''}`}>{project.tagline}</p>
        {lead && (
          <ul className="mt-5 hidden gap-2 xl:grid">
            {project.highlights.map((item) => <li key={item} className="flex items-start gap-3"><Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-cyan" />{item}</li>)}
          </ul>
        )}
        <Tags items={project.stack.slice(0, lead ? 6 : 4)} className="mt-5" />
        <p aria-hidden="true" className={`flex items-center gap-2 pt-6 font-semibold text-[#8fdcff] ${lead ? '' : 'mt-auto'}`}>Read the case study <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></p>
      </div>
    </article>
  )
}

/** Rows of three on wide screens. Projects left over go first and get a wider row: one fills it, two share it. */
function ProjectGrid({ list }: { list: Project[] }) {
  const over = list.length % 3
  return (
    <ul className="grid gap-6 lg:grid-cols-6">
      {list.map((project, i) => (
        <li key={project.slug} className={`min-w-0 ${i >= over ? 'lg:col-span-2' : over === 1 ? 'lg:col-span-6' : 'lg:col-span-3'}`}>
          <Reveal className="h-full" delay={i < over ? 0 : ((i - over) % 3) * 0.07}><ProjectCard project={project} lead={over === 1 && i === 0} /></Reveal>
        </li>
      ))}
    </ul>
  )
}

export function Projects() {
  return (
    <Section id="projects" nav="projects" title="Projects" intro="Platforms, reports and apps that I built. Open one to read the problem, how it works and what it does today.">
      <Reveal className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Project groups" className="flex flex-wrap gap-2">
          {groups.map(({ id, title, list }) => (
            <Link key={id} href={href(`#projects-${id}`)} className="flex min-h-11 items-center gap-2.5 rounded-xl border border-line px-4 text-sm font-medium text-muted transition-colors hover:border-cyan hover:text-text">{title}<span className="font-mono text-[#8fdcff]">{list.length}</span></Link>
          ))}
        </nav>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 font-medium text-[#8fdcff] hover:text-white"><GitHubIcon size={18} /> All repositories</a>
      </Reveal>
      {groups.map(({ id, title, text, list }) => (
        <section key={id} id={`projects-${id}`} aria-labelledby={`projects-${id}-title`} className="mt-10 border-t border-line pt-10 md:mt-14 md:pt-12">
          <Reveal className="mb-7 flex flex-col gap-x-6 gap-y-2 md:flex-row md:items-baseline md:justify-between">
            <h3 id={`projects-${id}-title`} className="shrink-0 text-3xl">{title}</h3>
            <p className="text-muted">{text}</p>
          </Reveal>
          <ProjectGrid list={list} />
        </section>
      ))}
    </Section>
  )
}
