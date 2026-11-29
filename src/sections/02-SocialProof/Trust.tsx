import { ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { Photo } from '../../components/Photo'
import { SectionHeading } from '../../components/SectionHeading'
import { claims } from '../../data/claims'
import { pageCopy } from '../../data/content'
import { marks, photos } from '../../data/images'
import { recognition } from '../../data/recognition'

const badges = [marks.privacy, marks.lgbtq, marks.certified]

export default function TrustSection() {
  const copy = pageCopy.trust
  const trustedMen = new Intl.NumberFormat('en-IN').format(claims.trustedMen)
  const therapists = Number.parseInt(claims.therapistProfiles, 10)
  const therapistsSuffix = claims.therapistProfiles.replace(/^\d+/, '')

  return (
    <section className="trust-section section" id="trust" aria-labelledby="trust-title">
      <div className="container">
        <div className="press" data-reveal>
          <p className="eyebrow eyebrow--muted">{pageCopy.press.label}</p>
          <ul className="press__list">
            {recognition.map((item) => (
              <li key={item.name}>
                <ExternalLink href={item.href} className="press__link">
                  <span className="press__name">{item.name}</span>
                  <span className="press__more">
                    {pageCopy.press.readMore}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="trust-layout">
          <figure className="trust-photo frame" data-reveal="develop" data-parallax>
            <Photo photo={photos.trust} sizes="(max-width: 820px) 100vw, 98vw" />
          </figure>
          <div className="trust-copy">
            <SectionHeading
              id="trust-title"
              eyebrow={copy.eyebrow}
              title={copy.title}
              lead={copy.description}
            />
            <dl className="trust-stats" data-reveal="group">
              <div>
                <dt>{copy.trustedLabel}</dt>
                <dd className="stat stat--lead">
                  <span className="stat__count" data-count={claims.trustedMen}>
                    {trustedMen}
                  </span>
                  <span className="t-accent">{claims.trustedMenPlus}</span>
                </dd>
              </div>
              <div>
                <dt>{copy.therapistsLabel}</dt>
                <dd className="stat">
                  <span className="stat__count" data-count={therapists}>
                    {therapists}
                  </span>
                  {therapistsSuffix}
                </dd>
              </div>
            </dl>
            <ul className="trust-badges" aria-label={copy.badgesLabel} data-reveal="group">
              {badges.map((badge) => (
                <li key={badge.src}>
                  <img src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
