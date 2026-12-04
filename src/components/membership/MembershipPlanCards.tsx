/**
 * Shared membership tier cards (no prices) for homepage and /memberships marketing page.
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { LANDING_MEMBERSHIP_PLANS, type MembershipTierInterest } from '../../data/landingMembershipPlans'
import { MEMBERSHIPS_MARKETING_PATH } from '../../seo/site'

export type MembershipPlanEnquireHandler = (interest: MembershipTierInterest, planName: string) => void

interface PlanCardProps {
  name: string
  tagline: string
  features: string[]
  highlighted?: boolean
  showEnquire: boolean
  showViewMembership: boolean
  onEnquire: () => void
}

const PlanCard: React.FC<PlanCardProps> = ({
  name,
  tagline,
  features,
  highlighted = false,
  showEnquire,
  showViewMembership,
  onEnquire,
}) => (
  <div
    className={`card flex flex-col justify-between transition-all duration-300 hover:shadow-card-hover ${
      highlighted ? 'ring-2 ring-primary md:scale-[1.02]' : ''
    }`}
  >
    <div>
      {highlighted ? (
        <div className="mb-4 inline-block px-3 py-1 bg-primary text-text-secondary rounded-full text-label">
          Most Popular
        </div>
      ) : (
        <div className="h-9" aria-hidden />
      )}

      <h3 className="card-title mb-2">{name}</h3>
      <p className="text-sm text-text-secondary mb-6">{tagline}</p>

      <ul className="space-y-3 mb-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="body text-text-secondary text-sm">• {feature}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="flex flex-col gap-3">
      {showEnquire ? (
        <button
          type="button"
          onClick={onEnquire}
          className={`w-full btn ${highlighted ? 'btn-primary' : 'btn-secondary'}`}
        >
          Enquire now
        </button>
      ) : null}
      {showViewMembership ? (
        <Link
          to={MEMBERSHIPS_MARKETING_PATH}
          className={`w-full btn text-center ${highlighted ? 'btn-secondary' : 'btn-secondary'}`}
        >
          View membership
        </Link>
      ) : null}
    </div>
  </div>
)

interface MembershipPlanCardsProps {
  showEnquire: boolean
  onEnquire: MembershipPlanEnquireHandler
  showViewMembership?: boolean
  /** Optional section heading ids for SEO/accessibility */
  headingId?: string
  showSectionHeader?: boolean
  sectionSubtitle?: string
}

export const MembershipPlanCards: React.FC<MembershipPlanCardsProps> = ({
  showEnquire,
  onEnquire,
  showViewMembership = false,
  headingId,
  showSectionHeader = false,
  sectionSubtitle,
}) => (
  <>
    {showSectionHeader ? (
      <div className="landing-header">
        <h2
          id={headingId}
          className="section-title mb-3 tracking-wider"
        >
          MEMBERSHIP PLANS
        </h2>
        {sectionSubtitle ? (
          <p className="landing-subtitle max-w-2xl mx-auto">{sectionSubtitle}</p>
        ) : null}
      </div>
    ) : null}

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
      {LANDING_MEMBERSHIP_PLANS.map((plan) => (
        <PlanCard
          key={plan.name}
          name={plan.name}
          tagline={plan.tagline}
          features={plan.features}
          highlighted={plan.highlighted}
          showEnquire={showEnquire}
          showViewMembership={showViewMembership}
          onEnquire={() => onEnquire(plan.interest, plan.name)}
        />
      ))}
    </div>
  </>
)