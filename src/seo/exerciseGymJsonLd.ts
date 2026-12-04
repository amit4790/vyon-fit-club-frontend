import {
  BUSINESS_CITY,
  BUSINESS_COUNTRY,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE_SCHEMA,
  BUSINESS_POSTAL_CODE,
  BUSINESS_REGION,
  BUSINESS_STREET_ADDRESS,
  GOOGLE_MAPS_LISTING_URL,
  OPENING_HOURS_JSON_LD,
} from '../data/businessInfo'
import { SITE_URL } from './site'

/** ExerciseGym JSON-LD shared by client and build-time prerender. */
export const GYM_JSON_LD = {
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
  hasMap: GOOGLE_MAPS_LISTING_URL,
  openingHoursSpecification: OPENING_HOURS_JSON_LD,
} as const