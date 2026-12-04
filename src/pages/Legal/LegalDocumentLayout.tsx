/**
 * Shared shell for legal / policy pages (noindex, marketing chrome).
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { EnquiryModalProvider } from '../../contexts/EnquiryModalContext'
import { LandingNavbar } from '../Landing/components/Navbar'
import { LandingFooter } from '../Landing/components/Footer'
import { BUSINESS_EMAIL, BUSINESS_EMAIL_MAILTO } from '../../data/businessInfo'
import { LEGAL_DRAFT_NOTICE, LEGAL_DRAFT_STATUS_LABEL } from '../../content/legal/constants'

interface TocItem {
  id: string
  label: string
}

interface LegalDocumentLayoutProps {
  title: string
  children: React.ReactNode
  toc?: readonly TocItem[]
}

export const LegalDocumentLayout: React.FC<LegalDocumentLayoutProps> = ({
  title,
  children,
  toc,
}) => (
  <EnquiryModalProvider>
  <div className="min-h-screen bg-bg-primary text-white">
    <LandingNavbar />
    <main className="pt-24 pb-16">
      <div className="landing-container max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8B1E3F] mb-3">
          Legal · Draft
        </p>
        <h1 className="page-title text-neutral-100 mb-2">{title}</h1>
        <p className="text-sm text-neutral-500 mb-6">
          Status: <span className="text-neutral-400">{LEGAL_DRAFT_STATUS_LABEL}</span>
          {' · '}
          A publication date will appear here after owner and counsel approve final text.
        </p>

        <p className="mb-8 text-sm text-amber-100/90 border border-amber-900/40 bg-amber-950/25 rounded-lg px-4 py-3 leading-relaxed">
          {LEGAL_DRAFT_NOTICE}
        </p>

        {toc && toc.length > 0 ? (
          <nav
            aria-label="On this page"
            className="mb-10 rounded-xl border border-neutral-800 bg-[#161618] p-5"
          >
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-300 mb-3">
              On this page
            </h2>
            <ol className="columns-1 sm:columns-2 gap-x-6 text-sm text-neutral-400 space-y-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="hover:text-[#8B1E3F] transition-colors underline-offset-2 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <article className="space-y-2">{children}</article>

        <p className="mt-12 pt-8 border-t border-neutral-800 text-sm text-neutral-500 leading-relaxed">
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
  </EnquiryModalProvider>
)