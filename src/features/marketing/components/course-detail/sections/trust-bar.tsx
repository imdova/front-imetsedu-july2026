import { Check } from "lucide-react";

import { CountUp } from "@/features/marketing/components/count-up";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* Trust bar — social proof strip before FAQ                           */
/* ------------------------------------------------------------------ */
export function CourseTrustBar({ locale }: { locale: string }) {
  const strengths = [
    tr(locale, "Live Weekly Learning", "تعلّم مباشر أسبوعيًا"),
    tr(locale, "Arabic + English", "عربي + إنجليزي"),
    tr(locale, "International Standards", "معايير دولية"),
  ];
  const stats = [
    // Institution-wide figures only. The "4.9 Average Rating" and "95% Student
    // Satisfaction" entries were removed: a rating implies aggregated reviews,
    // and neither number is stored or sourced anywhere.
    { value: "3000+", label: tr(locale, "Graduates", "خريج") },
    { value: "20+", label: tr(locale, "Countries", "دولة") },
    { value: "50+", label: tr(locale, "Industry Experts", "خبير في المجال") },
  ];
  return (
    <section className="scroll-mt-32 overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.07] via-card to-amber-50/40 px-5 py-8 sm:px-8 dark:via-card dark:to-amber-950/20">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {tr(locale, "Results, not features", "نتائج وليست مزايا")}
        </p>
        <p className="mt-2 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {tr(locale, "Why Professionals Choose IMETS", "لماذا يختار المتخصصون IMETS")}
        </p>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <CountUp
              value={s.value}
              className="font-heading text-3xl font-bold tabular-nums text-primary sm:text-4xl"
            />
            <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>

      <ul className="mt-7 flex flex-wrap justify-center gap-2 border-t border-primary/10 pt-6">
        {strengths.map((x) => (
          <li
            key={x}
            className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-foreground/80 ring-1 ring-border/60"
          >
            <Check className="size-3.5 text-primary" aria-hidden />
            {x}
          </li>
        ))}
      </ul>
    </section>
  );
}
