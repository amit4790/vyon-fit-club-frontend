import { SITE_URL } from './site'

const GYM_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ExerciseGym',
  name: 'Vyon Fit Club',
  url: `${SITE_URL}/`,
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Sri Ram Complex, 2nd Floor, Sushant Lok Phase 1, Sector 43',
    addressLocality: 'Gurugram',
    postalCode: '122002',
    addressCountry: 'IN',
  },
  telephone: '+91-9625-2266-53',
  email: 'vyonfitclub@gmail.com',
}

export function GymJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(GYM_JSON_LD) }}
    />
  )
}