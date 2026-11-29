import { useState } from 'react'
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import { BookingLink } from '../../components/BookingLink'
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
        <div className="rate-cards" id="cities">
          {rateTiers.map((tier) => {
            const highlighted = selectedCity?.rate === tier.rate
            const label = tier.cities.length === 1 ? (tier.cities[0]?.name ?? '') : copy.tierCities(tier.cities.length)
            return (
              <article className={`rate-card panel${highlighted ? ' rate-card--selected' : ''}`} key={tier.rate}>
                <p className="rate-card__label">
                  <MapPin aria-hidden="true" size={16} />
                  {label}
                </p>
                <p className="rate-card__amount">
                  <span className="rate-card__prefix">{copy.pricePrefix}</span>
                  <span className="rate-card__value">{formatRupees(tier.rate)}</span>
                  <span className="rate-card__unit">{copy.rateSuffix}</span>
                </p>
                <p className="rate-card__note">
                  {copy.gst} · {copy.tierNote}
                </p>
                <p className="rate-card__list-label" aria-hidden="true">{copy.cityPagesLabel}</p>
                <ul className="rate-card__cities" aria-label={copy.citiesTitle}>
                  {tier.cities.map((city) => (
                    <li key={city.slug}>
                      <a
                        className={`city-link${selectedCitySlug === city.slug ? ' city-link--selected' : ''}`}
                        href={cityPageUrl(city.slug)}
                        aria-label={pageCopy.footer.cityLink(city.name)}
                        aria-current={selectedCitySlug === city.slug ? 'true' : undefined}
                      >
                        {city.name}
                        <ArrowUpRight aria-hidden="true" size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
          <div className="rate-card rate-card--check panel">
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
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            )}
            <div className="rate-card__footer">
              <BookingLink className="rate-card__cta" watched />
              <p className="city-check__note">{copy.priceNote}</p>
            </div>
          </div>
        </div>
        <p className="pricing-disclaimer">{pageCopy.cities.disclaimer}</p>
      </div>
    </section>
  )
}
