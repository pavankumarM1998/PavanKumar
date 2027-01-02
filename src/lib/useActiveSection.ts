import { useEffect, useState } from 'react'

/** The navigation item for the section in the middle of the screen. Sections name theirs with data-nav. */
export function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home')
  useEffect(() => {
    if (!enabled) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive((entry.target as HTMLElement).dataset.nav ?? 'home')
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    // Sections are added one at a time while the page starts, so new ones are picked up too.
    const observeAll = () => document.querySelectorAll('[data-nav]').forEach((el) => observer.observe(el))
    const added = new MutationObserver(observeAll)
    added.observe(document.getElementById('main')!, { childList: true })
    observeAll()
    return () => { observer.disconnect(); added.disconnect() }
  }, [enabled])
  return enabled ? active : ''
}
