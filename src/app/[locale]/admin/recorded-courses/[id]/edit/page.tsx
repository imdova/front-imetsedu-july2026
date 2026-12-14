import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import * as recorded from "@/lib/dal/recorded";
import { requirePermission } from "@/lib/permission-guard";
import { DetailsForm } from "@/features/recorded-courses/admin/details-form";

export const metadata = { title: "Edit recorded course", robots: { index: false } };

export default async function EditRecordedCoursePage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.courses.manage");
  const res = await recorded.adminGetCourse(id);
  if (!res.ok) notFound();

  return (
    <div className="mx-auto w-full max-w-[1200px]">
      <DetailsForm course={res.data} />
    </div>
  );
}
