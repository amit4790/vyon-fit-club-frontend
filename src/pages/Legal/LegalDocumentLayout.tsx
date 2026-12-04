/**
 * Shared shell for legal / policy pages (noindex, marketing chrome).
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { LandingNavbar } from '../Landing/components/Navbar'
import { LandingFooter } from '../Landing/components/Footer'
import { BUSINESS_EMAIL, BUSINESS_EMAIL_MAILTO } from '../../data/businessInfo'

interface LegalDocumentLayoutProps {
  title: string
  children: React.ReactNode
}

export const LegalDocumentLayout: React.FC<LegalDocumentLayoutProps> = ({
  title,
  children,
}) => (
  <div className="min-h-screen bg-bg-primary text-white">
    <LandingNavbar />
    <main className="pt-24 pb-16">
      <div className="landing-container max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E3F] mb-3">
          Legal
        </p>
        <h1 className="page-title text-neutral-100 mb-6">{title}</h1>
        <div className="space-y-4 body text-neutral-400 leading-relaxed">{children}</div>
        <p className="mt-10 text-sm text-neutral-500">
          Questions?{' '}
          <a
            href={BUSINESS_EMAIL_MAILTO}
            className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2"
          >
            {BUSINESS_EMAIL}
          </a>
          {' · '}
          <Link to="/" className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2">
            Back to homepage
          </Link>
        </p>
      </div>
    </main>
    <LandingFooter />
  </div>
)