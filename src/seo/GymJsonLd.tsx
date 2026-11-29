import {
  BUSINESS_CITY,
  BUSINESS_COUNTRY,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE_SCHEMA,
  BUSINESS_POSTAL_CODE,
  BUSINESS_REGION,
  BUSINESS_STREET_ADDRESS,
  OPENING_HOURS_JSON_LD,
} from '../data/businessInfo'
import { SITE_URL } from './site'

const GYM_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ExerciseGym',
  name: BUSINESS_NAME,
  url: `${SITE_URL}/`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_STREET_ADDRESS,
    addressLocality: BUSINESS_CITY,
    addressRegion: BUSINESS_REGION,
    postalCode: BUSINESS_POSTAL_CODE,
    addressCountry: BUSINESS_COUNTRY,
  },
  telephone: BUSINESS_PHONE_SCHEMA,
  email: BUSINESS_EMAIL,
  openingHoursSpecification: OPENING_HOURS_JSON_LD,
}

export function GymJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(GYM_JSON_LD) }}
    />
  )
}