import { useState, type ReactNode } from 'react'

const site = 'https://yes-sir.in'
const bookingUrl = `${site}/home`
const whatsappUrl = 'https://wa.me/+919147212865'
const phone = '+91 924 024 1690'
const phoneLink = '+919240241690'
const email = 'accounts@yes-sir.in'
const appStoreUrl = 'https://apps.apple.com/in/app/yes-sir-services/id6747015283'
const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.kvar.yes_sir&hl=en-US'

type IconName =
  | 'arrow'
  | 'arrow-left'
  | 'arrow-up'
  | 'chevron'
  | 'check'
  | 'clock'
  | 'close'
  | 'instagram'
  | 'linkedin'
  | 'mail'
  | 'menu'
  | 'apple'
  | 'play'
  | 'pin'
  | 'phone'

const iconShapes: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  'arrow-left': <path d="M19 12H5m6 6-6-6 6-6" />,
  'arrow-up': <path d="M12 19V5m-6 6 6-6 6 6" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <>
      <path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  apple: <path d="M16.9 12.8c0-2.2 1.8-3.3 1.9-3.4a4.1 4.1 0 0 0-3.2-1.7c-1.3-.1-2.5.8-3.2.8-.7 0-1.7-.8-2.8-.8a4.3 4.3 0 0 0-3.6 2.2c-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.5 2.1 2.5 2.1s1.3-.7 2.7-.7 1.7.7 2.7.7 1.8-1 2.4-2a9.3 9.3 0 0 0 1.1-2.2 3.8 3.8 0 0 1-1.6-3.5ZM14.8 6.2A3.8 3.8 0 0 0 15.7 3a4 4 0 0 0-2.9 1.5 3.6 3.6 0 0 0-.9 3.1 3.5 3.5 0 0 0 2.9-1.4Z" fill="currentColor" stroke="none" />,
  play: <path d="M5 3.5v17L19 12 5 3.5Z" fill="currentColor" stroke="none" />,
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M6.6 3.8 9 3.2l2 4.7-2 1.4a14.6 14.6 0 0 0 5.7 5.7l1.4-2 4.7 2-.6 2.4a3 3 0 0 1-3.1 2.3A16.9 16.9 0 0 1 4.3 7a3 3 0 0 1 2.3-3.2Z" />
  ),
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {iconShapes[name]}
    </svg>
  )
}

const cities = [
  { name: 'Kolkata', slug: 'kolkata', price: '₹999' },
  { name: 'Mumbai', slug: 'mumbai', price: '₹1,599' },
  { name: 'Delhi', slug: 'delhi', price: '₹1,599' },
  { name: 'Gurgaon', slug: 'gurgaon', price: '₹1,599' },
  { name: 'Noida', slug: 'noida', price: '₹1,599' },
  { name: 'Bengaluru', slug: 'bengaluru', price: '₹1,599' },
  { name: 'Hyderabad', slug: 'hyderabad', price: '₹1,599' },
  { name: 'Ahmedabad', slug: 'ahmedabad', price: '₹1,599' },
  { name: 'Pune', slug: 'pune', price: '₹1,599' },
  { name: 'Lucknow', slug: 'lucknow', price: '₹1,599' },
]

