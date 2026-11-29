import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { StoreLinks } from '../components/StoreLinks'
import { pageCopy } from '../data/content'
import { cities } from '../data/cities'
import { marks } from '../data/images'
import {
  cityPageUrl,
  companyLinks,
  email,
  emailLink,
  instagramUrl,
  legalLinks,
  linkedinUrl,
  phone,
  phoneLink,
  whatsappUrl,
} from '../data/site'

export default function SiteFooter() {
  const copy = pageCopy.footer

  return (
    <footer className="site-footer">
      <div className="container footer-main" data-reveal="group">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label={pageCopy.header.brandLabel}>
            <img src={marks.logo.src} width={marks.logo.width} height={marks.logo.height} alt="" loading="lazy" />
          </a>
          <p>{copy.description}</p>
          <div className="footer-apps">
            <p className="footer-title">{copy.getApp}</p>
            <StoreLinks />
          </div>
        </div>
        <nav className="footer-group" aria-label={copy.contactTitle}>
          <p className="footer-title">{copy.contactTitle}</p>
          <ul>
            <li><a href={phoneLink}>{phone}</a></li>
            <li><a href={emailLink}>{email}</a></li>
            <li><ExternalLink href={whatsappUrl}>{pageCopy.contact.whatsappValue}</ExternalLink></li>
          </ul>
          <p className="footer-title footer-title--spaced">{copy.followUs}</p>
          {/* Names in type rather than drawn marks: no approximation of either company's logo. */}
          <ul>
            <li>
              <ExternalLink href={instagramUrl}>
                {copy.instagram} <ArrowUpRight aria-hidden="true" size={16} />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={linkedinUrl}>
                {copy.linkedin} <ArrowUpRight aria-hidden="true" size={16} />
              </ExternalLink>
            </li>
          </ul>
        </nav>
        <nav className="footer-group footer-group--cities" aria-label={copy.serve}>
          <p className="footer-title">{copy.serve}</p>
          <ul>
            {cities.map((city) => (
              <li key={city.slug}>
                <a href={cityPageUrl(city.slug)} aria-label={copy.cityLink(city.name)}>
                  {city.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-group" aria-label={copy.company}>
          <p className="footer-title">{copy.company}</p>
          <ul>
            {companyLinks.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
          <p className="footer-title footer-title--spaced">{copy.legal}</p>
          <ul>
            {legalLinks.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>{copy.copyright}</p>
        <a href="#top">
          {copy.backToTop}
          <ArrowUp aria-hidden="true" size={16} />
        </a>
      </div>
    </footer>
  )
}
