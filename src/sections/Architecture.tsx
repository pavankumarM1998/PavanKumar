import { m } from 'framer-motion'
import { useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from '../components/icons'
import { Link } from '../components/Link'
import { Reveal, Section, Tags } from '../components/ui'
import { stages } from '../config/architecture'
import { projectHref } from '../lib/router'

export function Architecture() {
  const [current, setCurrent] = useState(2)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const stage = stages[current]

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? stages.length - 1 : step ? (current + step + stages.length) % stages.length : null
    if (next === null) return
    e.preventDefault()
    setCurrent(next)
    tabs.current[next]?.focus()
  }

  return (
    <Section id="architecture" nav="projects" title="From Source to Answer" intro="The lifecycle I build, stage by stage. Every example is from Veyro, my ride analytics project.">
      <Reveal>
        <div className="glass grid overflow-hidden max-lg:sm:grid-cols-[15.5rem_1fr]">
          <div role="tablist" aria-label="Data engineering lifecycle" onKeyDown={onKeyDown} className="relative flex flex-col gap-1 p-3 max-sm:pb-0 lg:grid lg:grid-cols-7 lg:gap-0 lg:px-5 lg:pt-10 lg:pb-7">
            <svg className="absolute top-[4.6rem] left-[calc(100%/14+1.25rem)] hidden h-2 w-[calc(100%*6/7-2.1rem)] lg:block" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 4H100" stroke="#246bfd" strokeOpacity=".45" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M0 4H100" className="flow-line" stroke="#00d5ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {stages.map((s, i) => {
              const on = i === current
              const passed = i <= current
              return (
                <button
                  key={s.name}
                  ref={(el) => { tabs.current[i] = el }}
                  type="button"
                  role="tab"
                  id={`stage-tab-${i}`}
                  aria-selected={on}
                  aria-controls="stage-panel"
                  tabIndex={on ? 0 : -1}
                  title={s.purpose}
                  onClick={() => setCurrent(i)}
                  className={`group relative flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 text-left lg:flex-col lg:gap-4 lg:text-center ${on ? 'max-lg:bg-blue/20' : ''}`}
                >
                  <span className={`relative grid size-9 shrink-0 place-items-center rounded-xl border transition-all duration-300 lg:size-15 lg:rounded-2xl ${on ? 'border-cyan bg-[#0d2a4a] text-cyan shadow-[0_0_34px_rgb(0_213_255/0.45)] lg:scale-110' : passed ? 'border-blue/70 bg-[#0f1d3a] text-[#8fb6ff]' : 'border-line bg-[#0d1830] text-muted'} group-hover:border-cyan`}>
                    <Icon name={s.icon} size={22} />
                  </span>
                  <span className={`text-sm leading-snug font-medium ${on ? 'text-text' : 'text-muted group-hover:text-text'}`}>{s.name}</span>
                </button>
              )
            })}
          </div>
          <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${current}`} className="border-line bg-ink/60 max-sm:mt-3 max-sm:border-t sm:max-lg:border-l lg:min-h-72 lg:border-t">
            <m.div key={stage.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="grid gap-8 p-6 md:p-8 lg:grid-cols-[1.2fr_1fr_1.2fr] lg:gap-12">
              <div>
                <h3 className="text-2xl md:text-3xl">{stage.name}</h3>
                <p className="mt-3 text-lg text-[#c3d0e4]">{stage.purpose}</p>
              </div>
              <div>
                <h4 className="text-base">What happens</h4>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[#c3d0e4] marker:text-blue">{stage.activities.map((a) => <li key={a}>{a}</li>)}</ul>
                <Tags items={stage.tools} className="mt-5" />
              </div>
              <div className="rounded-2xl border border-blue/35 bg-blue/10 p-5">
                <h4 className="text-base">In <Link href={projectHref('veyro')} className="text-[#8fdcff] underline decoration-[#8fdcff]/40 underline-offset-4">Veyro</Link></h4>
                <p className="mt-2 text-[#c3d0e4]">{stage.example}</p>
              </div>
            </m.div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
