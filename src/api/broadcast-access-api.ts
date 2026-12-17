import { API_ENDPOINTS } from './config'
import { httpClient } from './http-client'

export type BroadcastAccessResponse = {
  success: boolean
  organization_entitled: boolean
  user_can_launch: boolean
}

/** Resolve Broadcast nav eligibility (ADMIN / SUPER_ADMIN only). */
export async function fetchBroadcastAccess(): Promise<BroadcastAccessResponse> {
  return httpClient.get<BroadcastAccessResponse>(API_ENDPOINTS.ADMIN_BROADCAST_ACCESS)
}