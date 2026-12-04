import { httpClient } from '../api/http-client'
import type { PublicGoogleReviewsResponse } from '../types/publicGoogleReviews'
import type { PublicMembershipPlansResponse } from '../types/publicMembershipPlans'

/** Transient in-flight dedupe only (no resolved response cache). */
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
    if (!googleReviewsInflight) {
      googleReviewsInflight = httpClient
        .get<PublicGoogleReviewsResponse>('/public/google-reviews', {
          headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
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
