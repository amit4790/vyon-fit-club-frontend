/**
 * Public social profiles — set `href` when owner confirms URLs.
 * Empty entries are hidden in the marketing footer (no placeholder icons).
 */

export type PublicSocialLink = {
  id: 'facebook' | 'instagram' | 'youtube' | 'whatsapp'
  label: string
  href: string | null
}

/** Owner: paste verified profile URLs here when ready. */
export const PUBLIC_SOCIAL_LINKS: PublicSocialLink[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/people/Vyon-Fit-Club/61592447533759/',
  },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/vyonfitclub/' },
  { id: 'youtube', label: 'YouTube', href: null },
  { id: 'whatsapp', label: 'WhatsApp', href: null },
]

export function getActivePublicSocialLinks(): PublicSocialLink[] {
  return PUBLIC_SOCIAL_LINKS.filter((link) => Boolean(link.href?.trim()))
}