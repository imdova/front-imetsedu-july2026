import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { can, requirePermission } from "@/lib/permission-guard";
import { CourseBuilder } from "@/features/recorded-courses/admin/builder";
import { COURSE_TABS, type CourseTab } from "@/features/recorded-courses/admin/course-tabs";

export const metadata = { robots: { index: false } };

export default async function AdminRecordedCoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale, id } = await params;
  const { tab } = await searchParams;
  setRequestLocale(locale);
  await requirePermission("recorded.courses.view");

  const sales = await can("recorded.orders.view");
  const [res, stats, students, leads] = await Promise.all([
    recorded.adminGetCourse(id),
    sales ? recorded.adminStats() : null,
    sales ? recorded.adminStudents(id) : null,
    sales ? recorded.adminLeads(id) : null,
  ]);
  if (!res.ok) notFound();

  return (
    <div className="mx-auto w-full max-w-[1280px] space-y-4">
      <Link href="/admin/recorded-courses" className="inline-flex items-center gap-2.5 text-sm font-semibold hover:text-primary">
        <span className="grid size-9 place-items-center rounded-full border border-border/70 bg-card shadow-sm">
          <ArrowLeft className="size-4 rtl:rotate-180" />
        </span>
        Back to courses list
      </Link>
      <CourseBuilder
        course={res.data}
        initialTab={COURSE_TABS.includes(tab as CourseTab) ? (tab as CourseTab) : "overview"}
        stats={stats?.ok ? (stats.data.find((s) => s.courseId === id) ?? null) : null}
        students={students?.ok ? students.data : null}
        leads={leads?.ok ? leads.data : null}
      />
    </div>
  );
}
