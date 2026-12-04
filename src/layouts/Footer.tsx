/**
 * Footer for app shells (login/register flows using PublicLayout).
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { PRIVACY_POLICY_PATH, TERMS_OF_SERVICE_PATH } from '../seo/site'

interface FooterProps {
  companyName?: string
  year?: number
}

export const Footer: React.FC<FooterProps> = ({
  companyName = 'VYON FIT CLUB',
  year = new Date().getFullYear(),
}) => {
  return (
    <footer className="bg-bg-secondary border-t border-border-light mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="caption text-text-secondary text-center sm:text-left">
            &copy; {year} {companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://www.vyonfitclub.com/"
              className="caption text-text-secondary hover:text-primary transition-colors"
            >
              Website
            </a>
            <Link
              to={PRIVACY_POLICY_PATH}
              className="caption text-text-secondary hover:text-primary transition-colors"
            >
              Privacy
            </Link>
            <Link
              to={TERMS_OF_SERVICE_PATH}
              className="caption text-text-secondary hover:text-primary transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}