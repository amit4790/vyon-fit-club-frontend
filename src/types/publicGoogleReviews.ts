export type PublicGoogleReviewsStatus = 'available' | 'unconfigured' | 'unavailable'

export interface PublicGoogleReviewItem {
  rating: number
  text: string
  author_display_name: string
  author_photo_uri?: string | null
  author_profile_uri?: string | null
  relative_publish_time?: string | null
  google_maps_uri?: string | null
  flag_content_uri?: string | null
}

export interface PublicGoogleReviewsResponse {
  status: PublicGoogleReviewsStatus
  message?: string | null
  display_name?: string | null
  average_rating?: number | null
  total_rating_count?: number | null
  reviews: PublicGoogleReviewItem[]
}