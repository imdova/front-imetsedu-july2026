import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DataLoadError, failedSources } from "@/components/shared/data-load-error";
import { CreateLeadForm } from "@/features/crm/components/create-lead-form";
import { requirePermission, getSessionUser } from "@/lib/permission-guard";
import { toCourseOptions } from "./course-options";
import type { LeadsBasePath } from "./types";

/** New lead, or editing one when `editId` is given. */
export async function LeadFormScreen({
  basePath,
  editId,
}: {
  basePath: LeadsBasePath;
  editId?: string;
}) {
  await requirePermission(editId === undefined ? "crm.leads.create" : "crm.leads.edit");
  const user = await getSessionUser();

  const t = await getTranslations("Crm");

  const [leadRes, counselorsRes, coursesRes, optionsRes] = await Promise.all([
    editId === undefined ? null : dal.crm.fetchLead(editId),
    dal.crm.fetchCounselors(),
    dal.courses.fetchCourses(),
    dal.crm.fetchCrmFieldOptions(),
  ]);
  if (leadRes && (!leadRes.ok || !leadRes.data)) notFound();
  const lead = leadRes?.ok ? (leadRes.data ?? undefined) : undefined;
  // Staff isolation, same rule as the detail screen: staff only edit their own leads.
  if (lead && user?.staffRole && lead.counselorId !== (user.staffId ?? user.id)) notFound();

  const fieldOpts = optionsRes.ok
    ? optionsRes.data
    : { sources: [], specialties: [], educationLevels: [] };

  return (
    <>
      <DataLoadError
        sources={failedSources([
          ["Counselors", counselorsRes],
          ["Courses", coursesRes],
          ["Lead field options", optionsRes],
        ])}
      />
      <div className="mx-auto max-w-6xl space-y-6 pb-8">
        <div className="space-y-4">
          <Button asChild variant="ghost" size="sm" className="gap-1.5 -ms-2">
            <Link href={lead ? `${basePath}/leads/${editId}` : `${basePath}/leads`}>
              <ArrowLeft className="size-4 rtl:rotate-180" />
              {lead ? t("backToLead") : t("backToLeads")}
            </Link>
          </Button>
          <PageHeader
            title={
              lead ? t("editLeadTitle", { name: lead.fullName || lead.phone }) : t("createLead")
            }
            description={lead ? t("editLeadSubtitle") : t("leadsSubtitle")}
          />
        </div>
        <CreateLeadForm
          editLead={lead}
          counselors={counselorsRes.ok ? counselorsRes.data : []}
          courseOptions={toCourseOptions(coursesRes)}
          sourceOptions={fieldOpts.sources}
          specialtyOptions={fieldOpts.specialties}
          educationLevelOptions={fieldOpts.educationLevels}
          basePath={basePath}
        />
      </div>
    </>
  );
}
