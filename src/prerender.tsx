import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { App } from './App'

/** Used by the build only: the HTML of one page. */
export async function renderPage(path: string) {
  const { prelude } = await prerender(<StrictMode><App path={path} /></StrictMode>, {
    // Keeps long pages in reading order. Otherwise React hides them until its script has run.
    progressiveChunkSize: Number.MAX_SAFE_INTEGER,
  })
  return new Response(prelude).text()
}
