import { useSyncExternalStore } from 'react'

/** A small router for two kinds of page: the home page and /projects/<slug>/. */
const base = import.meta.env.BASE_URL
const changed = 'app:navigate'
/** Asks the home page to add all its sections now, because a link points to one of them. */
export const showAllSections = 'app:show-all'

export type Route = { page: 'home' } | { page: 'project'; slug: string } | { page: 'missing' }

export const href = (path = '') => base + path
export const projectHref = (slug: string) => href(`projects/${slug}/`)

export function parseRoute(pathname: string): Route {
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '')
  if (path === '' || path === 'index.html') return { page: 'home' }
  const match = /^projects\/([\w-]+)\/?(index\.html)?$/.exec(path)
  return match ? { page: 'project', slug: match[1] } : { page: 'missing' }
}

const subscribe = (notify: () => void) => {
  addEventListener('popstate', notify)
  addEventListener(changed, notify)
  return () => {
    removeEventListener('popstate', notify)
    removeEventListener(changed, notify)
  }
}

export const usePathname = (built = base) => useSyncExternalStore(subscribe, () => location.pathname, () => built)

let saving = 0
let page = ''
/** True from a page change until the new page is in place. Its scroll position means nothing before that. */
let arriving = false

/** Remembers the scroll position in the history entry, so Back and reload return to the same place. */
function savePlace() {
  clearTimeout(saving)
  history.replaceState({ y: scrollY }, '')
}

/** The page restores scroll positions itself, because its content is added in steps. Called once at the start. */
export function watchHistory() {
  history.scrollRestoration = 'manual'
  page = location.pathname
  addEventListener('scroll', () => {
    clearTimeout(saving)
    if (!arriving) saving = window.setTimeout(savePlace, 200)
  }, { passive: true })
  addEventListener(changed, () => { page = location.pathname })
  addEventListener('popstate', () => {
    clearTimeout(saving)
    if (location.pathname === page) restoreScroll()
    else arriving = true
    page = location.pathname
  })
}

export function navigate(to: string) {
  const url = new URL(to, location.href)
  const samePage = url.pathname === location.pathname
  if (!arriving) savePlace()
  history.pushState(null, '', url)
  if (samePage) return scrollToHash(url.hash)
  clearTimeout(saving)
  arriving = true
  dispatchEvent(new Event(changed))
}

export function scrollToHash(hash: string, instant = false) {
  const behavior = instant ? 'instant' : 'auto'
  const find = () => (hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null)
  if (hash && !find()) dispatchEvent(new Event(showAllSections))
  const target = find()
  if (target) target.scrollIntoView({ behavior })
  else scrollTo({ top: 0, behavior })
}

/** True when a visit starts below the first screen: a link to a section, or the Back button. */
export const startsLower = () => location.hash !== '' || ((history.state as { y?: number } | null)?.y ?? 0) > 0

/** Called after a page has rendered: go back to where the visitor was, to the section, or to the top. */
export function restoreScroll() {
  arriving = false
  const saved = (history.state as { y?: number } | null)?.y
  if (saved) dispatchEvent(new Event(showAllSections))
  if (typeof saved === 'number') scrollTo({ top: saved, behavior: 'instant' })
  else scrollToHash(location.hash, true)
}
