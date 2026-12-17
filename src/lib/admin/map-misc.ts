/**
 * Defensive mappers for admin domains that are currently empty in the backend
 * (instructors, certificates, refunds) — so they go live cleanly the moment
 * rows exist. Pure + client-safe.
 */
import type { Instructor, AdminCertificate } from "@/lib/db/admin";
import type { Refund, RefundStatus, Currency } from "@/lib/db/finance";

/** Raw backend instructor doc (`GET /instructors`) — only the fields the mapper reads. */
export interface RawInstructor {
  _id?: string;
  id?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  professionalTitleEn?: string;
  professionalTitle?: string;
  titleEn?: string;
  professionalTitleAr?: string;
  titleAr?: string;
  email?: string;
  yearsOfExperience?: number;
  rating?: number;
  courses?: unknown[];
  coursesCount?: number;
  isActive?: boolean;
}

/** A populated reference that may also arrive as a bare id string. */
interface RawTitleRef { title?: string }

/** Raw backend certificate doc (`GET /certificates`, possibly populated). */
export interface RawCertificate {
  _id?: string;
  id?: string;
  code?: string;
  certificateCode?: string;
  verificationCode?: string;
  student?: { name?: string; fullName?: string };
  studentName?: string;
  leadId?: { fullName?: string } | null;
  course?: { titleEn?: string; name?: string };
  courseName?: string;
  lmsId?: string | RawTitleRef | null;
  groupId?: string | RawTitleRef | null;
  issuedAt?: string;
  createdAt?: string;
  certificateLink?: string;
  link?: string;
}

/** Raw backend refund doc (`GET /refunds`, possibly populated). */
export interface RawRefund {
  _id?: string;
  id?: string;
  refundNumber?: string;
  number?: string;
  student?: { fullName?: string };
  studentName?: string;
  fullName?: string;
  invoiceNumber?: string;
  invoice?: { invoiceNumber?: string };
  amount?: number;
  currency?: string;
  status?: unknown;
  reason?: string;
  date?: string;
  createdAt?: string;
}

const initials = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

function fmtDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? (iso || "—") : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function mapInstructor(raw: RawInstructor): Instructor {
  const name = raw?.name ?? (`${raw?.firstName ?? ""} ${raw?.lastName ?? ""}`.trim() || "—");
  return {
    id: raw?._id ?? raw?.id as string,
    name,
    titleEn: raw?.professionalTitleEn ?? raw?.professionalTitle ?? raw?.titleEn ?? "",
    titleAr: raw?.professionalTitleAr ?? raw?.titleAr ?? "",
    email: raw?.email ?? "",
    experience: raw?.yearsOfExperience ?? 0,
    rating: raw?.rating ?? 0,
    courses: Array.isArray(raw?.courses) ? raw.courses.length : raw?.coursesCount ?? 0,
    status: raw?.isActive === false ? "inactive" : "active",
    initials: initials(name),
  };
}

export function mapAdminCertificate(raw: RawCertificate): AdminCertificate {
  return {
    id: raw?._id ?? raw?.id as string,
    code: raw?.code ?? raw?.certificateCode ?? raw?.verificationCode ?? "—",
    student: raw?.student?.name ?? raw?.student?.fullName ?? raw?.studentName ?? raw?.leadId?.fullName ?? "—",
    course: raw?.course?.titleEn ?? raw?.course?.name ?? raw?.courseName ?? (raw?.lmsId as RawTitleRef)?.title ?? (raw?.groupId as RawTitleRef)?.title ?? "—",
    issuedAt: fmtDate(raw?.issuedAt ?? raw?.createdAt),
    link: raw?.certificateLink ?? raw?.link ?? undefined,
  };
}

const REFUND_STATUS: Record<string, RefundStatus> = {
  pending: "requested",
  requested: "requested",
  approved: "approved",
  processing: "processed",
  processed: "processed",
  rejected: "rejected",
  dispute: "requested",
};

export function mapRefund(raw: RawRefund): Refund {
  return {
    id: raw?._id ?? raw?.id as string,
    number: raw?.refundNumber ?? raw?.number ?? "—",
    studentName: raw?.student?.fullName ?? raw?.studentName ?? raw?.fullName ?? "—",
    invoiceNumber: raw?.invoiceNumber ?? raw?.invoice?.invoiceNumber ?? "—",
    amount: raw?.amount ?? 0,
    currency: (raw?.currency ?? "EGP") as Currency,
    status: REFUND_STATUS[String(raw?.status ?? "").toLowerCase()] ?? "requested",
    reason: raw?.reason ?? "—",
    date: fmtDate(raw?.date ?? raw?.createdAt),
  };
}
