import { GYM_JSON_LD } from './exerciseGymJsonLd'

export function GymJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(GYM_JSON_LD) }}
    />
  )
}