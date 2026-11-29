/**
 * Location landing page — Sushant Lok, Sector 43, Gurugram (public, indexable).
 */

import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Check } from 'lucide-react'
import { EnquiryModalProvider, useEnquiryModal } from '../../contexts/EnquiryModalContext'
import { GymJsonLd } from '../../seo/GymJsonLd'
import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  BUSINESS_HOURS_DISPLAY_MULTILINE,
  BUSINESS_HOURS_FAQ_ANSWER,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LISTING_URL,
} from '../../data/businessInfo'
import { isGymStaff } from '../../auth/authorization'
import { AuthService } from '../../services/auth'
import { LandingNavbar } from '../Landing/components/Navbar'
import { LandingFooter } from '../Landing/components/Footer'

const CONFIRMED_OFFERINGS = [
  'Strength and cardio training zones',
  'Group training sessions (enquire for current schedules)',
  'Personal training with one-to-one coaching and free assessment via enquiry',
  'Membership plans — enquire for options and benefits',
] as const

function LocationPageContent() {
  const { openEnquiry } = useEnquiryModal()
  const showLeadForm = !isGymStaff(AuthService.getUserRole())

  return (
    <div className="w-full bg-bg-primary text-white min-h-screen">
      <GymJsonLd />
      <LandingNavbar />

      <main className="pt-24 pb-8">
        <section className="landing-section bg-bg-primary">
          <div className="landing-container max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E3F] mb-3">
              Visit us
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-100 leading-tight mb-4">
              Gym in Sushant Lok, Gurugram — Sector 43
            </h1>
            <p className="body text-neutral-400 leading-relaxed mb-4">
              {BUSINESS_NAME} is a premium fitness club in{' '}
              <strong className="text-neutral-200 font-medium">
                Sushant Lok Phase 1, Sector 43, Gurugram
              </strong>
              . We are located on the second floor of Sri Ram Complex — use the address and map
              below when planning your visit.
            </p>
            <p className="body text-neutral-400 leading-relaxed">
              Exploring gyms near Sushant Lok? You can train with us during our published opening
              hours, speak to the team on site, or send an enquiry before you visit.
            </p>
          </div>
        </section>

        <section className="landing-section bg-bg-secondary" aria-labelledby="location-address-heading">
          <div className="landing-container">
            <div className="landing-header max-w-3xl">
              <h2 id="location-address-heading" className="section-title tracking-wider uppercase text-neutral-100 mb-3">
                Address &amp; premises
              </h2>
              <p className="landing-subtitle text-neutral-400">
                Verified address for {BUSINESS_NAME}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start mt-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#1F1F22] border border-neutral-800/80">
                  <div className="p-2.5 bg-[#161618] rounded-lg border border-neutral-800 text-[#8B1E3F] flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-100 text-sm uppercase tracking-wide">
                      Full address
                    </h3>
                    <p className="caption text-neutral-400 mt-1 leading-relaxed">
                      {BUSINESS_ADDRESS_LINES.join(', ')}
                    </p>
                    <p className="caption text-neutral-500 mt-2 leading-relaxed">
                      The club is on the <span className="text-neutral-400">2nd Floor</span> of{' '}
                      Sri Ram Complex at the address above.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#1F1F22] border border-neutral-800/80">
                  <div className="p-2.5 bg-[#161618] rounded-lg border border-neutral-800 text-[#8B1E3F] flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-100 text-sm uppercase tracking-wide">
                      Opening hours
                    </h3>
                    <ul className="caption text-neutral-400 mt-1 space-y-1">
                      {BUSINESS_HOURS_DISPLAY_MULTILINE.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className="caption text-neutral-500 mt-2">{BUSINESS_HOURS_FAQ_ANSWER}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative w-full aspect-[4/3] min-h-[18rem] rounded-xl overflow-hidden border border-neutral-800 bg-[#1F1F22]">
                  <iframe
                    title="Map showing Vyon Fit Club in Sushant Lok, Sector 43, Gurugram"
                    src={GOOGLE_MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  <a
                    href={GOOGLE_MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2 w-fit"
                  >
                    Get directions on Google Maps
                  </a>
                  <a
                    href={GOOGLE_MAPS_LISTING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2 w-fit"
                  >
                    View listing on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-section bg-[#161618]" aria-labelledby="location-offerings-heading">
          <div className="landing-container max-w-4xl">
            <h2 id="location-offerings-heading" className="section-title tracking-wider uppercase text-neutral-100 mb-3">
              Training at this location
            </h2>
            <p className="body text-neutral-400 mb-6 leading-relaxed">
              Members and visitors at our Sushant Lok club can access the training and coaching
              options below. For plan details and pricing, contact our team — public prices are not
              listed on the website.
            </p>
            <ul className="space-y-3 mb-8">
              {CONFIRMED_OFFERINGS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <div className="w-4 h-4 mt-0.5 rounded-full bg-[#8B1E3F]/20 border border-[#8B1E3F] flex items-center justify-center flex-shrink-0">
                    <Check size={10} className="text-[#8B1E3F]" />
                  </div>
                  <span className="caption text-neutral-300">{item}</span>
                </li>
              ))}
            </ul>
            <p className="caption text-neutral-500">
              For facilities, membership tiers and program overviews, see our{' '}
              <Link
                to="/"
                className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2"
              >
                homepage
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="landing-section bg-bg-primary" aria-labelledby="location-contact-heading">
          <div className="landing-container max-w-3xl text-center">
            <h2 id="location-contact-heading" className="section-title tracking-wider uppercase text-neutral-100 mb-3">
              Contact &amp; enquire
            </h2>
            <p className="body text-neutral-400 mb-6 leading-relaxed">
              Call, email, or send an enquiry and our team will help you plan a visit to Sector 43,
              Gurugram.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-neutral-300 mb-8">
              <a
                href={BUSINESS_PHONE_TEL}
                className="inline-flex items-center gap-2 hover:text-[#8B1E3F] transition-colors"
              >
                <Phone size={16} />
                {BUSINESS_PHONE}
              </a>
              <a
                href={BUSINESS_EMAIL_MAILTO}
                className="inline-flex items-center gap-2 hover:text-[#8B1E3F] transition-colors"
              >
                <Mail size={16} />
                {BUSINESS_EMAIL}
              </a>
            </div>
            {showLeadForm ? (
              <button
                type="button"
                onClick={() => openEnquiry({ intent: 'membership', title: 'Enquire about visiting' })}
                className="px-6 py-3 bg-[#8B1E3F] hover:bg-[#a3234a] text-white text-sm font-semibold rounded-lg transition-colors duration-300 shadow-md"
              >
                Enquire now
              </button>
            ) : null}
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}

export default function LocationSushantLok() {
  return (
    <EnquiryModalProvider>
      <LocationPageContent />
    </EnquiryModalProvider>
  )
}