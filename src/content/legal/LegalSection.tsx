import React from 'react'

interface LegalSectionProps {
  id: string
  title: string
  children: React.ReactNode
}

export const LegalSection: React.FC<LegalSectionProps> = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-28 border-t border-border-light/80 pt-8 first:border-t-0 first:pt-0">
    <h2 className="text-xl font-semibold text-neutral-100 mb-4 tracking-tight">{title}</h2>
    <div className="space-y-3 text-sm sm:text-[0.9375rem] text-neutral-400 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-neutral-300 [&_a]:text-[#8B1E3F] [&_a]:underline [&_a]:underline-offset-2">
      {children}
    </div>
  </section>
)

export const LegalTodo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="rounded-lg border border-amber-900/50 bg-amber-950/30 px-4 py-3 text-amber-100/90 text-sm">
    <strong className="text-amber-200">Owner confirmation needed: </strong>
    {children}
  </p>
)