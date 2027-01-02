import { ArrowLeft, ArrowRight, ArrowUpRight, ChartColumn, Check, Info } from 'lucide-react'
import { useInView } from 'framer-motion'
import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { FlowDiagram } from '../components/FlowDiagram'
import { GitHubIcon } from '../components/icons'
import { Link } from '../components/Link'
import { Reveal, Status, Tags } from '../components/ui'
import { projects } from '../config/projects'
import { href, projectHref } from '../lib/router'
import type { Project } from '../types'

const RegionChart = lazy(() => import('./RegionChart'))

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <Reveal>
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
      <h2 className="text-2xl">{title}</h2>
      <div className="max-w-3xl text-lg text-[#c3d0e4]">{children}</div>
    </section>
  </Reveal>
)

/** The chart library is large, so it loads when the chart is about to come into view. */
function ChartWhenNear() {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { once: true, margin: '500px 0px' })
  return <div ref={ref} className="mb-10 min-h-96">{near && <ErrorBoundary fallback={null}><Suspense fallback={null}><RegionChart /></Suspense></ErrorBoundary>}</div>
}

export default function CaseStudy({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article className="wrap pt-28 pb-20 md:pt-36">
      <Link href={href('#projects')} className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-cyan"><ArrowLeft size={18} aria-hidden="true" /> All projects</Link>
      <header className="mt-6 grid gap-8 pb-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Status {...project.status} />
          <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.25rem)]"><span className="text-gradient">{project.title}</span></h1>
          <p className="mt-5 max-w-2xl text-xl text-[#b7c5db]">{project.tagline}</p>
        </div>
        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {project.links.map((link, i) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={`btn ${i === 0 ? 'btn-primary' : 'btn-quiet'}`}>
                {link.kind === 'code' ? <GitHubIcon size={18} /> : link.kind === 'report' ? <ChartColumn size={18} aria-hidden="true" /> : <ArrowUpRight size={18} aria-hidden="true" />}{link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {project.note && <p className="mb-12 flex gap-3 rounded-2xl border border-blue/35 bg-blue/10 p-5 text-[#c3d0e4]"><Info size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-cyan" />{project.note}</p>}

      <Block title="Business problem"><p>{project.problem}</p></Block>
      <Block title="Objective"><p>{project.objective}</p></Block>
      <Block title="Architecture"><p>{project.architecture}</p></Block>

      <Reveal className="mb-12">
        <section aria-labelledby="flow-title" className="glass p-6 md:p-10">
          <h2 id="flow-title" className="mb-8 text-2xl">Data flow</h2>
          <FlowDiagram steps={project.flow} label={`Data flow of ${project.title}`} />
        </section>
      </Reveal>

      <Block title="Technology stack"><Tags items={project.stack} /></Block>
      <Block title={project.status.label === 'In development' ? 'Progress and plan' : 'Implementation'}>
        <ul className="list-disc space-y-2.5 pl-5 marker:text-blue">{project.implementation.map((item) => <li key={item}>{item}</li>)}</ul>
      </Block>
      <Block title="Challenges and solutions">
        <dl className="grid gap-6">
          {project.challenges.map((item) => (
            <div key={item.challenge}><dt className="font-semibold text-text">{item.challenge}</dt><dd className="mt-1">{item.solution}</dd></div>
          ))}
        </dl>
      </Block>
      {project.results && (
        <Block title="Results">
          <ul className="grid gap-3">{project.results.map((item) => <li key={item} className="flex gap-3 font-medium text-text"><Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-cyan" />{item}</li>)}</ul>
        </Block>
      )}

      {project.chart === 'veyro-regions' && <ChartWhenNear />}

      {project.images && (
        <section aria-labelledby="shots-title" className="border-t border-line py-10">
          <h2 id="shots-title" className="text-2xl">Screenshots and diagrams</h2>
          <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
            {project.images.map((image, i) => (
              <figure key={image.src} className={`glass overflow-hidden ${i === 0 && image.width > 1000 && image.width > image.height ? 'md:col-span-2' : ''}`}>
                <a href={href(image.src)} target="_blank" rel="noopener noreferrer"><img src={href(image.src)} alt={image.alt} width={image.width} height={image.height} loading="lazy" className="h-auto w-full" /></a>
                <figcaption className="border-t border-line px-5 py-3.5 text-sm text-muted">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <Link href={projectHref(next.slug)} className="glass group mt-10 flex items-center justify-between gap-6 p-6 hover:border-cyan md:p-8">
        <span><span className="block text-sm text-muted">Next project</span><strong className="mt-1 block font-display text-2xl font-semibold">{next.title}</strong></span>
        <ArrowRight aria-hidden="true" className="shrink-0 text-cyan transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  )
}
