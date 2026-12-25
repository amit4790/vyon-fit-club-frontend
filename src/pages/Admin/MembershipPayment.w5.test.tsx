import type { ReactNode } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchBroadcastAccess } from '../../api/broadcast-access-api'
import { adminService } from '../../services/adminService'
import type { InvoiceListApiResponse, InvoiceRecord, SubscriptionRecord } from '../../types'
import MembershipPayment from './MembershipPayment'

const successToast = vi.fn()

vi.mock('../../api/api', () => ({
  AuthService: {
    isAuthenticated: () => true,
    canAccessAdmin: () => true,
    getUserInfo: () => ({ name: 'Admin' }),
    logout: vi.fn(),
  },
}))

vi.mock('../../api/broadcast-access-api', () => ({
  fetchBroadcastAccess: vi.fn(),
}))

vi.mock('../../services/adminService', () => ({
  adminService: {
    getSubscriptionById: vi.fn(),
    getInvoices: vi.fn(),
    captureSubscriptionPayment: vi.fn(),
    downloadInvoicePdf: vi.fn(),
  },
}))

vi.mock('../../components/Toast', () => ({
  useToast: () => ({
    toasts: [],
    removeToast: vi.fn(),
    success: successToast,
    error: vi.fn(),
  }),
  ToastContainer: () => null,
}))

vi.mock('../../layouts/AdminShell', () => ({
  default: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}))

const baseSubscription: SubscriptionRecord = {
  id: 1,
  member_id: 42,
  member_name: 'Test Member',
  plan_id: 1,
  plan_family: 'Gold',
  plan_variant: null,
  plan_label: 'Gold Monthly',
  duration_label: '1 Month',
  start_date: '2026-01-01',
  end_date: '2026-02-01',
  status: 'active',
  base_price: 1000,
  tax_percent: 5,
  tax_amount: 50,
  total_amount: 1000,
  payment_status: 'pending',
}

function renderPayment(subscription: SubscriptionRecord = baseSubscription) {
  return render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/admin/subscriptions/1/payment',
          state: { subscription, memberName: subscription.member_name },
        },
      ]}
    >
      <Routes>
        <Route path="/admin/subscriptions/:subscriptionId/payment" element={<MembershipPayment />} />
      </Routes>
    </MemoryRouter>,
  )
}

function inputForLabel(label: string): HTMLInputElement {
  const labelNodes = screen.getAllByText(label, {
    exact: true,
    selector: 'label',
  })

  for (const labelNode of labelNodes) {
    const input = labelNode.parentElement?.querySelector('input')
    if (input instanceof HTMLInputElement) {
      return input
    }
  }

  throw new Error(`Missing input for label: ${label}`)
}

async function fillStandardFullPayment(user: ReturnType<typeof userEvent.setup>) {
  await user.clear(inputForLabel('Original Membership Price'))
  await user.type(inputForLabel('Original Membership Price'), '1000')
  const finalInput = inputForLabel('Final Amount Payable (agreed with member)')
  await user.clear(finalInput)
  await user.type(finalInput, '1000')
  await user.clear(inputForLabel('Amount Paid Today'))
  await user.type(inputForLabel('Amount Paid Today'), '1000')
}

function whatsappCheckbox() {
  return screen.getByRole('checkbox', { name: /send invoice on whatsapp/i })
}

function emptyInvoiceListResponse(): InvoiceListApiResponse {
  return {
    message: 'ok',
    data: [],
    pagination: { page: 1, page_size: 100, total_items: 0, total_pages: 0 },
  }
}

function linkedPriorInvoice(overrides: Partial<InvoiceRecord> = {}): InvoiceRecord {
  return {
    id: 5,
    invoice_number: 'INV-5',
    member_id: 42,
    member_name: 'Test Member',
    member_email: null,
    member_phone: null,
    subscription_id: 1,
    plan_label: 'Gold Monthly',
    amount: 1000,
    original_price: 1000,
    final_amount_received: 1000,
    discount_amount: null,
    discount_percentage: null,
    gst_amount: null,
    amount_paid_today: null,
    outstanding_balance: 600,
    total_paid: 400,
    payment_mode: 'cash',
    transaction_reference: null,
    payment_date: '2026-01-01',
    counsellor: null,
    notes: null,
    invoice_download_url: null,
    status: 'partial',
    issued_at: '2026-01-01T00:00:00Z',
    paid_at: null,
    ...overrides,
  }
}

