export const siteUrl = 'https://yes-sir.in'
/** The therapist listing: the live site's own "Book Massage" navigation destination. */
export const bookingUrl = `${siteUrl}/home`
/** Where the live site sends "Request Callback": it asks the visitor to sign in first. */
export const loginUrl = `${siteUrl}/login`

// Phone and WhatsApp match the live site's active support record
// (prod-backend.yes-sir.in/api/v2/support-contact/active, updated 5 Nov 2026, checked 29 Nov 2026)
// and the business's WhatsApp QR code. Do NOT take them from the server HTML of yes-sir.in: it shows
// a hardcoded fallback number until that record loads.
export const phone = '+91 924 024 1690'
export const phoneLink = 'tel:+919240241690'
export const whatsappUrl = 'https://wa.me/919147212865?text=Hi'
// TODO(verify): pages show accounts@yes-sir.in; the active support record says admin@yes-sir.in.
export const email = 'accounts@yes-sir.in'
export const emailLink = `mailto:${email}`

export const appStoreUrl = 'https://apps.apple.com/in/app/yes-sir-services/id6747015283'
export const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.kvar.yes_sir&hl=en-US'
// TODO(verify): the Instagram handle matches the live site footer; confirm it belongs to Yes Sir.
export const instagramUrl = 'https://www.instagram.com/yessirservices'
export const linkedinUrl = 'https://www.linkedin.com/company/yes-sir-exclusively-for-men/'

export const cityPageUrl = (slug: string) => `${siteUrl}/male-to-male-massage-${slug}`

export interface NavLink {
  label: string
  href: string
}

/** In-page navigation: the questions a visitor has before booking. */
export const headerLinks: readonly NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

/** Pages on the main site, shown in the mobile menu and the footer. */
export const secondaryLinks: readonly NavLink[] = [
  { label: 'Book YesRoom', href: `${siteUrl}/yesroom` },
  { label: 'About us', href: `${siteUrl}/about-us` },
  { label: 'Blog', href: `${siteUrl}/blog` },
  { label: 'Apply for jobs', href: `${siteUrl}/apply-for-jobs` },
]

// Paths as the live site's own footer links them; the previous "-policy" paths returned 404.
export const legalLinks: readonly NavLink[] = [
  { label: 'Cancellation & refund policy', href: `${siteUrl}/cancellation-policy?section=7` },
  { label: 'Terms of service', href: `${siteUrl}/terms-of-service` },
  { label: 'Privacy policy', href: `${siteUrl}/privacy` },
]

export const companyLinks: readonly NavLink[] = [
  { label: 'About us', href: `${siteUrl}/about-us` },
  { label: 'How it works', href: `${siteUrl}/how-it-works` },
  { label: 'Contact us', href: `${siteUrl}/contact-us` },
  { label: 'Blog', href: `${siteUrl}/blog` },
  { label: 'Apply for jobs', href: `${siteUrl}/apply-for-jobs` },
]
