/** Canonical public site origin (approved production hostname). */
export const SITE_URL = 'https://www.vyonfitclub.com'

export const HOME_TITLE =
  'Vyon Fit Club | Premium Gym & Fitness Club in Gurugram'

export const HOME_DESCRIPTION =
  'VYON Fit Club is a premium gym in Sushant Lok, Gurugram offering strength training, group classes, personal training and membership plans. Enquire to get started.'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.webp`

const PRIVATE_EXACT = new Set(['/login', '/register', '/payment'])

const PRIVATE_PREFIXES = ['/admin', '/member', '/trainer', '/gym'] as const

export function isPrivateAppRoute(pathname: string): boolean {
  if (PRIVATE_EXACT.has(pathname)) {
    return true
  }
  return PRIVATE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}