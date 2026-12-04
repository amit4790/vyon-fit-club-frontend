export type MembershipTierInterest = 'BASIC' | 'ADVANCE' | 'PRO'

export interface LandingMembershipPlan {
  name: string
  tagline: string
  features: string[]
  highlighted?: boolean
  /** Sent with public enquiries as plan_interest. */
  interest: MembershipTierInterest
  /** Marketing copy — who the tier may suit (benefits-based, no guarantees). */
  whoItMaySuit: string
}

export const LANDING_MEMBERSHIP_PLANS: LandingMembershipPlan[] = [
  {
    name: 'VYON BASIC',
    interest: 'BASIC',
    tagline: 'Essential access to train on your schedule.',
    whoItMaySuit:
      'Members who mainly want reliable gym access in Sushant Lok, with cardio and strength zones and a straightforward start through an onboarding session.',
    features: [
      'Gym access during standard hours',
      'Cardio and strength zones',
      '1 onboarding session',
      'Locker support',
    ],
  },
  {
    name: 'VYON ADVANCE',
    interest: 'ADVANCE',
    tagline: 'More guidance, classes, and accountability.',
    highlighted: true,
    whoItMaySuit:
      'Members who want more structure — group classes, periodic body composition tracking, and nutrition guidance on top of full gym access.',
    features: [
      'All Basic plan features +',
      'Group class access',
      'Monthly body composition tracking',
      'Nutrition guidance',
    ],
  },
  {
    name: 'VYON PRO',
    interest: 'PRO',
    tagline: 'Premium coaching and recovery-focused perks.',
    whoItMaySuit:
      'Members looking for deeper coaching support, including personal training sessions, diet planning, and recovery-focused amenities listed below.',
    features: [
      'All Advance plan features +',
      '1:1 personal training sessions',
      'Customized diet plan',
      'Green Tea / Black Coffee',
      'Passive Stretching',
      'Foot Reflexology',
    ],
  },
]
