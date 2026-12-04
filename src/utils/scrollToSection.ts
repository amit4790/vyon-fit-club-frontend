export function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId)
  element?.scrollIntoView({ behavior: 'smooth' })
}

/** Retry until the target section exists (e.g. after navigating to `/` from another route). */
export function scrollToSectionWhenReady(sectionId: string, attemptsLeft = 24) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    return
  }
  if (attemptsLeft <= 0) {
    return
  }
  requestAnimationFrame(() => scrollToSectionWhenReady(sectionId, attemptsLeft - 1))
}
