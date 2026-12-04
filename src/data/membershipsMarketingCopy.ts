/**
 * Copy for the public /memberships marketing page: enquiry-led joining with live
 * plan pricing (base, GST, total) loaded elsewhere — no online checkout.
 */

import { BUSINESS_HOURS_FAQ_ANSWER } from './businessInfo'

export const MEMBERSHIPS_PAGE_FAQS: { question: string; answer: string }[] = [
  {
    question: 'How do I join Vyon Fit Club?',
    answer:
      'Submit a membership enquiry on this page or the homepage. Our team will contact you to explain current plan options, answer questions, and complete membership with you in person — there is no online self-registration or checkout on this website.',
  },
  {
    question: 'Do you show membership prices on the website?',
    answer:
      'The homepage compares plan benefits without listing prices. On this page we show current base price, GST, and total payable from our live plan data so you can review fees before you enquire. Joining is still completed with our team in person — there is no online checkout on this site.',
  },
  {
    question: 'Do you offer trial sessions?',
    answer:
      'Enquire with our team to learn about visit options and how to experience the facility before you join.',
  },
  {
    question: 'Are memberships transferable?',
    answer:
      'Memberships are personal and non-transferable. Contact our team to discuss available membership options.',
  },
  {
    question: 'What are your operating hours?',
    answer: BUSINESS_HOURS_FAQ_ANSWER,
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'Contact us for details about available payment options when you enquire or visit.',
  },
]

export const MEMBERSHIP_ENQUIRY_STEPS = [
  {
    title: 'Send an enquiry',
    detail:
      'Use any “Enquire” button on this page with your contact details and, if you like, the tier you are leaning toward (Basic, Advance, or Pro).',
  },
  {
    title: 'We get in touch',
    detail:
      'A member of the Vyon Fit Club team will reach out by phone or email to understand your goals and timing.',
  },
  {
    title: 'Choose your membership with us',
    detail:
      'We explain available membership options and handle joining at the club. Member portal access, when needed, is set up by staff — not through public sign-up on this site.',
  },
] as const