import { ChevronRight } from "lucide-react";

import type { FaqGroup } from "@/features/marketing/lib/course-content";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* FAQ — grouped accordions for scanability                            */
/* ------------------------------------------------------------------ */
export function CourseFaq({
  locale,
  groups,
  title,
}: {
  locale: string;
  groups: FaqGroup[];
  /** Keyword-bearing H2; falls back to "Admissions FAQ". */
  title?: string;
}) {
  if (!groups.length) return null;
  return (
    <section id="faq" className="scroll-mt-32">
      <h2 className="font-heading text-2xl font-bold tracking-tight">
        {title ?? tr(locale, "Admissions FAQ", "أسئلة القبول")}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {tr(
          locale,
          "Browse by stage — before you enroll, while you learn, and certification.",
          "تصفّح حسب المرحلة — قبل التسجيل، أثناء التعلّم، والشهادة.",
        )}
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-6">
        {groups.map((g, gi) => (
          <div key={g.title} className="min-w-0">
            <h3 className="mb-3 font-heading text-sm font-bold uppercase tracking-[0.14em] text-primary">
              {g.title}
            </h3>
            <div className="space-y-2">
              {g.items.map((f, i) => (
                <details
                  key={f.q}
                  // First two answers of the first group open by default — the
                  // questions buyers ask first, answered without a click.
                  open={gi === 0 && i < 2}
                  className="group rounded-xl border border-border/60 bg-background/80 px-4 py-3.5 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-foreground">
                    {f.q}
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90 rtl:rotate-180 rtl:group-open:-rotate-90" />
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
