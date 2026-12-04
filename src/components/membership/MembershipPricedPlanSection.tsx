/**
 * Live-priced membership plans for /memberships (GET /public/membership-plans).
 */

import React, { useEffect, useMemo, useState } from 'react'
import { ApiErrorHandler } from '../../api/errors'
import type { MembershipTierInterest } from '../../data/landingMembershipPlans'
import { publicService } from '../../services/publicService'
import type { PublicMembershipPlanOption } from '../../types/publicMembershipPlans'
import {
  enquiryPlanInterest,
  mergeCatalogWithMarketingTiers,
  optionLabel,
} from '../../utils/membershipCatalog'
import { formatCurrency, formatPlanDurationSuffix } from '../../utils/format'

type SelectionState = Partial<Record<MembershipTierInterest, number>>

interface MembershipPricedPlanSectionProps {
  showEnquire: boolean
  onEnquire: (planInterest: string) => void
  headingId?: string
  sectionSubtitle?: string
}

export const MembershipPricedPlanSection: React.FC<MembershipPricedPlanSectionProps> = ({
  showEnquire,
  onEnquire,
  headingId = 'membership-plans-heading',
  sectionSubtitle,
}) => {
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [selection, setSelection] = useState<SelectionState>({})

  const [catalogRows, setCatalogRows] = useState<
    ReturnType<typeof mergeCatalogWithMarketingTiers>
  >([])

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setIsLoading(true)
      setLoadError(null)
      try {
        const response = await publicService.getMembershipPlans()
        if (cancelled) return
        const merged = mergeCatalogWithMarketingTiers(response.data)
        setCatalogRows(merged)
        const initial: SelectionState = {}
        merged.forEach(({ interest, catalog }) => {
          initial[interest] = 0
          if (catalog.options.length > 1 && interest === 'ADVANCE') {
            const sixMonth = catalog.options.findIndex(
              (opt) =>
                (opt.variant || opt.duration_label).toLowerCase().includes('6 month'),
            )
            if (sixMonth >= 0) initial[interest] = sixMonth
          }
        })
        setSelection(initial)
      } catch (err) {
        if (cancelled) return
        const apiError = ApiErrorHandler.parse(err)
        setLoadError(apiError.message)
        setCatalogRows([])
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const isEmpty = !isLoading && !loadError && catalogRows.length === 0

  const sectionContent = useMemo(() => {
    if (isLoading) {
      return (
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
          aria-busy="true"
          aria-live="polite"
        >
          {[0, 1, 2].map((key) => (
            <div
              key={key}
              className="card min-h-[22rem] animate-pulse bg-bg-card/60 border border-border-light"
              aria-hidden
            />
          ))}
          <p className="sr-only">Loading membership prices…</p>
        </div>
      )
    }

    if (loadError) {
      return (
        <div
          className="rounded-xl border border-border-light bg-bg-card p-8 text-center max-w-2xl mx-auto"
          role="alert"
        >
          <p className="text-text-primary font-semibold mb-2">Prices are temporarily unavailable</p>
          <p className="text-text-secondary text-sm mb-6">
            We could not load current membership fees right now. Please enquire and our team will share
            accurate pricing with you.
          </p>
          {showEnquire ? (
            <button type="button" className="btn btn-primary" onClick={() => onEnquire('membership')}>
              Enquire about membership
            </button>
          ) : null}
        </div>
      )
    }

    if (isEmpty) {
      return (
        <div className="rounded-xl border border-border-light bg-bg-card p-8 text-center max-w-2xl mx-auto">
          <p className="text-text-primary font-semibold mb-2">Membership plans</p>
          <p className="text-text-secondary text-sm mb-6">
            Our public plan list is being updated. Send an enquiry and we will help you choose the right
            tier.
          </p>
          {showEnquire ? (
            <button type="button" className="btn btn-primary" onClick={() => onEnquire('membership')}>
              Enquire about membership
            </button>
          ) : null}
        </div>
      )
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {catalogRows.map(({ interest, marketing, catalog }) => {
          const options = catalog.options
          const selectedIndex = selection[interest] ?? 0
          const selectedOption = options[selectedIndex] ?? options[0]
          const highlighted = Boolean(marketing.highlighted)

          return (
            <PricedPlanCard
              key={marketing.name}
              name={marketing.name}
              tagline={marketing.tagline}
              description={catalog.description}
              features={marketing.features}
              options={options}
              selectedIndex={selectedIndex}
              selectedOption={selectedOption}
              highlighted={highlighted}
              showEnquire={showEnquire}
              onSelectOption={(index) =>
                setSelection((prev) => ({ ...prev, [interest]: index }))
              }
              onEnquire={() =>
                onEnquire(enquiryPlanInterest(interest, selectedOption))
              }
            />
          )
        })}
      </div>
    )
  }, [catalogRows, isEmpty, isLoading, loadError, onEnquire, selection, showEnquire])

  return (
    <>
      <div className="landing-header">
        <h2 id={headingId} className="section-title mb-3 tracking-wider">
          MEMBERSHIP PLANS
        </h2>
        {sectionSubtitle ? (
          <p className="landing-subtitle max-w-2xl mx-auto">{sectionSubtitle}</p>
        ) : null}
      </div>
      <div className="mt-8">{sectionContent}</div>
    </>
  )
}

interface PricedPlanCardProps {
  name: string
  tagline: string
  description: string
  features: string[]
  options: PublicMembershipPlanOption[]
  selectedIndex: number
  selectedOption: PublicMembershipPlanOption
  highlighted: boolean
  showEnquire: boolean
  onSelectOption: (index: number) => void
  onEnquire: () => void
}

const PricedPlanCard: React.FC<PricedPlanCardProps> = ({
  name,
  tagline,
  description,
  features,
  options,
  selectedIndex,
  selectedOption,
  highlighted,
  showEnquire,
  onSelectOption,
  onEnquire,
}) => (
  <div
    className={`card flex flex-col justify-between transition-all duration-300 hover:shadow-card-hover ${
      highlighted ? 'ring-2 ring-primary md:scale-[1.02]' : ''
    }`}
  >
    <div>
      {highlighted ? (
        <div className="mb-4 inline-block px-3 py-1 bg-primary text-text-secondary rounded-full text-label">
          Most Popular
        </div>
      ) : (
        <div className="h-9" aria-hidden />
      )}

      <h3 className="card-title mb-2">{name}</h3>
      <p className="text-sm text-text-secondary mb-2">{tagline}</p>
      {description ? (
        <p className="text-xs text-text-secondary mb-4 leading-relaxed">{description}</p>
      ) : null}

      <div className="mb-6 min-h-[6.5rem]">
        <p className="text-3xl font-bold text-primary leading-tight">
          {formatCurrency(selectedOption.base_price)}
          <span className="text-base font-medium text-text-secondary ml-1">
            {formatPlanDurationSuffix(selectedOption.duration_label)}
          </span>
        </p>
        <p className="text-sm text-text-secondary mt-2">
          + {selectedOption.tax_percent}% GST ({formatCurrency(selectedOption.tax_amount)})
        </p>
        <p className="text-xs text-text-secondary mt-1">
          Total payable: {formatCurrency(selectedOption.total_price)}
        </p>
      </div>

      {options.length > 1 ? (
        <fieldset className="mb-6">
          <legend className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-2">
            Duration / option
          </legend>
          <div className="flex flex-wrap gap-2">
            {options.map((option, index) => {
              const label = optionLabel(option)
              const isActive = index === selectedIndex
              return (
                <button
                  key={`${label}-${option.duration_months}`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectOption(index)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary text-text-secondary border-primary'
                      : 'bg-bg-secondary text-text-secondary border-border-light hover:border-primary'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </fieldset>
      ) : (
        <p className="text-xs text-text-secondary mb-6">
          {optionLabel(selectedOption)}
        </p>
      )}

      <ul className="space-y-3 mb-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="body text-text-secondary text-sm">• {feature}</span>
          </li>
        ))}
      </ul>
    </div>

    {showEnquire ? (
      <button
        type="button"
        onClick={onEnquire}
        className={`w-full btn ${highlighted ? 'btn-primary' : 'btn-secondary'}`}
      >
        Enquire now
      </button>
    ) : null}
  </div>
)