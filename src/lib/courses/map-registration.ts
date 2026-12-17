/**
 * Maps a backend course-registration row (`GET /courses/registrations`) to the
 * UI `Registration` shape. Pure + client-safe. (Backend rows are derived from
 * group enrolments; field names are best-effort per the data dictionary.)
 */
import type { Registration } from "@/lib/db/admin";

function fmtDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? (iso || "—") : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/** A derived course-registration row — only the fields the mapper reads. */
export interface RawRegistration {
  _id?: string;
  id?: string;
  studentId?: string;
  studentName?: string;
  student?: { fullName?: string };
  fullName?: string;
  courseTitle?: string;
  course?: { titleEn?: string };
  courseName?: string;
  groupId?: string;
  groupTitle?: string;
  group?: { title?: string };
  groupName?: string;
  groupStatus?: string;
  status?: string;
  isCompleted?: boolean;
  totalFee?: number;
  paidAmount?: number;
  paid?: number;
  progress?: number;
  registeredAt?: string;
  createdAt?: string;
}

function status(raw: RawRegistration): Registration["status"] {
  if (raw?.isCompleted || (raw?.progress as number) >= 100) return "completed";
  const s = String(raw?.groupStatus ?? raw?.status ?? "").toLowerCase();
  if (s === "completed" || s === "finished") return "completed";
  if (s === "dropped" || s === "cancelled") return "dropped";
  return "active";
}

export function mapRegistration(raw: RawRegistration): Registration {
  return {
    id: raw?._id ?? raw?.id ?? raw?.studentId ?? `${raw?.studentName}-${raw?.groupId}`,
    student: raw?.studentName ?? raw?.student?.fullName ?? raw?.fullName ?? "—",
    course: raw?.courseTitle ?? raw?.course?.titleEn ?? raw?.courseName ?? "—",
    group: raw?.groupTitle ?? raw?.group?.title ?? raw?.groupName ?? "—",
    totalFee: raw?.totalFee ?? 0,
    paid: raw?.paidAmount ?? raw?.paid ?? 0,
    progress: raw?.progress ?? 0,
    status: status(raw),
    registeredAt: fmtDate(raw?.registeredAt ?? raw?.createdAt),
  };
}