const reviews = [
  {
    name: 'Nicholas Kumar',
    date: '2 months ago',
    source: 'Google',
    quote:
      'Amazing service. Well trained professionals. Etiquette and manners are upheld by the team. Its easy to book and plan and affordable as well. Therapist are skilled and ask the right questions before they begin. Will always recommend Yes Sir.',
  },
  {
    name: 'Lalit Chetan',
    date: '9 days ago',
    source: 'Play Store',
    quote:
      'The masseuse was really professional and polite, and he knew the pressure points well. The session was relieving and satisfactory. If only, the session was cheaper to take it more often.',
  },
  {
    name: 'Govind Naidu',
    date: '2 days ago',
    source: 'Google',
    quote:
      'The massage services provided by Yes Sir are really very good. In particular I would recommend Sachin Vishwakarma. He is very polite and professional and his massage skills are excellent! I have booked him many times and have never been disappointed.',
  },
  {
    name: 'Shagnik Bhattacharyya',
    date: '1 month ago',
    source: 'Play Store',
    quote:
      'I have been using this app for a couple of days, all the therapists and staff are equally punctual, serious about their work, disciplined and professional. Their urge to serve customers and to give them the best service is on the way to achieve more success in future. Thank you Yes Sir. Wonderful experience.',
  },
  {
    name: 'Rahul Raja',
    date: '4 months ago',
    source: 'Google',
    quote:
      "Its been two very pleasant experiences. Both masseurs were very professional, clean and good at their job. Definitely will only be using 'Yes Sir' app in the future for a massage service. They deserve a 5 star rating!",
  },
  {
    name: 'Ankur Poddar',
    date: '12 days ago',
    source: 'Play Store',
    quote:
      'Great app with easy booking, punctual therapist, clean setup, and professional service. Felt relaxed and refreshed, with noticeable relief after the session.',
  },
]

const services = [
  {
    title: 'Massage Therapy',
    image: '/images/massage-therapy.webp',
    alt: 'A Yes Sir therapist providing a massage in a private treatment room',
    tags: ['Male-to-Male', 'Verified Therapists', '60–90 Mins Delivery'],
    action: 'See Profiles',
    href: bookingUrl,
  },
  {
    title: 'Yes Room',
    image: '/images/yesroom.webp',
    alt: 'A private Yes Room treatment suite',
    tags: ['Male-to-Male', 'A/C Rooms', 'Shower Facility', 'Wi-Fi', 'Packaged Water'],
    action: 'Book Yes Room',
    href: `${site}/yesroom`,
  },
  {
    title: 'Looks Makeover',
    image: '/images/looks-makeover.webp',
    alt: 'A men’s grooming and styling session',
    tags: ['Apparel Styling', 'Hair Styling', 'Beard Styling'],
    action: 'Request Callback',
    href: `${site}/contact-us`,
  },
  {
    title: 'Fitness Training',
    image: '/images/fitness-training.webp',
    alt: 'A personal trainer in a gym',
    tags: ['Personalized Training', 'Customized Diet', 'At Home Workout'],
    action: 'Request Callback',
    href: `${site}/contact-us`,
  },
  {
    title: 'Meditation Lesson',
    image: '/images/meditation.webp',
    alt: 'A meditation lesson in a calm indoor setting',
    tags: ['Mantra Meditation', 'FREE of Cost', 'Spiritual Guidance'],
    action: 'Request Callback',
    href: `${site}/contact-us`,
  },
  {
    title: 'Body Hair Removal',
    image: '/images/body-hair-removal.webp',
    alt: 'A men’s personal grooming service',
    tags: ['Trained Experts', 'Painless Hair Removal', 'Full Body Coverage'],
    action: 'Request Callback',
    href: `${site}/contact-us`,
  },
]

