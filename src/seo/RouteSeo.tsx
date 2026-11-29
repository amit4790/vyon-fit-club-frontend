import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applyHomeDocumentMeta, applyNoIndexDocumentMeta } from './documentMeta'
import { isPrivateAppRoute } from './site'

/**
 * Syncs document title and robots meta when client-side routes change.
 * Defaults in index.html cover the initial HTML response; this keeps SPA navigations consistent.
 */
export function RouteSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (isPrivateAppRoute(pathname)) {
      applyNoIndexDocumentMeta()
    } else {
      applyHomeDocumentMeta()
    }
  }, [pathname])

  return null
}