import { LazyMotion, m, MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Footer } from './components/Footer'
import { Link } from './components/Link'
import { Navbar } from './components/Navbar'
import { site } from './config/profile'
import { findProject } from './config/projects'
import { href, parseRoute, restoreScroll, showAllSections, startsLower, usePathname } from './lib/router'
import { About } from './sections/About'
import { Achievements } from './sections/Achievements'
import { Certifications } from './sections/Certifications'
import { Architecture } from './sections/Architecture'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import type { Project } from './types'

const loadCaseStudy = () => import('./pages/CaseStudy')
const CaseStudy = lazy(loadCaseStudy)
const loadFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)

const sections = [About, Experience, Skills, Projects, Architecture, Achievements, Certifications, Contact]

/** Shows the hero first, then adds the other sections one at a time, so a phone stays responsive while the page starts. */
function Home() {
  const [count, setCount] = useState(0)
  const placed = useRef(false)
  // A visit that starts lower needs every section before the page can scroll to its place.
  useLayoutEffect(() => {
    if (placed.current) return
    if (startsLower() && count < sections.length) return setCount(sections.length)
    placed.current = true
    restoreScroll()
  }, [count])
  useEffect(() => {
    if (count === sections.length) {
      // Small, so it is fetched early and a case study opens at once.
      loadCaseStudy().catch(() => {})
      return
    }
    const next = setTimeout(() => setCount(count + 1), count ? 30 : 200)
    const showAll = () => flushSync(() => setCount(sections.length))
    addEventListener(showAllSections, showAll)
    return () => {
      clearTimeout(next)
      removeEventListener(showAllSections, showAll)
    }
  }, [count])
  return <><Hero />{sections.slice(0, count).map((Section, i) => <Section key={i} />)}</>
}

function ProjectPage({ project }: { project: Project }) {
  useLayoutEffect(restoreScroll, [])
  return <CaseStudy project={project} />
}

function Missing() {
  useLayoutEffect(restoreScroll, [])
  return (
    <div className="wrap grid min-h-svh content-center justify-items-start gap-5">
      <h1 className="text-5xl">This page does not exist</h1>
      <p className="text-lg text-muted">The link may be old, or the address may have a typing mistake.</p>
      <Link href={href()} className="btn btn-primary">Go to the home page</Link>
    </div>
  )
}

const NotLoaded = () => (
  <div role="alert" className="wrap grid min-h-svh content-center justify-items-start gap-5">
    <h1 className="text-5xl">This page did not load</h1>
    <p className="text-lg text-muted">Check your internet connection, then try again.</p>
    <button type="button" onClick={() => location.reload()} className="btn btn-primary">Try again</button>
  </div>
)

/** `path` is only given when the build writes the pages as HTML. */
export function App({ path }: { path?: string }) {
  const pathname = usePathname(path)
  const [firstPath] = useState(pathname)
  const [moved, setMoved] = useState(false)
  if (!moved && pathname !== firstPath) setMoved(true)
  const route = parseRoute(pathname)
  const project = route.page === 'project' ? findProject(route.slug) : undefined
  const home = route.page === 'home'
  const title = home ? site.title : project ? `${project.title} | Pavan Kumar` : 'Page not found | Pavan Kumar'

  useEffect(() => { document.title = title }, [title])

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-xl bg-blue px-4 py-3 font-semibold text-white focus:translate-y-0">Skip to content</a>
        <div className="backdrop" aria-hidden="true" />
        <Navbar onHome={home} />
        <m.main key={pathname} id="main" tabIndex={-1} initial={moved ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="outline-none">
          {home ? <Home /> : project ? <ErrorBoundary fallback={<NotLoaded />}><Suspense fallback={<div className="min-h-svh" />}><ProjectPage project={project} /></Suspense></ErrorBoundary> : <Missing />}
        </m.main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
