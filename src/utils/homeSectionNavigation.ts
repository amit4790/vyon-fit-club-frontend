import type { NavigateFunction } from 'react-router-dom'
import { MEMBERSHIPS_MARKETING_PATH } from '../seo/site'
import { scrollToSection } from './scrollToSection'

/**
 * Homepage in-page section link: scroll on `/`, otherwise route to `/#section` for ScrollToTop.
 */
export function navigateToHomeSection(
  navigate: NavigateFunction,
  pathname: string,
  target: string,
): void {
  if (target.startsWith('#')) {
    const sectionId = target.slice(1)
    if (sectionId === 'memberships') {
      if (pathname === '/') {
        scrollToSection(sectionId)
        return
      }
      if (pathname === MEMBERSHIPS_MARKETING_PATH) {
        scrollToSection(sectionId)
        return
      }
      navigate(MEMBERSHIPS_MARKETING_PATH)
      return
    }
    if (pathname === '/') {
      scrollToSection(sectionId)
      return
    }
    navigate({ pathname: '/', hash: sectionId })
    return
  }
  navigate(target)
}