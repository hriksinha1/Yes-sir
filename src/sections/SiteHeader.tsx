import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BookingLink } from '../components/BookingLink'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '../components/ui/sheet'
import { useMediaQuery } from '../components/useMediaQuery'
import { pageCopy } from '../data/content'
import { marks } from '../data/images'
import { headerLinks, secondaryLinks } from '../data/site'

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

/** The id of the navigation target crossing the middle of the screen, or '' between targets. */
function useCurrentSection() {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const ids = headerLinks.map((link) => link.href.slice(1)).filter((id) => id !== 'contact')
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id),
        )
        setCurrent(ids.find((id) => visible.has(id)) ?? '')
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const target = document.getElementById(id)
      if (target) observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])

  return current
}

function MobileMenu() {
  const copy = pageCopy.header
  const [open, setOpen] = useState(false)
  const desktop = useMediaQuery('(min-width: 821px)')

  // A menu left open while the window grows past the phone and tablet range closes itself.
  if (open && desktop) setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="icon-button menu-toggle" aria-label={copy.openMenuLabel}>
        <Menu aria-hidden="true" size={18} />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">{copy.menuTitle}</SheetTitle>
        <div className="container sheet__bar">
          <img className="sheet__logo" src={marks.logo.src} width={marks.logo.width} height={marks.logo.height} alt="" />
          <SheetClose className="icon-button" aria-label={copy.closeMenuLabel}>
            <X aria-hidden="true" size={18} />
          </SheetClose>
        </div>
        <nav className="container sheet__nav" aria-label={copy.navigationLabel}>
          <ul className="sheet__primary">
            {headerLinks.map((link) => (
              <li key={link.href}>
                <SheetClose asChild>
                  <a href={link.href}>{link.label}</a>
                </SheetClose>
              </li>
            ))}
          </ul>
          <p className="eyebrow sheet__label">{copy.moreLabel}</p>
          <ul className="sheet__secondary">
            {secondaryLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>
                  {link.label}
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
          </ul>
          <BookingLink className="sheet__cta" />
        </nav>
      </SheetContent>
    </Sheet>
  )
}

export default function SiteHeader() {
  const copy = pageCopy.header
  const { scrolled, ctaVisible } = useHeaderState()
  const current = useCurrentSection()

  return (
    <header className={`site-header${scrolled ? ' site-header--solid' : ''}`}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label={copy.brandLabel}>
          <img src={marks.logo.src} width={marks.logo.width} height={marks.logo.height} alt="" />
        </a>
        <nav className="main-nav" aria-label={copy.navigationLabel}>
          {headerLinks.map((link) => (
            <a key={link.href} href={link.href} aria-current={link.href === `#${current}` ? 'location' : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <BookingLink className="header-cta" variant={ctaVisible ? 'outline' : 'gold'} size="sm" arrow={false} />
        <MobileMenu />
      </div>
      <span className="scroll-progress" aria-hidden="true" data-scroll-progress />
    </header>
  )
}
