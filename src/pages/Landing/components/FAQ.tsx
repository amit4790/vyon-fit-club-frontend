/**
 * FAQ Section
 * Compact accordion with frequently asked questions
 */

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { BUSINESS_HOURS_FAQ_ANSWER } from '../../../data/businessInfo'

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="bg-[#161618] border border-neutral-800/80 rounded-lg overflow-hidden transition-all duration-300">
      <button
        onClick={onClick}
        className="w-full py-4 px-5 flex items-center justify-between text-left hover:text-[#8B1E3F] transition-colors gap-3"
      >
        <span className="font-semibold text-sm sm:text-base text-neutral-100">
          {question}
        </span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-neutral-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-[#8B1E3F]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="px-5 pb-4 pt-1 caption text-neutral-400 leading-relaxed border-t border-neutral-800/50 mt-1">
          {answer}
        </div>
      )}
    </div>
  )
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Do you offer trial sessions?',
      answer:
        'Enquire with our team to learn about visit options and how to experience the facility before you join.',
    },
    {
      question: 'Do trainers prepare workout plans?',
      answer:
        'Our team can help you work towards your fitness goals with personalised training guidance, including workout planning based on your goals and preferences.',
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
      question: 'Do you have group classes?',
      answer:
        "Please contact our team to confirm the currently available group training sessions, schedules and timings. We'll help you find an option that suits your fitness goals.",
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'Contact us for details about available payment options.',
    },
  ]

  return (
    <section id="faq" className="landing-section bg-[#161618] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="landing-header">
          <h2 className="section-title tracking-wider uppercase mb-3">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="landing-subtitle text-neutral-400">
            Find answers to common questions about VYON FIT CLUB
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

      </div>
    </section>
  )
}