import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { StoreLinks } from '../components/StoreLinks'
import { pageCopy } from '../data/content'
import { bookingUrl } from '../data/site'
import ContactStrip from './ContactStrip'
import WhatsAppSection from './WhatsAppSection'

function StickyBookingBar() {
  const [heroVisible, setHeroVisible] = useState(true)
  const [bookingVisible, setBookingVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const booking = document.getElementById('book')
    if (!hero || !booking) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target.id === 'top') setHeroVisible(entry.isIntersecting)
        if (entry.target.id === 'book') setBookingVisible(entry.isIntersecting)
      })
    })

    observer.observe(hero)
    observer.observe(booking)
    return () => observer.disconnect()
  }, [])

  if (heroVisible || bookingVisible) return null

  return (
    <div className="sticky-booking-bar">
      <a className="button button--gold sticky-booking" href={bookingUrl}>
        {pageCopy.finalCta.bookingAction}
        <Icon name="arrow" />
      </a>
    </div>
  )
}

export default function FinalCta() {
  return (
    <>
      <section className="final-cta section" id="book" aria-labelledby="final-cta-title">
        <div className="container final-cta__inner">
          <h2 id="final-cta-title" className="t-title-1">{pageCopy.finalCta.title}</h2>
          <p>{pageCopy.finalCta.description}</p>
          <Button
            variant="gold"
            href={bookingUrl}
            className="final-cta__button"
          >
            {pageCopy.finalCta.bookingAction}
            <Icon name="arrow" />
          </Button>
          <StoreLinks />
          <p className="final-cta__support">{pageCopy.finalCta.humanSupport}</p>
        </div>
      </section>
      <section className="final-support section" aria-labelledby="final-support-title">
        <div className="container">
          <h2 id="final-support-title" className="t-title-2">
            {pageCopy.finalCta.alternateTitle}
          </h2>
          <WhatsAppSection />
          <ContactStrip />
        </div>
      </section>
      <StickyBookingBar />
    </>
  )
}
