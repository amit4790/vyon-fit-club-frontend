import type { NavigateFunction } from 'react-router-dom'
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
    if (pathname === '/') {
      scrollToSection(sectionId)
      return
    }
    navigate({ pathname: '/', hash: sectionId })
    return
  }
  navigate(target)
}