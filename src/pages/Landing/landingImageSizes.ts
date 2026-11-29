/** Responsive `sizes` for landing sections (below-fold). */

/**
 * Half-width image column (About, PersonalTraining, GroupTraining).
 *
 * Layout: `.landing-container` → `max-w-7xl` (80rem) + `px-4` | `sm:px-6` | `lg:px-8`;
 * grid `grid-cols-1 lg:grid-cols-2` with `lg:gap-12` (3rem).
 *
 * lg+ slot: (min(viewport, 80rem) − 4rem padding − 3rem gap) / 2
 * Below lg: single column — inner width = viewport minus horizontal padding (2rem or 3rem).
 */
export const LANDING_HALF_COLUMN_SIZES =
  '(min-width: 1024px) calc((min(100vw, 80rem) - 7rem) / 2), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)'

/**
 * Training zone card images (`md:grid-cols-3`, `gap-8` = 2rem between columns).
 *
 * md–lg slot: (min(viewport, 80rem) − 3rem padding − 4rem gaps) / 3
 * lg+ slot: (min(viewport, 80rem) − 4rem padding − 4rem gaps) / 3
 */
export const LANDING_ZONE_CARD_SIZES =
  '(min-width: 1024px) calc((min(100vw, 80rem) - 8rem) / 3), (min-width: 768px) calc((min(100vw, 80rem) - 7rem) / 3), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)'

/** Full-bleed CTA band. */
export const LANDING_FULL_WIDTH_SIZES = '100vw'