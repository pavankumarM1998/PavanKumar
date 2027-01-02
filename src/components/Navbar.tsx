import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../config/profile'
import { href } from '../lib/router'
import { useActiveSection } from '../lib/useActiveSection'
import { GitHubIcon, LinkedInIcon } from './icons'
import { Link } from './Link'

const items = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const iconLink = 'grid size-11 place-items-center rounded-xl text-muted hover:bg-panel hover:text-cyan'

export function Navbar({ onHome }: { onHome: boolean }) {
  const spied = useActiveSection(onHome)
  const active = onHome ? spied : 'projects'
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = matchMedia('(min-width: 60rem)')
    const close = () => setOpen(false)
    addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    document.body.style.overflow = 'hidden'
    return () => {
      removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-line bg-ink/80 backdrop-blur-md">
        <div className="wrap flex h-18 items-center justify-between gap-4">
          <Link href={href()} className="flex items-center gap-2.5 font-display text-[0.95rem] font-bold tracking-[0.06em] whitespace-nowrap sm:text-lg sm:tracking-[0.1em]">
            <img src={href('favicon.svg')} alt="" width="32" height="32" />{profile.brand}
          </Link>
          <nav aria-label="Main" className="hidden nav:block">
            <ul className="flex">
              {items.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={href(id === 'home' ? '' : `#${id}`)}
                    aria-current={active === id ? 'true' : undefined}
                    className={`relative block px-4 py-2.5 text-sm font-medium transition-colors ${active === id ? 'text-text' : 'text-muted hover:text-text'}`}
                  >
                    {active === id && <m.span layoutId="nav-active" className="absolute inset-0 -z-10 rounded-xl border border-blue/50 bg-blue/15" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${iconLink} max-sm:hidden`}><LinkedInIcon /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={`${iconLink} max-sm:hidden`}><GitHubIcon /></a>
            <a href={href(profile.resume)} download className="btn btn-quiet min-h-11 sm:ml-2 px-4 py-2 text-sm"><Download size={16} aria-hidden="true" /> <span className="max-[24rem]:sr-only">Resume</span></a>
            <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className={`${iconLink} text-text nav:hidden`}>
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
      <m.div style={{ scaleX: progress }} className="h-[2px] origin-left bg-linear-to-r from-cyan via-blue to-violet" aria-hidden="true" />
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full h-[calc(100svh-4.6rem)] overflow-y-auto bg-ink nav:hidden"
          >
            <ul className="wrap py-6">
              {items.map(({ id, label }, i) => (
                <m.li key={id} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }} className="border-b border-line">
                  <Link href={href(id === 'home' ? '' : `#${id}`)} onClick={() => { document.body.style.overflow = ''; setOpen(false) }} aria-current={active === id ? 'true' : undefined} className={`block py-4 font-display text-2xl ${active === id ? 'text-cyan' : ''}`}>{label}</Link>
                </m.li>
              ))}
            </ul>
            <div className="wrap flex gap-3 pb-8">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-quiet flex-1"><LinkedInIcon size={18} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-quiet flex-1"><GitHubIcon size={18} /> GitHub</a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
