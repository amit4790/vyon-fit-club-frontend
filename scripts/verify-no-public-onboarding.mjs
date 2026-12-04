/**
 * CI guard: public /register and /payment must not mount legacy onboarding components.
 */
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const routerPath = join(root, 'src', 'router', 'index.tsx')
const router = readFileSync(routerPath, 'utf8')

const forbidden = [
  'pages/Registration',
  'pages/Payment',
  'import Registration',
  'import Payment',
  '<Registration',
  '<Payment',
]

const hits = forbidden.filter((needle) => router.includes(needle))
if (hits.length > 0) {
  console.error('[verify-no-public-onboarding] Forbidden patterns in router:', hits)
  process.exit(1)
}

if (!router.includes('MembershipEnquiryOnly')) {
  console.error('[verify-no-public-onboarding] Expected MembershipEnquiryOnly for legacy URLs')
  process.exit(1)
}

console.log('[verify-no-public-onboarding] OK')