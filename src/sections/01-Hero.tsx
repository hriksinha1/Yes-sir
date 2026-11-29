import { Icon } from '../components/Icon'
import { StoreLinks } from '../components/StoreLinks'
import { pageCopy } from '../data/content'
import { cities } from '../data/cities'
import { bookingUrl, cityPageUrl } from '../data/site'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <img
        className="hero__image"
        src="/images/hero.webp"
        alt={pageCopy.hero.imageAlt}
        fetchPriority="high"
      />
      <div className="hero__shade" />
      <div className="container hero__content">
        <h1 id="hero-title" className="t-display-1">
          {pageCopy.hero.titleFirstLine}
          <span className="hero__line-two t-hero-line2">
            <em className="t-accent">{pageCopy.hero.titleAccent}</em>
            <span className="t-dim">{pageCopy.hero.titleRest}</span>
          </span>
        </h1>
        <p>
          {pageCopy.hero.description}
          <br className="desktop-break" /> {pageCopy.hero.startingPrice}
        </p>
        <a className="button button--gold hero__cta" href={bookingUrl}>
          {pageCopy.hero.bookingAction} <Icon name="arrow" />
        </a>
        <ul className="hero__proof" aria-label={pageCopy.hero.proofLabel}>
          {pageCopy.hero.proofChips.map((proof) => (
            <li key={proof}>
              <Icon name="check" size={16} />
              {proof}
            </li>
          ))}
        </ul>
        <StoreLinks />
        <div className="hero__coverage">
          <p>{pageCopy.hero.currentlyServing}{' '}<strong>{pageCopy.hero.storeCityCount}</strong></p>
          <div className="hero__cities" aria-label={pageCopy.hero.citiesLabel}>
            {cities.slice(0, 5).map((city) => (
              <a key={city.slug} href={cityPageUrl(city.slug)}>
                <Icon name="pin" size={16} />
                {city.name}
              </a>
            ))}
            <a href="#cities" className="hero__more-cities">{pageCopy.hero.moreCities}</a>
          </div>
        </div>
      </div>
      <a className="hero__scroll" href="#recognition" aria-label={pageCopy.hero.scrollLabel}>
        <span />
      </a>
    </section>
  )
}
