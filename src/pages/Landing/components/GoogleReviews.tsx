/**
 * Google Maps reviews — live data from backend Places API only (no fabricated reviews).
 */

import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import {
  GOOGLE_MAPS_ATTRIBUTION_LINK,
  GOOGLE_MAPS_ATTRIBUTION_LOGO_URL,
  GOOGLE_USER_CONTENT_POLICY_URL,
} from '../../../constants/googleMapsAttribution'
import { GOOGLE_MAPS_LISTING_URL } from '../../../data/businessInfo'
import { useInViewOnce } from '../../../hooks/useInViewOnce'
import { publicService } from '../../../services/publicService'
import type { PublicGoogleReviewsResponse } from '../../../types/publicGoogleReviews'

type LoadState = 'idle' | 'loading' | 'done' | 'error'

function StarRow({ rating }: { rating: number }) {
  const rounded = Math.round(rating)
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rounded ? 'fill-amber-500 text-amber-500' : 'text-neutral-600'}
          aria-hidden
        />
      ))}
    </div>
  )
}

export const GoogleReviews: React.FC = () => {
  const [sectionRef, inView] = useInViewOnce<HTMLElement>()
  const [loadState, setLoadState] = useState<LoadState>('idle')
  const [data, setData] = useState<PublicGoogleReviewsResponse | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!inView || loadState !== 'idle') return
    setLoadState('loading')
    publicService
      .getGoogleReviews()
      .then((response) => {
        setData(response)
        setLoadState('done')
      })
      .catch(() => {
        setLoadState('error')
      })
  }, [inView, loadState])

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollRef.current
    if (!el) return
    const amount = Math.min(el.clientWidth * 0.85, 360)
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  const showLiveSummary =
    data?.status === 'available' &&
    data.average_rating != null &&
    data.total_rating_count != null

  const reviews = data?.status === 'available' ? data.reviews : []

  return (
    <section
      ref={sectionRef}
      className="mt-12 pt-10 border-t border-neutral-800/80"
      aria-labelledby="google-reviews-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
        <div>
          <h3
            id="google-reviews-heading"
            className="text-xs font-bold uppercase tracking-wider text-neutral-200 mb-2"
          >
            GOOGLE REVIEWS
          </h3>
          {showLiveSummary ? (
            <p className="text-sm text-neutral-300 flex flex-wrap items-center gap-2">
              <StarRow rating={data.average_rating!} />
              <span>
                <span className="font-semibold text-neutral-100">{data.average_rating}</span>
                <span className="text-neutral-500"> · {data.total_rating_count} Google ratings</span>
              </span>
            </p>
          ) : null}
        </div>
        <a
          href={GOOGLE_MAPS_LISTING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2 w-fit"
        >
          Read all reviews on Google
        </a>
      </div>

      <p className="text-xs text-neutral-500 leading-relaxed mb-6 max-w-3xl">
        When enabled, this section loads up to <strong className="font-medium text-neutral-400">five</strong>{' '}
        reviews from Google Maps, ordered by relevance (not a complete history). Google does not
        verify every review individually. Google checks for fake content and may remove content that
        violates its policies when identified. See Google's{' '}
        <a
          href={GOOGLE_USER_CONTENT_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2"
        >
          user-generated content policies
        </a>
        . Vyon does not edit or replace Google review text on this site.
      </p>

      {loadState === 'loading' ? (
        <p className="text-sm text-neutral-400" role="status">
          Loading reviews from Google…
        </p>
      ) : null}

      {loadState === 'done' && data?.status === 'unconfigured' ? (
        <p className="text-sm text-neutral-400 leading-relaxed max-w-2xl">
          Live Google reviews are not active yet. You can still read reviews on{' '}
          <a
            href={GOOGLE_MAPS_LISTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2"
          >
            Google Maps
          </a>
          . To enable this section, configure <code className="text-neutral-400">GOOGLE_PLACES_API_KEY</code>{' '}
          and <code className="text-neutral-400">GOOGLE_PLACES_PLACE_ID</code> on the Vyon backend.
        </p>
      ) : null}

      {(loadState === 'error' || (loadState === 'done' && data?.status === 'unavailable')) &&
      reviews.length === 0 ? (
        <p className="text-sm text-neutral-400 leading-relaxed">
          Google reviews are temporarily unavailable.{' '}
          <a
            href={GOOGLE_MAPS_LISTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8B1E3F] hover:text-[#a3234a] underline underline-offset-2"
          >
            View on Google Maps
          </a>
        </p>
      ) : null}

      {reviews.length > 0 ? (
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1"
            tabIndex={0}
            role="list"
            aria-label="Google reviews carousel"
          >
            {reviews.map((review, index) => (
              <article
                key={`${review.author_display_name}-${index}`}
                role="listitem"
                className="snap-start shrink-0 w-[min(100%,20rem)] sm:w-[18.5rem] bg-[#1F1F22] border border-neutral-800/80 rounded-xl p-5 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-3">
                  {review.author_photo_uri ? (
                    <img
                      src={review.author_photo_uri}
                      alt=""
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="h-9 w-9 rounded-full bg-neutral-800 flex items-center justify-center text-xs text-neutral-400"
                      aria-hidden
                    >
                      {review.author_display_name.charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0 text-left">
                    {review.author_profile_uri ? (
                      <a
                        href={review.author_profile_uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-neutral-100 hover:text-[#8B1E3F] truncate block"
                      >
                        {review.author_display_name}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-neutral-100 truncate">
                        {review.author_display_name}
                      </p>
                    )}
                    {review.relative_publish_time ? (
                      <p className="text-xs text-neutral-500">{review.relative_publish_time}</p>
                    ) : null}
                  </div>
                </div>
                <StarRow rating={review.rating} />
                {review.text ? (
                  <p className="text-sm text-neutral-300 mt-3 leading-relaxed line-clamp-6">
                    {review.text}
                  </p>
                ) : null}
                <div className="mt-4 pt-3 border-t border-neutral-800/80 flex flex-col gap-1 text-xs">
                  {review.google_maps_uri ? (
                    <a
                      href={review.google_maps_uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B1E3F] hover:text-[#a3234a] w-fit"
                    >
                      View on Google Maps
                    </a>
                  ) : null}
                  {review.flag_content_uri ? (
                    <a
                      href={review.flag_content_uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-500 hover:text-neutral-400 w-fit"
                    >
                      Report review on Google
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <div className="flex justify-center gap-3 mt-4">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              className="p-2 rounded-lg border border-neutral-800 text-neutral-300 hover:border-neutral-600 transition-colors"
              aria-label="Scroll reviews left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              className="p-2 rounded-lg border border-neutral-800 text-neutral-300 hover:border-neutral-600 transition-colors"
              aria-label="Scroll reviews right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-6 pt-4 border-t border-neutral-800/60">
        <a
          href={GOOGLE_MAPS_ATTRIBUTION_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center shrink-0 min-h-[20px]"
          aria-label="Google Maps"
        >
          <img
            src={GOOGLE_MAPS_ATTRIBUTION_LOGO_URL}
            alt=""
            width={120}
            height={16}
            className="h-4 w-auto max-w-[140px]"
            loading="lazy"
            decoding="async"
          />
        </a>
        <p className="text-xs text-neutral-500 leading-relaxed">
          Review ratings and text are provided by{' '}
          <a
            href={GOOGLE_MAPS_ATTRIBUTION_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-300 hover:text-neutral-100 underline underline-offset-2"
          >
            Google Maps
          </a>
          .
        </p>
      </div>
    </section>
  )
}