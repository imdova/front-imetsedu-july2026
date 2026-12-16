import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DataLoadError, failedSources } from "@/components/shared/data-load-error";
import { LeadsTable } from "@/features/crm/components/leads-table";
import { toCourseOptions } from "./course-options";
import type { LeadsBasePath } from "./types";

/** The leads table. The route decides who sees which leads and who may create one. */
export async function LeadsListScreen({
  basePath,
  isStaff,
  counselorId,
  canCreate,
}: {
  basePath: LeadsBasePath;
  isStaff: boolean;
  /** Set to list only this counselor's leads. */
  counselorId: string | undefined;
  canCreate: boolean;
}) {
  const t = await getTranslations("Crm");

  const [leadsRes, pipelineRes, counselorsRes, pipelinesRes, coursesRes, fieldOptsRes] =
    await Promise.all([
      dal.crm.fetchLeads({ counselorId }),
      dal.crm.fetchPipeline(),
      dal.crm.fetchCounselors(),
      dal.crm.fetchLeadPipelines(),
      dal.courses.fetchCourses(),
      dal.crm.fetchCrmFieldOptions(),
    ]);

  // Real options from CRM settings (the table falls back to seeds).
  const sourceOptions = fieldOptsRes.ok ? fieldOptsRes.data.sources : [];
  const specialtyOptions = fieldOptsRes.ok ? fieldOptsRes.data.specialties : [];

  return (
    <>
      <DataLoadError
        sources={failedSources([
          ["Leads", leadsRes],
          ["Pipeline stages", pipelineRes],
          ["Counselors", counselorsRes],
          ["Pipelines", pipelinesRes],
          ["Courses", coursesRes],
          ["Lead field options", fieldOptsRes],
        ])}
      />
      <div className="mx-auto max-w-[1400px] space-y-6">
        <PageHeader title={t("leadsTitle")} description={t("leadsSubtitle")}>
          {canCreate && (
            <Button asChild className="gap-1.5">
              <Link href={`${basePath}/leads/new`}>
                <Plus className="size-4" />
                {t("newLead")}
              </Link>
            </Button>
          )}
        </PageHeader>
        <LeadsTable
          initialData={leadsRes.ok ? leadsRes.data : []}
          stages={pipelineRes.ok ? pipelineRes.data.stages : []}
          counselors={counselorsRes.ok ? counselorsRes.data : []}
          pipelines={pipelinesRes.ok ? pipelinesRes.data : []}
          courseOptions={toCourseOptions(coursesRes)}
          sourceOptions={sourceOptions}
          specialtyOptions={specialtyOptions}
          basePath={basePath}
          isStaff={isStaff}
          lockedCounselorId={counselorId}
        />
      </div>
    </>
  );
}
