/**
 * Shared Google Maps embed for Vyon Fit Club (verified listing URL).
 * Standard embed only — no CSS filters on the iframe; Google controls stay visible.
 */

import React from 'react'
import {
  BUSINESS_ADDRESS_LINES,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LISTING_URL,
} from '../../data/businessInfo'

type VyonGoogleMapEmbedProps = {
  /** e.g. "VISIT VYON" or "FIND US" */
  heading?: string
  className?: string
  showActions?: boolean
}

export const VyonGoogleMapEmbed: React.FC<VyonGoogleMapEmbedProps> = ({
  heading = 'FIND US',
  className = '',
  showActions = true,
}) => {
  return (
    <div className={className}>
      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-3">
        {heading}
      </h3>
      <div className="relative w-full min-h-[16rem] sm:min-h-[18rem] lg:min-h-[20rem] aspect-[4/3] rounded-xl overflow-hidden border border-neutral-800 bg-[#1F1F22] shadow-inner">
        <iframe
          title="Map showing Vyon Fit Club in Sushant Lok, Sector 43, Gurugram"
          src={GOOGLE_MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
          allowFullScreen
        />
      </div>
      <p className="caption text-neutral-500 mt-3 leading-relaxed">
        {BUSINESS_ADDRESS_LINES.join(', ')}
      </p>
      {showActions ? (
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 mt-3 text-sm">
          <a
            href={GOOGLE_MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center sm:justify-start px-4 py-2.5 rounded-lg bg-[#8B1E3F] hover:bg-[#a3234a] text-white font-semibold text-sm transition-colors w-full sm:w-auto"
          >
            Get directions
          </a>
          <a
            href={GOOGLE_MAPS_LISTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center sm:justify-start px-4 py-2.5 rounded-lg border border-neutral-700 hover:border-neutral-500 text-neutral-200 font-semibold text-sm transition-colors w-full sm:w-auto"
          >
            Open in Google Maps
          </a>
        </div>
      ) : null}
    </div>
  )
}