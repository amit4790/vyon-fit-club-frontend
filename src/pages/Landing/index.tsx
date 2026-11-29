/**
 * Landing Page
 * Main landing page component that combines all sections
 */

import React, { useEffect } from 'react'
import { EnquiryModalProvider } from '../../contexts/EnquiryModalContext'
import { scrollToSection } from '../../utils/scrollToSection'
import { LandingNavbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { WhyChoose } from './components/WhyChoose'
import { MembershipPlans } from './components/MembershipPlans'
import { TrainingZones } from './components/TrainingZones'
import { PersonalTraining } from './components/PersonalTraining'
import { GroupTraining } from './components/GroupTraining'
import { CTABanner } from './components/CTABanner'
import { FAQ } from './components/FAQ'
import { Contact } from './components/Contact'
import { LandingFooter } from './components/Footer'
import { GymJsonLd } from '../../seo/GymJsonLd'

const Landing: React.FC = () => {
  useEffect(() => {
    if (window.location.hash === '#memberships') {
      window.requestAnimationFrame(() => scrollToSection('memberships'))
    }
  }, [])

  return (
    <EnquiryModalProvider>
    <div className="w-full bg-bg-primary overflow-hidden">
      <GymJsonLd />
      <LandingNavbar />

      <main className="w-full">
      <Hero />

      <About />

      {/* Why Choose VYON */}
      <WhyChoose />

      {/* Membership Plans */}
      <MembershipPlans />

      {/* Training Zones */}
      <TrainingZones />

      {/* Personal Training */}
      <PersonalTraining />

      {/* Group Training */}
      <GroupTraining />

      {/* CTA Banner */}
      <CTABanner />

      <FAQ />

      <Contact />
      </main>

      <LandingFooter />
    </div>
    </EnquiryModalProvider>
  )
}

export default Landing
