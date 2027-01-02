import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Reveal, Section } from '../components/ui'
import { metrics } from '../config/achievements'

/** Counts up once when it comes into view. The real figure is always in the page for screen readers. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!inView || reduced || !ref.current) return
    const el = ref.current
    const run = animate(0, value, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => { el.textContent = Math.round(n) + suffix } })
    return () => { run.stop(); el.textContent = value + suffix }
  }, [inView, reduced, value, suffix])
  return <><span ref={ref} aria-hidden="true" className="tabular-nums">{value}{suffix}</span><span className="sr-only">{value}{suffix}</span></>
}

export function Achievements() {
  return (
    <Section id="achievements" nav="projects" title="Impact in Numbers" intro="Figures from my resume, with the role each one comes from.">
      <Reveal>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end bg-[#0b1324] p-5 sm:p-8">
              <dt className="mt-2 text-sm text-[#c3d0e4] sm:text-base">{metric.label}<span className="mt-1 block text-sm text-muted">{metric.source}</span></dt>
              <dd className="font-display text-4xl font-semibold tracking-tight sm:text-6xl"><Counter value={metric.value} suffix={metric.suffix} /></dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}
