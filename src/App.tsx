import { Pillars, PricingCoverage, Services as ServicesSection } from './sections/04-Solution'
import Hero from './sections/01-Hero'
import SocialProof from './sections/02-SocialProof'
import Problem from './sections/03-Problem'
import FaqSection from './sections/06-Faq'
import HowItWorks from './sections/05-HowItWorks'
import FinalCta from './sections/07-FinalCta'
import SiteFooter from './sections/08-SiteFooter'
import SiteHeader from './sections/SiteHeader'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <Pillars />
        <ServicesSection />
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
