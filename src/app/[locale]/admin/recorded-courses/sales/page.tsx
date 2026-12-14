import { setRequestLocale } from "next-intl/server";

import * as recorded from "@/lib/dal/recorded";
import { can, requirePermission } from "@/lib/permission-guard";
import { PageHeader } from "@/components/shared/page-header";
import { SalesPanel } from "@/features/recorded-courses/admin/sales-panel";

export const metadata = { robots: { index: false } };

export default async function AdminRecordedSalesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.orders.view");
  const [coupons, access] = await Promise.all([can("recorded.coupons.manage"), can("recorded.access.manage")]);

  const [courses, stats, revenue, leads, couponRows, log] = await Promise.all([
    recorded.adminListCourses(),
    recorded.adminStats(),
    recorded.adminRevenue(),
    recorded.adminLeads(),
    coupons ? recorded.adminCoupons() : null,
    access ? recorded.adminAccessLog() : null,
  ]);
  const failed = [courses, stats, revenue, leads].find((r) => !r.ok);

  return (
    <div className="mx-auto w-full max-w-[1300px] space-y-6">
      <PageHeader title="Recorded courses — sales" description="Orders, revenue, signups, coupons and access." />
      {failed && !failed.ok && <p className="text-sm text-destructive">{failed.error}</p>}
      <SalesPanel
        courses={courses.ok ? courses.data : []}
        stats={stats.ok ? stats.data : []}
        revenue={revenue.ok ? revenue.data : []}
        leads={leads.ok ? leads.data : []}
        coupons={couponRows?.ok ? couponRows.data : []}
        log={log?.ok ? log.data : []}
      />
    </div>
  );
}
