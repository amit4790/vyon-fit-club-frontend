import type { PublicPageHeadMeta } from './site'

const TITLE_RE = /<title>[\s\S]*?<\/title>/i

/**
 * Build-time head patches for prerendered HTML shells (no DOM APIs).
 * Replaces existing SEO tags (multiline-safe) so homepage values cannot leak.
 */
export function patchIndexHtmlHead(
  html: string,
  meta: PublicPageHeadMeta,
  options?: PublicHeadValidationOptions,
): string {
  assertPatchableTemplate(html)

  let next = html
  next = replaceExactlyOne(next, TITLE_RE, `<title>${escapeHtml(meta.title)}</title>`)
  next = replaceMetaName(next, 'description', meta.description)
  next = replaceMetaName(next, 'robots', meta.robots)
  next = replaceCanonicalLink(next, meta.canonicalUrl)

  for (const [property, content] of meta.og) {
    next = replaceMetaProperty(next, property, content)
  }

  for (const [name, content] of meta.twitter) {
    next = replaceMetaName(next, name, content)
  }

  assertPublicHeadDocument(next, meta, options)
  return next
}

export type PublicHeadValidationOptions = {
  /** Fail if any of these appear in meta description or og:description (leak guard). */
  forbidInDescription?: string[]
}

/** Post-patch validation — throws so the build fails on duplicate or missing SEO tags. */
export function assertPublicHeadDocument(
  html: string,
  meta: PublicPageHeadMeta,
  options?: PublicHeadValidationOptions,
): void {
  if (countMatches(html, TITLE_RE) !== 1) {
    throw new Error('[prerender] Expected exactly one <title> after head patch')
  }

  assertCount(html, metaNamePattern('description'), 'meta name="description"', 1)
  assertCount(html, metaNamePattern('robots'), 'meta name="robots"', 1)
  assertCount(html, canonicalLinkPattern(), 'link rel="canonical"', 1)

  for (const [property] of meta.og) {
    assertCount(html, metaPropertyPattern(property), `meta property="${property}"`, 1)
  }

  for (const [name] of meta.twitter) {
    assertCount(html, metaNamePattern(name), `meta name="${name}"`, 1)
  }

  const description = extractMetaNameContent(html, 'description')
  const canonical = extractCanonicalHref(html)
  const ogUrl = extractMetaPropertyContent(html, 'og:url')

  if (description !== meta.description) {
    throw new Error('[prerender] Patched meta description does not match expected value')
  }
  if (canonical !== meta.canonicalUrl) {
    throw new Error('[prerender] Patched canonical does not match expected value')
  }
  if (ogUrl !== meta.canonicalUrl) {
    throw new Error('[prerender] Patched og:url does not match canonical')
  }

  if (options?.forbidInDescription?.length) {
    const ogDesc = extractMetaPropertyContent(html, 'og:description') ?? ''
    for (const forbidden of options.forbidInDescription) {
      if (description.includes(forbidden) || ogDesc.includes(forbidden)) {
        throw new Error(
          '[prerender] Homepage metadata leaked into location HTML (description)',
        )
      }
    }
  }
}

function assertPatchableTemplate(html: string): void {
  if (!html.includes('</head>')) {
    throw new Error('[prerender] HTML template missing </head>')
  }
  if (countMatches(html, TITLE_RE) !== 1) {
    throw new Error('[prerender] HTML template must contain exactly one <title>')
  }
  if (!metaNamePattern('description').test(html)) {
    throw new Error('[prerender] HTML template missing meta name="description"')
  }
  if (!canonicalLinkPattern().test(html)) {
    throw new Error('[prerender] HTML template missing link rel="canonical"')
  }
}

function assertCount(
  html: string,
  pattern: RegExp,
  label: string,
  expected: number,
): void {
  const count = countMatches(html, freshGlobal(pattern))
  if (count !== expected) {
    throw new Error(
      `[prerender] Expected ${expected} ${label} tag(s) after patch, found ${count}`,
    )
  }
}

function countMatches(html: string, pattern: RegExp): number {
  const re = freshGlobal(pattern)
  return (html.match(re) ?? []).length
}

