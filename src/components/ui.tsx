import { m } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import type { StatusTone } from '../types'

const ease = [0.22, 1, 0.36, 1] as const

/** Fades content up once, when it first comes into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </m.div>
  )
}

export function Section({ id, nav, title, intro, tight = false, className = '', children }: { id: string; nav: string; title: string; intro?: string; /** Less space on computers, for a section that fills one screen. */ tight?: boolean; className?: string; children: ReactNode }) {
  return (
    <section id={id} data-nav={nav} aria-labelledby={`${id}-title`} className={`py-20 md:py-28 ${tight ? 'lg:py-6' : 'lg:py-20'} ${className}`}>
      <div className="wrap">
        <Reveal className={`mb-10 grid gap-4 ${tight ? 'md:mb-6' : 'md:mb-14'} lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16`}>
          <h2 id={`${id}-title`} className="text-4xl md:text-5xl">{title}</h2>
          {intro && <p className="max-w-xl text-muted lg:justify-self-end">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

/** Moves the border light of a .glow card to the pointer. */
export function trackGlow(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`)
}

export const Tags = ({ items, className = '' }: { items: string[]; className?: string }) => (
  <ul className={`flex flex-wrap gap-2 ${className}`}>
    {items.map((item) => <li key={item} className="tag">{item}</li>)}
  </ul>
)

const tones: Record<StatusTone, string> = { live: '#34d399', open: '#00d5ff' }

export const Status = ({ label, tone }: { label: string; tone: StatusTone }) => (
  <span className="inline-flex items-center gap-2 text-sm text-muted">
    <span className="size-2 rounded-full" style={{ background: tones[tone], boxShadow: `0 0 10px ${tones[tone]}` }} />
    {label}
  </span>
)
