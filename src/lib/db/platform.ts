/**
 * Platform-overview seed for the dashboard (KPI tiles, revenue series, open
 * reports, demand charts, moderation queues, audit events). Labels are stored
 * as i18n key suffixes (resolved in the components) while values stay as data.
 */
import { respond } from "./delay";

export type Tone = "primary" | "success" | "info" | "warning" | "danger";

export interface Kpi {
  key: string;
  labelKey: string;
  value: string;
  icon: string; // lucide name
  tone: Tone;
  subKey?: string;
  delta?: number; // signed percentage
}

export interface RevenuePoint {
  month: string; // short label
  applications: number;
  hires: number;
  mrr: number;
}

export type Severity = "LOW" | "MEDIUM" | "HIGH";
export interface OpenReport {
  id: string;
  title: string;
  reason: string; // SPAM / FRAUD / …
  entity: string; // job / company / user / message
  severity: Severity;
  ago: string;
}

export interface CountryBar {
  code: string;
  value: number;
}
export interface CategoryBar {
  label: string;
  value: number;
}

export interface QueueItem {
  id: string;
  title: string;
  meta: string;
  ago: string;
  initials: string;
}

export interface AuditEvent {
  id: string;
  type: string; // USER_LOGIN / KYB_APPROVE / …
  actor: string;
  target: string;
  ago: string;
}

/* ── Live LMS dashboard sections (GET /dashboard/*) ── */
export interface TopCourse { name: string; revenue: number; enrollments: number }
export interface DashCounselor { name: string; image?: string; totalLeads: number; enrolled: number; conversionRate: number }
export interface RecentTxn { id: string; number: string; customer: string; amount: number; currency: string; status: string }
export interface PipelineRow { key: string; count: number; percentage: number }
export interface DashAlert { type: string; title: string; description: string; action: string; link: string }
export interface LmsOverview { active: number; draft: number; totalStudents: number; avgCompletion: number }
export interface CountryStat { country: string; count: number }
export interface ActiveBatch { title: string; enrolled: number; capacity: number }

const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];
const revenueSeries: RevenuePoint[] = MONTHS.map((month, i) => ({
  month,
  applications: 1800 + i * 180 + (i % 3) * 120,
  hires: 220 + i * 16,
  mrr: 118000 + i * 7600 + (i % 2) * 1500,
}));

const countryBars: CountryBar[] = [
  { code: "SA", value: 168 },
  { code: "AE", value: 142 },
  { code: "QA", value: 121 },
  { code: "EG", value: 96 },
  { code: "KW", value: 88 },
  { code: "OM", value: 64 },
  { code: "BH", value: 52 },
  { code: "JO", value: 43 },
];

const categoryBars: CategoryBar[] = [
  { label: "Finance & Accounting", value: 1240 },
  { label: "Business & Management", value: 1080 },
  { label: "Marketing & Sales", value: 870 },
  { label: "Project Management", value: 640 },
  { label: "Human Resources", value: 410 },
];

const auditEvents: AuditEvent[] = [
  { id: "a1", type: "USER_LOGIN", actor: "Ahmed Al-Mutairi", target: "Yousef Salim", ago: "last month" },
  { id: "a2", type: "KYB_APPROVE", actor: "Layla Al-Mutairi", target: "Maryam Salim", ago: "last month" },
  { id: "a3", type: "KYB_REJECT", actor: "Omar Saleh", target: "Hassan Salim", ago: "last month" },
  { id: "a4", type: "CREDENTIAL_APPROVE", actor: "Fatima Saleh", target: "Nour Al-Otaibi", ago: "last month" },
  { id: "a5", type: "JOB_PUBLISH", actor: "Khalid Saleh", target: "Ali Al-Otaibi", ago: "last month" },
];

export const getRevenueSeries = () => respond(revenueSeries);
export const getCountryBars = () => respond(countryBars);
export const getCategoryBars = () => respond(categoryBars);
export const getAuditEvents = () => respond(auditEvents);