const faqs = [
  {
    question: 'What is Yes Sir?',
    answer:
      'Yes Sir is a male-to-male home massage booking service in India. Men book verified male therapists for private wellness sessions at home, in a hotel, or in a YesRoom where available.',
  },
  {
    question: 'How does booking work?',
    answer:
      'Choose a verified therapist, pick a timeslot between 8 AM and 11 PM, confirm your address, and pay online or as prompted in the app. Most bookings take only a few minutes to complete.',
  },
  {
    question: 'How are therapists verified?',
    answer:
      'Therapists complete identity checks, training review, and service onboarding before they appear in Yes Sir. Profiles show experience and preferences so you can choose with confidence.',
  },
  {
    question: 'Is the service private and safe?',
    answer:
      'Yes. Bookings are discreet, therapist details are shared securely, and sessions follow hygiene and boundary guidelines. Support is available if you need help before or after a session.',
  },
  {
    question: 'Which cities does Yes Sir serve?',
    answer:
      'Yes Sir currently serves Kolkata, Mumbai, Delhi, Gurgaon, Noida, Bengaluru, Hyderabad, Ahmedabad, Pune, and Lucknow. Open a city page for neighbourhood coverage and local starting prices.',
  },
  {
    question: 'What does a session cost?',
    answer:
      'Doorstep sessions start from ₹999+GST per hour in Kolkata and from ₹1,599+GST per hour in other live cities. Final pricing depends on city, therapist, slot, and any add-ons.',
  },
  {
    question: 'What is YesRoom?',
    answer:
      'YesRoom is Yes Sir’s private-suite option in select cities. You book a hygienic room with an available male therapist when you prefer not to host the session at home.',
  },
  {
    question: 'How can I contact Yes Sir support?',
    answer:
      'Call +91 924 024 1690, email accounts@yes-sir.in, or use WhatsApp chat from the website. Support hours follow the booking window of 8 AM to 11 PM.',
  },
]

const recognition = [
  { image: '/images/award-startup.png', alt: 'DPIIT Startup India recognition' },
  { image: '/images/award-bbc.png', alt: 'BBC coverage of Yes Sir' },
  { image: '/images/award-eiilm.png', alt: 'EIILM recognition' },
  { image: '/images/award-kvarys.png', alt: 'KVARYS International' },
  { image: '/images/award-business-standard.png', alt: 'Business Standard coverage' },
  { image: '/images/award-ani.png', alt: 'ANI News coverage' },
]

function StoreLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`store-links${compact ? ' store-links--compact' : ''}`}>
      <a className="store-link" href={appStoreUrl} aria-label="Download Yes Sir on the App Store">
        <span className="store-link__mark"><Icon name="apple" size={22} /></span>
        <span>
          <small>Download on the</small>
          <strong>App Store</strong>
        </span>
      </a>
      <a className="store-link" href={playStoreUrl} aria-label="Get Yes Sir on Google Play">
        <span className="store-link__mark store-link__mark--play"><Icon name="play" size={20} /></span>
        <span>
          <small>Get it on</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </div>
  )
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const links = [
    { label: 'About Us', href: `${site}/about-us` },
    { label: 'Book Massage', href: bookingUrl },
    { label: 'Book YesRoom', href: `${site}/yesroom` },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'Blog', href: `${site}/blog` },
  ]

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Yes Sir home">
          <img src="/images/yes-sir-logo.png" alt="Yes Sir — At Your Service" />
        </a>
        <nav id="mobile-navigation" className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="nav-apply" href={`${site}/apply-for-jobs`} onClick={closeMenu}>
            Apply for Jobs
            <Icon name="chevron" size={16} />
          </a>
        </nav>
        <a className="header-account" href={bookingUrl} aria-label="Open Yes Sir booking">
          <Icon name="arrow" size={18} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <img
        className="hero__image"
        src="/images/hero.webp"
        alt="A private massage session with a verified Yes Sir therapist"
        fetchPriority="high"
      />
      <div className="hero__shade" />
      <div className="container hero__content">
        <h1 id="hero-title">
          Elite Pampering
          <span><em>for Men,</em> by Men.</span>
        </h1>
        <p>
          Book verified male therapists for private massage at home.
          <br className="desktop-break" /> Starting from ₹999+GST.
        </p>
        <a className="button button--gold hero__cta" href={bookingUrl}>
          Book a Massage <Icon name="arrow" />
        </a>
        <StoreLinks />
        <div className="hero__coverage">
          <p>Currently serving in <strong>10 cities</strong></p>
          <div className="hero__cities" aria-label="Cities served">
            {cities.slice(0, 5).map((city) => (
              <a key={city.slug} href={`${site}/male-to-male-massage-${city.slug}`}>
                <Icon name="pin" size={16} />
                {city.name}
              </a>
            ))}
            <a href="#cities" className="hero__more-cities">+5 more</a>
          </div>
        </div>
      </div>
      <a className="hero__scroll" href="#trust" aria-label="Scroll to discover more">
        <span />
      </a>
    </section>
  )
}

