import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { cities, formatRupees, rateTiers } from '../../data/cities'
import { cityPageUrl } from '../../data/site'

export default function PricingCoverage() {
  const copy = pageCopy.pricing
  const [selectedCitySlug, setSelectedCitySlug] = useState('')
  const selectedCity = cities.find((city) => city.slug === selectedCitySlug)

  return (
    <section className="pricing-section section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-intro">
          <SectionHeading
            id="pricing-title"
            className="section-heading--wide"
            eyebrow={copy.eyebrow}
            title={copy.title}
            accent={copy.titleAccent}
          />
          <p className="section-lead section-intro__aside">{copy.description}</p>
        </div>
        <div className="price-tiers">
          {rateTiers.map((tier) => {
            const highlighted = selectedCity?.rate === tier.rate
            return (
              <article className={`price-tier${highlighted ? ' price-tier--selected' : ''}`} key={tier.rate}>
                <p className="price-tier__cities">{tier.cities.map((city) => city.name).join(' · ')}</p>
                <p className="price-tier__amount">
                  <span className="price-tier__prefix">{copy.pricePrefix}</span>
                  <span className="price-tier__value">{formatRupees(tier.rate)}</span>
                  <span className="price-tier__unit">{copy.rateSuffix}</span>
                </p>
                <p className="price-tier__note">
                  {copy.gst} · {copy.tierNote}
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
              <ChevronDown aria-hidden="true" size={18} />
            </div>
            <p className="city-check__status" id="city-price-status" role="status">
              {selectedCity
                ? copy.selectedRate(selectedCity.name, formatRupees(selectedCity.rate))
                : copy.selectedPrompt}
            </p>
            {selectedCity && (
              <a className="text-link city-check__link" href={cityPageUrl(selectedCity.slug)}>
                {copy.cityPageLink(selectedCity.name)}
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            )}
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
                    {pageCopy.cities.ratePrefix} {formatRupees(city.rate)} {pageCopy.cities.rateSuffix}
                  </span>
                  <ArrowUpRight aria-hidden="true" size={18} />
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
