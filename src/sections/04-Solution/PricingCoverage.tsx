import { useState } from 'react'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { cities } from '../../data/cities'
import { cityPageUrl, bookingUrl } from '../../data/site'

function PricingSection() {
  const [locationMessage, setLocationMessage] = useState('')
  const [locating, setLocating] = useState(false)

  const checkLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage(pageCopy.pricing.locationUnavailable)
      return
    }

    setLocating(true)
    setLocationMessage(pageCopy.pricing.waitingForPermission)
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocating(false)
        setLocationMessage(pageCopy.pricing.locationAllowed)
      },
      (error) => {
        setLocating(false)
        const messages: Record<number, string> = {
          1: pageCopy.pricing.permissionDenied,
          2: pageCopy.pricing.locationUndetected,
          3: pageCopy.pricing.locationTimedOut,
        }
        setLocationMessage(messages[error.code] ?? pageCopy.pricing.locationCouldNotCheck)
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    )
  }

  return (
    <section className="pricing-section section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHeading className="section-heading--center">
          <h2 id="pricing-title" className="t-title-1">
            {pageCopy.pricing.title}{' '}<em className="t-accent">{pageCopy.pricing.titleAccent}</em>
          </h2>
          <p>{pageCopy.pricing.description}</p>
        </SectionHeading>
        <div className="pricing-cards">
          <article className="price-card price-card--wide">
            <p className="price-card__cities">{pageCopy.pricing.otherCities}</p>
            <p className="price-card__label">{pageCopy.pricing.startingFrom}</p>
            <p className="price-card__amount">{pageCopy.pricing.otherCityPrice}<span>{pageCopy.pricing.rateSuffix}</span></p>
            <p className="price-card__fine">{pageCopy.pricing.rateDetails}</p>
          </article>
          <article className="price-card price-card--kolkata">
            <p className="price-card__cities">{pageCopy.pricing.kolkata}</p>
            <p className="price-card__label">{pageCopy.pricing.startingFrom}</p>
            <p className="price-card__amount">{pageCopy.pricing.kolkataPrice}<span>{pageCopy.pricing.rateSuffix}</span></p>
            <p className="price-card__fine">{pageCopy.pricing.rateDetails}</p>
          </article>
        </div>
        <div className="location-check">
          <div>
            <strong>{pageCopy.pricing.locationTitle}</strong>
            <p>{pageCopy.pricing.locationDescription}</p>
          </div>
          <Button variant="outline" type="button" onClick={checkLocation} disabled={locating}>
            {locating ? pageCopy.pricing.checkingLocation : pageCopy.pricing.checkLocation}
            {!locating && <Icon name="arrow" />}
          </Button>
        </div>
        <p className="location-message" aria-live="polite">{locationMessage}</p>
        <p className="price-note">{pageCopy.pricing.priceNote}</p>
      </div>
    </section>
  )
}

function CitiesSection() {
  return (
    <section className="cities-section section" id="cities" aria-labelledby="cities-title">
      <div className="container">
        <SectionHeading className="section-heading--split">
          <div>
            <h2 id="cities-title" className="t-title-1">
              {pageCopy.cities.title}{' '}<em className="t-accent">{pageCopy.cities.titleAccent}</em>
            </h2>
            <p>{pageCopy.cities.description}</p>
          </div>
          <a className="text-link" href={bookingUrl}>
            {pageCopy.cities.bookingAction} <Icon name="arrow" size={18} />
          </a>
        </SectionHeading>
        <div className="city-list">
          {cities.map((city) => (
            <a className="city-link" href={cityPageUrl(city.slug)} key={city.slug}>
              <span className="city-link__name"><Icon name="pin" size={18} />{city.name}</span>
              <span className="city-link__rate">
                {pageCopy.cities.ratePrefix} {city.price} {pageCopy.cities.rateSuffix}
              </span>
              <Icon name="arrow" size={18} />
            </a>
          ))}
        </div>
        <p className="city-disclaimer">{pageCopy.cities.disclaimer}</p>
      </div>
    </section>
  )
}

export default function PricingCoverage() {
  return (
    <>
      <PricingSection />
      <CitiesSection />
    </>
  )
}
