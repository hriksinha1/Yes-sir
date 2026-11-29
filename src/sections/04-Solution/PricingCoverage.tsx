import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import { BookingLink } from '../../components/BookingLink'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { cities, formatRupees, rateTiers } from '../../data/cities'
import { cityPageUrl } from '../../data/site'
import { EASE_OUT, loadMotion, prefersReducedMotion } from '../../motion/page-motion'

export default function PricingCoverage() {
  const copy = pageCopy.pricing
  const [selectedCitySlug, setSelectedCitySlug] = useState('')
  const selectedCity = cities.find((city) => city.slug === selectedCitySlug)
  const cardsRef = useRef<HTMLDivElement>(null)

  // The price that now applies settles into place, so the eye finds the card that changed.
  useEffect(() => {
    if (!selectedCitySlug || prefersReducedMotion()) return
    const value = cardsRef.current?.querySelector<HTMLElement>('.rate-card--selected .rate-card__value')
    if (!value) return
    let cancelled = false
    loadMotion()
      .then(({ animate }) => {
        if (cancelled) return
        animate(value, { transform: ['translateY(10px)', 'none'], opacity: [0.25, 1] }, { duration: 0.5, ease: EASE_OUT }).then(
          () =>
            // Motion writes the last keyframe inline as it ends; hand the figure back to CSS after.
            requestAnimationFrame(() => {
              value.style.removeProperty('transform')
              value.style.removeProperty('opacity')
            }),
        )
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [selectedCitySlug])

  return (
    <section className="pricing-section section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-intro">
          <SectionHeading
            id="pricing-title"
            className="section-heading--wide"
            eyebrow={copy.eyebrow}
            title={copy.title}
          />
          <p className="section-lead section-intro__aside" data-reveal>
            {copy.description}
          </p>
        </div>
        <div className="rate-cards" id="cities" data-reveal="group" ref={cardsRef}>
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
                        <ArrowUpRight aria-hidden="true" size={16} />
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
              <span key={selectedCitySlug} className={selectedCity ? 'city-check__message city-check__message--changed' : 'city-check__message'}>
                {selectedCity
                  ? copy.selectedRate(selectedCity.name, formatRupees(selectedCity.rate))
                  : copy.selectedPrompt}
              </span>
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
