/**
 * Maps backend CRM finance shapes (`GET /crm/invoices`) to the UI finance
 * shapes. Backend invoices are installment-derived rows; each carries an
 * embedded `invoice` document. Pure + client-safe.
 */
import type { Invoice, InvoiceStatus, InstallmentStatus, Installment, Currency, FinanceStats, Payment, PaymentMethod, PaymentReceipt } from "@/lib/db/finance";

/** A receipt object as the backend may send it (several historical key spellings). */
interface RawReceiptObj {
  url?: string;
  dataUrl?: string;
  link?: string;
  filename?: string;
  name?: string;
  mimeType?: string;
  type?: string;
  size?: number;
  method?: string;
  reference?: string;
  paidOn?: string;
}

/** An entry of a payment plan's `receipts` array. */
interface RawPlanReceipt {
  scope?: number;
  previewUrl?: string;
  name?: string;
  type?: string;
  size?: number;
  attachedAt?: string;
}

/** A course reference: the course document, or (not typed here) a plain id string. */
interface RawCourseDoc {
  _id?: string;
  id?: string;
  titleEn?: string;
  titleAr?: string;
  image?: string;
  thumbnail?: string;
  cover?: string;
}

/** A populated lead reference found on `leadId`. */
interface RawLeadRef {
  _id?: string;
  fullName?: string;
  email?: string;
}

/** The embedded `invoice` sub-document (also the top-level keys of a manual invoice). */
interface RawInvoiceDoc {
  _id?: string;
  invoiceNumber?: string;
  status?: string;
  totalDue?: number;
  currency?: string;
  issueDate?: string;
  dueDate?: string;
  paidOn?: string;
  paidAt?: string;
  courseName?: string;
  coursicesIds?: string[];
  receipts?: RawPlanReceipt[];
  paymentReceipt?: string | RawReceiptObj;
  leadId?: string | RawLeadRef;
}

/** A backend invoice row (installment-derived list row, or a detail/manual invoice). */
export interface RawInvoice extends RawInvoiceDoc {
  invoice?: RawInvoiceDoc;
  _type?: string;
  fullName?: string;
  email?: string;
  paymentPlanIndex?: number;
  installmentIndex?: number;
  installment?: { index?: number; amount?: number; dueDate?: string; status?: string };
  paymentPlan?: { courses?: string[]; courseName?: string; currency?: string; createdAt?: string; paymentMethod?: string };
  courses?: (string | RawCourseDoc)[];
  group?: { title?: string };
}

/** One installment of a lead's payment plan. */
interface RawInstallment {
  index?: number;
  amount?: number;
  dueDate?: string;
  paidDate?: string;
  status?: string;
  paymentReceipt?: string | RawReceiptObj;
  receipt?: string | RawReceiptObj;
  invoiceId?: string;
}

/** A lead row from `GET /crm/payments` carrying its payment plan. */
export interface RawLead {
  _id?: string;
  id?: string;
  fullName?: string;
  email?: string;
  invoiceNumber?: string;
  paymentPlan?: {
    installments?: RawInstallment[];
    receipts?: RawPlanReceipt[];
    totalAmount?: number;
    currency?: string;
    createdAt?: string;
    groupName?: string;
    courses?: string[];
    courseName?: string;
    paymentMethod?: string;
  };
  group?: { title?: string; course?: { title?: string } };
}

/** Raw finance KPI block from `GET /crm/invoices`. */
export interface RawFinanceStats {
  collected?: number;
  outstanding?: number;
  overdue?: number;
  refunded?: number;
}

const STATUS_MAP: Record<string, InvoiceStatus> = {
  paid: "paid",
  already_paid: "paid",
  partial: "partial",
  pending: "sent",
  sent: "sent",
  overdue: "overdue",
  cancelled: "draft",
  draft: "draft",
};

function fmtDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function mapInvoice(raw: RawInvoice): Invoice {
  // List rows embed an `invoice` sub-doc; detail endpoint may return the
  // BackendInvoice row directly (no sub-doc) — handle both.
  const inv: RawInvoiceDoc = raw?.invoice ?? {};
  const rawStatus = (inv.status ?? raw.status ?? raw.installment?.status ?? "").toLowerCase();

  // Installment status from the lead's payment plan data embedded in the row.
  // "PAID" → paid; "DUE" / "SCHEDULED" / anything else → pending.
  const instStatus = (raw.installment?.status ?? "").toUpperCase();
  const isPaid = instStatus === "PAID" || STATUS_MAP[rawStatus] === "paid";
  const status: InvoiceStatus = isPaid ? "paid" : "pending";
  const amount = inv.totalDue ?? raw.totalDue ?? raw.installment?.amount ?? 0;

  const rawCourse = Array.isArray(raw.courses) ? raw.courses[0] : undefined;
  const courseId = (rawCourse as RawCourseDoc | undefined)?._id ?? (rawCourse as RawCourseDoc | undefined)?.id ?? (typeof rawCourse === "string" ? rawCourse : undefined) ?? raw.invoice?.coursicesIds?.[0] ?? raw.coursicesIds?.[0] ?? raw.paymentPlan?.courses?.[0];
  const courseTitle = (rawCourse as RawCourseDoc | undefined)?.titleEn ?? (rawCourse as RawCourseDoc | undefined)?.titleAr ?? raw.paymentPlan?.courseName ?? raw.invoice?.courseName;
  const courseThumbnail = (rawCourse as RawCourseDoc | undefined)?.image ?? (rawCourse as RawCourseDoc | undefined)?.thumbnail ?? (rawCourse as RawCourseDoc | undefined)?.cover;

  // Compound id for installment rows so the detail endpoint receives the
  // leadId-planIndex-installmentIndex format it expects.
  const isInstallment = raw._type === "installment";
  const compoundId =
    isInstallment && raw._id && raw.paymentPlanIndex != null && raw.installmentIndex != null
      ? `${raw._id}-${raw.paymentPlanIndex}-${raw.installmentIndex}`
      : null;

  // Match receipt to THIS installment specifically by scope (1-based installment.index).
  // raw.receipts is the plan's receipts array shared across all installments —
  // using [0] would incorrectly show the same receipt on every installment row.
  let paymentReceipt: PaymentReceipt | undefined = undefined;
  const planReceipts: RawPlanReceipt[] = raw.receipts ?? inv.receipts ?? raw.invoice?.receipts ?? [];
  const installmentScope = raw.installment?.index; // 1-based
  const matchedReceipt = installmentScope != null
    ? planReceipts.find((r) => r.scope === installmentScope)
    : planReceipts[0]; // non-installment invoices: use first receipt

  if (matchedReceipt) {
    paymentReceipt = {
      dataUrl: matchedReceipt.previewUrl as string,
      filename: matchedReceipt.name as string,
      mimeType: matchedReceipt.type as string,
      size: matchedReceipt.size as number,
      paidOn: matchedReceipt.attachedAt ?? new Date().toISOString(),
    };
  } else {
    const rawReceipt = raw.paymentReceipt ?? inv.paymentReceipt ?? raw.invoice?.paymentReceipt;
    if (rawReceipt) {
      if (typeof rawReceipt === "string") {
        const isImage = /\.(png|jpe?g|webp|gif|bmp)(\?|$)/i.test(rawReceipt);
        paymentReceipt = {
          dataUrl: rawReceipt,
          filename: rawReceipt.split("/").pop() || "receipt",
          mimeType: isImage ? "image/jpeg" : "application/pdf",
          size: 0,
        };
      } else if (typeof rawReceipt === "object") {
        paymentReceipt = {
          dataUrl: rawReceipt.url || rawReceipt.dataUrl || rawReceipt.link || "",
          filename: rawReceipt.filename || rawReceipt.name || "receipt",
          mimeType: rawReceipt.mimeType || rawReceipt.type || "image/jpeg",
          size: rawReceipt.size || 0,
          method: rawReceipt.method,
          reference: rawReceipt.reference,
          paidOn: rawReceipt.paidOn ?? raw.paidOn ?? raw.paidAt ?? inv.paidOn ?? inv.paidAt,
        };
      }
    }
  }

  const studentId = (raw.leadId as string | undefined) ?? (raw.leadId as RawLeadRef | undefined)?._id ?? (inv.leadId as string | undefined) ?? (inv.leadId as RawLeadRef | undefined)?._id;
  const installmentIndex = raw.installmentIndex ?? (raw.installment?.index != null ? raw.installment.index - 1 : undefined);
  const paymentPlanIndex = raw.paymentPlanIndex ?? 0;

  return {
    id: compoundId ?? inv._id ?? (raw._id as string),
    number: inv.invoiceNumber ?? raw.invoiceNumber ?? "—",
    studentName: raw.fullName ?? (raw.leadId as RawLeadRef | undefined)?.fullName ?? "—",
    studentEmail: raw.email ?? (raw.leadId as RawLeadRef | undefined)?.email ?? "",
    type: isInstallment ? "installment" : "one-off",
    amount,
    paid: status === "paid" ? amount : 0,
    currency: (inv.currency ?? raw.currency ?? raw.paymentPlan?.currency ?? "EGP") as Currency,
    status,
    issuedDate: fmtDate(inv.issueDate ?? raw.issueDate ?? raw.paymentPlan?.createdAt),
    issuedAtISO: inv.issueDate ?? raw.issueDate ?? raw.paymentPlan?.createdAt ?? undefined,
    dueDate: fmtDate(inv.dueDate ?? raw.dueDate ?? raw.installment?.dueDate),
    group: raw.group?.title,
    courseId,
    courseTitle,
    courseThumbnail,
    method: raw.paymentPlan?.paymentMethod,
    paymentReceipt,
    studentId,
    installmentIndex,
    paymentPlanIndex,
  };
}

/** Maps a lead (from GET /crm/payments leadPayments.data) with its full payment
 * plan to an Invoice with all installments populated. */
