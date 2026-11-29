import { BookingLink } from '../components/BookingLink'
import { Photo } from '../components/Photo'
import { pageCopy } from '../data/content'
import { photos } from '../data/images'
import { appStoreUrl, playStoreUrl } from '../data/site'

export default function Hero() {
  const copy = pageCopy.hero

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-parallax="exit">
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
            <BookingLink className="hero__cta" watched />
            <p className="hero__apps">
              {copy.appsPrefix}{' '}
              <a href={appStoreUrl}>{pageCopy.storeLinks.appStoreShort}</a>
              <span aria-hidden="true"> · </span>
              <a href={playStoreUrl}>{pageCopy.storeLinks.playStoreShort}</a>
            </p>
          </div>
          <p className="hero__proof">{copy.proofLine}</p>
          <dl className="hero__facts" aria-label={copy.factsLabel}>
            {copy.facts.map((fact) => (
              <div className="hero__fact" key={fact.label}>
                <dt>{fact.href ? <a href={fact.href}>{fact.label}</a> : fact.label}</dt>
                <dd>
                  <span className="hero__fact-value">{fact.value}</span>
                  {fact.unit && <span className="hero__fact-unit"> {fact.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="hero__media frame">
          <Photo
            photo={photos.hero}
            className="hero__image"
            sizes="(max-width: 820px) 100vw, 45vw"
            priority
          />
        </figure>
      </div>
    </section>
  )
}
