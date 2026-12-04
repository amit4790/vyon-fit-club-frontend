import type { MembershipTierInterest } from '../data/landingMembershipPlans'
import { LANDING_MEMBERSHIP_PLANS } from '../data/landingMembershipPlans'
import type { PublicMembershipPlanFamily } from '../types/publicMembershipPlans'

export function familyToTierInterest(family: string): MembershipTierInterest | null {
  const normalized = family.toUpperCase()
  if (normalized.includes('BASIC')) return 'BASIC'
  if (normalized.includes('ADVANCE')) return 'ADVANCE'
  if (normalized.includes('PRO')) return 'PRO'
  return null
}

export function tierInterestSortOrder(interest: MembershipTierInterest): number {
  if (interest === 'BASIC') return 1
  if (interest === 'ADVANCE') return 2
  return 3
}

/** Merge API families with static marketing tiers (Basic / Advance / Pro). */
export function mergeCatalogWithMarketingTiers(
  families: PublicMembershipPlanFamily[],
): Array<{
  interest: MembershipTierInterest
  marketing: (typeof LANDING_MEMBERSHIP_PLANS)[number]
  catalog: PublicMembershipPlanFamily
}> {
  const byInterest = new Map<MembershipTierInterest, PublicMembershipPlanFamily>()
  for (const family of families) {
    const interest = familyToTierInterest(family.family)
    if (!interest || !family.options?.length) continue
    if (!byInterest.has(interest)) {
      byInterest.set(interest, family)
    }
  }

  return LANDING_MEMBERSHIP_PLANS.map((marketing) => {
    const catalog = byInterest.get(marketing.interest)
    if (!catalog) return null
    return { interest: marketing.interest, marketing, catalog }
  }).filter((row): row is NonNullable<typeof row> => row !== null)
}

export function optionLabel(option: {
  variant: string | null
  duration_label: string
}): string {
  return option.variant?.trim() || option.duration_label
}

export function enquiryPlanInterest(
  interest: MembershipTierInterest,
  option: { variant: string | null; duration_label: string },
): string {
  const label = optionLabel(option)
  if (interest === 'PRO' && option.variant) {
    return `${interest} (${option.variant})`
  }
  if (interest !== 'PRO' && option.duration_label) {
    return `${interest} · ${label}`
  }
  return interest
}