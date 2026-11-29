import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
import './styles/sections/site-header.css'
import './styles/sections/hero.css'
import './styles/sections/trust.css'
import './styles/sections/reviews.css'
import './styles/sections/steps.css'
import './styles/sections/problem.css'
import './styles/sections/pillars.css'
import './styles/sections/whatsapp.css'
import './styles/sections/pricing.css'
import './styles/sections/cities.css'
import './styles/sections/services.css'
import './styles/sections/seo-faq.css'
import './styles/sections/recognition.css'
import './styles/sections/contact.css'
import './styles/sections/final-cta.css'
import './styles/sections/footer.css'
import './styles/sections/responsive.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
