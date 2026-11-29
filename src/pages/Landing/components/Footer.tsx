/**
 * Landing Page Footer
 * Streamlined footer with Programs replace for Operating Hours
 */

import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'
import vyonLogo from '../../../assets/images/logo/vyon-logo-footer.webp'

type FooterNavItem = {
  label: string
  href: string
}

export const LandingFooter: React.FC = () => {
  const navigate = useNavigate()

  const handleNavClick = (target: string) => {
    if (target.startsWith('#')) {
      const element = document.getElementById(target.slice(1))
      element?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(target)
    }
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

  const socialLabels = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn']
  const socialIcons = [
    <Facebook key="fb" size={16} />,
    <Instagram key="ig" size={16} />,
    <Twitter key="tw" size={16} />,
    <Linkedin key="in" size={16} />,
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
            <p className="text-xs text-neutral-400 mb-3">
              Social profiles will be linked here once confirmed.
            </p>
            <div className="flex gap-2" aria-hidden="true">
              {socialIcons.map((icon, i) => (
                <span
                  key={socialLabels[i]}
                  className="p-2 bg-[#1F1F22] border border-neutral-800 rounded-lg text-neutral-500"
                  title={socialLabels[i]}
                >
                  {icon}
                </span>
              ))}
            </div>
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
            <span className="text-neutral-500">Privacy Policy (coming soon)</span>
            <span className="text-neutral-500">Terms of Service (coming soon)</span>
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