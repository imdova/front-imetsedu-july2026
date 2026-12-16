import { ArrowRight } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { CourseRow } from "@/types";

/** The roles each published programme leads to, from the course data. */
export function CareerLadders({
  locale,
  ladders,
}: {
  locale: string;
  ladders: (CourseRow & { roles: NonNullable<CourseRow["careerRoles"]> })[];
}) {
  const tr = inlineText(locale);
  const ar = locale === "ar";

  return (
        <section className="border-y border-border/60 bg-slate-50/80 dark:bg-muted/20">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{tr("Career paths", "المسارات المهنية")}</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                {tr("Where each programme can take you", "إلى أين يمكن أن يأخذك كل برنامج")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tr(
                  "The roles each IMETS programme prepares you for, from your first step to senior positions.",
                  "الوظائف التي يؤهلك لها كل برنامج من IMETS، من أول خطوة حتى المناصب القيادية.",
                )}
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ladders.map((c) => (
                <article key={c.slug} className="flex flex-col rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
                  <h3 className="font-heading text-base font-bold leading-snug">{ar ? c.titleAr || c.titleEn : c.titleEn}</h3>
                  <ol className="relative mt-4 flex-1 space-y-3 border-s-2 border-primary/20 ps-4">
                    {c.roles.map((r, i) => (
                      <li key={i} className="relative text-sm">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -start-[1.4rem] top-1 size-3 rounded-full ring-2 ring-card",
                            i === c.roles.length - 1 ? "bg-sky-500" : "bg-primary",
                          )}
                        />
                        <span className="font-medium">{ar ? r.titleAr || r.titleEn : r.titleEn}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                    <Link href={`/courses/${c.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                      {tr("View programme", "تفاصيل البرنامج")}
                      <ArrowRight className="size-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
  );
}
