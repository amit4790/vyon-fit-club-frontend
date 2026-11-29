/**
 * Post-build: inject static homepage markup into dist/index.html.
 * Anonymous visitor only (localStorage stubbed in SSR entry via setup-globals).
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const distDir = join(here, '..', 'dist')
const indexPath = join(distDir, 'index.html')
const ssrEntry = join(distDir, 'ssr', 'entry-prerender.js')

let renderHomeMarkup
try {
  const moduleUrl = pathToFileURL(ssrEntry).href
  ;({ renderHomeMarkup } = await import(moduleUrl))
} catch (err) {
  console.error('[prerender] Failed to load SSR bundle:', ssrEntry)
  console.error(err)
  process.exit(1)
}

let staticMarkup
try {
  staticMarkup = renderHomeMarkup()
} catch (err) {
  console.error('[prerender] renderHomeMarkup() failed')
  console.error(err)
  process.exit(1)
}

if (!staticMarkup || staticMarkup.trim().length === 0) {
  console.error('[prerender] Empty markup — aborting build')
  process.exit(1)
}

let indexHtml
try {
  indexHtml = readFileSync(indexPath, 'utf8')
} catch (err) {
  console.error('[prerender] Missing dist/index.html — run vite build first')
  console.error(err)
  process.exit(1)
}

const rootPattern = /<div id="root">\s*<\/div>/
if (!rootPattern.test(indexHtml)) {
  console.error('[prerender] Could not find empty #root in dist/index.html')
  process.exit(1)
}

const nextHtml = indexHtml.replace(
  rootPattern,
  `<div id="root">${staticMarkup}</div>`,
)

writeFileSync(indexPath, nextHtml, 'utf8')
console.log(
  `[prerender] Injected ${(Buffer.byteLength(staticMarkup, 'utf8') / 1024).toFixed(1)} KiB into dist/index.html`,
)