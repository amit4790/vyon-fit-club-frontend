import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  applyHomeDocumentMeta,
  applyLocationSushantLokDocumentMeta,
  applyMembershipsMarketingDocumentMeta,
  applyNoIndexDocumentMeta,
  applyPrivacyPolicyDocumentMeta,
  applyTermsOfServiceDocumentMeta,
} from './documentMeta'
import {
  isPrivateAppRoute,
  LOCATION_SUSHANT_LOK_PATH,
  MEMBERSHIPS_MARKETING_PATH,
  PRIVACY_POLICY_PATH,
  TERMS_OF_SERVICE_PATH,
} from './site'

/**
 * Syncs document title and robots meta when client-side routes change.
 * Defaults in index.html cover the initial HTML response; this keeps SPA navigations consistent.
 */
export function RouteSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === PRIVACY_POLICY_PATH) {
      applyPrivacyPolicyDocumentMeta()
    } else if (pathname === TERMS_OF_SERVICE_PATH) {
      applyTermsOfServiceDocumentMeta()
    } else if (isPrivateAppRoute(pathname)) {
      applyNoIndexDocumentMeta()
    } else if (pathname === LOCATION_SUSHANT_LOK_PATH) {
      applyLocationSushantLokDocumentMeta()
    } else if (pathname === MEMBERSHIPS_MARKETING_PATH) {
      applyMembershipsMarketingDocumentMeta()
    } else {
      applyHomeDocumentMeta()
    }
  }, [pathname])

  return null
}