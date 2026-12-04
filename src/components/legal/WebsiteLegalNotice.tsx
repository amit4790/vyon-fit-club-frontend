import { Link } from 'react-router-dom'
import { PRIVACY_POLICY_PATH, TERMS_OF_SERVICE_PATH } from '../../seo/site'

/**
 * Informational links to draft website legal pages. Does not collect consent.
 */
export function WebsiteLegalNotice() {
  return (
    <p className="text-xs text-text-secondary leading-relaxed">
      Draft website{' '}
      <Link
        to={TERMS_OF_SERVICE_PATH}
        className="text-primary hover:text-accent underline underline-offset-2"
      >
        Terms of Use
      </Link>{' '}
      and{' '}
      <Link
        to={PRIVACY_POLICY_PATH}
        className="text-primary hover:text-accent underline underline-offset-2"
      >
        Privacy Policy
      </Link>
      . Gym membership, fees, refunds and facility rules are governed by separate agreements with
      Vyon Fit Club, not by those draft pages.
    </p>
  )
}