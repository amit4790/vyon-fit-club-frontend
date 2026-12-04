/**
 * Proposed membership / facility legal document structure — NOT published policies.
 * Owner must approve actual rules before member-facing publication.
 */

export type MembershipPolicyOutlineSection = {
  id: string
  title: string
  purpose: string
  ownerTodos: string[]
}

export const MEMBERSHIP_POLICY_OUTLINE: MembershipPolicyOutlineSection[] = [
  {
    id: 'membership-agreement',
    title: 'Membership Agreement',
    purpose:
      'Master contract between the member and the gym covering services, term, termination and general obligations.',
    ownerTodos: [
      'Legal entity name and signature block (member + authorised signatory).',
      'Minimum age and guardian consent for minors, if allowed.',
      'Whether digital acceptance on website equals signed agreement or in-gym signature only.',
    ],
  },
  {
    id: 'fees-gst',
    title: 'Membership Fees and GST',
    purpose: 'How fees, taxes, invoices and payment methods are quoted and collected.',
    ownerTodos: [
      'GSTIN and billing legal name when registration is complete.',
      'Whether prices are inclusive or exclusive of GST.',
      'Accepted payment modes (UPI, card, cash, bank transfer) and due dates.',
      'Late fees or suspension rules for non-payment — if any.',
    ],
  },
  {
    id: 'validity',
    title: 'Membership Validity',
    purpose: 'Start/end dates, renewals, upgrades and what happens when a plan expires.',
    ownerTodos: [
      'Whether validity is calendar-based or visit-based for any products.',
      'Auto-renewal yes/no and notice period.',
      'Access during grace periods.',
    ],
  },
  {
    id: 'cancellation-refund',
    title: 'Cancellation and Refund Policy',
    purpose: 'Member-initiated cancellation and refund eligibility.',
    ownerTodos: [
      'Cooling-off period (if offered) — duration and conditions.',
      'Pro-rata vs no-refund rules per plan type.',
      'Processing timeline and refund channel.',
      'Do not publish until owner and counsel approve exact wording.',
    ],
  },
  {
    id: 'freeze',
    title: 'Membership Freeze Policy',
    purpose: 'Pausing membership for travel, injury or other approved reasons.',
    ownerTodos: [
      'Maximum freeze days per year.',
      'Fees during freeze.',
      'Notice required and medical proof if applicable.',
    ],
  },
  {
    id: 'transfer',
    title: 'Membership Transfer Policy',
    purpose: 'Whether memberships can be transferred to another person.',
    ownerTodos: [
      'Current marketing FAQ states non-transferable — confirm if exceptions exist.',
      'Transfer fee and approval process if ever allowed.',
    ],
  },
  {
    id: 'personal-training',
    title: 'Personal Training Terms',
    purpose: 'PT sessions, assessments, cancellations and trainer changes.',
    ownerTodos: [
      'Session packs vs recurring billing.',
      'Cancellation/no-show charges.',
      'Free assessment offer terms on website vs in contract.',
    ],
  },
  {
    id: 'gym-rules',
    title: 'Gym Rules and Code of Conduct',
    purpose: 'Facility etiquette, equipment use, dress, guests, photography and disciplinary action.',
    ownerTodos: [
      'Guest pass rules and liability.',
      'Grounds for immediate suspension.',
      'Locker and personal property policy.',
    ],
  },
  {
    id: 'health-declaration',
    title: 'Health Declaration and Exercise Risk Acknowledgement',
    purpose: 'Member confirms health information and accepts exercise-related risks.',
    ownerTodos: [
      'Align with medical questionnaire fields used in body assessment flows.',
      'Doctor clearance requirements for specific conditions.',
      'Whether minors require parent/guardian signature.',
    ],
  },
]