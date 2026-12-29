/**
 * Maps the education backend's `GET /dashboard/stats` into the (generic
 * marketplace-template) platform KPI cards. Only the cards with a real backend
 * source are overridden; the rest keep their template values (no equivalent in
 * the IMETS data model). Pure + client-safe.
 */

/** Raw `GET /dashboard/stats` payload — only the fields the dashboard code reads. */
export interface RawDashboardStats {
  revenue?: { value?: unknown; changePercent?: unknown; label?: string };
  students?: { total?: unknown; active?: unknown; inactive?: unknown };
  newLeads?: { period?: unknown; allTime?: unknown };
  lmsCourses?: { total?: unknown; draft?: unknown; enrolled?: unknown };
  conversion?: { rate?: unknown; enrolled?: unknown; totalLeads?: unknown };
  pendingPayments?: { value?: unknown; count?: unknown; successRate?: unknown };
}

