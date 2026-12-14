import { Plus } from "lucide-react";
import { setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { can, requirePermission } from "@/lib/permission-guard";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { RecordedCourseList } from "@/features/recorded-courses/admin/course-list";

export const metadata = { robots: { index: false } };

export default async function AdminRecordedCoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.courses.view");
  const [res, mayCreate] = await Promise.all([recorded.adminListCourses(), can("recorded.courses.manage")]);

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6">
      <PageHeader title="Recorded courses" description="Self-paced courses, sold and delivered automatically. Separate from the live courses.">
        {mayCreate && (
          <Button asChild className="gap-1.5">
            <Link href="/admin/recorded-courses/new"><Plus className="size-4" /> New recorded course</Link>
          </Button>
        )}
      </PageHeader>
      {!res.ok && <p className="text-sm text-destructive">{res.error}</p>}
      <RecordedCourseList courses={res.ok ? res.data : []} />
    </div>
  );
}
