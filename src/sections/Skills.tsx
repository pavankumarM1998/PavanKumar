import { useState, type PointerEvent } from 'react'
import { Link } from '../components/Link'
import { Reveal, Section } from '../components/ui'
import { skillCategories } from '../config/skills'
import { projectHref } from '../lib/router'

const all = skillCategories.flatMap((category) => category.skills.map((skill) => ({ ...skill, category: category.name })))

/** The skills that go with this one, whichever of the two names the other in the config. */
const worksWith = (name: string) => all.filter((s) => s.name !== name && (s.related.includes(name) || all.some((o) => o.name === name && o.related.includes(s.name)))).map((s) => s.name)

/** Six small groups that fit on one screen. Picking a skill lights up the ones it works with. */
export function Skills() {
  const [picked, setPicked] = useState('Power BI')
  const [hovered, setHovered] = useState<string | null>(null)
  const focus = hovered ?? picked
  const skill = all.find((s) => s.name === focus)!
  const related = worksWith(focus)

  return (
    <Section id="skills" nav="skills" title="My Technology Ecosystem" intro="Pick a technology to see what it works with and where I have used it." className="lg:grid lg:min-h-[72svh] lg:content-center">
      <Reveal>
        <div className="glass overflow-clip">
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((c) => (
              <div key={c.id} className="bg-[#0d1830] p-4 sm:p-5">
                <h3 className="flex items-center gap-2.5 text-base lg:text-lg"><span className="size-2 rounded-full" style={{ background: c.color }} />{c.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.skills.map(({ name }) => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={picked === name}
                      onClick={() => setPicked(name)}
                      onPointerEnter={(e: PointerEvent) => { if (e.pointerType === 'mouse') setHovered(name) }}
                      onPointerLeave={() => setHovered(null)}
                      className={`min-h-9 rounded-lg border px-3 text-sm transition-colors ${name === focus ? 'border-cyan bg-[#0d2a4a] text-white' : related.includes(name) ? 'border-cyan/50 text-text' : 'border-line text-[#b7c5db]'}`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* On phones this stays in view at the bottom while the groups scroll past. */}
          <div aria-live="polite" className="sticky bottom-0 grid gap-x-10 gap-y-1 border-t border-line bg-[#0a1222] px-4 py-3 text-sm sm:px-5 md:static md:grid-cols-[14rem_1fr_1fr] md:py-4">
            <p><strong className="font-display text-base font-semibold md:block md:text-lg">{skill.name}</strong><span className="text-muted max-md:ml-2.5">{skill.category}</span></p>
            <p className="max-md:sr-only"><span className="block text-muted">Works with</span>{related.join(', ')}</p>
            {skill.usedIn.length > 0 && (
              <p><span className="text-muted max-md:mr-2 md:block">Used in</span>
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
