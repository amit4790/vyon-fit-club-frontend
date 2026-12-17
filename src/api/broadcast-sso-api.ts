import { API_ENDPOINTS } from './config'
import { httpClient } from './http-client'

export type BroadcastSsoHandoffResponse = {
  success: boolean
  code: string
  expires_in: number
  callback_url: string
}

/** Issue a Broadcast SSO handoff via Vyon backend (ADMIN / SUPER_ADMIN). */
export async function issueBroadcastSsoHandoff(): Promise<BroadcastSsoHandoffResponse> {
  return httpClient.post<BroadcastSsoHandoffResponse>(API_ENDPOINTS.ADMIN_BROADCAST_SSO)
}