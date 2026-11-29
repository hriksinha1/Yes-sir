import Hero from './sections/01-Hero'
import SocialProof from './sections/02-SocialProof'
import Problem from './sections/03-Problem'
import { PricingCoverage, Services } from './sections/04-Solution'
import HowItWorks from './sections/05-HowItWorks'
import FaqSection from './sections/06-Faq'
import FinalCta from './sections/07-FinalCta'
import SiteFooter from './sections/08-SiteFooter'
import SiteHeader from './sections/SiteHeader'
import { pageCopy } from './data/content'
import { usePageMotion } from './motion/usePageMotion'

function App() {
  usePageMotion()

  return (
    <>
      <a className="skip-link" href="#main">
        {pageCopy.skipLink}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <SocialProof />
        <Problem />
        <Services />
        <PricingCoverage />
        <HowItWorks />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