function TrustSection() {
  return (
    <section className="trust-section section" id="trust" aria-labelledby="trust-title">
      <div className="container trust-layout">
        <div className="trust-copy">
          <h2 id="trust-title">A growing community of men choosing better care.</h2>
          <p>
            A private, professional way to make time for your wellbeing — delivered by verified
            male therapists, at home or in a YesRoom.
          </p>
          <div className="trust-number">
            <strong>1,50,000<span>+</span></strong>
            <span>Men have trusted Yes Sir</span>
          </div>
          <div className="trust-badges">
            <img src="/images/trust-badge-1.png" alt="100% privacy" loading="lazy" />
            <img src="/images/trust-badge-2.png" alt="LGBTQ friendly" loading="lazy" />
            <img src="/images/trust-badge-3.png" alt="Certified therapists" loading="lazy" />
          </div>
        </div>
        <div className="trust-gallery" aria-label="Yes Sir service photography">
          <img className="trust-gallery__main" src="/images/trust-session.webp" alt="A client relaxing during a Yes Sir session" loading="lazy" />
          <img className="trust-gallery__top" src="/images/trust-session-2.webp" alt="A Yes Sir therapist preparing a session" loading="lazy" />
          <img className="trust-gallery__bottom" src="/images/trust-session-3.webp" alt="A Yes Sir therapist in uniform" loading="lazy" />
          <img className="trust-gallery__seal" src="/images/trust-badge-1.png" alt="100% privacy" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function ReviewsSection() {
  const [reviewIndex, setReviewIndex] = useState(0)
  const review = reviews[reviewIndex]!
  const changeReview = (step: number) => {
    setReviewIndex((current) => (current + step + reviews.length) % reviews.length)
  }

  return (
    <section className="reviews-section section" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-heading section-heading--split">
          <h2 id="reviews-title">Real reviews from our clients</h2>
          <div className="carousel-controls">
            <button type="button" onClick={() => changeReview(-1)} aria-label="Previous review">
              <Icon name="arrow-left" />
            </button>
            <button type="button" onClick={() => changeReview(1)} aria-label="Next review">
              <Icon name="arrow" />
            </button>
          </div>
        </div>
        <article className="review" aria-live="polite">
          <div className="review__mark" aria-hidden="true">“</div>
          <blockquote>{review.quote}</blockquote>
          <div className="review__footer">
            <div className="review__person">
              <span className="review__avatar" aria-hidden="true">{review.name.charAt(0)}</span>
              <span>
                <strong>{review.name}</strong>
                <small>{review.date} · {review.source}</small>
              </span>
            </div>
          </div>
        </article>
        <div className="review-dots" aria-label="Choose a review">
          {reviews.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show review by ${item.name}`}
              aria-current={reviewIndex === index ? 'true' : undefined}
              onClick={() => setReviewIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { number: '01', title: 'Select Therapist', text: 'Choose from 300+ verified profiles.' },
    { number: '02', title: 'Schedule Timeslot', text: 'Pick a time between 8 AM and 11 PM.' },
    { number: '03', title: 'Confirm Booking', text: 'Relax. We will come to your doorstep.' },
  ]

  return (
    <section className="steps-section section" id="how-it-works" aria-labelledby="steps-title">
      <div className="container">
        <div className="steps-intro">
          <h2 id="steps-title">Book a massage<br />in <span>3 clicks.</span></h2>
          <a className="text-link" href={`${site}/how-it-works`}>
            See how it works <Icon name="arrow" size={18} />
          </a>
        </div>
        <ol className="steps-list">
          {steps.map((step) => (
            <li className="step" key={step.number}>
              <span className="step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="step__rule" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section className="benefits-section" aria-label="Service benefits">
      <div className="container benefits-list">
        <div className="benefit">
          <Icon name="clock" size={24} />
          <span><strong>60–90 min</strong><small>Express service</small></span>
        </div>
        <div className="benefit">
          <span className="benefit__check"><Icon name="check" size={22} /></span>
          <span><strong>100% safe & private</strong><small>Discreet, professional care</small></span>
        </div>
        <div className="benefit">
          <Icon name="phone" size={24} />
          <span><strong>Human support</strong><small>Real people, when you need us</small></span>
        </div>
      </div>
    </section>
  )
}

function WhatsAppSection() {
  return (
    <section className="whatsapp-section section" aria-labelledby="whatsapp-title">
      <div className="container whatsapp-panel">
        <div className="whatsapp-copy">
          <h2 id="whatsapp-title">Scan. Chat.<br /><span>Relax.</span></h2>
          <p>
            Scan this code with your phone camera to start a WhatsApp chat with Yes Sir. Ask a
            question, get support, or plan your next booking.
          </p>
          <a className="button button--outline" href={whatsappUrl} target="_blank" rel="noreferrer">
            Chat on WhatsApp <Icon name="arrow" />
          </a>
        </div>
        <a className="qr-card" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Scan or open WhatsApp chat with Yes Sir">
          <img src="/images/whatsapp-qr.jpg" alt="Scan to start a WhatsApp chat with Yes Sir" loading="lazy" />
          <span>Scan to chat</span>
        </a>
      </div>
    </section>
  )
}

function PricingSection() {
  const [locationMessage, setLocationMessage] = useState('')
  const [locating, setLocating] = useState(false)

  const checkLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage('Location is not available in this browser. Choose your city below.')
      return
    }

    setLocating(true)
    setLocationMessage('Waiting for your browser’s location permission…')
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocating(false)
        setLocationMessage('Location access is on. Choose your city below to see its starting rate.')
      },
      (error) => {
        setLocating(false)
        const messages: Record<number, string> = {
          1: 'Location permission was denied. You can still choose your city below.',
          2: 'Your location could not be detected. Choose your city below instead.',
          3: 'The location request timed out. Choose your city below instead.',
        }
        setLocationMessage(messages[error.code] ?? 'Location could not be checked. Choose your city below.')
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    )
  }

  return (
    <section className="pricing-section section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-heading section-heading--center">
          <h2 id="pricing-title">Transparent pricing</h2>
          <p>We believe in clear, upfront pricing with no hidden charges.</p>
        </div>
        <div className="pricing-cards">
          <article className="price-card price-card--wide">
            <p className="price-card__cities">Delhi NCR · Mumbai · Bengaluru · Hyderabad · Ahmedabad · Pune · Lucknow</p>
            <p className="price-card__label">Starting from</p>
            <p className="price-card__amount">₹1,599<span>/hr</span></p>
            <p className="price-card__fine">+ GST · doorstep male massage</p>
          </article>
          <article className="price-card price-card--kolkata">
            <p className="price-card__cities">Kolkata</p>
            <p className="price-card__label">Starting from</p>
            <p className="price-card__amount">₹999<span>/hr</span></p>
            <p className="price-card__fine">+ GST · doorstep male massage</p>
          </article>
        </div>
        <div className="location-check">
          <div>
            <strong>Personalise pricing</strong>
            <p>Allow location access to highlight your city rate.</p>
          </div>
          <button className="button button--outline" type="button" onClick={checkLocation} disabled={locating}>
            {locating ? 'Checking location…' : 'Check my city price'}
            {!locating && <Icon name="arrow" />}
          </button>
        </div>
        <p className="location-message" aria-live="polite">{locationMessage}</p>
        <p className="price-note">Default range shown above. Confirm your city while booking for the exact rate.</p>
      </div>
    </section>
  )
}

function CitiesSection() {
  return (
    <section className="cities-section section" id="cities" aria-labelledby="cities-title">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <h2 id="cities-title">Massage at home in your city</h2>
            <p>Check local service areas, starting prices, and booking information.</p>
          </div>
          <a className="text-link" href={bookingUrl}>
            See booking options <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="city-list">
          {cities.map((city) => (
            <a
              className="city-link"
              href={`${site}/male-to-male-massage-${city.slug}`}
              key={city.slug}
            >
              <span className="city-link__name"><Icon name="pin" size={18} />{city.name}</span>
              <span className="city-link__rate">From {city.price} + GST / hour</span>
              <Icon name="arrow" size={18} />
            </a>
          ))}
        </div>
        <p className="city-disclaimer">
          Appointments depend on your address and available therapist slots.
        </p>
      </div>
    </section>
  )
}

function ServicesSection() {
  const [serviceIndex, setServiceIndex] = useState(0)
  const service = services[serviceIndex]!
  const changeService = (step: number) => {
    setServiceIndex((current) => (current + step + services.length) % services.length)
  }

  return (
    <section className="services-section section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <h2 id="services-title">Our services</h2>
            <p>Premium, on-demand experiences designed exclusively for men.</p>
          </div>
          <div className="carousel-controls">
            <button type="button" onClick={() => changeService(-1)} aria-label="Previous service">
              <Icon name="arrow-left" />
            </button>
            <button type="button" onClick={() => changeService(1)} aria-label="Next service">
              <Icon name="arrow" />
            </button>
          </div>
        </div>
        <article className="service-stage" aria-live="polite">
          <img className="service-stage__image" src={service.image} alt={service.alt} />
          <div className="service-stage__shade" />
          <div className="service-stage__content">
            <p className="service-stage__count">{String(serviceIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</p>
            <h3>{service.title}</h3>
            <div className="service-tags">
              {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <a className="button button--gold" href={service.href}>
              {service.action} <Icon name="arrow" />
            </a>
          </div>
        </article>
        <div className="service-dots" aria-label="Choose a service">
          {services.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show ${item.title}`}
              aria-current={serviceIndex === index ? 'true' : undefined}
              onClick={() => setServiceIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function SeoSection() {
  return (
    <section className="seo-section section" aria-labelledby="seo-title">
      <div className="container prose">
        <h2 id="seo-title">Male massage at home with Yes Sir</h2>
        <p>
          Yes Sir is a male-to-male home massage booking service built for men who want
          professional wellness without visiting a crowded salon. Browse verified male therapists,
          compare profiles, and book a private session at your home or hotel across Kolkata,
          Mumbai, Delhi, Gurgaon, Noida, Bengaluru, Hyderabad, Ahmedabad, Pune, and Lucknow.
        </p>
        <p>
          Every booking emphasises verification, safety, and privacy. Therapists complete identity
          checks and service onboarding before they appear in the app. Appointment details stay
          confidential, sessions follow clear hygiene and boundary guidelines, and support is
          available if you need help before or after your visit.
        </p>
        <p>
          Doorstep sessions start from ₹999+GST per hour in Kolkata, with city-specific pricing
          shown on each location page. Prefer a private suite? Book a YesRoom in select cities when
          you do not want to host the session at home. Most appointments can be confirmed online
          between 8 AM and 11 PM.
        </p>
        <p>
          Choose a therapist near your address, pick a timeslot, confirm your booking, and relax
          while a trained professional arrives. Whether you need recovery after travel, relief from
          desk strain, or a quiet reset on a weekend, Yes Sir keeps the experience discreet and
          professional.
        </p>
      </div>
    </section>
  )
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq-section section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-heading">
          <h2 id="faq-title">Frequently asked questions</h2>
          <p>Everything you need to know before your first booking.</p>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`
            return (
              <article className={`faq-item${isOpen ? ' faq-item--open' : ''}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    {item.question}
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                </h3>
                <div className="faq-answer" id={answerId} hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function RecognitionSection() {
  return (
    <section className="recognition-section section" aria-labelledby="recognition-title">
      <div className="container">
        <h2 id="recognition-title">Awards & recognitions</h2>
        <div className="recognition-grid">
          {recognition.map((item) => (
            <figure className="recognition-item" key={item.image}>
              <img src={item.image} alt={item.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactStrip() {
  return (
    <section className="contact-strip" id="contact" aria-label="Contact Yes Sir">
      <div className="container contact-strip__inner">
        <a href={`tel:${phoneLink}`}>
          <Icon name="phone" />
          <span><small>Call us</small><strong>{phone}</strong><small>Available 8 AM – 11 PM</small></span>
          <Icon name="arrow" size={18} />
        </a>
        <a href={`mailto:${email}`}>
          <Icon name="mail" />
          <span><small>Write to us</small><strong>{email}</strong><small>We reply within 60 minutes</small></span>
          <Icon name="arrow" size={18} />
        </a>
      </div>
    </section>
  )
}

function SiteFooter() {
  const quickLinks = [
    { label: 'How It Works', href: `${site}/how-it-works` },
    { label: 'Cancellation & Refund Policy', href: `${site}/cancellation-refund-policy` },
    { label: 'Terms of Services', href: `${site}/terms-of-service` },
    { label: 'Privacy Policy', href: `${site}/privacy-policy` },
  ]

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Yes Sir home">
            <img src="/images/yes-sir-logo.png" alt="Yes Sir — At Your Service" loading="lazy" />
          </a>
          <p>Verified male therapists for private massage at home across India.</p>
          <div className="social-links">
            <span>Follow us</span>
            <a href="https://www.instagram.com/yessirservices" aria-label="Yes Sir on Instagram" target="_blank" rel="noreferrer">
              <Icon name="instagram" />
            </a>
            <a href="https://www.linkedin.com/company/yes-sir-exclusively-for-men/" aria-label="Yes Sir on LinkedIn" target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
            </a>
          </div>
          <a className="footer-chat" href={whatsappUrl} target="_blank" rel="noreferrer">
            Chat on WhatsApp <Icon name="arrow" size={17} />
          </a>
        </div>
        <div className="footer-apps">
          <h2>Get the app</h2>
          <StoreLinks compact />
          <a className="footer-offer" href={bookingUrl}>
            Get <strong>₹100 OFF</strong> on your first booking!
          </a>
          <div className="footer-badges">
            <img src="/images/trust-badge-1.png" alt="100% privacy" loading="lazy" />
            <img src="/images/trust-badge-2.png" alt="LGBTQ friendly" loading="lazy" />
            <img src="/images/trust-badge-3.png" alt="Certified therapists" loading="lazy" />
          </div>
        </div>
        <div className="footer-links">
          <h2>We serve</h2>
          {cities.map((city) => (
            <a key={city.slug} href={`${site}/male-to-male-massage-${city.slug}`}>
              Massage at home in {city.name}
            </a>
          ))}
        </div>
        <div className="footer-links footer-links--compact">
          <h2>Quick links</h2>
          {quickLinks.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
          <h2 className="footer-links__subhead">Company</h2>
          <a href={`${site}/about-us`}>About Us</a>
          <a href={`${site}/contact-us`}>Contact Us</a>
          <a href={`${site}/apply-for-jobs`}>Apply for Jobs</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 KVARYS International. All Rights Reserved.</p>
        <a href="#top">Back to top <Icon name="arrow-up" size={16} /></a>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustSection />
        <ReviewsSection />
        <HowItWorks />
        <Benefits />
        <WhatsAppSection />
        <PricingSection />
        <CitiesSection />
        <ServicesSection />
        <SeoSection />
        <FaqSection />
        <RecognitionSection />
        <ContactStrip />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
