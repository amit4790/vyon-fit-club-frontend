/**
 * Hero Section
 * Full-screen hero with background image, premium typography and CTA
 * Refined for luxury brand aesthetic with visible background logo
 */

import React from 'react'
import { scrollToSection } from '../../../utils/scrollToSection'
import { useEnquiryModal } from '../../../contexts/EnquiryModalContext'
import { Star } from 'lucide-react'
import { isGymStaff } from '../../../auth/authorization'
import { AuthService } from '../../../services/auth'
import { BUSINESS_HOURS_DISPLAY_SHORT } from '../../../data/businessInfo'
import heroImageDefault from '../../../assets/images/gym/hero-interior-960w.webp'
import heroImageLarge from '../../../assets/images/gym/hero-interior.webp'

export const Hero: React.FC = () => {
  const { openEnquiry } = useEnquiryModal()
  const hideLeadForm = isGymStaff(AuthService.getUserRole())

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden"
    >
      <img
        src={heroImageDefault}
        srcSet={`${heroImageDefault} 960w, ${heroImageLarge} 1536w`}
        sizes="100vw"
        alt=""
        aria-hidden
        width={1536}
        height={1024}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Premium Dark Overlay - allows logo to show through */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />

      {/* Lower than image center so headline/CTAs sit below the baked-in wall tagline */}
      <div className="absolute inset-x-0 top-[52%] sm:top-[60%] lg:top-[64%] bottom-6 sm:bottom-10 mx-auto flex max-w-5xl flex-col items-center justify-center px-4 sm:px-6">
        <h1 className="sr-only">
          Vyon Fit Club — Premium gym and fitness club in Gurugram, Sushant Lok
        </h1>
        <div
          className="text-center"
          style={{ marginBottom: '20px', maxWidth: '700px' }}
        >
          <p className="text-xl md:text-2xl text-gray-100 leading-relaxed font-light tracking-wide">
            Train smarter. Build stronger.<br />
            Become your best version.
          </p>
        </div>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          style={{ marginBottom: '20px' }}
        >
          {!hideLeadForm && (
            <button
              onClick={() => openEnquiry({ intent: 'membership' })}
              className="group relative px-8 py-4 md:px-10 md:py-5 bg-primary hover:bg-accent text-text-secondary font-semibold text-base rounded-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              Enquire now
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-lg transition-opacity" />
            </button>
          )}
          <button
            onClick={() => scrollToSection('memberships')}
            className="group relative px-8 py-4 md:px-10 md:py-5 border-2 border-white text-text-secondary font-semibold text-base rounded-lg hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          >
            View membership plans
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 rounded-lg transition-opacity" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-xs md:text-sm text-gray-300 font-light text-center max-w-3xl px-2">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5" aria-hidden>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-200 font-light">4.9 Rating</span>
            </div>
            <span className="hidden sm:inline text-gray-500" aria-hidden>
              |
            </span>
            <span>500+ Active Members</span>
            <span className="hidden sm:inline text-gray-500" aria-hidden>
              |
            </span>
            <span className="text-gray-200">{BUSINESS_HOURS_DISPLAY_SHORT}</span>
          </div>
        </div>
      </div>
    </section>
  )
}