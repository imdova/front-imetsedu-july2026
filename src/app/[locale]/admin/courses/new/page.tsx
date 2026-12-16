import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import { programTypeOptions } from "@/lib/courses/program-types";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { CourseForm } from "@/features/courses/components/course-form/course-form";
import { DataLoadError, failedSources } from "@/components/shared/data-load-error";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CourseForm" });
  return { title: t("pageTitle") };
}

export default async function NewCoursePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("CourseForm");

  const [categoriesRes, instructorsRes, tagsRes, variablesRes] = await Promise.all([
    dal.lookups.fetchCategories(),
    dal.lookups.fetchInstructors(),
    dal.lookups.fetchTags(),
    dal.courseTaxonomy.fetchCourseVariables(),
  ]);
  const programTypes = programTypeOptions(variablesRes.ok ? variablesRes.data : []);

  return (
    <>
      <DataLoadError
        sources={failedSources([
          ["Categories", categoriesRes],
          ["Instructors", instructorsRes],
          ["Tags", tagsRes],
          ["Course variables", variablesRes],
        ])}
      />
      <div className="mx-auto max-w-7xl space-y-6 pb-8">
        <div className="space-y-4">
          <Button asChild variant="ghost" size="sm" className="gap-1.5 -ms-2">
            <Link href="/admin/courses">
              <ArrowLeft className="size-4 rtl:rotate-180" />
              {t("backToCourses")}
            </Link>
          </Button>
          <PageHeader title={t("pageTitle")} description={t("pageSubtitle")} />
        </div>

        <CourseForm
          categories={categoriesRes.ok ? categoriesRes.data : []}
          instructors={instructorsRes.ok ? instructorsRes.data : []}
          tags={tagsRes.ok ? tagsRes.data : []}
          programTypes={programTypes}
        />
      </div>
    </>
  );
}
