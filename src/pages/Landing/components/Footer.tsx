/**
 * Landing Page Footer
 * Streamlined footer with Programs replace for Operating Hours
 */

import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../../../utils/scrollToSection'
import { Facebook, Instagram, MessageCircle, Youtube, type LucideIcon } from 'lucide-react'
import vyonLogo from '../../../assets/images/logo/vyon-logo-footer.webp'
import { getActivePublicSocialLinks, type PublicSocialLink } from '../../../data/socialLinks'
import { PRIVACY_POLICY_PATH, TERMS_OF_SERVICE_PATH } from '../../../seo/site'

type FooterNavItem = {
  label: string
  href: string
}

const SOCIAL_ICONS: Record<PublicSocialLink['id'], LucideIcon> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  whatsapp: MessageCircle,
}

export const LandingFooter: React.FC = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const activeSocial = getActivePublicSocialLinks()

  const handleNavClick = (target: string) => {
    if (target.startsWith('#')) {
      const sectionId = target.slice(1)
      if (pathname === '/') {
        scrollToSection(sectionId)
        return
      }
      navigate({ pathname: '/', hash: sectionId })
      return
    }
    navigate(target)
  }

  const quickLinks: FooterNavItem[] = [
    { label: 'About Us', href: '#about' },
    { label: 'Memberships', href: '#memberships' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Gym location (Sushant Lok)', href: '/location/sushant-lok' },
  ]

  const programs: FooterNavItem[] = [
    { label: 'HIIT Training', href: '#group-training' },
    { label: 'Group Strength', href: '#group-training' },
    { label: 'Functional Circuits', href: '#group-training' },
    { label: 'Personal Training', href: '#trainers' },
  ]

  return (
    <footer className="bg-[#161618] border-t border-neutral-800/80 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <img
                src={vyonLogo}
                alt="VYON"
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-6 w-6 rounded-md object-cover"
              />
              <span className="font-bold text-sm tracking-wider text-neutral-100">
                VYON FIT CLUB
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Premium fitness club dedicated to helping you achieve your ultimate transformation goals.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-2.5">
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="text-xs text-neutral-400 hover:text-[#8B1E3F] transition-colors bg-none border-none cursor-pointer p-0"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-2.5">
              Programs
            </h4>
            <ul className="space-y-1.5">
              {programs.map((program) => (
                <li key={program.label}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(program.href)}
                    className="text-xs text-neutral-400 hover:text-[#8B1E3F] transition-colors bg-none border-none cursor-pointer p-0"
                  >
                    {program.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-2.5">
              Follow Us
            </h4>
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
            ) : (
              <p className="text-xs text-neutral-500 leading-relaxed">
                Social profile links will appear here once confirmed.
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-neutral-800/80 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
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

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to={PRIVACY_POLICY_PATH}
              className="hover:text-neutral-300 transition-colors text-neutral-500"
            >
              Privacy Policy
            </Link>
            <Link
              to={TERMS_OF_SERVICE_PATH}
              className="hover:text-neutral-300 transition-colors text-neutral-500"
            >
              Website Terms of Use
            </Link>
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="hover:text-neutral-300 transition-colors bg-none border-none cursor-pointer p-0 text-neutral-500"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}