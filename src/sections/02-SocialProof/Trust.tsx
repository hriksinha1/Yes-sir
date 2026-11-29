import { claims } from '../../data/claims'
import { pageCopy } from '../../data/content'

export default function TrustSection() {
  const trustedMen = new Intl.NumberFormat('en-IN').format(claims.trustedMen)

  return (
    <section className="trust-section section" id="trust" aria-labelledby="trust-title">
      <div className="container trust-layout">
        <div className="trust-copy">
          <h2 id="trust-title" className="t-title-1">
            {pageCopy.trust.title}{' '}{pageCopy.trust.titleAccent}
          </h2>
          <p>{pageCopy.trust.description}</p>
          <div className="trust-number">
            <strong className="trust-number__value">
              <span className="trust-number__ghost" aria-hidden="true">
                {trustedMen}<span className="trust-number__plus">{claims.trustedMenPlus}</span>
              </span>
              <span className="trust-number__live" aria-live="off">
                {trustedMen}<span className="trust-number__plus">{claims.trustedMenPlus}</span>
              </span>
            </strong>
            <span>{pageCopy.trust.trustedLabel}</span>
          </div>
          <div className="trust-badges">
            <img
              src="/images/trust-badge-1.png"
              alt={pageCopy.trust.privacyAlt}
              width={500}
              height={500}
              loading="lazy"
            />
            <img
              src="/images/trust-badge-2.png"
              alt={pageCopy.trust.lgbtqAlt}
              width={500}
              height={500}
              loading="lazy"
            />
            <img
              src="/images/trust-badge-3.png"
              alt={pageCopy.trust.certifiedAlt}
              width={500}
              height={500}
              loading="lazy"
            />
          </div>
        </div>
        <div className="trust-gallery" aria-label={pageCopy.trust.galleryLabel}>
          <img
            className="trust-gallery__main"
            src="/images/trust-session.webp"
            alt={pageCopy.trust.mainImageAlt}
            width={1411}
            height={752}
            loading="lazy"
          />
          <img
            className="trust-gallery__top"
            src="/images/trust-session-2.webp"
            alt={pageCopy.trust.topImageAlt}
            width={669}
            height={365}
            loading="lazy"
          />
          <img
            className="trust-gallery__bottom"
            src="/images/trust-session-3.webp"
            alt={pageCopy.trust.bottomImageAlt}
            width={1672}
            height={941}
            loading="lazy"
          />
          <img
            className="trust-gallery__seal"
            src="/images/trust-badge-1.png"
            alt={pageCopy.trust.privacyAlt}
            width={500}
            height={500}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
