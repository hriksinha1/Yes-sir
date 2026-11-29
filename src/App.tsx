import Benefits from './sections/Benefits'
import ContactStrip from './sections/ContactStrip'
import { PricingCoverage, Services as ServicesSection } from './sections/04-Solution'
import Hero from './sections/01-Hero'
import RecognitionSection from './sections/02-SocialProof/Recognition'
import SocialProof from './sections/02-SocialProof'
import FaqSection from './sections/06-Faq'
import HowItWorks from './sections/05-HowItWorks'
import SiteFooter from './sections/08-SiteFooter'
import SeoSection from './sections/SeoSection'
import SiteHeader from './sections/SiteHeader'
import WhatsAppSection from './sections/WhatsAppSection'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SocialProof />
        <HowItWorks />
        <Benefits />
        <WhatsAppSection />
        <PricingCoverage />
        <ServicesSection />
        <SeoSection />
        <FaqSection />
        <RecognitionSection />
        <ContactStrip />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
