import { useState } from 'react'
import { Icon } from '../components/Icon'
import { headerLinks, siteUrl, bookingUrl } from '../data/site'
import { pageCopy } from '../data/content'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label={pageCopy.header.brandLabel}>
          <img src="/images/yes-sir-logo.png" alt={pageCopy.header.logoAlt} />
        </a>
        <nav
          id="mobile-navigation"
          className={`main-nav${menuOpen ? ' main-nav--open' : ''}`}
          aria-label={pageCopy.header.navigationLabel}
        >
          {headerLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="nav-apply" href={`${siteUrl}/apply-for-jobs`} onClick={closeMenu}>
            {pageCopy.header.applyForJobs}
            <Icon name="chevron" size={16} />
          </a>
        </nav>
        <a className="header-account" href={bookingUrl} aria-label={pageCopy.header.accountLabel}>
          <Icon name="arrow" size={18} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? pageCopy.header.closeMenuLabel : pageCopy.header.openMenuLabel}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
