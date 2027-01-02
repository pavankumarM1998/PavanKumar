import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { GitHubIcon, LinkedInIcon } from '../components/icons'
import { Link } from '../components/Link'
import { hero, profile } from '../config/profile'
import { pickSceneTier, type SceneTier } from '../lib/device'
import { href } from '../lib/router'
import StaticScene from '../scene/StaticScene'

const DataScene = lazy(() => import('../scene/DataScene'))

/** Shows the still picture at once, and replaces it with the 3D scene when the page has settled. */
function Scene() {
  const [tier, setTier] = useState<SceneTier>('static')
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // Safari has no requestIdleCallback, so it gets a short wait instead.
    const canIdle = 'requestIdleCallback' in window
    let pending = 0
    const start = () => {
      const pick = () => setTier(pickSceneTier())
      pending = canIdle ? requestIdleCallback(pick, { timeout: 1500 }) : window.setTimeout(pick, 400)
    }
    if (document.readyState === 'complete') start()
    else addEventListener('load', start, { once: true })
    return () => {
      removeEventListener('load', start)
      if (canIdle) cancelIdleCallback(pending)
      else clearTimeout(pending)
    }
  }, [])
  const live = tier !== 'static' && ready
  const showStill = () => { setReady(false); setTier('static') }
  return (
    <>
      <div className={`absolute inset-0 grid place-items-center transition-opacity duration-700 ${live ? 'opacity-0' : 'opacity-100'}`}>
        <div className="aspect-square h-full max-h-[30rem] max-w-full"><StaticScene /></div>
      </div>
      {tier !== 'static' && (
        <div data-testid="scene-3d" className={`absolute -inset-x-[12%] -inset-y-[14%] transition-opacity duration-1000 ${live ? 'opacity-100' : 'opacity-0'}`}>
          <ErrorBoundary fallback={null} onError={showStill}>
            <Suspense fallback={null}><DataScene tier={tier} onReady={() => setReady(true)} onSlow={showStill} /></Suspense>
          </ErrorBoundary>
        </div>
      )}
    </>
  )
}

/** The first text uses a CSS animation, so it does not wait for the animation library. */
const rise = (order: number) => ({ style: { animationDelay: `${order * 80}ms` } })

export function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const textY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : 70])
  const fade = useTransform(scrollY, [0, 620], [1, reduced ? 1 : 0.15])
  return (
    <section id="home" data-nav="home" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col overflow-x-clip pt-24 short:pt-20">
      <div className="wrap grid flex-1 items-center gap-4 lg:grid-cols-[1.08fr_1fr]">
        <m.div style={{ y: textY, opacity: fade }} className="relative z-10 py-6 short:py-3">
          <p {...rise(0)} className="rise mb-6 flex flex-wrap gap-x-3 short:mb-4 gap-y-1 font-mono text-xs text-[#8fdcff] uppercase sm:text-sm">
            {hero.eyebrow.map((item, i) => (
              <span key={item} className="flex gap-3">{i > 0 && <span aria-hidden="true" className="text-blue">|</span>}{item}</span>
            ))}
          </p>
          <h1 id="hero-title" {...rise(1)} className="rise text-[clamp(2.75rem,7.2vw,5.5rem)] leading-[1.02] nav:text-[4rem] lg:text-[min(4vw,8svh,4.5rem)]">
            <span className="text-gradient">{hero.heading}</span>
          </h1>
          <p {...rise(2)} className="rise mt-6 max-w-xl text-lg short:mt-4 text-[#b7c5db]">{hero.text}</p>
          <div {...rise(3)} className="rise mt-9 flex short:mt-6 flex-wrap gap-3">
            <Link href={href('#projects')} className="btn btn-primary">Explore My Work <ArrowDown size={18} aria-hidden="true" /></Link>
            <a href={href(profile.resume)} download className="btn btn-quiet"><Download size={18} aria-hidden="true" /> Download Resume</a>
          </div>
          <div {...rise(4)} className="rise mt-8 flex short:mt-5 flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex gap-2">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid size-11 place-items-center rounded-xl border border-line text-muted hover:border-cyan hover:text-cyan"><LinkedInIcon /></a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid size-11 place-items-center rounded-xl border border-line text-muted hover:border-cyan hover:text-cyan"><GitHubIcon /></a>
            </div>
            <p className="flex items-center gap-2.5 text-sm text-[#b7c5db]">
              <span className="pulse-dot size-2.5 rounded-full bg-[#34d399] shadow-[0_0_12px_#34d399]" />{profile.availability}
            </p>
          </div>
        </m.div>
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
          role="img"
          aria-label="A glowing data sphere connected to floating nodes labelled SQL, Databricks, Fabric, Power BI and AI"
          className="relative h-[20rem] sm:h-[24rem] lg:h-[min(35rem,58svh)]"
        >
          <Scene />
        </m.div>
      </div>
      <div className="relative z-10 border-t border-line bg-ink/60">
        <dl className="wrap grid gap-x-10 gap-y-3 py-5 md:grid-cols-3 short:py-3">
          {hero.facts.map((fact) => (
            <div key={fact.label} className="flex gap-3 text-sm md:block">
              <dt className="w-24 shrink-0 text-muted">{fact.label}</dt>
              <dd className="font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
