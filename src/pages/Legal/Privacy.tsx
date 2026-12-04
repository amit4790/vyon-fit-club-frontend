import { LegalDocumentLayout } from './LegalDocumentLayout'
import { PRIVACY_TOC, PrivacyPolicyContent } from '../../content/legal/PrivacyPolicyContent'

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout title="Privacy Policy" toc={PRIVACY_TOC}>
      <PrivacyPolicyContent />
    </LegalDocumentLayout>
  )
}