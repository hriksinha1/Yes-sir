/**
 * Starting prices per hour, before GST, and city-page slugs. Checked against the client-rendered
 * https://yes-sir.in on 29 Nov 2026. Bengaluru's page uses the slug "bangalore"
 * (".../male-to-male-massage-bengaluru" returns 404).
 */
export interface City {
  name: string
  slug: string
  rate: number
}

export const cities: readonly City[] = [
  { name: 'Kolkata', slug: 'kolkata', rate: 999 },
  { name: 'Mumbai', slug: 'mumbai', rate: 1599 },
  { name: 'Delhi', slug: 'delhi', rate: 1599 },
  { name: 'Gurgaon', slug: 'gurgaon', rate: 1599 },
  { name: 'Noida', slug: 'noida', rate: 1599 },
  { name: 'Bengaluru', slug: 'bangalore', rate: 1599 },
  { name: 'Hyderabad', slug: 'hyderabad', rate: 1599 },
  { name: 'Ahmedabad', slug: 'ahmedabad', rate: 1599 },
  { name: 'Pune', slug: 'pune', rate: 1599 },
  { name: 'Lucknow', slug: 'lucknow', rate: 1599 },
]

/** "₹1,599": rupees with Indian digit grouping. */
export const formatRupees = (amount: number) => `₹${new Intl.NumberFormat('en-IN').format(amount)}`

export const lowestRate = Math.min(...cities.map((city) => city.rate))
const lowestRateCities = cities.filter((city) => city.rate === lowestRate)
const otherRates = [...new Set(cities.map((city) => city.rate))].filter((rate) => rate !== lowestRate)

/** One entry per distinct rate, cheapest first, with the cities that share it. */
export const rateTiers = [lowestRate, ...otherRates].map((rate) => ({
  rate,
  cities: cities.filter((city) => city.rate === rate),
}))

export const lowestRateCityNames = lowestRateCities.map((city) => city.name).join(' and ')
export const otherRate = otherRates[0] ?? lowestRate
