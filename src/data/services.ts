import type { Photo } from './images'
import { bookingUrl, siteUrl } from './site'

export interface Service {
  slug: string
  title: string
  photo: Photo
  tags: readonly string[]
  action: string
  href: string
}

const standard = [640, 960, 1280, 1672] as const

// TODO(verify): the live homepage carousel names only Massage Therapy in its rendered text; the other
// five services, their tags and the /contact-us callback route come from the previous build.
export const services: readonly Service[] = [
  {
    slug: 'massage',
    title: 'Massage Therapy',
    photo: {
      stem: 'massage-therapy',
      width: 1672,
      height: 941,
      widths: standard,
      alt: 'A Yes Sir therapist providing a back massage in a private treatment room',
      focus: '62% 45%',
    },
    tags: ['Male-to-male', 'Verified therapists', '60–90 min delivery'],
    action: 'See profiles',
    href: bookingUrl,
  },
  {
    slug: 'yesroom',
    title: 'YesRoom',
    photo: {
      stem: 'yesroom',
      width: 1672,
      height: 941,
      widths: standard,
      alt: 'A private YesRoom treatment suite with a massage table and soft lighting',
      focus: '50% 55%',
    },
    tags: ['Male-to-male', 'A/C rooms', 'Shower facility', 'Wi-Fi', 'Packaged water'],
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
    href: `${siteUrl}/contact-us`,
  },
  {
    slug: 'fitness',
    title: 'Fitness Training',
    photo: {
      stem: 'fitness-training',
      width: 1448,
      height: 1086,
      widths: [640, 960, 1280, 1448],
      alt: 'A Yes Sir personal trainer standing in a home gym',
      focus: '50% 30%',
    },
    tags: ['Personalised training', 'Customised diet', 'At-home workout'],
    action: 'Request a callback',
    href: `${siteUrl}/contact-us`,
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
    href: `${siteUrl}/contact-us`,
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
    href: `${siteUrl}/contact-us`,
  },
]
