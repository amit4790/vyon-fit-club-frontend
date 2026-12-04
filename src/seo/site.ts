/** Canonical public site origin (approved production hostname). */
export const SITE_URL = 'https://www.vyonfitclub.com'

export const HOME_TITLE =
  'Vyon Fit Club | Premium Gym & Fitness Club in Gurugram'

export const HOME_DESCRIPTION =
  'VYON Fit Club is a premium gym in Sushant Lok, Gurugram offering strength training, group classes, personal training and membership plans. Enquire to get started.'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.webp`

/** Public marketing location page (indexable). */
export const LOCATION_SUSHANT_LOK_PATH = '/location/sushant-lok'

export const LOCATION_SUSHANT_LOK_CANONICAL = `${SITE_URL}${LOCATION_SUSHANT_LOK_PATH}`

export const LOCATION_SUSHANT_LOK_TITLE =
  'Gym in Sushant Lok, Gurugram (Sector 43) | Vyon Fit Club'

export const LOCATION_SUSHANT_LOK_DESCRIPTION =
  'Visit Vyon Fit Club at Sri Ram Complex, 2nd Floor, Sushant Lok Phase 1, Sector 43, Gurugram. View hours, directions on Google Maps, and enquire about memberships, group training and personal training.'

export type PublicPageHeadMeta = {
  title: string
  description: string
  canonicalUrl: string
  robots: string
  og: [string, string][]
  twitter: [string, string][]
}

export function getHomePageHeadMeta(): PublicPageHeadMeta {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonicalUrl: `${SITE_URL}/`,
    robots: 'index, follow',
    og: [
      ['og:type', 'website'],
      ['og:url', `${SITE_URL}/`],
      ['og:title', HOME_TITLE],
      ['og:description', HOME_DESCRIPTION],
      ['og:image', DEFAULT_OG_IMAGE],
      ['og:site_name', 'Vyon Fit Club'],
    ],
    twitter: [
      ['twitter:card', 'summary_large_image'],
      ['twitter:title', HOME_TITLE],
      ['twitter:description', HOME_DESCRIPTION],
      ['twitter:image', DEFAULT_OG_IMAGE],
    ],
  }
}

function getLegalPlaceholderPageHeadMeta(
  pageTitle: string,
  path: string,
): PublicPageHeadMeta {
  const title = `${pageTitle} | Vyon Fit Club`
  const description = `${pageTitle} for Vyon Fit Club, Gurugram.`
  const canonicalUrl = `${SITE_URL}${path}`

  return {
    title,
    description,
    canonicalUrl,
    robots: 'noindex, follow',
    og: [
      ['og:type', 'website'],
      ['og:url', canonicalUrl],
      ['og:title', title],
      ['og:description', description],
      ['og:image', DEFAULT_OG_IMAGE],
      ['og:site_name', 'Vyon Fit Club'],
    ],
    twitter: [
      ['twitter:card', 'summary_large_image'],
      ['twitter:title', title],
      ['twitter:description', description],
      ['twitter:image', DEFAULT_OG_IMAGE],
    ],
  }
}

export function getPrivacyPolicyHeadMeta(): PublicPageHeadMeta {
  return getLegalPlaceholderPageHeadMeta('Privacy Policy', PRIVACY_POLICY_PATH)
}

export function getTermsOfServiceHeadMeta(): PublicPageHeadMeta {
  return getLegalPlaceholderPageHeadMeta('Website Terms of Use', TERMS_OF_SERVICE_PATH)
}

export function getMembershipPolicyOutlineHeadMeta(): PublicPageHeadMeta {
  return getLegalPlaceholderPageHeadMeta(
    'Membership policy outline (draft)',
    MEMBERSHIP_POLICY_OUTLINE_PATH,
  )
}

export function getLocationSushantLokHeadMeta(): PublicPageHeadMeta {
  return {
    title: LOCATION_SUSHANT_LOK_TITLE,
    description: LOCATION_SUSHANT_LOK_DESCRIPTION,
    canonicalUrl: LOCATION_SUSHANT_LOK_CANONICAL,
    robots: 'index, follow',
    og: [
      ['og:type', 'website'],
      ['og:url', LOCATION_SUSHANT_LOK_CANONICAL],
      ['og:title', LOCATION_SUSHANT_LOK_TITLE],
      ['og:description', LOCATION_SUSHANT_LOK_DESCRIPTION],
      ['og:image', DEFAULT_OG_IMAGE],
      ['og:site_name', 'Vyon Fit Club'],
    ],
    twitter: [
      ['twitter:card', 'summary_large_image'],
      ['twitter:title', LOCATION_SUSHANT_LOK_TITLE],
      ['twitter:description', LOCATION_SUSHANT_LOK_DESCRIPTION],
      ['twitter:image', DEFAULT_OG_IMAGE],
    ],
  }
}

/** Paths that must not be indexed (auth, checkout, legal placeholders until final copy ships). */
const PRIVATE_EXACT = new Set([
  '/login',
  '/register',
  '/payment',
  '/privacy',
  '/terms',
  '/legal/membership-policy-outline',
])

export const PRIVACY_POLICY_PATH = '/privacy'
export const TERMS_OF_SERVICE_PATH = '/terms'
export const MEMBERSHIP_POLICY_OUTLINE_PATH = '/legal/membership-policy-outline'

const PRIVATE_PREFIXES = ['/admin', '/member', '/trainer', '/gym'] as const

export function isPrivateAppRoute(pathname: string): boolean {
  if (PRIVATE_EXACT.has(pathname)) {
    return true
  }
  return PRIVATE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}