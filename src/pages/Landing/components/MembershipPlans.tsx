/**
 * Membership Plans Section — public marketing (no prices, enquire on card).
 */

import React from 'react'
import { isGymStaff } from '../../../auth/authorization'
import { useEnquiryModal } from '../../../contexts/EnquiryModalContext'
import { AuthService } from '../../../services/auth'
import { MembershipPlanCards } from '../../../components/membership/MembershipPlanCards'

export const MembershipPlans: React.FC = () => {
  const { openEnquiry } = useEnquiryModal()
  const showEnquire = !isGymStaff(AuthService.getUserRole())

  return (
    <section id="memberships" className="landing-section bg-bg-primary">
      <div className="landing-container">
        <MembershipPlanCards
          showSectionHeader
          headingId="homepage-membership-plans-heading"
          sectionSubtitle="Compare benefits and choose the level of guidance that fits your goals. Current plan pricing is on our memberships page; enquire anytime for help choosing a tier."
          showEnquire={showEnquire}
          showViewMembership
          onEnquire={(interest) =>
            openEnquiry({
              intent: 'membership',
              planInterest: interest,
            })
          }
        />
      </div>
    </section>
  )
}