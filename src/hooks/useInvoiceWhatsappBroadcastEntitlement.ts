import { useEffect, useState } from 'react'
import { fetchBroadcastAccess, type BroadcastAccessResponse } from '../api/broadcast-access-api'

export type InvoiceWhatsappBroadcastGateState = 'loading' | 'entitled' | 'not_entitled' | 'unavailable'

export function whatsappBroadcastGateHelperText(state: InvoiceWhatsappBroadcastGateState): string {
  switch (state) {
    case 'loading':
      return 'Checking WhatsApp Broadcast availability...'
    case 'not_entitled':
      return 'An active WhatsApp Broadcast subscription is required.'
    case 'unavailable':
      return 'Broadcast availability could not be verified. Try again later.'
    default:
      return ''
  }
}

/** Entitlement gate for invoice WhatsApp opt-in (organisation entitlement only). */
export function resolveInvoiceWhatsappBroadcastGate(
  access: BroadcastAccessResponse | null,
  failed: boolean,
): { state: InvoiceWhatsappBroadcastGateState; checkboxEnabled: boolean } {
  if (failed || access == null || access.success !== true) {
    return { state: 'unavailable', checkboxEnabled: false }
  }
  if (access.organization_entitled) {
    return { state: 'entitled', checkboxEnabled: true }
  }
  return { state: 'not_entitled', checkboxEnabled: false }
}

export function useInvoiceWhatsappBroadcastEntitlement() {
  const [gateState, setGateState] = useState<InvoiceWhatsappBroadcastGateState>('loading')
  const [checkboxEnabled, setCheckboxEnabled] = useState(false)

  useEffect(() => {
    let cancelled = false

    fetchBroadcastAccess()
      .then((access) => {
        if (cancelled) {
          return
        }
        const resolved = resolveInvoiceWhatsappBroadcastGate(access, false)
        setGateState(resolved.state)
        setCheckboxEnabled(resolved.checkboxEnabled)
      })
      .catch(() => {
        if (cancelled) {
          return
        }
        const resolved = resolveInvoiceWhatsappBroadcastGate(null, true)
        setGateState(resolved.state)
        setCheckboxEnabled(resolved.checkboxEnabled)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return {
    gateState,
    checkboxEnabled,
    helperText: whatsappBroadcastGateHelperText(gateState),
  }
}