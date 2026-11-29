import { useState } from 'react'
import { Icon } from '../../components/Icon'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { cities } from '../../data/cities'
import { cityPageUrl } from '../../data/site'

export default function PricingCoverage() {
  const copy = pageCopy.pricing
  const [selectedCitySlug, setSelectedCitySlug] = useState('')
  const selectedCity = cities.find((city) => city.slug === selectedCitySlug)
  const kolkataSelected = selectedCity?.slug === 'kolkata'

  return (
    <section className="pricing-section section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-intro">
          <SectionHeading id="pricing-title" className="section-heading--wide" eyebrow={copy.eyebrow} title={copy.title} accent={copy.titleAccent} />
          <div className="section-intro__aside">
            <p className="section-lead">{copy.description}</p>
          </div>
        </div>
        <div className="price-tiers">
          {copy.tiers.map((tier, index) => {
            const highlighted = selectedCity !== undefined && (index === 0) === kolkataSelected
            return (
              <article className={`price-tier${highlighted ? ' price-tier--selected' : ''}`} key={tier.price}>
                <p className="price-tier__cities">{tier.cities}</p>
                <p className="price-tier__amount">
                  <span className="price-tier__prefix">{copy.pricePrefix}</span>
                  <span className="price-tier__value">{tier.price}</span>
                  <span className="price-tier__unit">{copy.rateSuffix}</span>
                </p>
                <p className="price-tier__note">
                  {copy.gst} · {tier.note}
                </p>
              </article>
            )
          })}
          <div className="city-check">
            <label className="field-label" htmlFor="pricing-city">
              {copy.citySelectLabel}
            </label>
            <div className="select">
              <select
                id="pricing-city"
                value={selectedCitySlug}
                onChange={(event) => setSelectedCitySlug(event.currentTarget.value)}
                aria-describedby="city-price-status"
              >
                <option value="">{copy.citySelectPlaceholder}</option>
                {cities.map((city) => (
                  <option key={city.slug} value={city.slug}>
                    {city.name}
                  </option>
                ))}
              </select>
              <Icon name="chevron" size={18} />
            </div>
            <p className="city-check__status" id="city-price-status" role="status">
              {selectedCity ? copy.selectedRate(selectedCity.name, selectedCity.price) : copy.selectedPrompt}
            </p>
            <p className="city-check__note">{copy.priceNote}</p>
          </div>
        </div>
        <div className="city-directory" id="cities">
          <h3 className="city-directory__title">{copy.citiesTitle}</h3>
          <ul className="city-list">
            {cities.map((city) => (
              <li key={city.slug}>
                <a
                  className={`city-link${selectedCitySlug === city.slug ? ' city-link--selected' : ''}`}
                  href={cityPageUrl(city.slug)}
                  aria-current={selectedCitySlug === city.slug ? 'true' : undefined}
                >
                  <span className="city-link__name">{city.name}</span>
                  <span className="city-link__rate">
                    {pageCopy.cities.ratePrefix} {city.price} {pageCopy.cities.rateSuffix}
                  </span>
                  <Icon name="arrow-up-right" size={18} />
                </a>
              </li>
            ))}
          </ul>
          <p className="city-directory__note">{pageCopy.cities.disclaimer}</p>
        </div>
      </div>
    </section>
  )
}
