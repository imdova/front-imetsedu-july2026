import { setRequestLocale } from "next-intl/server";

import { requirePermission } from "@/lib/permission-guard";
import { DetailsForm } from "@/features/recorded-courses/admin/details-form";

export const metadata = { title: "New recorded course", robots: { index: false } };

export default async function NewRecordedCoursePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.courses.manage");

  return (
    <div className="mx-auto w-full max-w-[1200px]">
      <DetailsForm />
    </div>
  );
}
