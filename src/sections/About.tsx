import { Download } from 'lucide-react'
import { Icon } from '../components/icons'
import { Reveal, Section, trackGlow } from '../components/ui'
import { about, profile } from '../config/profile'
import { href } from '../lib/router'

export function About() {
  return (
    <Section id="about" nav="about" title={about.heading}>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <figure className="glass relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_55%,rgb(36_107_253/0.55),transparent)]" />
            <img src={href(profile.photo.src)} alt={`Portrait of ${profile.name}`} width={profile.photo.width} height={profile.photo.height} loading="lazy" className="relative mx-auto max-h-[30rem] w-full object-contain object-bottom pt-6" />
            <figcaption className="relative border-t border-line bg-ink/85 px-6 py-4">
              <strong className="block font-display text-lg font-semibold">{profile.name}</strong>
              <span className="text-sm text-muted">{profile.role}, {profile.company}. {profile.location}</span>
            </figcaption>
          </figure>
        </Reveal>
        <div>
          <Reveal className="space-y-4 text-lg text-[#c3d0e4]">
            {about.intro.map((text) => <p key={text}>{text}</p>)}
          </Reveal>
          <div className="mt-8 grid gap-4">
            {about.cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div onPointerMove={trackGlow} className="glass glow flex gap-5 p-5">
                  <span className="mt-0.5 text-cyan"><Icon name={card.icon} size={24} /></span>
                  <div>
                    <h3 className="text-lg">{card.title}</h3>
                    <p className="mt-1.5 text-muted">{card.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={href(profile.resume)} download className="btn btn-primary"><Download size={18} aria-hidden="true" /> Download Resume</a>
            <p className="max-w-sm text-sm text-muted">{profile.education}</p>
          </Reveal>
        </div>
      </div>
      <Reveal className="mt-14">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {about.domains.map((domain) => (
            <div key={domain.name} className="bg-[#0b1324] p-6">
              <dt className="font-display text-lg font-semibold">{domain.name}</dt>
              <dd className="mt-1.5 text-sm text-muted">{domain.text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}
