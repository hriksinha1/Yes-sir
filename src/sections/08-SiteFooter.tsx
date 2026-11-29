import { Icon } from '../components/Icon'
import { StoreLinks } from '../components/StoreLinks'
import { claims } from '../data/claims'
import { pageCopy } from '../data/content'
import { cities } from '../data/cities'
import {
  bookingUrl,
  cityPageUrl,
  companyLinks,
  footerQuickLinks,
  instagramUrl,
  linkedinUrl,
  whatsappUrl,
} from '../data/site'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label={pageCopy.footer.logoAlt}>
            <img src="/images/yes-sir-logo.png" alt={pageCopy.footer.logoAlt} loading="lazy" />
          </a>
          <p>{pageCopy.footer.description}</p>
          <div className="social-links">
            <span>{pageCopy.footer.followUs}</span>
            <a
              href={instagramUrl}
              aria-label={pageCopy.footer.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="instagram" />
            </a>
            <a
              href={linkedinUrl}
              aria-label={pageCopy.footer.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="linkedin" />
            </a>
          </div>
          <a className="footer-chat" href={whatsappUrl} target="_blank" rel="noreferrer">
            {pageCopy.footer.whatsapp} <Icon name="arrow" size={17} />
          </a>
        </div>
        <div className="footer-apps">
          <h2 className="t-footer-title">{pageCopy.footer.getApp}</h2>
          <StoreLinks compact />
          <a className="footer-offer" href={bookingUrl}>
            {pageCopy.footer.offerPrefix} <strong>{claims.firstBookingOffer}</strong> {pageCopy.footer.offerSuffix}
          </a>
          <div className="footer-badges">
            <img src="/images/trust-badge-1.png" alt={pageCopy.trust.privacyAlt} loading="lazy" />
            <img src="/images/trust-badge-2.png" alt={pageCopy.trust.lgbtqAlt} loading="lazy" />
            <img src="/images/trust-badge-3.png" alt={pageCopy.trust.certifiedAlt} loading="lazy" />
          </div>
        </div>
        <div className="footer-links">
          <h2 className="t-footer-title">{pageCopy.footer.serve}</h2>
          {cities.map((city) => (
            <a key={city.slug} href={cityPageUrl(city.slug)}>
              {pageCopy.footer.cityLink(city.name)}
            </a>
          ))}
        </div>
        <div className="footer-links footer-links--compact">
          <h2 className="t-footer-title">{pageCopy.footer.quickLinks}</h2>
          {footerQuickLinks.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
          <h2 className="footer-links__subhead t-footer-title">{pageCopy.footer.company}</h2>
          {companyLinks.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{pageCopy.footer.copyright}</p>
        <a href="#top">{pageCopy.footer.backToTop} <Icon name="arrow-up" size={16} /></a>
      </div>
    </footer>
  )
}
