import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'
import { watchHistory } from './lib/router'

watchHistory()

const root = document.getElementById('root')!
const app = <StrictMode><App path={location.pathname} /></StrictMode>
// The build writes the first screen into the HTML (scripts/postbuild.ts). `npm run dev` starts with an empty page.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
