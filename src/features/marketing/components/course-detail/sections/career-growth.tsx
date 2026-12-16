import type { CareerOpportunity, CareerRole } from "@/features/marketing/lib/course-content";
import { CareerRoadmapTimeline } from "@/features/marketing/components/career-roadmap-timeline";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* Career Growth — role cards + roadmap in one section                 */
/* ------------------------------------------------------------------ */
export function CourseCareerGrowth({
  locale,
  opportunities,
  roles,
  demandLine,
  title,
}: {
  locale: string;
  opportunities: CareerOpportunity[];
  roles: CareerRole[];
  demandLine?: string;
  /** Keyword-bearing H2 (e.g. "Career Opportunities After an Infection Control
   *  Diploma"). Falls back to the generic "Career Outcomes". */
  title?: string;
}) {
  if (!opportunities.length && !roles.length) return null;
  return (
    <section id="careers" className="scroll-mt-32">
      <h2 className="font-heading text-2xl font-bold tracking-tight">
        {title ?? tr(locale, "Career Outcomes", "المخرجات المهنية")}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        {tr(
          locale,
          "After completing this program, you may qualify for roles such as:",
          "بعد إتمام هذا البرنامج، قد تكون مؤهلًا لأدوار مثل:",
        )}
      </p>

      {demandLine && (
        <p className="mt-5 rounded-xl border border-primary/15 bg-primary/[0.04] px-4 py-3 text-sm leading-relaxed text-foreground/90">
          {demandLine}
        </p>
      )}

      {opportunities.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {opportunities.map((r) => (
            <article
              key={r.title}
              className="group flex flex-col rounded-2xl border border-border/50 bg-gradient-to-b from-background to-slate-50/80 p-5 shadow-sm ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md dark:to-muted/20 dark:ring-white/[0.04]"
            >
              <span
                className="grid size-12 place-items-center rounded-xl bg-primary/10 text-2xl ring-1 ring-primary/10 transition-colors group-hover:bg-primary/15"
                aria-hidden
              >
                {r.emoji}
              </span>
              <h3 className="mt-4 font-heading text-[0.95rem] font-bold leading-snug tracking-tight text-foreground">
                {r.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
              <p className="mt-4 border-t border-border/60 pt-3 text-[11px] font-medium tracking-wide text-muted-foreground">
                <span className="text-foreground/55">
                  {tr(locale, "Average career stage", "المرحلة المهنية المتوسطة")}
                </span>
                <span className="mt-0.5 block font-semibold text-primary">{r.level}</span>
              </p>
            </article>
          ))}
        </div>
      )}

      {roles.length > 0 && (
        <>
          <h3 className="mt-10 font-heading text-lg font-semibold text-foreground">
            {tr(locale, "Career Roadmap", "المسار المهني")}
          </h3>
          <CareerRoadmapTimeline locale={locale} roles={roles} />
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            {tr(
              locale,
              "Titles and progression vary by country, employer and experience — a typical path, not a guarantee.",
              "تختلف المسميات ومسار التدرّج حسب الدولة وجهة العمل والخبرة — مسار نموذجي وليس ضمانًا.",
            )}
          </p>
        </>
      )}
    </section>
  );
}
