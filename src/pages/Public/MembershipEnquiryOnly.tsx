/**
 * Shown at legacy public onboarding URLs (/register, /payment).
 * Self-registration and public checkout are disabled; enquiry is the public path.
 */

import { Link, useLocation, useNavigate } from 'react-router-dom'
import { EnquiryModalProvider, useEnquiryModal } from '../../contexts/EnquiryModalContext'
import { LandingNavbar } from '../Landing/components/Navbar'
import { LandingFooter } from '../Landing/components/Footer'
import { navigateToHomeSection } from '../../utils/homeSectionNavigation'

function MembershipEnquiryOnlyContent() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { openEnquiry } = useEnquiryModal()

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <LandingNavbar />
      <main className="flex-1 pt-28 pb-16 px-4">
        <div className="landing-container max-w-lg text-center mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
            Membership through our team
          </h1>
          <p className="text-text-secondary leading-relaxed mb-8">
            Vyon Fit Club does not offer online self-registration or public checkout. Explore
            membership options on our website and send an enquiry — our staff will contact you to
            complete membership and, if needed, set up member portal access.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => openEnquiry({ intent: 'membership' })}
              className="px-6 py-3 bg-primary hover:bg-accent text-text-secondary font-semibold rounded-lg transition-colors"
            >
              Enquire about membership
            </button>
            <button
              type="button"
              onClick={() => navigateToHomeSection(navigate, pathname, '#memberships')}
              className="px-6 py-3 border border-border-light hover:border-primary rounded-lg transition-colors"
            >
              View membership plans
            </button>
          </div>
          <p className="mt-8 text-sm text-text-secondary">
            Existing member?{' '}
            <Link to="/login" className="text-primary hover:text-accent underline underline-offset-2">
              Sign in
            </Link>
            {' · '}
            <Link to="/" className="text-primary hover:text-accent underline underline-offset-2">
              Homepage
            </Link>
          </p>
        </div>
      </main>
      <LandingFooter />
    </div>
  )
}

export default function MembershipEnquiryOnly() {
  return (
    <EnquiryModalProvider>
      <MembershipEnquiryOnlyContent />
    </EnquiryModalProvider>
  )
}