import { useMemo, useState } from 'react'
import { Link } from '../components/Link'
import { Reveal, Section } from '../components/ui'
import { skillCategories } from '../config/skills'
import { projectHref } from '../lib/router'

const all = skillCategories.flatMap((category) => category.skills.map((skill) => ({ ...skill, category })))
const byName = new Map(all.map((skill) => [skill.name, skill]))

/** Each pair of related skills once, whichever of the two names the other. */
const relations = [...new Set(all.flatMap((s) => s.related.map((r) => [s.name, r].sort().join('|'))))].map((key) => key.split('|') as [string, string])

const curve = (ax: number, ay: number, bx: number, by: number) => `M${ax} ${ay}Q${(ax + bx) / 2 + (50 - (ax + bx) / 2) * 0.22} ${(ay + by) / 2 + (50 - (ay + by) / 2) * 0.22} ${bx} ${by}`

export function Skills() {
  const [filter, setFilter] = useState('all')
  const [picked, setPicked] = useState('Power BI')
  const [hovered, setHovered] = useState<string | null>(null)
  const focus = hovered ?? picked
  const skill = byName.get(focus)!
  const related = useMemo(() => new Set(relations.filter((pair) => pair.includes(focus)).flat()), [focus])
  const shown = (id: string) => filter === 'all' || filter === id

  const choose = (id: string) => {
    setFilter(id)
    const category = skillCategories.find((c) => c.id === id)
    if (category) setPicked(category.skills[0].name)
  }

  const nodeProps = (name: string) => ({
    type: 'button' as const,
    onClick: () => setPicked(name),
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setHovered(name) },
    onPointerLeave: () => setHovered(null),
    'aria-pressed': picked === name,
  })

  return (
    <Section id="skills" nav="skills" title="My Technology Ecosystem" intro="Pick a technology to see what it connects to and where I have used it." tight className="lg:grid lg:min-h-[72svh] lg:content-center">
      <Reveal>
        <div role="group" aria-label="Filter skills by category" className="mb-4 hidden flex-wrap gap-2 xl:flex">
          {[{ id: 'all', name: 'All' }, ...skillCategories].map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => choose(id)} className={`min-h-10 rounded-xl border px-4 text-sm font-medium transition-colors ${filter === id ? 'border-blue bg-blue/25 text-text' : 'border-line text-muted hover:border-cyan hover:text-text'}`}>{name}</button>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div className="glass overflow-clip">
          {/* Wide screens: one connected network, as high as the screen has room for */}
          <div className="relative hidden h-[clamp(26rem,100svh-22rem,33rem)] xl:block">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {skillCategories.map((c) => (
                <g key={c.id} style={{ opacity: shown(c.id) ? 1 : 0.15, transition: 'opacity .3s' }}>
                  <path d={`M50 50L${c.x} ${c.y}`} stroke={c.color} strokeOpacity="0.35" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="flow-line" />
                  {c.skills.map((s) => (
                    <path key={s.name} d={`M${c.x} ${c.y}L${s.x} ${s.y}`} stroke={c.color} strokeOpacity={focus === s.name ? 0.95 : 0.3} strokeWidth={focus === s.name ? 2 : 1} vectorEffect="non-scaling-stroke" />
                  ))}
                </g>
              ))}
              {relations.filter((pair) => pair.includes(focus)).map(([from, to]) => {
                const a = byName.get(from)!
                const b = byName.get(to)!
                return <path key={from + to} d={curve(a.x, a.y, b.x, b.y)} fill="none" stroke="#00d5ff" strokeWidth="1.8" vectorEffect="non-scaling-stroke" className="flow-line" />
              })}
            </svg>
            <span className="absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-full border border-blue/60 bg-ink text-center font-display text-xs leading-tight font-semibold shadow-[0_0_50px_rgb(36_107_253/0.5)]">Data to<br />decisions</span>
            {skillCategories.map((c) => (
              <span key={c.id} style={{ left: `${c.x}%`, top: `${c.y}%`, borderColor: c.color, opacity: shown(c.id) ? 1 : 0.25 }} className="absolute w-max -translate-1/2 rounded-full border bg-panel px-3.5 py-1 font-display text-[0.95rem] font-semibold transition-opacity">{c.name}</span>
            ))}
            {all.map((s) => {
              const lit = s.name === focus || related.has(s.name)
              return (
                <button key={s.name} {...nodeProps(s.name)} style={{ left: `${s.x}%`, top: `${s.y}%`, opacity: shown(s.category.id) ? (lit ? 1 : 0.72) : lit ? 0.75 : 0.18 }} className={`absolute flex min-h-8 w-max -translate-1/2 items-center gap-2 rounded-lg border px-2.5 font-mono text-[max(0.82rem,11.5px)] transition-[opacity,border-color,background-color] duration-300 ${s.name === focus ? 'border-cyan bg-[#0d2a4a] text-white shadow-[0_0_24px_rgb(0_213_255/0.35)]' : lit ? 'border-cyan/60 bg-[#0f1d36]' : 'border-line bg-[#0b1324]'}`}>
                  <span className="size-1.5 rounded-full" style={{ background: s.category.color }} />{s.name}
                </button>
              )
            })}
          </div>
          {/* Phones, tablets and small laptops: the same skills in groups */}
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3 xl:hidden">
            {skillCategories.map((c) => (
              <div key={c.id} className="bg-[#0d1830] p-4 sm:p-5">
                <h3 className="flex items-center gap-2.5 text-base"><span className="size-2 rounded-full" style={{ background: c.color }} />{c.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.skills.map((s) => (
                    <button key={s.name} {...nodeProps(s.name)} className={`min-h-9 rounded-lg border px-3 text-sm ${s.name === focus ? 'border-cyan bg-[#0d2a4a]' : related.has(s.name) ? 'border-cyan/50' : 'border-line text-[#b7c5db]'}`}>{s.name}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* On phones this stays in view at the bottom while the groups scroll past. */}
          <div aria-live="polite" className="sticky bottom-0 grid gap-x-10 gap-y-1 border-t border-line bg-[#0a1222] px-4 py-3 text-sm sm:px-5 md:static md:grid-cols-[14rem_1fr_1fr]">
            <p><strong className="font-display text-base font-semibold md:block md:text-lg">{skill.name}</strong><span className="text-muted max-md:ml-2.5">{skill.category.name}</span></p>
            <p className="max-md:sr-only"><span className="block text-muted">Works with</span>{[...related].filter((n) => n !== skill.name).join(', ')}</p>
            {skill.usedIn.length > 0 && (
              <p><span className="text-muted max-md:mr-2 md:block">Where I have used it</span>
                {skill.usedIn.map((place, i) => (
                  <span key={place.label}>{i > 0 && ', '}{place.slug ? <Link href={projectHref(place.slug)} className="text-[#8fdcff] underline decoration-[#8fdcff]/40 underline-offset-4 hover:decoration-[#8fdcff]">{place.label}</Link> : place.label}</span>
                ))}
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
