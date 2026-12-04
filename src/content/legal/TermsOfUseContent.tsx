import { BUSINESS_EMAIL, BUSINESS_NAME } from '../../data/businessInfo'
import { Link } from 'react-router-dom'
import { LegalSection, LegalTodo } from './LegalSection'

export const TERMS_TOC = [
  { id: 'intro', label: 'Introduction' },
  { id: 'relationship', label: 'Website vs membership' },
  { id: 'use', label: 'Using the website' },
  { id: 'enquiries', label: 'Enquiry submissions' },
  { id: 'ip', label: 'Intellectual property' },
  { id: 'accuracy', label: 'Content accuracy' },
  { id: 'external', label: 'External links' },
  { id: 'acceptable-use', label: 'Acceptable use' },
  { id: 'accounts', label: 'Accounts' },
  { id: 'liability', label: 'Limitation of liability' },
  { id: 'law', label: 'Governing law' },
  { id: 'changes', label: 'Changes' },
  { id: 'contact', label: 'Contact' },
  { id: 'membership-docs', label: 'Membership documents' },
] as const

export function TermsOfUseContent() {
  return (
    <>
      <LegalSection id="intro" title="1. Introduction">
        <p>
          These Website Terms of Use ({'"'}Terms{'"'}) govern access to <strong>www.vyonfitclub.com</strong>{' '}
          and related web pages operated by {BUSINESS_NAME}. By using the website, you agree to these
          Terms. If you do not agree, please do not use the site.
        </p>
      </LegalSection>

      <LegalSection id="relationship" title="2. Website terms vs gym membership agreements">
        <p>
          <strong>Important:</strong> These Terms apply to the <strong>website and online
          applications</strong>. Joining {BUSINESS_NAME} as a member, paying fees, using the
          facility, personal training, freezes, cancellations or refunds are governed by{' '}
          <strong>separate membership and service agreements</strong> (and facility rules) provided
          at enrolment or by staff — not by this webpage alone.
        </p>
        <p>
          Marketing content on the website (including plan descriptions without prices) is for
          general information. Offers and pricing are confirmed by our team when you enquire or
          sign up.
        </p>
      </LegalSection>

      <LegalSection id="use" title="3. Using the website">
        <p>
          You may use the website for lawful, personal purposes: viewing information about our gym,
          contacting us, submitting enquiries, and (where available) progressing registration or
          account access offered by us.
        </p>
        <p>
          Signed-in areas (admin, member, trainer, gym tablet) are restricted to authorised users.
          You must not attempt to access areas or data you are not permitted to use.
        </p>
      </LegalSection>

      <LegalSection id="enquiries" title="4. Enquiry submissions">
        <p>
          When you submit an enquiry, you confirm that the contact details you provide are accurate
          and that you consent to us using them to respond about membership, training or visits.
          See our{' '}
          <Link to="/privacy" className="text-[#8B1E3F] underline underline-offset-2">
            Privacy Policy
          </Link>{' '}
          for how enquiry data is handled.
        </p>
        <p>
          Submitting an enquiry does not create a membership contract or reserve a specific price or
          slot until we confirm separately.
        </p>
      </LegalSection>

      <LegalSection id="ip" title="5. Intellectual property">
        <p>
          The website design, branding, text, images and software are owned by {BUSINESS_NAME} or its
          licensors. You may not copy, scrape, republish or exploit site content for commercial
          purposes without our written permission, except as allowed by law.
        </p>
      </LegalSection>

      <LegalSection id="accuracy" title="6. Accuracy of website content">
        <p>
          We aim to keep information (including opening hours, services and facility descriptions)
          accurate. Content may change; errors may occur. We may update the site without notice.
          Always confirm important details (hours, pricing, class availability) with our team before
          relying on them.
        </p>
      </LegalSection>

      <LegalSection id="external" title="7. External links">
        <p>
          The website may link to third-party sites (for example Google Maps, social media, or
          partners). We are not responsible for their content or privacy practices. Use them at your
          own risk and review their terms.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" title="8. Acceptable use">
        <p>You must not:</p>
        <ul>
          <li>Use the site to transmit unlawful, harmful or misleading material</li>
          <li>Attempt to probe, disrupt or gain unauthorised access to our systems or data</li>
          <li>Impersonate another person or misuse another user{'"'}s credentials</li>
          <li>Use automated means to scrape or overload the site without permission</li>
        </ul>
      </LegalSection>

      <LegalSection id="accounts" title="9. Accounts">
        <p>
          Where you create or use an account, you are responsible for safeguarding your password and
          for activity under your account. Notify us promptly if you suspect unauthorised access.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="10. Limitation of liability">
        <p>
          To the maximum extent permitted by <strong>applicable law in India</strong>, {BUSINESS_NAME}{' '}
          and its operators are not liable for indirect, incidental or consequential damages arising
          from use of the website. Our total liability for claims relating to the website is limited
          to the amount you paid us for website-specific paid services in the twelve months before
          the claim (if any), or zero for free browsing.
        </p>
        <p>
          Nothing in these Terms excludes liability that cannot be excluded under applicable law
          (including certain consumer rights where they apply).
        </p>
        <LegalTodo>
          Have counsel review liability caps and consumer-law applicability for your business model.
        </LegalTodo>
      </LegalSection>

      <LegalSection id="law" title="11. Governing law and disputes">
        <LegalTodo>
          Confirm preferred courts/venue (e.g. Gurugram, Haryana) and whether arbitration applies.
        </LegalTodo>
        <p>
          These Terms are governed by the laws of <strong>India</strong>. Disputes relating to the
          website should be raised with us first at{' '}
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a> so we can try to resolve them
          informally.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="12. Changes">
        <p>
          We may revise these Terms. Continued use after the last updated date constitutes acceptance
          of the revised Terms for website use.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="13. Contact">
        <p>
          Questions about these Terms: <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
        </p>
      </LegalSection>

      <LegalSection id="membership-docs" title="14. Related membership documents (outline)">
        <p>
          The following gym-membership topics are <strong>not</strong> part of these Website Terms.
          They are listed as separate documents for owner approval before publication:
        </p>
        <ul>
          <li>Membership Agreement</li>
          <li>Membership Fees and GST</li>
          <li>Membership Validity</li>
          <li>Cancellation and Refund Policy</li>
          <li>Membership Freeze Policy</li>
          <li>Membership Transfer Policy</li>
          <li>Personal Training Terms</li>
          <li>Gym Rules and Code of Conduct</li>
          <li>Health Declaration and Exercise Risk Acknowledgement</li>
        </ul>
        <p>
          <Link
            to="/legal/membership-policy-outline"
            className="text-[#8B1E3F] underline underline-offset-2"
          >
            View proposed structure and owner TODOs (draft, not a contract)
          </Link>
        </p>
      </LegalSection>
    </>
  )
}