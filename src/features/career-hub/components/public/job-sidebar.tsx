import { Compass, GraduationCap, Stethoscope } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";
import type { CareerJobDto } from "@/lib/dal/career-hub";
import type { CourseRow } from "@/types";
import { pick, professionOf } from "@/features/career-hub/lib/career-taxonomy";
import { JobApplyButtons } from "./job-apply-buttons";

export function JobSidebar({
  job,
  locale,
  related,
}: {
  job: CareerJobDto;
  locale: string;
  related: CourseRow[];
}) {
  const tr = inlineText(locale);
  const ar = locale === "ar";

  return (
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="hidden rounded-3xl border border-border/70 bg-card p-5 shadow-sm lg:block"><JobApplyButtons job={job} locale={locale} /></div>

          <div className="rounded-3xl border border-border/70 bg-card p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-heading text-sm font-bold">
              <Stethoscope className="size-4 text-primary" />
              {tr("Who it's for", "لمن هذه الوظيفة")}
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.professions.length ? (
                job.professions.map((p) => (
                  <span key={p} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                    {pick(professionOf(p), locale, p)}
                  </span>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">{tr("Open to all healthcare professions", "متاحة لكل المهن الصحية")}</span>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <div className="rounded-3xl border border-primary/20 bg-primary/[0.04] p-5">
              <h2 className="flex items-center gap-2 font-heading text-sm font-bold">
                <GraduationCap className="size-4 text-primary" />
                {tr("Prepare for this role", "استعد لهذه الوظيفة")}
              </h2>
              <ul className="mt-3 space-y-2">
                {related.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses/${c.slug}`} className="text-sm font-semibold text-primary hover:underline">
                      {ar ? c.titleAr || c.titleEn : c.titleEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link
            href="/student/career-hub"
            className="group flex items-center gap-3 rounded-3xl bg-gradient-to-br from-primary to-sky-600 p-5 text-primary-foreground shadow-lg shadow-primary/10"
          >
            <Compass className="size-6 shrink-0" />
            <span className="text-sm">
              <span className="block font-bold">{tr("Get matched to roles like this", "اعرض وظائف مشابهة تناسبك")}</span>
              <span className="text-primary-foreground/80">{tr("For IMETS graduates", "لخريجي IMETS")}</span>
            </span>
          </Link>
        </aside>
  );
}