function freshGlobal(pattern: RegExp): RegExp {
  return new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`)
}

function replaceExactlyOne(
  html: string,
  pattern: RegExp,
  replacement: string,
): string {
  if (countMatches(html, pattern) !== 1) {
    throw new Error('[prerender] Expected exactly one tag to replace')
  }
  return html.replace(pattern, replacement)
}

function replaceMetaName(html: string, name: string, content: string): string {
  return replaceAllButFirstWithOne(
    html,
    metaNamePattern(name),
    `<meta name="${name}" content="${escapeHtml(content)}" />`,
    `meta name="${name}"`,
  )
}

function replaceMetaProperty(
  html: string,
  property: string,
  content: string,
): string {
  return replaceAllButFirstWithOne(
    html,
    metaPropertyPattern(property),
    `<meta property="${property}" content="${escapeHtml(content)}" />`,
    `meta property="${property}"`,
  )
}

function replaceCanonicalLink(html: string, href: string): string {
  return replaceAllButFirstWithOne(
    html,
    canonicalLinkPattern(),
    `<link rel="canonical" href="${escapeHtml(href)}" />`,
    'link rel="canonical"',
  )
}

/** Remove duplicate matches; first match becomes the single replacement tag. */
function replaceAllButFirstWithOne(
  html: string,
  pattern: RegExp,
  replacement: string,
  label: string,
): string {
  const re = freshGlobal(pattern)
  if (!re.test(html)) {
    throw new Error(`[prerender] HTML template missing ${label}`)
  }
  const reReplace = freshGlobal(pattern)
  let first = true
  return html.replace(reReplace, () => {
    if (first) {
      first = false
      return replacement
    }
    return ''
  })
}

/** One <meta> element only — do not span across subsequent tags. */
const META_CHUNK = '(?:(?!<meta\\b)[\\s\\S])*?'

function metaNamePattern(name: string): RegExp {
  return new RegExp(
    `<meta\\b${META_CHUNK}\\bname\\s*=\\s*["']${escapeRegex(name)}["']${META_CHUNK}(?:\\/\\s*>|>)`,
    'gi',
  )
}

function metaPropertyPattern(property: string): RegExp {
  return new RegExp(
    `<meta\\b${META_CHUNK}\\bproperty\\s*=\\s*["']${escapeRegex(property)}["']${META_CHUNK}(?:\\/\\s*>|>)`,
    'gi',
  )
}

function canonicalLinkPattern(): RegExp {
  return new RegExp(
    `<link\\b(?:(?!<link\\b)[\\s\\S])*?\\brel\\s*=\\s*["']canonical["'](?:(?!<link\\b)[\\s\\S])*?(?:\\/\\s*>|>)`,
    'gi',
  )
}

function extractMetaNameContent(html: string, name: string): string {
  const re = freshGlobal(metaNamePattern(name))
  const match = re.exec(html)
  if (!match) {
    throw new Error(`[prerender] Could not read meta name="${name}" after patch`)
  }
  return readContentAttribute(match[0])
}

function extractMetaPropertyContent(html: string, property: string): string | null {
  const re = freshGlobal(metaPropertyPattern(property))
  const match = re.exec(html)
  if (!match) return null
  return readContentAttribute(match[0])
}

function extractCanonicalHref(html: string): string {
  const re = freshGlobal(canonicalLinkPattern())
  const match = re.exec(html)
  if (!match) {
    throw new Error('[prerender] Could not read canonical link after patch')
  }
  return readHrefAttribute(match[0])
}

function readContentAttribute(tag: string): string {
  const m = tag.match(/\bcontent\s*=\s*("([^"]*)"|'([^']*)')/i)
  if (!m) {
    throw new Error('[prerender] Meta tag missing content attribute')
  }
  return decodeHtmlEntities(m[2] ?? m[3] ?? '')
}

function readHrefAttribute(tag: string): string {
  const m = tag.match(/\bhref\s*=\s*("([^"]*)"|'([^']*)')/i)
  if (!m) {
    throw new Error('[prerender] Link tag missing href attribute')
  }
  return m[2] ?? m[3] ?? ''
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
}

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}