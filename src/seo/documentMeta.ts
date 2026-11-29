import {
  DEFAULT_OG_IMAGE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_URL,
} from './site'

function upsertMeta(
  selector: string,
  create: () => HTMLMetaElement,
  content: string,
): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

export function applyHomeDocumentMeta(): void {
  document.title = HOME_TITLE

  upsertMeta(
    'meta[name="description"]',
    () => {
      const m = document.createElement('meta')
      m.name = 'description'
      return m
    },
    HOME_DESCRIPTION,
  )

  upsertMeta(
    'meta[name="robots"]',
    () => {
      const m = document.createElement('meta')
      m.name = 'robots'
      return m
    },
    'index, follow',
  )

  upsertLink('canonical', `${SITE_URL}/`)

  const ogPairs: [string, string][] = [
    ['og:type', 'website'],
    ['og:url', `${SITE_URL}/`],
    ['og:title', HOME_TITLE],
    ['og:description', HOME_DESCRIPTION],
    ['og:image', DEFAULT_OG_IMAGE],
    ['og:site_name', 'Vyon Fit Club'],
  ]
  for (const [property, content] of ogPairs) {
    upsertMeta(
      `meta[property="${property}"]`,
      () => {
        const m = document.createElement('meta')
        m.setAttribute('property', property)
        return m
      },
      content,
    )
  }

  const twitterPairs: [string, string][] = [
    ['twitter:card', 'summary_large_image'],
    ['twitter:title', HOME_TITLE],
    ['twitter:description', HOME_DESCRIPTION],
    ['twitter:image', DEFAULT_OG_IMAGE],
  ]
  for (const [name, content] of twitterPairs) {
    upsertMeta(
      `meta[name="${name}"]`,
      () => {
        const m = document.createElement('meta')
        m.name = name
        return m
      },
      content,
    )
  }
}

export function applyNoIndexDocumentMeta(): void {
  document.title = 'Vyon Fit Club'

  upsertMeta(
    'meta[name="robots"]',
    () => {
      const m = document.createElement('meta')
      m.name = 'robots'
      return m
    },
    'noindex, nofollow',
  )
}