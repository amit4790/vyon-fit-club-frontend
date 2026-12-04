import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE,
} from '../../data/businessInfo'
import { LegalSection } from './LegalSection'

export const PRIVACY_TOC = [
  { id: 'intro', label: 'Introduction' },
  { id: 'controller', label: 'Who we are' },
  { id: 'scope', label: 'Scope' },
  { id: 'website-enquiries', label: 'Website enquiries' },
  { id: 'accounts', label: 'Accounts and onboarding' },
  { id: 'members', label: 'Member and gym operations' },
  { id: 'health-data', label: 'Health and assessment data' },
  { id: 'purposes', label: 'Why we use information' },
  { id: 'processors', label: 'Hosting and service providers' },
  { id: 'retention', label: 'Retention and deletion' },
  { id: 'sharing', label: 'Sharing and disclosures' },
  { id: 'security', label: 'Security' },
  { id: 'rights', label: 'Your choices and rights' },
  { id: 'children', label: 'Children' },
  { id: 'changes', label: 'Changes' },
  { id: 'contact', label: 'Contact' },
] as const

export function PrivacyPolicyContent() {
  return (
    <>
      <LegalSection id="intro" title="1. Introduction">
        <p>
          This Privacy Policy is a <strong>draft</strong> explaining how {BUSINESS_NAME} (
          {'"'}we{'"'}, {'"'}us{'"'}, {'"'}our{'"'}) may collect, use, store and protect personal
          information when you use <strong>www.vyonfitclub.com</strong> and related member or
          staff-facing applications that connect to our backend API. It is not a final policy until
          owner and counsel approve and we publish it as such.
        </p>
      </LegalSection>

      <LegalSection id="controller" title="2. Who we are">
        <p>
          <strong>Trading name:</strong> {BUSINESS_NAME}
          <br />
          <strong>Premises:</strong> {BUSINESS_ADDRESS_LINES.join(', ')}
          <br />
          <strong>Email:</strong> {BUSINESS_EMAIL}
          <br />
          <strong>Phone:</strong> {BUSINESS_PHONE}
        </p>
        <p>
          The <strong>registered legal entity name</strong> and any registered office address (if
          different from the gym premises) are not yet published in this draft. Contact us at{' '}
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a> if you need that information.
        </p>
      </LegalSection>

      <LegalSection id="scope" title="3. Scope">
        <p>This draft covers:</p>
        <ul>
          <li>Visitors to our public website (including location pages and enquiry forms).</li>
          <li>
            Users who use onboarding or registration screens on the website (fields and backend
            calls are described below).
          </li>
          <li>
            Members, trainers and staff who sign in to member, trainer, gym-tablet or admin areas.
          </li>
        </ul>
        <p>
          In-gym membership contracts, refunds, freezes and facility rules are{' '}
          <strong>not</strong> fully described here. Those belong in separate membership agreements
          at joining.
        </p>
      </LegalSection>

      <LegalSection id="website-enquiries" title="4. Information we collect — website enquiries">
        <p>
          When you submit a <strong>website enquiry</strong> (membership or personal training), the
          frontend sends a JSON payload to{' '}
          <code className="text-neutral-300">POST /api/public/enquiries</code> via our HTTP client (
          <code className="text-neutral-300">publicService.submitEnquiry</code>):
        </p>
        <ul>
          <li>
            <code>full_name</code>, <code>phone_number</code>, <code>intent</code> (membership or
            personal_training)
          </li>
          <li>
            Optional: <code>email</code>, <code>plan_interest</code>
          </li>
        </ul>
        <p>
          The response includes an <code>enquiry_id</code>. Staff can view and update enquiries in
          the admin area. This repository does not integrate a separate third-party CRM for that
          step.
        </p>
      </LegalSection>

      <LegalSection id="accounts" title="5. Information we collect — accounts and onboarding">
        <p>
          <strong>Login:</strong> The frontend calls <code className="text-neutral-300">POST /api/auth/login</code>{' '}
          and, on success, stores an authentication token and basic profile fields in browser{' '}
          <strong>local storage</strong> (including <code>authToken</code>, <code>userRole</code>,{' '}
          <code>userName</code>, <code>userId</code>, <code>userEmail</code>) until you log out or
          clear site data.
        </p>
        <p>
          <strong>Onboarding UI:</strong> The <code>/register</code> screen collects name, email,
          phone, age, gender, emergency contact and password fields. Those values are passed to later
          onboarding steps via in-browser navigation state. The payment step in this codebase calls{' '}
          <code className="text-neutral-300">adminService.createMember</code> with profile fields
          (not the password) and uses the same HTTP client that attaches an Authorization header{' '}
          <strong>only when a token is already in local storage</strong>. There is no separate
          public member-registration API defined in the frontend API configuration today.
        </p>
        <p>
          Whether self-service checkout is enabled in production, and how passwords become member
          login credentials, must be confirmed operationally before this section is treated as final.
        </p>
      </LegalSection>

      <LegalSection id="members" title="6. Information we collect — members and gym operations">
        <p>
          When members are created or managed through staff tools, the backend may store profile and
          operational data used in the app, such as:
        </p>
        <ul>
          <li>Contact details, date of birth, gender, emergency contacts</li>
          <li>Membership plans, subscriptions, invoices and payment status</li>
          <li>Attendance and access-control identifiers linked to enrolled devices</li>
          <li>Trainer assignments and operational notes where used</li>
        </ul>
        <p>
          Access-control devices integrate with our backend; device identifiers may be linked to
          member profiles for facility access where enrolled.
        </p>
      </LegalSection>

      <LegalSection id="health-data" title="7. Health, fitness and body assessment data">
        <p>
          Body assessment flows in the application may record assessment dates, metrics, progress
          data, and structured medical questionnaire responses (conditions, injuries, medications,
          restrictions, goals and related fields). This information is sensitive and should be limited
          to authorised staff.
        </p>
        <p>
          Consent text, retention periods and any parallel paper forms are not specified in this
          draft; contact us or wait for the published policy.
        </p>
      </LegalSection>

      <LegalSection id="purposes" title="8. Why we use personal information">
        <ul>
          <li>Respond to enquiries and provide membership or training information</li>
          <li>Operate accounts, memberships, billing and facility access</li>
          <li>Provide training services, assessments and member support</li>
          <li>Maintain security of our systems and prevent misuse</li>
          <li>Comply with law or defend legal claims where applicable</li>
        </ul>
        <p>
          A search of this frontend repository did not find advertising pixels or analytics tags in
          source at the time this draft was prepared. If analytics or marketing tags are added
          later, this policy should be updated before they go live.
        </p>
      </LegalSection>

      <LegalSection id="processors" title="9. Storage, processing and service providers">
        <p>Based on configuration in this repository and typical deployment:</p>
        <ul>
          <li>
            <strong>Website:</strong> Built and deployed as a static/Vite application (Vercel is used
            for production hosting configuration in this project).
          </li>
          <li>
            <strong>API:</strong> The production build points{' '}
            <code className="text-neutral-300">VITE_API_BASE_URL</code> at{' '}
            <code className="text-neutral-300">https://vyon-fit-club-backend.onrender.com</code> (see{' '}
            <code className="text-neutral-300">.env.production</code>). Member and enquiry data are
            processed by that backend and its database.
          </li>
          <li>
            <strong>Maps:</strong> Google Maps embeds and links for directions; Google{'"'}s policies
            apply to map interactions.
          </li>
          <li>
            <strong>Social:</strong> Outbound links to Facebook and Instagram in the footer (no
            embedded social widgets in this codebase).
          </li>
        </ul>
        <p>
          Additional providers (payment gateways, email/SMS/WhatsApp, accounting, backups, CDN/DNS) may
          process data in production but are <strong>not exhaustively listed</strong> here. Contact{' '}
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a> for an up-to-date list before
          relying on this draft.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="10. Retention and deletion">
        <p>
          <strong>Specific retention periods are not published in this draft.</strong> We expect to
          keep information as needed for the purposes above and as required by applicable law
          (including tax and accounting obligations in India, where relevant).
        </p>
        <p>
          For erasure or access requests, contact{' '}
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>. Response processes and timelines
          will be confirmed when this policy is final.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="11. Sharing and disclosures">
        <p>This draft does not describe selling personal information. Sharing may include:</p>
        <ul>
          <li>Infrastructure providers that host or operate the website and API</li>
          <li>Professional advisers where necessary (e.g. accountants, lawyers)</li>
          <li>When required by law, court order or government authority</li>
          <li>To protect rights, safety and property where appropriate</li>
        </ul>
        <p>
          Whether trainers, contractors or other third parties receive member lists, and on what
          terms, is not finalised in this draft.
        </p>
      </LegalSection>

      <LegalSection id="security" title="12. Security practices">
        <p>
          The website and API use HTTPS in production URLs configured in this project. Signed-in
          areas rely on access controls and bearer tokens. No system is completely secure; use strong
          passwords and protect login details.
        </p>
        <p>
          Detailed internal security policies (access roles, incident contacts, backup practices) are
          not published in this draft.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="13. Your choices and privacy requests">
        <p>You may:</p>
        <ul>
          <li>Omit optional enquiry fields such as email</li>
          <li>Request access, correction or deletion subject to applicable law and our obligations</li>
          <li>Clear browser storage or log out of signed-in sessions</li>
        </ul>
        <p>
          Privacy requests: <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>. Applicable
          rights under Indian privacy law depend on your situation; we will address requests when this
          policy is final.
        </p>
      </LegalSection>

      <LegalSection id="children" title="14. Children">
        <p>
          Services are intended for adults seeking gym membership unless we explicitly offer
          programmes for minors with guardian consent. If you believe a child provided personal
          information inappropriately, contact us.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="15. Changes to this policy">
        <p>
          We may update this draft as our website, systems or legal requirements change. When a final
          policy is published, we will show a <strong>publication date</strong> and update indexing
          only when deliberate.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="16. Contact">
        <p>
          {BUSINESS_NAME}
          <br />
          {BUSINESS_ADDRESS_LINES.join(', ')}
          <br />
          Email: <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
          <br />
          Phone: {BUSINESS_PHONE}
        </p>
      </LegalSection>
    </>
  )
}