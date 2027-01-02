import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { Reveal, Section } from '../components/ui'
import { certifications } from '../config/achievements'

/** Tall enough on computers for the menu to mark it, and never taller than the screen. */
export function Certifications() {
  return (
    <Section id="certifications" nav="certifications" title="Certifications" intro="Two from Microsoft and three from Codebasics. Each card opens the issuer's page." className="lg:grid lg:min-h-[72svh] lg:content-center">
      <Reveal>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {certifications.map((cert, i) => (
            <li key={cert.code} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2 md:last:col-span-2'}>
              <a href={cert.href} target="_blank" rel="noopener noreferrer" className="glass flex h-full items-center gap-4 p-4 pr-5 transition-colors hover:border-cyan lg:p-6">
                <BadgeCheck aria-hidden="true" className={`shrink-0 ${i < 2 ? 'text-cyan' : 'text-[#a78bfa]'}`} />
                <span className="flex-1"><strong className="block leading-snug font-semibold lg:text-lg">{cert.name}</strong><span className="text-sm text-muted">{cert.issuer}, {cert.code}</span><span className="mt-2 block text-sm text-[#c3d0e4]">{cert.covers}</span></span>
                <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
