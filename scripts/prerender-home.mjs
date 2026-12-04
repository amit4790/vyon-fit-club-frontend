/**
 * Post-build: prerender public marketing pages into static HTML shells.
 * - `/` → dist/index.html
 * - `/location/sushant-lok` → dist/location/sushant-lok/index.html
 * - `/memberships` → dist/memberships/index.html
 * Anonymous visitor only (localStorage stubbed in SSR entry via setup-globals).
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const distDir = join(here, '..', 'dist')
const indexPath = join(distDir, 'index.html')
const ssrEntry = join(distDir, 'ssr', 'entry-prerender.js')
const locationDir = join(distDir, 'location', 'sushant-lok')
const locationIndexPath = join(locationDir, 'index.html')

let renderHomeMarkup
let buildLocationSushantLokIndexHtml
let buildMembershipsMarketingIndexHtml
try {
  const moduleUrl = pathToFileURL(ssrEntry).href
  ;({
    renderHomeMarkup,
    buildLocationSushantLokIndexHtml,
    buildMembershipsMarketingIndexHtml,
  } = await import(moduleUrl))
} catch (err) {
  console.error('[prerender] Failed to load SSR bundle:', ssrEntry)
  console.error(err)
  process.exit(1)
}

let templateHtml
try {
  templateHtml = readFileSync(indexPath, 'utf8')
} catch (err) {
  console.error('[prerender] Missing dist/index.html — run vite build first')
  console.error(err)
  process.exit(1)
}

const rootPattern = /<div id="root">\s*<\/div>/
if (!rootPattern.test(templateHtml)) {
  console.error('[prerender] Could not find empty #root in dist/index.html')
  process.exit(1)
}

let homeMarkup
try {
  homeMarkup = renderHomeMarkup()
} catch (err) {
  console.error('[prerender] renderHomeMarkup() failed')
  console.error(err)
  process.exit(1)
}

if (!homeMarkup || homeMarkup.trim().length === 0) {
  console.error('[prerender] Empty homepage markup — aborting build')
  process.exit(1)
}

const homeHtml = templateHtml.replace(
  rootPattern,
  `<div id="root">${homeMarkup}</div>`,
)
writeFileSync(indexPath, homeHtml, 'utf8')
console.log(
  `[prerender] Homepage: injected ${(Buffer.byteLength(homeMarkup, 'utf8') / 1024).toFixed(1)} KiB into dist/index.html`,
)

let locationHtml
try {
  locationHtml = buildLocationSushantLokIndexHtml(templateHtml)
} catch (err) {
  console.error('[prerender] buildLocationSushantLokIndexHtml() failed')
  console.error(err)
  process.exit(1)
}

if (!locationHtml.includes('<div id="root">') || locationHtml.includes('<div id="root"></div>')) {
  console.error('[prerender] Location HTML missing populated #root')
  process.exit(1)
}

mkdirSync(locationDir, { recursive: true })
writeFileSync(locationIndexPath, locationHtml, 'utf8')
console.log(
  `[prerender] Location: wrote dist/location/sushant-lok/index.html (${(Buffer.byteLength(locationHtml, 'utf8') / 1024).toFixed(1)} KiB)`,
)

const membershipsDir = join(distDir, 'memberships')
const membershipsIndexPath = join(membershipsDir, 'index.html')

let membershipsHtml
try {
  membershipsHtml = buildMembershipsMarketingIndexHtml(templateHtml)
} catch (err) {
  console.error('[prerender] buildMembershipsMarketingIndexHtml() failed')
  console.error(err)
  process.exit(1)
}

if (
  !membershipsHtml.includes('<div id="root">') ||
  membershipsHtml.includes('<div id="root"></div>')
) {
  console.error('[prerender] Memberships HTML missing populated #root')
  process.exit(1)
}

mkdirSync(membershipsDir, { recursive: true })
writeFileSync(membershipsIndexPath, membershipsHtml, 'utf8')
console.log(
  `[prerender] Memberships: wrote dist/memberships/index.html (${(Buffer.byteLength(membershipsHtml, 'utf8') / 1024).toFixed(1)} KiB)`,
)