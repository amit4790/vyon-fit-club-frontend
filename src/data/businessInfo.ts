/**
 * Central published business information for Vyon Fit Club (website + JSON-LD).
 *
 * Single source of truth for NAP, hours, maps, and contact links in code.
 * Opening hours are owner-confirmed — update here only when the business changes schedule.
 * Landing UI (Hero, Contact, FAQ, location page) must import hours from here — do not hard-code.
 */

export const BUSINESS_NAME = 'Vyon Fit Club'

export const BUSINESS_EMAIL = 'vyonfitclub@gmail.com'

export const BUSINESS_PHONE = '+91 9625 2266 53'

export const BUSINESS_PHONE_SCHEMA = '+91-9625-2266-53'

export const BUSINESS_PHONE_TEL = 'tel:+919625226653'

export const BUSINESS_EMAIL_MAILTO = `mailto:${BUSINESS_EMAIL}`

export const BUSINESS_ADDRESS_LINES = [
  'Sri Ram Complex, 2nd Floor',
  'Sushant Lok Phase 1',
  'Sector 43, Gurugram – 122009',
  'Haryana, India',
] as const

/** Street + locality fields for schema (same published address as UI). */
export const BUSINESS_STREET_ADDRESS =
  'Sri Ram Complex, 2nd Floor, Sushant Lok Phase 1, Sector 43'

export const BUSINESS_CITY = 'Gurugram'
export const BUSINESS_POSTAL_CODE = '122009'
export const BUSINESS_REGION = 'Haryana'
export const BUSINESS_COUNTRY = 'IN'

/** Published operating hours for UI and JSON-LD (not 24-hour operation; owner-confirmed). */
export const BUSINESS_HOURS_WEEKDAY = {
  opens: '06:00',
  /** Midnight end-of-day close (schema.org / JSON-LD time). */
  closes: '00:00',
} as const

export const BUSINESS_HOURS_SUNDAY = {
  opens: '11:00',
  closes: '23:00',
} as const

/** Human-readable copy for UI. */
export const BUSINESS_HOURS_DISPLAY_SHORT =
  'Mon–Sat: 6:00 AM – 12:00 AM · Sun: 11:00 AM – 11:00 PM'

export const BUSINESS_HOURS_DISPLAY_MULTILINE = [
  'Monday–Saturday: 6:00 AM – 12:00 AM',
  'Sunday: 11:00 AM – 11:00 PM',
] as const

export const BUSINESS_HOURS_FAQ_ANSWER =
  'We are open Monday to Saturday from 6:00 AM to 12:00 AM (midnight), and Sunday from 11:00 AM to 11:00 PM. The gym is not open 24 hours a day.'

/** Owner-supplied Google Maps embed and public listing (no API key). */
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14031.517009372388!2d77.06264598715822!3d28.453056100000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19847e4a67b7%3A0xce044f97b0454e26!2sVyon%20Fit%20Club!5e0!3m2!1sen!2sin!4v1795954993900!5m2!1sen!2sin'

export const GOOGLE_MAPS_LISTING_URL = 'https://maps.app.goo.gl/tbUXkmfAFWJYzJYG6'

/**
 * Directions action URL (opens Google Maps in directions mode).
 * Destination matches the owner embed place (`Vyon Fit Club`, same published address).
 * The short listing URL opens the place page only, not directions.
 */
const GOOGLE_MAPS_DIRECTIONS_DESTINATION = `${BUSINESS_NAME}, ${BUSINESS_ADDRESS_LINES.join(', ')}`

export const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(GOOGLE_MAPS_DIRECTIONS_DESTINATION)}`

export const OPENING_HOURS_JSON_LD = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: BUSINESS_HOURS_WEEKDAY.opens,
    closes: BUSINESS_HOURS_WEEKDAY.closes,
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Sunday',
    opens: BUSINESS_HOURS_SUNDAY.opens,
    closes: BUSINESS_HOURS_SUNDAY.closes,
  },
] as const