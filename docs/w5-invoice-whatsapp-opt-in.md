# W5 — Invoice WhatsApp opt-in (Vyon admin payment)

## Scope

W5 connects the **existing** Vyon payment API (`send_invoice_on_whatsapp`) to the admin Membership Payment screen. It **does not** send WhatsApp messages, upload PDFs to Meta, or enable dispatch workers.

## UI — `MembershipPayment.tsx`

- Checkbox: **Send invoice on WhatsApp** (unchecked by default; visible even when not entitled).
- Placed in the Payment Information card after payment date, before Notes.
- Entitlement via `fetchBroadcastAccess()` → `organization_entitled` only (`user_can_launch` is ignored for this feature).
- Helper text while loading / not entitled / access unavailable (not shown as payment errors).

## API contract

`POST /api/admin/subscriptions/{subscription_id}/payment`

Payload field: `send_invoice_on_whatsapp: boolean` (always sent explicitly).

Backend (unchanged): `CapturePaymentRequest.send_invoice_on_whatsapp`, `stage_invoice_whatsapp_delivery_intent`, outbox in the same DB transaction as payment.

## Success copy

- Unchecked: existing invoice-generated toast.
- Checked: **Payment saved. Invoice WhatsApp delivery request queued.** (not “sent” / “delivered”).

## Tests (not run by implementation agent)

```bash
npm run test:w5
```

Runs only `src/pages/Admin/MembershipPayment.w5.test.tsx`.