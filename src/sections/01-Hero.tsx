import { Icon } from '../components/Icon'
import { Photo } from '../components/Photo'
import { pageCopy } from '../data/content'
import { photos } from '../data/images'
import { bookingUrl } from '../data/site'

export default function Hero() {
  const copy = pageCopy.hero

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media">
        <Photo
          photo={photos.hero}
          className="hero__image"
          sizes="(max-width: 640px) 140vw, (max-width: 820px) 100vw, 112vw"
          priority
        />
      </div>
      <div className="container hero__layout">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            <span className="eyebrow hero__eyebrow">{copy.eyebrow}</span>
            <span className="hero__line">{copy.titleFirstLine}</span>
            <span className="hero__line hero__line--two">
              <span className="t-accent">{copy.titleAccent}</span>
              <span className="t-dim">{copy.titleRest}</span>
            </span>
          </h1>
          <p className="hero__lead">
            {copy.description} <strong>{copy.startingPrice}</strong>
          </p>
          <div className="hero__actions">
            <a className="button button--gold button--lg hero__cta" href={bookingUrl} data-primary-cta>
              {copy.bookingAction}
              <Icon name="arrow" />
            </a>
            <p className="hero__proof">{copy.proofLine}</p>
          </div>
        </div>
        <dl className="hero__facts" aria-label={copy.factsLabel}>
          {copy.facts.map((fact) => (
            <div className="hero__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>
                <span className="hero__fact-value">{fact.value}</span>
                {fact.unit && <span className="hero__fact-unit"> {fact.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
