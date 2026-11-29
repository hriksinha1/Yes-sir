import { formatRupees, lowestRate, otherRate } from './cities'

// Each pillar answers the problem with the same index in problems.ts.
export const pillars = [
  {
    icon: 'shield-check',
    title: 'Verified male therapists',
    description:
      'Identity checks, training review and onboarding before they appear in the app.',
  },
  {
    icon: 'lock',
    title: '100% safe & private',
    description: 'Discreet bookings; therapist details are shared securely.',
  },
  {
    icon: 'receipt',
    title: 'Clear pricing',
    description: `From ${formatRupees(lowestRate)}+GST in Kolkata, ${formatRupees(otherRate)}+GST elsewhere. No hidden charges.`,
  },
  {
    icon: 'clock',
    title: '60–90 min express service',
    description: 'Pick a timeslot between 8 AM and 11 PM. We come to your doorstep.',
  },
] as const
