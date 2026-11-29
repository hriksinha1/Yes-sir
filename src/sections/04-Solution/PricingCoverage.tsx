import { useState } from 'react'
import { Icon } from '../../components/Icon'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { cities } from '../../data/cities'
import { cityPageUrl } from '../../data/site'

export default function PricingCoverage() {
  const [selectedCitySlug, setSelectedCitySlug] = useState('')
  const selectedCity = cities.find((city) => city.slug === selectedCitySlug)
  const isKolkataSelected = selectedCity?.slug === 'kolkata'
  const isOtherCitySelected = Boolean(selectedCity && !isKolkataSelected)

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
          <article className={`price-card price-card--wide${isOtherCitySelected ? ' price-card--selected' : ''}`}>
            <p className="price-card__cities">{pageCopy.pricing.otherCities}</p>
            <p className="price-card__label">{pageCopy.pricing.startingFrom}</p>
            <p className="price-card__amount">{pageCopy.pricing.otherCityPrice}<span>{pageCopy.pricing.rateSuffix}</span></p>
            <p className="price-card__fine">{pageCopy.pricing.rateDetails}</p>
          </article>
          <article className={`price-card${isKolkataSelected ? ' price-card--selected' : ''}`}>
            <p className="price-card__cities">{pageCopy.pricing.kolkata}</p>
            <p className="price-card__label">{pageCopy.pricing.startingFrom}</p>
            <p className="price-card__amount">{pageCopy.pricing.kolkataPrice}<span>{pageCopy.pricing.rateSuffix}</span></p>
            <p className="price-card__fine">{pageCopy.pricing.rateDetails}</p>
          </article>
        </div>
        <div className="city-price-selector">
          <div>
            <strong>{pageCopy.pricing.locationTitle}</strong>
            <p>{pageCopy.pricing.locationDescription}</p>
          </div>
          <label className="sr-only" htmlFor="pricing-city">
            {pageCopy.pricing.citySelectLabel}
          </label>
          <select
            id="pricing-city"
            value={selectedCitySlug}
            onChange={(event) => setSelectedCitySlug(event.currentTarget.value)}
            aria-describedby="city-price-status"
          >
            <option value="">{pageCopy.pricing.citySelectPlaceholder}</option>
            {cities.map((city) => (
              <option key={city.slug} value={city.slug}>{city.name}</option>
            ))}
          </select>
          <p className="city-price-selector__message" id="city-price-status" role="status">
            {selectedCity && pageCopy.pricing.selectedRate(selectedCity.name, selectedCity.price)}
          </p>
        </div>
        <p className="price-note">{pageCopy.pricing.priceNote}</p>
        <div className="city-list">
          {cities.map((city) => (
            <a
              className={`city-link${selectedCitySlug === city.slug ? ' city-link--selected' : ''}`}
              href={cityPageUrl(city.slug)}
              key={city.slug}
            >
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
