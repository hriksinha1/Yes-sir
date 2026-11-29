import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
import './styles/sections/header.css'
import './styles/sections/hero.css'
import './styles/sections/trust.css'
import './styles/sections/reviews.css'
import './styles/sections/problem.css'
import './styles/sections/services.css'
import './styles/sections/pricing.css'
import './styles/sections/steps.css'
import './styles/sections/faq.css'
import './styles/sections/final-cta.css'
import './styles/sections/footer.css'
import App from './App.tsx'

const root = document.getElementById('root')
if (!root) throw new Error('The #root element is missing from index.html.')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build prerenders the page into #root (scripts/prerender.mjs); hydrate it.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
