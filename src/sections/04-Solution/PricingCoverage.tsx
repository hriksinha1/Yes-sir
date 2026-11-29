import { useState } from 'react'
import { Icon } from '../../components/Icon'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { cities } from '../../data/cities'
import { cityPageUrl } from '../../data/site'

export default function PricingCoverage() {
  const [selectedCitySlug, setSelectedCitySlug] = useState('')
  const selectedCity = cities.find((city) => city.slug === selectedCitySlug)

  return (
    <section className="pricing-section section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHeading className="section-heading--center">
          <h2 id="pricing-title" className="t-title-1">
            {pageCopy.pricing.title}{' '}{pageCopy.pricing.titleAccent}
          </h2>
          <p>{pageCopy.pricing.description}</p>
        </SectionHeading>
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
        <div className="city-ledger">
          <ul className="city-list" id="cities">
            {cities.map((city) => (
              <li key={city.slug}>
                <a
                  className={`city-link${selectedCitySlug === city.slug ? ' city-link--selected' : ''}`}
                  href={cityPageUrl(city.slug)}
                >
                  <span className="city-link__name"><Icon name="pin" size={18} />{city.name}</span>
                  <span className="city-link__rate">
                    {pageCopy.cities.ratePrefix} {city.price} {pageCopy.cities.rateSuffix}
                  </span>
                  <Icon name="arrow" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="price-note">{pageCopy.pricing.priceNote}</p>
        <p className="city-disclaimer">{pageCopy.cities.disclaimer}</p>
      </div>
    </section>
  )
}
