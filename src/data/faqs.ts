import { formatRupees, lowestRate, otherRate } from './cities.ts'
import { email, phone } from './site.ts'

export const faqs = [
  {
    question: 'Is the service private and safe?',
    answer:
      'Yes. Bookings are discreet, therapist details are shared securely, and sessions follow hygiene and boundary guidelines. Support is available if you need help before or after a session.',
  },
  {
    question: 'How are therapists verified?',
    answer:
      'Therapists complete identity checks, training review, and service onboarding before they appear in Yes Sir. Profiles show experience and preferences so you can choose with confidence.',
  },
  {
    question: 'What does a session cost?',
    answer:
      `Doorstep sessions start from ${formatRupees(lowestRate)}+GST per hour in Kolkata and from ${formatRupees(otherRate)}+GST per hour in other live cities. Final pricing depends on city, therapist, slot, and any add-ons.`,
  },
  {
    question: 'How does booking work?',
    answer:
      'Choose a verified therapist, pick a timeslot between 8 AM and 11 PM, confirm your address, and pay online or as prompted in the app. Most bookings take only a few minutes to complete.',
  },
  {
    question: 'What is Yes Sir?',
    answer:
      'Yes Sir is a male-to-male home massage booking service in India. Men book verified male therapists for private wellness sessions at home, in a hotel, or in a YesRoom where available.',
  },
  {
    question: 'Which cities does Yes Sir serve?',
    answer:
      'Yes Sir currently serves Kolkata, Mumbai, Delhi, Gurgaon, Noida, Bengaluru, Hyderabad, Ahmedabad, Pune, and Lucknow. Open a city page for neighbourhood coverage and local starting prices.',
  },
  {
    question: 'What is YesRoom?',
    answer:
      'YesRoom is Yes Sir’s private-suite option in select cities. You book a hygienic room with an available male therapist when you prefer not to host the session at home.',
  },
  {
    question: 'How can I contact Yes Sir support?',
    answer:
      `Call ${phone}, email ${email}, or use WhatsApp chat from the website. Support hours follow the booking window of 8 AM to 11 PM.`,
  },
]