describe('MembershipPayment W5 invoice WhatsApp opt-in', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(adminService.getInvoices).mockResolvedValue(emptyInvoiceListResponse())
    vi.mocked(adminService.captureSubscriptionPayment).mockResolvedValue({
      message: 'ok',
      data: {
        id: 99,
        invoice_number: 'INV-1',
        member_id: 42,
        subscription_id: 1,
        original_price: 1000,
        final_amount_received: 1000,
        amount_paid_today: 1000,
        total_paid: 1000,
        outstanding_balance: 0,
        issued_at: '2026-01-02T00:00:00Z',
        payment_date: '2026-01-02',
        status: 'issued',
        plan_label: 'Gold Monthly',
        payment_mode: 'cash',
      } as never,
    })
  })

  it('renders the WhatsApp checkbox unchecked by default', async () => {
    vi.mocked(fetchBroadcastAccess).mockImplementation(() => new Promise(() => {}))
    renderPayment()
    const box = whatsappCheckbox()
    expect(box).toBeInTheDocument()
    expect(box).not.toBeChecked()
  })

  it('disables the checkbox while entitlement is loading', () => {
    vi.mocked(fetchBroadcastAccess).mockImplementation(() => new Promise(() => {}))
    renderPayment()
    expect(whatsappCheckbox()).toBeDisabled()
    expect(screen.getByText(/Checking WhatsApp Broadcast availability/i)).toBeInTheDocument()
  })

  it('enables the checkbox when organisation is entitled', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: true,
      user_can_launch: false,
    })
    renderPayment()
    await waitFor(() => expect(whatsappCheckbox()).toBeEnabled())
  })

  it('keeps the checkbox disabled when organisation is not entitled', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: false,
      user_can_launch: true,
    })
    renderPayment()
    await waitFor(() => {
      expect(whatsappCheckbox()).toBeDisabled()
    })
    expect(screen.getByText(/active WhatsApp Broadcast subscription is required/i)).toBeInTheDocument()
  })

  it('keeps the checkbox disabled when access API rejects', async () => {
    vi.mocked(fetchBroadcastAccess).mockRejectedValue(new Error('network'))
    renderPayment()
    await waitFor(() => {
      expect(whatsappCheckbox()).toBeDisabled()
    })
    expect(screen.getByText(/Broadcast availability could not be verified/i)).toBeInTheDocument()
  })

  it('keeps the checkbox disabled when access API returns success false', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: false,
      organization_entitled: true,
      user_can_launch: true,
    })
    renderPayment()
    await waitFor(() => {
      expect(whatsappCheckbox()).toBeDisabled()
    })
    expect(screen.getByText(/Broadcast availability could not be verified/i)).toBeInTheDocument()
  })

  it('does not enable from user_can_launch alone', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: false,
      user_can_launch: true,
    })
    renderPayment()
    await waitFor(() => expect(whatsappCheckbox()).toBeDisabled())
  })

  it('allows select and deselect when entitled', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: true,
      user_can_launch: false,
    })
    const user = userEvent.setup()
    renderPayment()
    await waitFor(() => expect(whatsappCheckbox()).toBeEnabled())
    await user.click(whatsappCheckbox())
    expect(whatsappCheckbox()).toBeChecked()
    await user.click(whatsappCheckbox())
    expect(whatsappCheckbox()).not.toBeChecked()
  })

  it('submits send_invoice_on_whatsapp false when unchecked', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: true,
      user_can_launch: false,
    })
    const user = userEvent.setup()
    renderPayment()
    await waitFor(() => expect(whatsappCheckbox()).toBeEnabled())
    await fillStandardFullPayment(user)
    await user.click(screen.getByRole('button', { name: /save payment/i }))
    await waitFor(() => expect(adminService.captureSubscriptionPayment).toHaveBeenCalled())
    const payload = vi.mocked(adminService.captureSubscriptionPayment).mock.calls[0][1]
    expect(payload.send_invoice_on_whatsapp).toBe(false)
    expect(payload.final_amount_received).toBe(1000)
    expect(payload.amount_paid_today).toBe(1000)
    expect(payload.payment_mode).toBe('cash')
  })

  it('submits send_invoice_on_whatsapp true when checked', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: true,
      user_can_launch: false,
    })
    const user = userEvent.setup()
    renderPayment()
    await waitFor(() => expect(whatsappCheckbox()).toBeEnabled())
    await user.click(whatsappCheckbox())
    await fillStandardFullPayment(user)
    await user.click(screen.getByRole('button', { name: /save payment/i }))
    await waitFor(() => expect(adminService.captureSubscriptionPayment).toHaveBeenCalled())
    expect(vi.mocked(adminService.captureSubscriptionPayment).mock.calls[0][1].send_invoice_on_whatsapp).toBe(true)
  })

  it('shows queued wording on success when checkbox was checked', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: true,
      user_can_launch: false,
    })
    const user = userEvent.setup()
    renderPayment()
    await waitFor(() => expect(whatsappCheckbox()).toBeEnabled())
    await user.click(whatsappCheckbox())
    await fillStandardFullPayment(user)
    await user.click(screen.getByRole('button', { name: /save payment/i }))
    await waitFor(() => expect(successToast).toHaveBeenCalled())
    expect(successToast).toHaveBeenCalledWith('Payment saved', 'Invoice WhatsApp delivery request queued.')
    expect(successToast.mock.calls[0][1]).not.toMatch(/sent|delivered/i)
  })

  it('does not show success toast when payment fails', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: true,
      user_can_launch: false,
    })
    vi.mocked(adminService.captureSubscriptionPayment).mockRejectedValue(new Error('failed'))
    const user = userEvent.setup()
    renderPayment()
    await waitFor(() => expect(whatsappCheckbox()).toBeEnabled())
    await fillStandardFullPayment(user)
    await user.click(screen.getByRole('button', { name: /save payment/i }))
    await waitFor(() => expect(adminService.captureSubscriptionPayment).toHaveBeenCalled())
    expect(successToast).not.toHaveBeenCalled()
    expect(screen.getByText(/failed/i)).toBeInTheDocument()
  })

  it('preserves partial-payment outstanding calculation after prior invoice', async () => {
    vi.mocked(fetchBroadcastAccess).mockResolvedValue({
      success: true,
      organization_entitled: true,
      user_can_launch: false,
    })
    vi.mocked(adminService.getInvoices).mockResolvedValue({
      message: 'ok',
      data: [linkedPriorInvoice()],
      pagination: { page: 1, page_size: 100, total_items: 1, total_pages: 1 },
    })
    renderPayment()
    await waitFor(() => {
      expect(adminService.getInvoices).toHaveBeenCalledWith({
        page: 1,
        pageSize: 100,
        memberId: baseSubscription.member_id,
      })
    })
    await waitFor(() => {
      expect(screen.getByText(/Pending Before This Payment/i)).toBeInTheDocument()
      expect(inputForLabel('Final Amount Payable (agreed with member)').value).toBe('1000')
      expect(inputForLabel('Amount Paid Today').value).toBe('600')
    })
    const user = userEvent.setup()
    await user.clear(inputForLabel('Amount Paid Today'))
    await user.type(inputForLabel('Amount Paid Today'), '300')
    await user.click(screen.getByRole('button', { name: /save payment/i }))
    await waitFor(() => expect(adminService.captureSubscriptionPayment).toHaveBeenCalled())
    const payload = vi.mocked(adminService.captureSubscriptionPayment).mock.calls[0][1]
    expect(payload.amount_paid_today).toBe(700)
    expect(payload.send_invoice_on_whatsapp).toBe(false)
  })
})