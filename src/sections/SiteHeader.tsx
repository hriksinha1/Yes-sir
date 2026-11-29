import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { pageCopy } from '../data/content'
import { marks } from '../data/images'
import { bookingUrl, headerLinks, secondaryLinks } from '../data/site'

/**
 * The header turns solid once the page scrolls. Its booking button is gold only while no other
 * primary CTA ([data-primary-cta]) is on screen, so a viewport never holds two gold buttons.
 */
function useHeaderState() {
  const [scrolled, setScrolled] = useState(false)
  const [ctaVisible, setCtaVisible] = useState(true)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 8)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })

    const visible = new Set<Element>()
    const ctaObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)))
      setCtaVisible(visible.size > 0)
    })
    document.querySelectorAll('[data-primary-cta]').forEach((cta) => ctaObserver.observe(cta))
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
      ctaObserver.disconnect()
    }
  }, [])

  return { scrolled, ctaVisible }
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrolled, ctaVisible } = useHeaderState()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    document.body.classList.add('menu-open')
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 821px)')
    const onResize = () => desktop.matches && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.body.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const headerClass = [
    'site-header',
    scrolled || menuOpen ? 'site-header--solid' : '',
    menuOpen ? 'site-header--open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label={pageCopy.header.brandLabel}>
          <img src={marks.logo.src} width={marks.logo.width} height={marks.logo.height} alt="" />
        </a>
        <nav className="main-nav" aria-label={pageCopy.header.navigationLabel}>
          {headerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          className={`button button--sm header-cta ${ctaVisible ? 'button--outline' : 'button--gold'}`}
          href={bookingUrl}
        >
          {pageCopy.header.bookingAction}
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? pageCopy.header.closeMenuLabel : pageCopy.header.openMenuLabel}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle__lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>
      <div
        ref={panelRef}
        id="mobile-navigation"
        className="mobile-menu"
        hidden={!menuOpen}
      >
        <nav className="container mobile-menu__inner" aria-label={pageCopy.header.navigationLabel}>
          <ul className="mobile-menu__primary">
            {headerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="eyebrow mobile-menu__label">{pageCopy.header.moreLabel}</p>
          <ul className="mobile-menu__secondary">
            {secondaryLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                  <Icon name="arrow-up-right" size={18} />
                </a>
              </li>
            ))}
          </ul>
          <a className="button button--gold mobile-menu__cta" href={bookingUrl} onClick={closeMenu}>
            {pageCopy.header.bookingAction}
            <Icon name="arrow" />
          </a>
        </nav>
      </div>
    </header>
  )
}
