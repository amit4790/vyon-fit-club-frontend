/**
 * ScrollToTop Component
 * Automatically scrolls to the top of the page when route changes
 */

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSectionWhenReady } from '../utils/scrollToSection'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (pathname === '/' && hash) {
      const sectionId = hash.replace(/^#/, '')
      if (sectionId) {
        scrollToSectionWhenReady(sectionId)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
