/**
 * Landing Page Footer — brand, hours, contact; compact legal bar.
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, MessageCircle, Youtube, type LucideIcon } from 'lucide-react'
import vyonLogo from '../../../assets/images/logo/vyon-logo-footer.webp'
import { getActivePublicSocialLinks, type PublicSocialLink } from '../../../data/socialLinks'
import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  BUSINESS_HOURS_DISPLAY_MULTILINE,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  GOOGLE_MAPS_DIRECTIONS_URL,
} from '../../../data/businessInfo'
import {
  LOCATION_SUSHANT_LOK_PATH,
  MEMBERSHIPS_MARKETING_PATH,
  PRIVACY_POLICY_PATH,
  TERMS_OF_SERVICE_PATH,
} from '../../../seo/site'

const SOCIAL_ICONS: Record<PublicSocialLink['id'], LucideIcon> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  whatsapp: MessageCircle,
}

export const LandingFooter: React.FC = () => {
  const activeSocial = getActivePublicSocialLinks()

  return (
    <footer className="bg-[#161618] border-t border-neutral-800/80 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img
                src={vyonLogo}
                alt="Vyon Fit Club"
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-7 w-7 rounded-md object-cover"
              />
              <span className="font-bold text-sm tracking-wider text-neutral-100">
                VYON FIT CLUB
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-xs mb-4">
              Premium gym in Sushant Lok, Gurugram — strength training, group classes, and
              membership plans. Enquire to visit or join with our team.
            </p>
            {activeSocial.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {activeSocial.map((link) => {
                  const Icon = SOCIAL_ICONS[link.id]
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href!}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={link.label}
                        className="inline-flex p-2 bg-[#1F1F22] border border-neutral-800 rounded-lg text-neutral-400 hover:text-[#8B1E3F] hover:border-neutral-700 transition-colors"
                      >
                        <Icon size={16} aria-hidden />
                        <span className="sr-only">{link.label}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-3">
              Hours of operation
            </h4>
            <ul className="space-y-1.5 text-xs text-neutral-400">
              {BUSINESS_HOURS_DISPLAY_MULTILINE.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-3">
              Contact
            </h4>
            <address className="not-italic text-xs text-neutral-400 leading-relaxed space-y-2">
              <p>{BUSINESS_ADDRESS_LINES.join(', ')}</p>
              <p>
                <a href={BUSINESS_PHONE_TEL} className="hover:text-[#8B1E3F] transition-colors">
                  {BUSINESS_PHONE}
                </a>
              </p>
              <p>
                <a href={BUSINESS_EMAIL_MAILTO} className="hover:text-[#8B1E3F] transition-colors">
                  {BUSINESS_EMAIL}
                </a>
              </p>
              <p>
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2"
                >
                  Get directions on Google Maps
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-neutral-800/80 mt-10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} Vyon Fit Club ·{' '}
            <span className="text-neutral-500">Powered by </span>
            <a
              href="https://asyncbiz.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#16B8C5] hover:text-[#1ec9d6] transition-colors font-medium"
            >
              AsyncBiz
            </a>
          </p>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
            aria-label="Footer legal and pages"
          >
            <Link
              to={MEMBERSHIPS_MARKETING_PATH}
              className="hover:text-neutral-300 transition-colors"
            >
              Memberships
            </Link>
            <Link to={LOCATION_SUSHANT_LOK_PATH} className="hover:text-neutral-300 transition-colors">
              Location
            </Link>
            <Link to={PRIVACY_POLICY_PATH} className="hover:text-neutral-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to={TERMS_OF_SERVICE_PATH} className="hover:text-neutral-300 transition-colors">
              Website Terms of Use
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}