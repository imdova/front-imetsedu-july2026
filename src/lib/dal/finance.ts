/**
 * Finance DAL — invoices, payments, refunds, finance KPIs. UI imports here only;
 * swap for the integration `invoices` / `payments` / `refunds` services to go live.
 */
import { ok, fail, toMessage, type Result } from "@integration/lib/api-client";
import * as invoicesSvc from "@integration/services/invoices";
import * as paymentsSvc from "@integration/services/payments";
import * as refundsSvc from "@integration/services/refunds";
import * as db from "@/lib/db/finance";
import { mapInvoice, mapFinanceStats, mapPayments, type RawFinanceStats, type RawLead } from "@/lib/finance/map-finance";
import { mapRefund, type RawRefund } from "@/lib/admin/map-misc";

async function wrap<T>(fn: () => Promise<T>, msg: string): Promise<Result<T>> {
  try {
    return ok(await fn());
  } catch (err) {
    return fail(toMessage(err, msg));
  }
}

/** LIVE: finance KPIs from GET /crm/invoices stats. */
export const fetchFinanceStats = async (): Promise<Result<db.FinanceStats>> => {
  const res = await invoicesSvc.getInvoices({ limit: 1 } as never);
  if (!res.ok) return res;
  try {
    return ok(mapFinanceStats((res.data as { stats?: RawFinanceStats })?.stats));
  } catch (err) {
    return fail(toMessage(err, "Failed to map finance stats"));
  }
};

/** LIVE: invoices from GET /crm/invoices (one row per installment), mapped to
 * the UI Invoice shape. Status comes from the embedded installment data
 * (lead's payment plan) and is normalised to "paid" | "pending" only. */
export const fetchInvoices = async (): Promise<Result<db.Invoice[]>> => {
  const res = await invoicesSvc.getInvoices({ limit: 200 });
  if (!res.ok) return res;
  try {
    const rows = res.data?.data ?? [];
    return ok(rows.map(mapInvoice));
  } catch (err) {
    return fail(toMessage(err, "Failed to map invoices"));
  }
};
/** LIVE: single invoice (or installment) by id from GET /crm/invoices/:id. */
export const fetchInvoice = async (id: string): Promise<Result<db.Invoice>> => {
  const res = await invoicesSvc.getInvoiceById(id);
  if (!res.ok) return res;
  try {
    return ok(mapInvoice(res.data));
  } catch (err) {
    return fail(toMessage(err, "Failed to load invoice"));
  }
};
/** LIVE: payments derived from paid installments (GET /crm/payments → leadPayments). */
export const fetchPayments = async (): Promise<Result<db.Payment[]>> => {
  const res = await paymentsSvc.getPayments({ limit: 200 } as never);
  if (!res.ok) return res;
  try {
    const rows: RawLead[] = (res.data as { leadPayments?: { data?: RawLead[] } })?.leadPayments?.data ?? [];
    return ok(mapPayments(rows));
  } catch (err) {
    return fail(toMessage(err, "Failed to map payments"));
  }
};
/** LIVE: refunds from GET /refunds, mapped. */
export const fetchRefunds = async (): Promise<Result<db.Refund[]>> => {
  const res = await refundsSvc.getRefunds({ limit: 200 } as never);
  if (!res.ok) return res;
  try {
    const rows: RawRefund[] = Array.isArray(res.data) ? res.data : ((res.data as { data?: RawRefund[] })?.data ?? []);
    return ok(rows.map(mapRefund));
  } catch (err) {
    return fail(toMessage(err, "Failed to load refunds"));
  }
};
/**
 * LIVE: mark an invoice paid via PATCH /crm/invoices/:id/status. The backend
 * mirrors the new status onto the linked lead installment (and therefore the
 * student portal, which reads the same lead.data.paymentPlans), so a single
 * write reflects everywhere.
 */
/** LIVE: create a manual invoice (regular or already-paid) via POST /crm/invoices. */
export const createInvoice = async (input: invoicesSvc.CreateInvoiceDto): Promise<Result<db.Invoice>> => {
  const res = await invoicesSvc.createInvoice(input);
  if (!res.ok) return res;
  try {
    return ok(mapInvoice(res.data));
  } catch (err) {
    return fail(toMessage(err, "Failed to create invoice"));
  }
};

export const markInvoicePaid = async (id: string): Promise<Result<db.Invoice>> => {
  const res = await invoicesSvc.updateInvoiceStatus(id, "paid");
  if (!res.ok) return res;
  try {
    return ok(mapInvoice(res.data));
  } catch (err) {
    return fail(toMessage(err, "Failed to mark paid"));
  }
};

/**
 * LIVE: hard-delete an invoice via DELETE /crm/invoices/:id. Handles both a
 * manual invoice id and a compound installment id (leadId-planIndex-instIndex) —
 * the backend `removeInvoice` parses either. Super-admin only (backend guard).
 */
export const deleteInvoice = async (id: string): Promise<Result<boolean>> => {
  const res = await invoicesSvc.deleteInvoice(id);
  return res.ok ? ok(true) : res;
};

// The dummy DB and the backend disagree on one label: "requested" ↔ "pending".
const REFUND_STATUS_TO_API: Record<db.RefundStatus, refundsSvc.RefundStatus> = {
  requested: "pending",
  approved: "approved",
  processed: "processed",
  rejected: "rejected",
};

/** LIVE: update a refund's status via PATCH /refunds/:id/status. */
export const updateRefundStatus = async (id: string, status: db.RefundStatus): Promise<Result<db.Refund>> => {
  const res = await refundsSvc.updateRefundStatus(id, REFUND_STATUS_TO_API[status]);
  if (!res.ok) return res;
  try {
    return ok(mapRefund(res.data));
  } catch (err) {
    return fail(toMessage(err, "Failed to update refund"));
  }
};
