import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { faqs } from './src/data/faqs.ts'
import { cities } from './src/data/cities.ts'
import { email, instagramUrl, linkedinUrl, phone, siteUrl } from './src/data/site.ts'

/**
 * Writes JSON-LD into index.html from the same data the page renders, so the
 * structured data can never disagree with the visible FAQ or contact details.
 * No ratings or review counts are included: none are verified.
 */
function structuredData(): Plugin {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Yes Sir',
    legalName: 'KVARYS International',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/images/yes-sir-logo.png`,
    email,
    sameAs: [instagramUrl, linkedinUrl],
    areaServed: cities.map((city) => ({ '@type': 'City', name: city.name })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: phone,
      email,
      contactType: 'customer service',
      areaServed: 'IN',
      // "Available 8 AM – 11 PM" as published; no days of the week are claimed.
      hoursAvailable: { '@type': 'OpeningHoursSpecification', opens: '08:00', closes: '23:00' },
    },
  }
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
  const json = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c')

  return {
    name: 'yes-sir-structured-data',
    transformIndexHtml: {
      order: 'post',
      handler: () => [
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: json(organization), injectTo: 'head' },
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: json(faqPage), injectTo: 'head' },
      ],
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), structuredData()],
})