export function mapLeadPaymentPlanToInvoice(lead: RawLead): Invoice {
  const plan = lead?.paymentPlan ?? {};
  const rawInsts: RawInstallment[] = plan.installments ?? [];
  const planReceipts: RawPlanReceipt[] = plan.receipts ?? [];

  // Today at midnight for overdue comparison
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const installments: Installment[] = rawInsts.map((inst) => {
    // Backend sometimes sends SCHEDULED even when the due date has passed —
    // derive overdue status on the frontend.
    const isPaid = inst.status === "PAID";
    const isOverdue = !isPaid && inst.dueDate && new Date(inst.dueDate) < today;
    const instStatus: InstallmentStatus = isPaid ? "PAID" : isOverdue ? "DUE" : "SCHEDULED";

    // Try installment-level receipt first, then match from plan.receipts by scope
    let receipt: Installment["receipt"] | undefined;
    const rawR = inst.paymentReceipt ?? inst.receipt;
    const planReceipt = planReceipts.find((r) => r.scope === inst.index);
    if (planReceipt?.previewUrl) {
      receipt = { url: planReceipt.previewUrl, filename: planReceipt.name, mimeType: planReceipt.type };
    } else if (rawR) {
      const url = typeof rawR === "string" ? rawR : (rawR.url ?? rawR.dataUrl ?? rawR.link ?? "");
      if (url) receipt = { url, filename: (rawR as RawReceiptObj).filename ?? (rawR as RawReceiptObj).name, mimeType: (rawR as RawReceiptObj).mimeType ?? (rawR as RawReceiptObj).type };
    }

    return {
      index: inst.index ?? 0,
      amount: inst.amount ?? 0,
      dueDate: fmtDate(inst.dueDate),
      paidDate: inst.paidDate ? fmtDate(inst.paidDate) : undefined,
      status: instStatus,
      receipt,
      invoiceId: inst.invoiceId ?? undefined,
    };
  });

  const paid = installments.filter((i) => i.status === "PAID").reduce((s, i) => s + i.amount, 0);
  const totalAmount = plan.totalAmount ?? 0;
  const hasOverdue = installments.some((i) => i.status === "DUE");
  const allPaid = installments.length > 0 && installments.every((i) => i.status === "PAID");
  const status: InvoiceStatus = allPaid ? "paid" : hasOverdue ? "overdue" : "sent";
  const firstUnpaid = installments.find((i) => i.status !== "PAID");

  return {
    id: lead._id ?? lead.id ?? "",
    number: `PP-${String(lead._id ?? "").slice(-6).toUpperCase()}`,
    studentName: lead.fullName ?? "—",
    studentEmail: lead.email ?? "",
    type: "installment",
    amount: totalAmount,
    paid,
    currency: (plan.currency ?? "EGP") as Currency,
    status,
    issuedDate: fmtDate(plan.createdAt),
    issuedAtISO: plan.createdAt,
    dueDate: firstUnpaid?.dueDate ?? "—",
    // Prefer the live group title from the backend groups lookup; fall back to
    // the groupName snapshot stored on the payment plan when the lookup misses.
    group: lead.group?.title ?? plan.groupName ?? undefined,
    courseId: plan.courses?.[0] ?? undefined,
    courseTitle: lead.group?.course?.title ?? plan.courseName ?? undefined,
    installments,
  };
}

const METHOD_MAP: Record<string, PaymentMethod> = {
  "bank transfer": "Bank transfer",
  card: "Card",
  cash: "Cash",
  fawry: "Fawry",
  paymob: "Paymob",
};
function mapMethod(m?: string): PaymentMethod {
  return METHOD_MAP[(m ?? "").toLowerCase()] ?? "Cash";
}

/** Flattens leadPayments rows (leads with payment plans) into paid-installment
 * payment records for the UI payments list. */
export function mapPayments(rows: RawLead[]): Payment[] {
  const out: Payment[] = [];
  for (const lead of rows ?? []) {
    const plan = lead?.paymentPlan;
    if (!plan) continue;
    for (const it of plan.installments ?? []) {
      if (it?.status !== "PAID") continue;
      out.push({
        id: `${lead._id}-${it.index}`,
        number: `PMT-${String(lead._id).slice(-6).toUpperCase()}-${it.index}`,
        studentName: lead.fullName ?? "—",
        invoiceNumber: lead.invoiceNumber ?? "—",
        amount: it.amount ?? 0,
        currency: (plan.currency ?? "EGP") as Currency,
        method: mapMethod(plan.paymentMethod),
        date: it.paidDate ?? fmtDate(it.dueDate),
        status: "completed",
      });
    }
  }
  return out;
}

export function mapFinanceStats(rawStats: RawFinanceStats | undefined): FinanceStats {
  return {
    collected: rawStats?.collected ?? 0,
    outstanding: rawStats?.outstanding ?? 0,
    overdue: rawStats?.overdue ?? 0,
    refunded: rawStats?.refunded ?? 0,
  };
}
