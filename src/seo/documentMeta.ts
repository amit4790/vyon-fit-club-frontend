import {
  getHomePageHeadMeta,
  getLocationSushantLokHeadMeta,
  getMembershipPolicyOutlineHeadMeta,
  getPrivacyPolicyHeadMeta,
  getTermsOfServiceHeadMeta,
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

function applyPublicPageHeadMeta(meta: ReturnType<typeof getHomePageHeadMeta>): void {
  document.title = meta.title

  upsertMeta(
    'meta[name="description"]',
    () => {
      const m = document.createElement('meta')
      m.name = 'description'
      return m
    },
    meta.description,
  )

  upsertMeta(
    'meta[name="robots"]',
    () => {
      const m = document.createElement('meta')
      m.name = 'robots'
      return m
    },
    meta.robots,
  )

  upsertLink('canonical', meta.canonicalUrl)

  for (const [property, content] of meta.og) {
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

  for (const [name, content] of meta.twitter) {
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

export function applyHomeDocumentMeta(): void {
  applyPublicPageHeadMeta(getHomePageHeadMeta())
}

export function applyLocationSushantLokDocumentMeta(): void {
  applyPublicPageHeadMeta(getLocationSushantLokHeadMeta())
}

export function applyPrivacyPolicyDocumentMeta(): void {
  applyPublicPageHeadMeta(getPrivacyPolicyHeadMeta())
}

export function applyTermsOfServiceDocumentMeta(): void {
  applyPublicPageHeadMeta(getTermsOfServiceHeadMeta())
}

export function applyMembershipPolicyOutlineDocumentMeta(): void {
  applyPublicPageHeadMeta(getMembershipPolicyOutlineHeadMeta())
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