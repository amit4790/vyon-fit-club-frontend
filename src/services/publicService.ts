import { httpClient } from '../api/http-client'
import type { PublicGoogleReviewsResponse } from '../types/publicGoogleReviews'
import type { PublicMembershipPlansResponse } from '../types/publicMembershipPlans'

/** One in-memory fetch per full page load (backend is not cached). */
let googleReviewsSession: PublicGoogleReviewsResponse | null = null
let googleReviewsInflight: Promise<PublicGoogleReviewsResponse> | null = null

export type EnquiryIntent = 'membership' | 'personal_training'

export interface WebsiteEnquiryPayload {
  full_name: string
  phone_number: string
  email?: string
  intent: EnquiryIntent
  plan_interest?: string
}

export interface WebsiteEnquiryResponse {
  message: string
  enquiry_id: number
}

export const publicService = {
  getMembershipPlans: () =>
    httpClient.get<PublicMembershipPlansResponse>('/public/membership-plans'),

  getGoogleReviews: (): Promise<PublicGoogleReviewsResponse> => {
    if (googleReviewsSession) {
      return Promise.resolve(googleReviewsSession)
    }
    if (!googleReviewsInflight) {
      googleReviewsInflight = httpClient
        .get<PublicGoogleReviewsResponse>('/public/google-reviews')
        .then((response) => {
          googleReviewsSession = response
          return response
        })
        .finally(() => {
          googleReviewsInflight = null
        })
    }
    return googleReviewsInflight
  },

  submitEnquiry: (payload: WebsiteEnquiryPayload) =>
    httpClient.post<WebsiteEnquiryResponse>('/public/enquiries', payload),
}
