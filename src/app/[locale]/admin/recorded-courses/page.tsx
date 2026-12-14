import { setRequestLocale } from "next-intl/server";

import * as recorded from "@/lib/dal/recorded";
import { requirePermission } from "@/lib/permission-guard";
import { PageHeader } from "@/components/shared/page-header";
import { RecordedCourseList } from "@/features/recorded-courses/admin/course-list";

export const metadata = { robots: { index: false } };

export default async function AdminRecordedCoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.courses.view");
  const res = await recorded.adminListCourses();

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6">
      <PageHeader title="Recorded courses" description="Self-paced courses, sold and delivered automatically. Separate from the live courses." />
      {!res.ok && <p className="text-sm text-destructive">{res.error}</p>}
      <RecordedCourseList courses={res.ok ? res.data : []} />
    </div>
  );
}
