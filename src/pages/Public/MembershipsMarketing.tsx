/**
 * Public, indexable gym membership marketing page (enquiry-only).
 */

import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, MapPin, Phone, Mail } from 'lucide-react'
import { EnquiryModalProvider, useEnquiryModal } from '../../contexts/EnquiryModalContext'
import { MembershipPricedPlanSection } from '../../components/membership/MembershipPricedPlanSection'
import { LANDING_MEMBERSHIP_PLANS } from '../../data/landingMembershipPlans'
import {
  MEMBERSHIP_ENQUIRY_STEPS,
  MEMBERSHIPS_PAGE_FAQS,
} from '../../data/membershipsMarketingCopy'
import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  BUSINESS_HOURS_DISPLAY_MULTILINE,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
} from '../../data/businessInfo'
import { LOCATION_SUSHANT_LOK_PATH } from '../../seo/site'
import { isGymStaff } from '../../auth/authorization'
import { AuthService } from '../../services/auth'
import { LandingNavbar } from '../Landing/components/Navbar'
import { LandingFooter } from '../Landing/components/Footer'

function MembershipFaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="bg-[#161618] border border-neutral-800/80 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full py-4 px-5 flex items-center justify-between text-left hover:text-[#8B1E3F] transition-colors gap-3"
      >
        <span className="font-semibold text-sm sm:text-base text-neutral-100">{question}</span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-neutral-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-[#8B1E3F]' : ''
          }`}
        />
      </button>
      {isOpen ? (
        <div className="px-5 pb-4 pt-1 text-sm text-neutral-400 leading-relaxed border-t border-neutral-800/50">
          {answer}
        </div>
      ) : null}
    </div>
  )
}

function MembershipsMarketingContent() {
  const { openEnquiry } = useEnquiryModal()
  const showEnquire = !isGymStaff(AuthService.getUserRole())
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const openMembershipEnquiry = (planInterest?: string) => {
    openEnquiry({
      intent: 'membership',
      planInterest: planInterest && planInterest !== 'membership' ? planInterest : undefined,
    })
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <LandingNavbar />

      <main className="flex-1 pt-24">
        <section className="landing-section bg-bg-primary">
          <div className="landing-container max-w-4xl text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Memberships
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-tight mb-5">
              Gym membership plans in Sushant Lok, Gurugram
            </h1>
            <p className="text-text-secondary leading-relaxed mb-4">
              {BUSINESS_NAME} offers tiered memberships for training in Sector 43 — from essential gym
              access through Advance and Pro levels with more guidance, classes, coaching, and
              recovery-focused perks. This page compares what each tier includes so you can choose
              where to start a conversation with our team.
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              Membership is completed with staff at the club: there is no online checkout, payment, or
              self-registration on this website. When you are ready, send an enquiry and we will contact
              you with current options.
            </p>
            {showEnquire ? (
              <button
                type="button"
                onClick={() => openMembershipEnquiry()}
                className="px-8 py-3 bg-primary hover:bg-accent text-text-secondary font-semibold rounded-lg transition-colors"
              >
                Enquire about membership
              </button>
            ) : null}
          </div>
        </section>

        <section
          id="memberships"
          className="landing-section bg-bg-secondary"
          aria-labelledby="membership-plans-heading"
        >
          <div className="landing-container">
            <MembershipPricedPlanSection
              headingId="membership-plans-heading"
              sectionSubtitle="Membership prices are listed before GST. Applicable GST is shown separately. Select a duration to compare plans — our team confirms details when you enquire."
              showEnquire={showEnquire}
              onEnquire={(planInterest) => openMembershipEnquiry(planInterest)}
            />
          </div>
        </section>

        <section className="landing-section bg-bg-primary" aria-labelledby="who-each-tier-heading">
          <div className="landing-container max-w-4xl">
            <div className="landing-header">
              <h2 id="who-each-tier-heading" className="section-title mb-3 tracking-wider">
                WHO EACH TIER MAY SUIT
              </h2>
              <p className="landing-subtitle">
                These are general guides based on plan inclusions — our team can help you pick a tier
                when you enquire.
              </p>
            </div>
            <ul className="space-y-6 mt-8">
              {LANDING_MEMBERSHIP_PLANS.map((plan) => (
                <li
                  key={plan.name}
                  className="p-5 rounded-xl border border-border-light bg-bg-card"
                >
                  <h3 className="font-bold text-lg text-text-primary mb-2">{plan.name}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{plan.whoItMaySuit}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="landing-section bg-bg-secondary" aria-labelledby="how-enquiry-heading">
          <div className="landing-container max-w-3xl">
            <div className="landing-header">
              <h2 id="how-enquiry-heading" className="section-title mb-3 tracking-wider">
                HOW MEMBERSHIP ENQUIRIES WORK
              </h2>
            </div>
            <ol className="space-y-6 mt-6">
              {MEMBERSHIP_ENQUIRY_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    className="flex-shrink-0 w-9 h-9 rounded-full bg-primary text-text-secondary font-bold flex items-center justify-center text-sm"
                    aria-hidden
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">{step.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="landing-section bg-[#161618]" aria-labelledby="membership-faq-heading">
          <div className="landing-container max-w-3xl">
            <div className="landing-header">
              <h2 id="membership-faq-heading" className="section-title mb-3 tracking-wider text-neutral-100">
                MEMBERSHIP QUESTIONS
              </h2>
            </div>
            <div className="space-y-3 mt-6">
              {MEMBERSHIPS_PAGE_FAQS.map((item, index) => (
                <MembershipFaqItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openFaq === index}
                  onToggle={() => setOpenFaq(openFaq === index ? null : index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section bg-bg-primary" aria-labelledby="visit-heading">
          <div className="landing-container">
            <div className="landing-header">
              <h2 id="visit-heading" className="section-title mb-3 tracking-wider">
                VISIT &amp; CONTACT
              </h2>
              <p className="landing-subtitle">
                Train with us in Sushant Lok Phase 1, Sector 43. For directions, hours, and map
                details, see our location page.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
              <div className="space-y-4 text-sm text-text-secondary">
                <ContactRow
                  icon={<MapPin size={18} className="text-primary flex-shrink-0" />}
                  label="Address"
                >
                  {BUSINESS_ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </ContactRow>
                <ContactRow
                  icon={<Phone size={18} className="text-primary flex-shrink-0" />}
                  label="Phone"
                >
                  <a href={BUSINESS_PHONE_TEL} className="text-primary hover:text-accent underline">
                    {BUSINESS_PHONE}
                  </a>
                </ContactRow>
                <ContactRow
                  icon={<Mail size={18} className="text-primary flex-shrink-0" />}
                  label="Email"
                >
                  <a
                    href={BUSINESS_EMAIL_MAILTO}
                    className="text-primary hover:text-accent underline"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </ContactRow>
                <p className="text-text-secondary whitespace-pre-line">{BUSINESS_HOURS_DISPLAY_MULTILINE}</p>
              </div>
              <div className="flex flex-col justify-center gap-4">
                <Link
                  to={LOCATION_SUSHANT_LOK_PATH}
                  className="px-6 py-3 border border-primary text-primary hover:bg-primary/10 rounded-lg text-center font-semibold transition-colors"
                >
                  Gym location — Sushant Lok
                </Link>
                {showEnquire ? (
                  <button
                    type="button"
                    onClick={() => openMembershipEnquiry()}
                    className="px-6 py-3 bg-primary hover:bg-accent text-text-secondary font-semibold rounded-lg transition-colors"
                  >
                    Enquire about membership
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex gap-3">
      {icon}
      <div>
        <p className="font-medium text-text-primary mb-0.5">{label}</p>
        <div>{children}</div>
      </div>
    </div>
  )
}

export default function MembershipsMarketing() {
  return (
    <EnquiryModalProvider>
      <MembershipsMarketingContent />
    </EnquiryModalProvider>
  )
}