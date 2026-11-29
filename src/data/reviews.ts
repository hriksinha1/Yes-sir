export interface Review {
  name: string
  source: string
  /** The "Read on ..." link the live site shows under this review. */
  sourceUrl: string
  quote: string
}

// Relative dates ("2 days ago") went stale the day they shipped, so only the source is shown.
// TODO(verify): confirm with the business that these public reviews may be quoted.
export const reviews: readonly Review[] = [
  {
    name: 'Nicholas Kumar',
    source: 'Google',
    sourceUrl: 'https://share.google/zad2cIyarTs8jxkCT',
    quote:
      'Amazing service. Well trained professionals. Etiquette and manners are upheld by the team. Its easy to book and plan and affordable as well. Therapist are skilled and ask the right questions before they begin. Will always recommend Yes Sir.',
  },
  {
    name: 'Lalit Chetan',
    source: 'Play Store',
    sourceUrl: 'https://play.google.com/store/apps/details?id=com.kvar.yes_sir',
    quote:
      'The masseuse was really professional and polite, and he knew the pressure points well. The session was relieving and satisfactory. If only, the session was cheaper to take it more often.',
  },
  {
    name: 'Govind Naidu',
    source: 'Google',
    sourceUrl: 'https://share.google/OA9010p8CISH9e6KM',
    quote:
      'The massage services provided by Yes Sir are really very good. In particular I would recommend Sachin Vishwakarma. He is very polite and professional and his massage skills are excellent! I have booked him many times and have never been disappointed.',
  },
  {
    name: 'Shagnik Bhattacharyya',
    source: 'Play Store',
    sourceUrl: 'https://play.google.com/store/apps/details?id=com.kvar.yes_sir',
    quote:
      'I have been using this app for a couple of days, all the therapists and staff are equally punctual, serious about their work, disciplined and professional. Their urge to serve customers and to give them the best service is on the way to achieve more success in future. Thank you Yes Sir. Wonderful experience.',
  },
  {
    name: 'Rahul Raja',
    source: 'Google',
    sourceUrl: 'https://share.google/LnUetas8MRE2vBDNt',
    quote:
      "Its been two very pleasant experiences. Both masseurs were very professional, clean and good at their job. Definitely will only be using 'Yes Sir' app in the future for a massage service. They deserve a 5 star rating!",
  },
  {
    name: 'Ankur Poddar',
    source: 'Play Store',
    sourceUrl: 'https://play.google.com/store/apps/details?id=com.kvar.yes_sir',
    quote:
      'Great app with easy booking, punctual therapist, clean setup, and professional service. Felt relaxed and refreshed, with noticeable relief after the session.',
  },
]
