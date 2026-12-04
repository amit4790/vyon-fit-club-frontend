/**
 * Training Zones Gallery
 * Premium gallery of training areas
 */

import React from 'react'
import cardioZone720 from '../../../assets/images/gym/cardio-zone-720w.webp'
import cardioZone1280 from '../../../assets/images/gym/cardio-zone-1280w.webp'
import functionalZone720 from '../../../assets/images/gym/functional-zone-720w.webp'
import functionalZone1280 from '../../../assets/images/gym/functional-zone-1280w.webp'
import strengthZone720 from '../../../assets/images/gym/strength-zone-720w.webp'
import strengthZone1280 from '../../../assets/images/gym/strength-zone-1280w.webp'
import { LANDING_ZONE_CARD_SIZES } from '../landingImageSizes'

interface ZoneCardProps {
  title: string
  description: string
  image720: string
  image1280: string
}

const ZoneCard: React.FC<ZoneCardProps> = ({
  title,
  description,
  image720,
  image1280,
}) => {
  return (
    <div className="group relative h-80 lg:h-96 rounded-lg overflow-hidden cursor-pointer">
      {/* Image */}
      <img
        src={image720}
        srcSet={`${image720} 720w, ${image1280} 1280w`}
        sizes={LANDING_ZONE_CARD_SIZES}
        alt={`${title} at Vyon Fit Club, Sushant Lok Gurugram`}
        width={1672}
        height={941}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent group-hover:via-black/50 transition-all duration-300" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-text-secondary">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-sm text-gray-300 group-hover:text-text-secondary transition-colors">
          {description}
        </p>
      </div>
    </div>
  )
}

export const TrainingZones: React.FC = () => {
  const zones = [
    {
      title: 'Strength Zone',
      description: 'Premium equipment for building muscle and power',
      image720: strengthZone720,
      image1280: strengthZone1280,
    },
    {
      title: 'Functional Zone',
      description: 'Specialized area for functional training programs',
      image720: functionalZone720,
      image1280: functionalZone1280,
    },
    {
      title: 'Cardio Zone',
      description: 'State-of-the-art cardio equipment and machines',
      image720: cardioZone720,
      image1280: cardioZone1280,
    },
  ]

  return (
    <section id="gallery" className="landing-section bg-bg-secondary">
      <div className="landing-container">
        {/* Title */}
        <div className="landing-header">
          <h2 className="section-title mb-3 tracking-wider">TRAINING ZONES</h2>
          <p className="landing-subtitle">
            Explore our premium training facilities
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {zones.map((zone, i) => (
            <ZoneCard key={i} {...zone} />
          ))}
        </div>
      </div>
    </section>
  )
}

