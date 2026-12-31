import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import GolfGetaway from './GolfGetaway.jsx'
import { startAnalytics } from './lib/analytics.js'

const shell = document.getElementById('seo-shell')
if (shell) {
  shell.hidden = true
  shell.setAttribute('aria-hidden', 'true')
}
const seoSkip = document.getElementById('seo-skip')
if (seoSkip) seoSkip.hidden = true

startAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GolfGetaway />
  </StrictMode>,
)
