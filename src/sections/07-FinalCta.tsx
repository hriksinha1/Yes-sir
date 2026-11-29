import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { Photo } from '../components/Photo'
import { StoreLinks } from '../components/StoreLinks'
import { claims } from '../data/claims'
import { pageCopy } from '../data/content'
import { photos } from '../data/images'
import { bookingUrl } from '../data/site'

/** One-tap booking on phones, hidden whenever another primary CTA or the footer is on screen. */
function StickyBookingBar() {
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    const targets = [...document.querySelectorAll('[data-primary-cta], .site-footer')]
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)))
      setHidden(visible.size > 0)
    })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`sticky-booking-bar${hidden ? '' : ' sticky-booking-bar--visible'}`} aria-hidden={hidden}>
      <a className="button button--gold" href={bookingUrl} tabIndex={hidden ? -1 : undefined}>
        {pageCopy.finalCta.bookingAction}
        <Icon name="arrow" />
      </a>
    </div>
  )
}

export default function FinalCta() {
  const copy = pageCopy.finalCta

  return (
    <>
      <section className="final-cta" id="book" aria-labelledby="final-cta-title">
        <div className="final-cta__media">
          <Photo photo={photos.closing} className="final-cta__image" sizes="(max-width: 820px) 100vw, 108vw" />
        </div>
        <div className="container final-cta__layout">
          <div className="final-cta__content">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 id="final-cta-title" className="section-title final-cta__title">
              {copy.title}
            </h2>
            <p className="section-lead">{copy.description}</p>
            <a className="button button--gold button--lg" href={bookingUrl} data-primary-cta>
              {copy.bookingAction}
              <Icon name="arrow" />
            </a>
            <p className="final-cta__offer">
              {copy.offerPrefix} <strong>{claims.firstBookingOffer}</strong> {copy.offerSuffix}
            </p>
            <div className="final-cta__apps">
              <p className="eyebrow eyebrow--muted">{copy.appsLabel}</p>
              <StoreLinks />
            </div>
          </div>
        </div>
      </section>
      <StickyBookingBar />
    </>
  )
}
