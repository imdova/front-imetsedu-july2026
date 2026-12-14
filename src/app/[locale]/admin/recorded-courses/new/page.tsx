import { ArrowLeft } from "lucide-react";
import { setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { requirePermission } from "@/lib/permission-guard";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DetailsForm } from "@/features/recorded-courses/admin/details-form";

export const metadata = { title: "New recorded course", robots: { index: false } };

export default async function NewRecordedCoursePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.courses.manage");

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6">
      <div className="space-y-4">
        <Button asChild variant="ghost" size="sm" className="gap-1.5 -ms-2">
          <Link href="/admin/recorded-courses">
            <ArrowLeft className="size-4 rtl:rotate-180" /> Recorded courses
          </Link>
        </Button>
        <PageHeader
          title="New recorded course"
          description="It is saved as a draft. You add modules, lessons and quizzes in the next step, then publish."
        />
      </div>
      <DetailsForm />
    </div>
  );
}
