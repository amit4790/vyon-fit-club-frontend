/**
 * Contact Section
 * Contact information and map with updated background and styled icon badges
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  BUSINESS_HOURS_DISPLAY_MULTILINE,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LISTING_URL,
} from '../../../data/businessInfo'

type ContactRow = {
  icon: React.ReactNode
  title: string
  value: string
  href?: string
}

export const Contact: React.FC = () => {
  const contactInfo: ContactRow[] = [
    {
      icon: <MapPin size={18} />,
      title: 'Address',
      value: BUSINESS_ADDRESS_LINES.join(', '),
    },
    {
      icon: <Phone size={18} />,
      title: 'Phone',
      value: BUSINESS_PHONE,
      href: BUSINESS_PHONE_TEL,
    },
    {
      icon: <Mail size={18} />,
      title: 'Email',
      value: BUSINESS_EMAIL,
      href: BUSINESS_EMAIL_MAILTO,
    },
    {
      icon: <Clock size={18} />,
      title: 'Hours',
      value: BUSINESS_HOURS_DISPLAY_MULTILINE.join(' · '),
    },
  ]

  return (
    <section id="contact" className="landing-section bg-[#161618] text-white">
      <div className="landing-container">
        <div className="landing-header">
          <h2 className="section-title tracking-wider uppercase mb-3">
            GET IN TOUCH
          </h2>
          <p className="landing-subtitle text-neutral-400">
            We'd love to hear from you. Call, email, or send an enquiry — we'll respond as soon as we
            can.{' '}
            <Link
              to="/location/sushant-lok"
              className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2"
            >
              Directions and location details
            </Link>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          <div className="space-y-4">
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-[#1F1F22] border border-neutral-800/80 transition-all duration-300 hover:border-neutral-700"
              >
                <div className="p-2.5 bg-[#161618] rounded-lg border border-neutral-800 text-[#8B1E3F] flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-bold text-neutral-100 text-sm uppercase tracking-wide">
                    {info.title}
                  </h4>
                  <p className="caption text-neutral-400 mt-1 leading-relaxed">
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-neutral-400 hover:text-[#8B1E3F] transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      info.value
                    )}
                  </p>
                </div>
              </div>
            ))}
            <div className="flex flex-col gap-1.5 text-xs text-neutral-400 px-1">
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
                Read Google Reviews
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="relative w-full aspect-[4/3] min-h-[18rem] rounded-xl overflow-hidden border border-neutral-800 bg-[#1F1F22] shadow-inner">
              <iframe
                title="Map showing Vyon Fit Club in Sushant Lok, Sector 43, Gurugram"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>
            <p className="caption text-neutral-500 text-center">
              {BUSINESS_ADDRESS_LINES.join(', ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}