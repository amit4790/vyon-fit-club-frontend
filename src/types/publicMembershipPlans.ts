/** Public marketing catalog from GET /api/public/membership-plans */

export interface PublicMembershipPlanOption {
  variant: string | null
  duration_months: number
  duration_label: string
  base_price: number
  tax_percent: number
  tax_amount: number
  total_price: number
}

export interface PublicMembershipPlanFamily {
  family: string
  description: string
  includes: string[]
  options: PublicMembershipPlanOption[]
}

export interface PublicMembershipPlansResponse {
  message: string
  data: PublicMembershipPlanFamily[]
}