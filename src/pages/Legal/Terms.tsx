import { LegalDocumentLayout } from './LegalDocumentLayout'
import { TERMS_TOC, TermsOfUseContent } from '../../content/legal/TermsOfUseContent'

export default function TermsOfServicePage() {
  return (
    <LegalDocumentLayout title="Website Terms of Use" toc={TERMS_TOC}>
      <TermsOfUseContent />
    </LegalDocumentLayout>
  )
}