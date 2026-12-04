import { Link } from 'react-router-dom'
import { PRIVACY_POLICY_PATH, TERMS_OF_SERVICE_PATH } from '../../seo/site'

interface WebsiteLegalAcknowledgementProps {
  checkboxId?: string
  required?: boolean
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

/**
 * Website-only legal acknowledgement. Does not accept membership contracts.
 */
export function WebsiteLegalAcknowledgement({
  checkboxId = 'website-legal-ack',
  required = false,
  checked,
  onCheckedChange,
}: WebsiteLegalAcknowledgementProps) {
  const descriptionId = `${checkboxId}-description`

  return (
    <div className="flex items-start gap-3">
      <input
        type="checkbox"
        id={checkboxId}
        name={checkboxId}
        className="mt-1 h-4 w-4 shrink-0 accent-primary"
        required={required}
        checked={checked}
        onChange={(event) => onCheckedChange?.(event.target.checked)}
        aria-describedby={descriptionId}
      />
      <p id={descriptionId} className="text-sm text-text-secondary leading-relaxed">
        I have read the draft{' '}
        <Link
          to={TERMS_OF_SERVICE_PATH}
          className="text-primary hover:text-accent underline underline-offset-2"
        >
          Website Terms of Use
        </Link>{' '}
        and{' '}
        <Link
          to={PRIVACY_POLICY_PATH}
          className="text-primary hover:text-accent underline underline-offset-2"
        >
          Privacy Policy
        </Link>{' '}
        for using this website. I understand that gym membership, fees, refunds and facility rules
        are governed by separate agreements with Vyon Fit Club, not by this checkbox.
      </p>
    </div>
  )
}