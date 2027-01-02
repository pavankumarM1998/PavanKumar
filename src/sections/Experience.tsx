import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { Reveal, Section, Tags, trackGlow } from '../components/ui'
import { practices, roles } from '../config/experience'
import type { Role } from '../types'

function RoleCard({ role, startOpen }: { role: Role; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen)
  const id = `role-${role.company.toLowerCase()}`
  return (
    <article data-active={open} onPointerMove={trackGlow} className="glass glow">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex w-full items-start justify-between gap-4 p-6 text-left md:p-7">
          <span>
            <span className="block text-2xl">{role.company}</span>
            <span className="mt-1.5 block font-sans text-base font-medium tracking-normal text-[#8fdcff]">{role.title}</span>
            <span className="mt-2 block font-sans text-base font-normal tracking-normal text-muted">{role.summary}</span>
          </span>
          <ChevronDown aria-hidden="true" className={`mt-1 shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="grid gap-8 border-t border-line p-6 md:p-7 xl:grid-cols-[1.25fr_1fr]">
              <div>
                <h4 className="text-base">Technical contributions</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[#c3d0e4] marker:text-blue">
                  {role.contributions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="text-base">Achievements</h4>
                <ul className="mt-3 space-y-2.5">
                  {role.achievements.map((item) => (
                    <li key={item} className="flex gap-3 font-medium"><Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-cyan" />{item}</li>
                  ))}
                </ul>
              </div>
              <Tags items={role.tools} className="xl:col-span-2" />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </article>
  )
}

export function Experience() {
  const track = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 70%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })
  return (
    <Section id="experience" nav="experience" title="Experience" intro="From SQL reporting on financial transactions to healthcare analytics and enterprise BI.">
      <Reveal className="mb-12"><Tags items={practices} /></Reveal>
      <ol ref={track} className="relative space-y-6 pl-8 md:pl-0">
        <li aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-0.5 bg-line md:left-[13.3rem]">
          <m.span style={{ scaleY: line }} className="block h-full origin-top bg-linear-to-b from-cyan via-blue to-violet" />
        </li>
        {roles.map((role, i) => (
          <li key={role.company} className="relative md:grid md:grid-cols-[12rem_1fr] md:gap-14">
            <span aria-hidden="true" className="absolute top-8 -left-8 size-3 rounded-full border-2 border-cyan bg-ink shadow-[0_0_14px_var(--color-cyan)] md:left-[13rem]" />
            <p className="mb-3 md:mb-0 md:pt-6 md:text-right">
              <span className="block font-display text-lg font-semibold">{role.start} – {role.end}</span>
              <span className="text-sm text-muted">{role.location}</span>
            </p>
            <Reveal><RoleCard role={role} startOpen={i === 0} /></Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
