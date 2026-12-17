/**
 * Maps backend group documents (`GET /groups`) to the UI group shapes. Pure +
 * client-safe.
 */
import type { GroupRow, GroupStats, GroupDetail, RosterStudent, GroupStatus, RosterPayment } from "@/lib/db/groups";

/* ── Raw backend document shapes (only the fields the mappers read) ── */
interface RawNamed {
  _id?: string;
  name?: string;
  nameEn?: string;
}
type RawObj = RawNamed | undefined;

interface RawSchedule {
  startTime?: string;
  endTime?: string;
  zoomLink?: string;
  lectureDay?: string;
}

export interface RawRosterEntry {
  _id?: string;
  student?: {
    _id?: string;
    id?: string;
    name?: string;
    email?: string;
    number?: string;
    phone?: string;
    country?: string;
    leadSource?: string;
  };
  totalFee?: number;
  paidAmount?: number;
  enrolledDate?: string;
  createdAt?: string;
  leadSource?: string;
  progress?: number;
  status?: boolean;
}

export interface RawGroup {
  _id?: string;
  id?: string;
  title?: string;
  groupImages?: string[];
  category?: RawNamed | string | null;
  subcategory?: RawNamed | string | null;
  createdAt?: string;
  startDate?: string;
  endDate?: string;
  schedule?: RawSchedule[];
  status?: string;
  numberOfStudents?: number;
  students?: RawRosterEntry[];
  revenue?: number;
  collected?: number;
  revenueTarget?: number;
  paidAmount?: number;
  outstanding?: number;
  remaining?: number;
  lmsCourses?: unknown[];
  whatsappGroupLink?: string;
}

function fmtDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? (iso || "—") : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function mapStatus(s?: string): GroupStatus {
  const v = String(s ?? "").toLowerCase();
  if (v === "inprogress" || v === "in_progress" || v === "active") return "inprogress";
  if (v === "finished" || v === "completed") return "finished";
  return "pending";
}

export function mapGroupRow(raw: RawGroup | null | undefined): GroupRow {
  const sched: RawSchedule = raw?.schedule?.[0] ?? {};
  return {
    id: raw?._id ?? raw?.id as string,
    title: raw?.title ?? "—",
    image: Array.isArray(raw?.groupImages) ? (raw.groupImages[0] ?? "") : "",
    category: (raw?.category as RawObj)?.name ?? (raw?.category as RawObj)?.nameEn ?? "—",
    subcategory: (raw?.subcategory as RawObj)?.name ?? (raw?.subcategory as RawObj)?.nameEn ?? "—",
    categoryId: (raw?.category as RawObj)?._id ?? (typeof raw?.category === "string" ? raw.category : ""),
    subcategoryId: (raw?.subcategory as RawObj)?._id ?? (typeof raw?.subcategory === "string" ? raw.subcategory : ""),
    createdAt: fmtDate(raw?.createdAt),
    startDate: fmtDate(raw?.startDate),
    endDate: fmtDate(raw?.endDate),
    startTime: sched.startTime ?? "",
    endTime: sched.endTime ?? "",
    status: mapStatus(raw?.status),
    students: raw?.numberOfStudents ?? raw?.students?.length ?? 0,
    revenue: raw?.revenue ?? raw?.collected ?? 0,
  };
}

function mapRoster(entry: RawRosterEntry | null | undefined): RosterStudent {
  const s: NonNullable<RawRosterEntry["student"]> = entry?.student ?? {};
  const total = entry?.totalFee ?? 0;
  const paid = entry?.paidAmount ?? 0;
  const payment: RosterPayment = total > 0 ? (paid >= total ? "paid" : paid > 0 ? "partial" : "pending") : "pending";
  return {
    id: s?._id ?? s?.id ?? entry?._id ?? "",
    name: s?.name ?? "—",
    email: s?.email ?? "",
    phone: s?.number ?? s?.phone ?? "",
    enrolledDate: fmtDate(entry?.enrolledDate ?? entry?.createdAt),
    country: s?.country ?? "—",
    leadSource: s?.leadSource ?? entry?.leadSource ?? "—",
    progress: entry?.progress ?? 0,
    status: entry?.status === false ? "pending" : "approved",
    payment,
    due: Math.max(0, total - paid),
  };
}

export function mapGroupDetail(raw: RawGroup | null | undefined): GroupDetail {
  return {
    ...mapGroupRow(raw),
    revenueTarget: raw?.revenueTarget ?? 0,
    collected: raw?.collected ?? raw?.paidAmount ?? 0,
    outstanding: raw?.outstanding ?? raw?.remaining ?? 0,
    zoomLink: raw?.schedule?.[0]?.zoomLink ?? "",
    lectureDay: raw?.schedule?.[0]?.lectureDay ?? "",
    assignedLms: Array.isArray(raw?.lmsCourses) ? raw.lmsCourses.length : 0,
    roster: (raw?.students ?? []).map(mapRoster),
    groupImages: Array.isArray(raw?.groupImages) ? raw.groupImages : [],
    whatsappGroupLink: raw?.whatsappGroupLink ?? "",
    startDateISO: String(raw?.startDate ?? "").slice(0, 10),
    endDateISO: String(raw?.endDate ?? "").slice(0, 10),
  };
}

export function computeGroupStats(rows: GroupRow[]): GroupStats {
  return {
    total: rows.length,
    pending: rows.filter((r) => r.status === "pending").length,
    inprogress: rows.filter((r) => r.status === "inprogress").length,
    finished: rows.filter((r) => r.status === "finished").length,
    totalStudents: rows.reduce((s, r) => s + r.students, 0),
    totalRevenue: rows.reduce((s, r) => s + r.revenue, 0),
  };
}
