/**
 * Contact Section — NAP, shared map embed, Google reviews.
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { VyonGoogleMapEmbed } from '../../../components/maps/VyonGoogleMapEmbed'
import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_MAILTO,
  BUSINESS_HOURS_DISPLAY_MULTILINE,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
} from '../../../data/businessInfo'
import { GoogleReviews } from './GoogleReviews'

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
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
          </div>

          <VyonGoogleMapEmbed heading="VISIT VYON" />
        </div>

        <GoogleReviews />
      </div>
    </section>
  )
}