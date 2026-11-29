import { bookingUrl, siteUrl } from './site'

export const services = [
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
    href: `${siteUrl}/yesroom`,
  },
  {
    title: 'Looks Makeover',
    image: '/images/looks-makeover.webp',
    alt: 'A men’s grooming and styling session',
    tags: ['Apparel Styling', 'Hair Styling', 'Beard Styling'],
    action: 'Request Callback',
    href: `${siteUrl}/contact-us`,
  },
  {
    title: 'Fitness Training',
    image: '/images/fitness-training.webp',
    alt: 'A personal trainer in a gym',
    tags: ['Personalized Training', 'Customized Diet', 'At Home Workout'],
    action: 'Request Callback',
    href: `${siteUrl}/contact-us`,
  },
  {
    title: 'Meditation Lesson',
    image: '/images/meditation.webp',
    alt: 'A meditation lesson in a calm indoor setting',
    tags: ['Mantra Meditation', 'FREE of Cost', 'Spiritual Guidance'],
    action: 'Request Callback',
    href: `${siteUrl}/contact-us`,
  },
  {
    title: 'Body Hair Removal',
    image: '/images/body-hair-removal.webp',
    alt: 'A men’s personal grooming service',
    tags: ['Trained Experts', 'Painless Hair Removal', 'Full Body Coverage'],
    action: 'Request Callback',
    href: `${siteUrl}/contact-us`,
  },
]
