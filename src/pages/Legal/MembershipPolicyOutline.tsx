import { Link } from 'react-router-dom'
import { LegalDocumentLayout } from './LegalDocumentLayout'
import { MEMBERSHIP_POLICY_OUTLINE } from '../../content/legal/membershipPolicyOutline'
import { TERMS_OF_SERVICE_PATH } from '../../seo/site'

const OUTLINE_TOC = MEMBERSHIP_POLICY_OUTLINE.map((s) => ({
  id: s.id,
  label: s.title,
}))

export default function MembershipPolicyOutlinePage() {
  return (
    <LegalDocumentLayout title="Membership & facility policies — proposed outline" toc={OUTLINE_TOC}>
      <p className="text-neutral-400 text-sm leading-relaxed mb-8">
        This page is an <strong className="text-neutral-200">internal planning outline</strong> for
        gym membership and facility legal documents. It is <strong>not</strong> a contract and does
        not set refund, freeze or cancellation rules. Publish separate member-facing pages only after
        owner and counsel approval.
      </p>

      {MEMBERSHIP_POLICY_OUTLINE.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-28 border-t border-border-light/80 pt-8 first:border-t-0 first:pt-0"
        >
          <h2 className="text-lg font-semibold text-neutral-100 mb-2">{section.title}</h2>
          <p className="text-sm text-neutral-400 mb-4 leading-relaxed">{section.purpose}</p>
          <div className="rounded-lg border border-amber-900/50 bg-amber-950/30 px-4 py-3 text-amber-100/90 text-sm">
            <p className="font-semibold text-amber-200 mb-2">Owner confirmation needed</p>
            <ul className="list-disc pl-5 space-y-1">
              {section.ownerTodos.map((todo) => (
                <li key={todo}>{todo}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <p className="mt-10 text-sm text-neutral-500">
        <Link to={TERMS_OF_SERVICE_PATH} className="text-[#8B1E3F] underline underline-offset-2">
          Back to Website Terms of Use
        </Link>
      </p>
    </LegalDocumentLayout>
  )
}