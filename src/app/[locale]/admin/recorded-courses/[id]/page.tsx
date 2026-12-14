import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ChevronLeft } from "lucide-react";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { requirePermission } from "@/lib/permission-guard";
import { PageHeader } from "@/components/shared/page-header";
import { CourseBuilder } from "@/features/recorded-courses/admin/builder";

export const metadata = { robots: { index: false } };

export default async function AdminRecordedCoursePage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.courses.view");
  const res = await recorded.adminGetCourse(id);
  if (!res.ok) notFound();

  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-5">
      <Link href="/admin/recorded-courses" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4 rtl:rotate-180" /> All recorded courses
      </Link>
      <PageHeader title={res.data.titleEn} description={`/recorded-courses/${res.data.slug}`} />
      <CourseBuilder course={res.data} />
    </div>
  );
}
