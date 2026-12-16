import { Briefcase, Search, ShieldCheck } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import type { CareerJobList } from "@/lib/dal/career-hub";
import { JobCard } from "@/features/career-hub/components/job-card";
import {
  PAGE_SIZE,
  PATH,
  type JobFilters,
  type JobLinks,
} from "@/features/career-hub/lib/job-filters";
import { OpeningsEmpty } from "./openings-empty";
import { OpeningsFilterForm } from "./openings-filter-form";

/** `list` is null when the openings could not be loaded. */
export function OpeningsSection({
  locale,
  filters: f,
  list,
  hrefWith,
  pageHref,
}: {
  locale: string;
  filters: JobFilters;
  list: CareerJobList | null;
} & JobLinks) {
  const tr = inlineText(locale);
  const jobs = list?.data ?? [];
  const totalOpen = list?.facets.total ?? 0;
  const filtered = !!(f.country || f.profession || f.track || f.q);
  const pages = list ? Math.max(1, Math.ceil(list.total / PAGE_SIZE)) : 1;

  return (
      <section id="openings" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{tr("Openings", "الوظائف")}</p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight">
              {filtered && list
                ? tr(`${list.total} matching ${list.total === 1 ? "role" : "roles"}`, `${list.total} وظيفة مطابقة`)
                : tr("Open roles", "الوظائف المتاحة")}
            </h2>
          </div>
          {filtered && (
            <Link href={`${PATH}#openings`} className="text-sm font-medium text-primary hover:underline">
              {tr("Clear filters", "مسح الفلاتر")}
            </Link>
          )}
        </div>

        <OpeningsFilterForm locale={locale} filters={f} hrefWith={hrefWith} />

        {!list ? (
          <OpeningsEmpty
            icon={Briefcase}
            title={tr("Openings couldn't be loaded", "تعذّر تحميل الوظائف")}
            body={tr("Please refresh the page in a moment.", "يُرجى تحديث الصفحة بعد قليل.")}
          />
        ) : jobs.length > 0 ? (
          <>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {jobs.map((j) => (
                <JobCard key={j._id} job={j} locale={locale} />
              ))}
            </div>
            {pages > 1 && (
              <nav className="mt-8 flex items-center justify-center gap-2" aria-label={tr("Pages", "الصفحات")}>
                {f.page > 1 && (
                  <Button variant="outline" size="sm" asChild>
                    <Link href={pageHref(f.page - 1)}>{tr("Previous", "السابق")}</Link>
                  </Button>
                )}
                <span className="px-3 text-sm text-muted-foreground tabular-nums">
                  {f.page} / {pages}
                </span>
                {f.page < pages && (
                  <Button variant="outline" size="sm" asChild>
                    <Link href={pageHref(f.page + 1)}>{tr("Next", "التالي")}</Link>
                  </Button>
                )}
              </nav>
            )}
          </>
        ) : totalOpen > 0 ? (
          <OpeningsEmpty
            icon={Search}
            title={tr("No openings match these filters", "لا توجد وظائف تطابق هذه الفلاتر")}
            body={tr(
              `There ${totalOpen === 1 ? "is 1 open role" : `are ${totalOpen} open roles`} in the hub — try a different country, profession or area.`,
              `في المركز ${totalOpen} وظيفة متاحة — جرّب دولة أو مهنة أو مجالًا مختلفًا.`,
            )}
            action={{ href: `${PATH}#openings`, label: tr("Show all openings", "اعرض كل الوظائف") }}
          />
        ) : (
          <OpeningsEmpty
            icon={Briefcase}
            title={tr("No openings are listed right now", "لا توجد وظائف منشورة حاليًا")}
            body={tr(
              "The IMETS team adds verified roles from employers in Egypt and the Gulf. Create your career profile and matching roles will be waiting for you in your student Career Hub as soon as they're posted.",
              "يضيف فريق IMETS وظائف موثّقة من جهات العمل في مصر والخليج. أنشئ ملفك المهني وستجد الوظائف المطابقة في مركز الوظائف الخاص بك فور نشرها.",
            )}
            action={{ href: "/student/career-hub", label: tr("Create my career profile", "أنشئ ملفي المهني") }}
          />
        )}

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" />
          {tr(
            "IMETS is not the employer. Every listing shows where it was found, and you apply directly with the employer. Genuine employers never ask for a fee to apply.",
            "IMETS ليست جهة التوظيف. تُظهر كل وظيفة مصدرها، وتتقدّم مباشرةً لدى جهة العمل. جهات التوظيف الحقيقية لا تطلب رسومًا للتقديم.",
          )}
        </p>
      </section>
  );
}
