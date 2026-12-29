/**
 * Groups (learning cohorts) mock data — list rows, KPIs, and per-group detail
 * with roster + schedule. Self-contained; reached via lib/dal/groups.ts.
 */
import { respond } from "./delay";

export type GroupStatus = "pending" | "inprogress" | "finished";
export interface GroupRow {
  id: string;
  title: string;
  image: string;
  category: string;
  subcategory: string;
  /** Raw parent ids, used to cascade-filter category → sub-category → group pickers. */
  categoryId: string;
  subcategoryId: string;
  createdAt: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  status: GroupStatus;
  students: number;
  revenue: number;
}

export interface GroupStats {
  total: number;
  pending: number;
  inprogress: number;
  finished: number;
  totalStudents: number;
  totalRevenue: number;
}

export type RosterStatus = "approved" | "pending";
export type RosterPayment = "pending" | "paid" | "partial";
export interface RosterStudent {
  id: string;
  name: string;
  email: string;
  phone: string;
  enrolledDate: string;
  country: string;
  leadSource: string;
  progress: number;
  status: RosterStatus;
  payment: RosterPayment;
  due: number;
}

export interface GroupDetail extends GroupRow {
  revenueTarget: number;
  collected: number;
  outstanding: number;
  zoomLink: string;
  lectureDay: string;
  assignedLms: number;
  roster: RosterStudent[];
  groupImages: string[];
  whatsappGroupLink: string;
  /** Raw ISO dates (startDate/endDate above are display-formatted). */
  startDateISO: string;
  endDateISO: string;
}

const groups: GroupRow[] = [
  { id: "grp_g42", title: "cphq - g42", image: "", category: "Healthcare", subcategory: "Healthcare Quality", categoryId: "", subcategoryId: "", createdAt: "Jun 14, 2026", startDate: "Jun 15, 2026", endDate: "Jun 30, 2026", startTime: "19:00", endTime: "21:00", status: "pending", students: 1, revenue: 0 },
];

export const getGroups = () => respond(groups);

