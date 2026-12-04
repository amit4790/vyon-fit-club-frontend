import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE,
} from '../../data/businessInfo'
import { ENTITY_LEGAL_NAME_TODO } from './constants'
import { LegalSection, LegalTodo } from './LegalSection'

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
        This Privacy Policy explains how {BUSINESS_NAME} ({'"'}we{'"'}, {'"'}us{'"'}, {'"'}our{'"'})
        collects, uses, stores and protects personal information when you use{' '}
        <strong>www.vyonfitclub.com</strong> and related member or staff-facing applications that
        connect to our systems.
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
      <p>{ENTITY_LEGAL_NAME_TODO}</p>
      <LegalTodo>
        Name a privacy contact (email or role) and whether a Data Protection Officer or grievance
        officer is required for your organisation under applicable Indian law.
      </LegalTodo>
    </LegalSection>

    <LegalSection id="scope" title="3. Scope">
      <p>This policy covers:</p>
      <ul>
        <li>Visitors to our public website (including location pages and enquiry forms).</li>
        <li>
          Users who complete online onboarding or registration flows on the website (where enabled).
        </li>
        <li>
          Members, trainers and staff who sign in to member, trainer, gym-tablet or admin areas of
          the application.
        </li>
      </ul>
      <p>
        In-gym membership contracts, refunds, freezes and facility rules are{' '}
        <strong>not</strong> fully described here. Those are covered by separate membership
        agreements and policies provided at joining.
      </p>
    </LegalSection>

    <LegalSection id="website-enquiries" title="4. Information we collect — website enquiries">
      <p>
        When you submit a <strong>website enquiry</strong> (for example membership or personal
        training), our frontend sends the following to our backend API (
        <code className="text-neutral-300">POST /api/public/enquiries</code>):
      </p>
      <ul>
        <li>Full name</li>
        <li>Mobile number</li>
        <li>Email address (optional)</li>
        <li>Enquiry intent (e.g. membership or personal training)</li>
        <li>Plan or topic of interest (optional, e.g. plan name from the marketing site)</li>
      </ul>
      <p>
        This is stored in our gym management database as a website enquiry record for staff follow-up.
        We do not use a separate third-party CRM integration in the current codebase for this step.
      </p>
    </LegalSection>

    <LegalSection id="accounts" title="5. Information we collect — accounts and onboarding">
      <p>
        <strong>Staff and member login:</strong> If you sign in with email or phone and password, we
        process your credentials to authenticate you and issue a session token. The website stores
        the token and basic role information in your browser{' '}
        <strong>local storage</strong> (e.g. auth token, user role, display name) until you log out
        or clear site data.
      </p>
      <p>
        <strong>Online registration / onboarding flows</strong> on the website (where available) may
        ask for information such as:
      </p>
      <ul>
        <li>Full name, email, mobile number</li>
        <li>Age, gender, emergency contact details</li>
        <li>Password (for account creation where implemented)</li>
        <li>Membership plan selection and payment-related details in checkout steps</li>
      </ul>
      <p>
        When submitted, member profile and subscription data is stored in our backend database on
        servers configured for the production API (currently hosted on Render; see below). Some
        onboarding paths in the application may only be fully completed with staff involvement;
        the exact live flow should be confirmed operationally.
      </p>
      <LegalTodo>
        Confirm which public self-registration paths are enabled in production and whether any
        fields are collected on paper or WhatsApp instead of the website.
      </LegalTodo>
    </LegalSection>

    <LegalSection id="members" title="6. Information we collect — members and gym operations">
      <p>
        For active members, our gym management system may process additional information, including:
      </p>
      <ul>
        <li>Contact details, date of birth, gender, address, emergency contacts</li>
        <li>Membership plans, subscriptions, invoices and payment status</li>
        <li>Attendance and access-control identifiers linked to biometric devices (where enrolled)</li>
        <li>Trainer assignments, notes and operational status</li>
        <li>Feedback records (where used)</li>
      </ul>
      <p>
        Access-control devices communicate with our backend using the gym{'"'}s device integration;
        device identifiers may be linked to a member profile for door or turnstile access.
      </p>
    </LegalSection>

    <LegalSection id="health-data" title="7. Health, fitness and body assessment data">
      <p>
        Where body composition or fitness assessments are recorded (for example via gym tablet or
        staff workflows), we may process:
      </p>
      <ul>
        <li>Assessment dates, measurements and progress metrics</li>
        <li>Medical history notes and structured medical questionnaire responses (including
        conditions, injuries, medications, exercise restrictions, goals and related declarations)</li>
        <li>Signatures or acknowledgements captured in the assessment workflow</li>
      </ul>
      <p>
        This information is used for safe training planning and service delivery. Treat it as{' '}
        <strong>sensitive in nature</strong> and limit internal access to authorised staff.
      </p>
      <LegalTodo>
        Confirm lawful basis and consent wording used at assessment time, retention period for
        health-related records, and whether paper forms are also used.
      </LegalTodo>
    </LegalSection>

    <LegalSection id="purposes" title="8. Why we use personal information">
      <ul>
        <li>Respond to enquiries and provide membership or training information</li>
        <li>Operate accounts, memberships, billing and facility access</li>
        <li>Provide training services, assessments and member support</li>
        <li>Maintain security of our systems and prevent misuse</li>
        <li>Comply with law, lawful requests or defend legal claims</li>
      </ul>
      <p>
        We do <strong>not</strong> currently deploy advertising pixels or analytics tags in the
        website source code reviewed for this policy. If analytics are added later, this policy will
        be updated.
      </p>
    </LegalSection>

    <LegalSection id="processors" title="9. Storage, processing and service providers">
      <p>Based on the current technical architecture:</p>
      <ul>
        <li>
          <strong>Website hosting:</strong> Static site and serverless delivery (Vercel).
        </li>
        <li>
          <strong>API and database:</strong> Backend application and member data store (Render —
          production API URL configured in the frontend environment).
        </li>
        <li>
          <strong>CDN / edge:</strong> Cloudflare may sit in front of the public website (observed on
          production responses).
        </li>
        <li>
          <strong>Maps:</strong> Google Maps embed and links for directions (Google policies apply to
          map interactions).
        </li>
        <li>
          <strong>Social links:</strong> Outbound links only (Facebook, Instagram); we do not embed
          social widgets that track you without clicking.
        </li>
      </ul>
      <LegalTodo>
        List any email/SMS/WhatsApp providers, payment gateways, accounting tools or backup vendors
        that receive member data outside the systems above.
      </LegalTodo>
    </LegalSection>

    <LegalSection id="retention" title="10. Retention and deletion">
      <LegalTodo>
        Define retention periods for: website enquiries, inactive leads, member profiles after
        membership ends, invoices (tax records), attendance logs, body assessments and device access
        logs. Define the process for erasure requests after statutory holds.
      </LegalTodo>
      <p>
        Until those periods are published, we keep information as long as reasonably needed for the
        purposes above and as required by applicable law (including tax and accounting requirements
        in India).
      </p>
    </LegalSection>

    <LegalSection id="sharing" title="11. Sharing and disclosures">
      <p>We do not sell personal information. We may share information:</p>
      <ul>
        <li>With service providers that host or operate our systems (under confidentiality terms)</li>
        <li>With professional advisers where necessary (e.g. accountants, lawyers)</li>
        <li>When required by law, court order or government authority</li>
        <li>To protect the rights, safety and property of members, staff or the public</li>
      </ul>
      <LegalTodo>
        Confirm whether trainers or contractors receive member lists and under what agreements.
      </LegalTodo>
    </LegalSection>

    <LegalSection id="security" title="12. Security practices">
      <p>
        We use HTTPS for website and API traffic, access controls for staff areas, and
        authentication tokens for signed-in users. No system is completely secure; please use a
        strong password and keep login details private.
      </p>
      <LegalTodo>
        Document internal access roles, password policy, backup encryption and incident response
        contacts.
      </LegalTodo>
    </LegalSection>

    <LegalSection id="rights" title="13. Your choices and privacy requests">
      <p>You may:</p>
      <ul>
        <li>Choose not to submit optional fields (such as email on enquiries)</li>
        <li>Request access, correction or deletion subject to applicable law and our legal obligations</li>
        <li>Clear browser storage or log out of signed-in sessions</li>
      </ul>
      <p>
        For privacy requests, contact <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.
        We will respond within a reasonable time. Rights under India{'"'}s Digital Personal Data
        Protection Act and other laws apply as relevant to your situation.
      </p>
    </LegalSection>

    <LegalSection id="children" title="14. Children">
      <p>
        Our services are directed at adults seeking gym membership. If you believe a child has
        provided personal information without appropriate consent, contact us and we will take
        appropriate steps.
      </p>
    </LegalSection>

    <LegalSection id="changes" title="15. Changes to this policy">
      <p>
        We may update this policy when our website, systems or legal requirements change. The{' '}
        <strong>Last updated</strong> date at the top of this page will change when we publish
        revisions.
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