import type { Photo } from './images'
import { bookingUrl, loginUrl, siteUrl } from './site'

export interface Service {
  slug: string
  title: string
  photo: Photo
  /** Only set where approved copy exists (data/faqs.ts and the hero). Never invented. */
  description?: string
  tags: readonly string[]
  action: string
  href: string
  /** True where the destination asks the visitor to sign in before continuing. */
  signInFirst?: boolean
}

const standard = [640, 960, 1280, 1672] as const

// All six services, their tags and button destinations were read from the client-rendered carousel on
// https://yes-sir.in on 29 Nov 2026.
export const services: readonly Service[] = [
  {
    slug: 'massage',
    title: 'Massage Therapy',
    description: 'Book verified male therapists for private massage at home.',
    photo: {
      stem: 'massage-therapy',
      width: 1672,
      height: 941,
      widths: standard,
      alt: 'A Yes Sir therapist providing a back massage in a private treatment room',
      focus: '72% 45%',
    },
    tags: ['Male-to-male', 'Verified therapists', '60–90 min delivery'],
    action: 'See profiles',
    href: bookingUrl,
  },
  {
    slug: 'yesroom',
    title: 'YesRoom',
    description:
      'A private-suite option in select cities: book a hygienic room with an available male therapist when you prefer not to host the session at home.',
    photo: {
      stem: 'yesroom',
      width: 1672,
      height: 941,
      widths: standard,
      alt: 'A private YesRoom treatment suite with a massage table and soft lighting',
      focus: '50% 55%',
    },
    tags: ['For massage', 'Male-to-male', 'A/C rooms', 'Shower facility', 'Wi-Fi', 'Packaged water'],
    action: 'Book YesRoom',
    href: `${siteUrl}/yesroom`,
  },
  {
    slug: 'looks',
    title: 'Looks Makeover',
    photo: {
      stem: 'looks-makeover',
      width: 1672,
      height: 941,
      widths: standard,
      alt: 'A man being groomed and styled by two stylists',
      focus: '50% 35%',
    },
    tags: ['Apparel styling', 'Hair styling', 'Beard styling'],
    action: 'Request a callback',
    href: loginUrl,
    signInFirst: true,
  },
  {
    slug: 'fitness',
    title: 'Fitness Training',
    photo: {
      stem: 'fitness-training',
      width: 1448,
      height: 1086,
      widths: [640, 960, 1280, 1448],
      alt: 'A Yes Sir personal trainer standing in a gym',
      focus: '50% 30%',
    },
    tags: ['Personalised training', 'Customised diet', 'At-home workout'],
    action: 'Request a callback',
    href: loginUrl,
    signInFirst: true,
  },
  {
    slug: 'meditation',
    title: 'Meditation Lesson',
    photo: {
      stem: 'meditation',
      width: 1672,
      height: 941,
      widths: standard,
      alt: 'A man meditating cross-legged in a calm, plant-filled room',
      focus: '50% 40%',
    },
    tags: ['Mantra meditation', 'Free of cost', 'Spiritual guidance'],
    action: 'Request a callback',
    href: loginUrl,
    signInFirst: true,
  },
  {
    slug: 'hair-removal',
    title: 'Body Hair Removal',
    photo: {
      stem: 'body-hair-removal',
      width: 1672,
      height: 941,
      widths: standard,
      alt: 'A Yes Sir technician giving a client a body hair removal treatment',
      focus: '55% 40%',
    },
    tags: ['Trained experts', 'Painless hair removal', 'Full body coverage'],
    action: 'Request a callback',
    href: loginUrl,
    signInFirst: true,
  },
]
