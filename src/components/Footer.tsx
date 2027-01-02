import { profile } from '../config/profile'
import { href } from '../lib/router'
import { Link } from './Link'

export const Footer = () => (
  <footer className="border-t border-line bg-ink/70">
    <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>Projects use simulated, sample or public data unless a page says otherwise.</p>
      <Link href={href()} className="py-2 font-medium text-text hover:text-cyan">Back to top</Link>
    </div>
  </footer>
)
