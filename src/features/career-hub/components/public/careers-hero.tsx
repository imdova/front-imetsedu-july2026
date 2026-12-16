import { Compass, Sparkles, type LucideIcon } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { CareerJobList } from "@/lib/dal/career-hub";
import { CAREER_COUNTRIES, pick } from "@/features/career-hub/lib/career-taxonomy";
import type { JobFilters, JobLinks } from "@/features/career-hub/lib/job-filters";

export function CareersHero({
  locale,
  filters: f,
  facets,
  stats,
  hrefWith,
}: {
  locale: string;
  filters: JobFilters;
  facets: CareerJobList["facets"] | undefined;
  stats: { value: number; label: string; icon: LucideIcon }[];
  hrefWith: JobLinks["hrefWith"];
}) {
  const tr = inlineText(locale);

  return (
      <section className="relative isolate overflow-hidden border-b border-border/60 bg-gradient-to-b from-primary/[0.07] via-background to-background">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 start-[-10%] -z-10 size-[34rem] rounded-full bg-primary/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 end-[-8%] -z-10 size-[30rem] rounded-full bg-sky-400/10 blur-3xl" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,theme(colors.slate.400/0.18)_1px,transparent_0)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary ring-1 ring-primary/15">
                <Sparkles className="size-3.5" />
                {tr("IMETS Career Hub", "مركز وظائف IMETS")}
              </span>
              <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[3.35rem]">
                {tr("Healthcare careers across ", "وظائف الرعاية الصحية في ")}
                <span className="bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-transparent">
                  {tr("Egypt and the Gulf", "مصر والخليج")}
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {tr(
                  "Verified openings for doctors, nurses, pharmacists, and quality, infection control and management professionals — and a clear view of where each IMETS programme can take you.",
                  "وظائف موثّقة للأطباء والتمريض والصيادلة وأخصائيي الجودة ومكافحة العدوى والإدارة — مع رؤية واضحة لما يمكن أن يفتحه لك كل برنامج من IMETS.",
                )}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="gap-2 shadow-lg shadow-primary/20" asChild>
                  <Link href="/student/career-hub">
                    <Compass className="size-4" />
                    {tr("Get matched to roles", "اعرض الوظائف المناسبة لي")}
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#openings">{tr("Browse openings", "تصفّح الوظائف")}</a>
                </Button>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                {tr(
                  "IMETS graduates: sign in to match openings to your profession, education, courses and interests.",
                  "خريجو IMETS: سجّل دخولك لمطابقة الوظائف مع مهنتك ومؤهلك وبرامجك واهتماماتك.",
                )}
              </p>
              {stats.length > 0 && (
                <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                  {stats.map((s) => (
                    <div key={s.label} className="rounded-2xl border border-border/60 bg-card/70 p-4 backdrop-blur">
                      <s.icon className="size-4 text-primary" />
                      <dd className="mt-2 font-heading text-2xl font-bold tabular-nums">{s.value}</dd>
                      <dt className="text-xs leading-snug text-muted-foreground">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {/* Country tiles — counts are live, zero-count countries stay visible but quiet. */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {CAREER_COUNTRIES.map((c, i) => {
                const n = facets?.countries[c.value] ?? 0;
                return (
                  <Link
                    key={c.value}
                    href={hrefWith({ country: f.country === c.value ? undefined : c.value })}
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl border bg-card/80 p-3.5 backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-lg",
                      f.country === c.value ? "border-primary ring-2 ring-primary/20" : "border-border/60",
                      i === 0 && "sm:col-span-3 lg:col-span-2",
                    )}
                  >
                    <span aria-hidden="true" className="text-3xl leading-none">
                      {c.flag}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{pick(c, locale)}</span>
                      <span className={cn("block text-xs", n ? "text-primary" : "text-muted-foreground")}>
                        {n ? tr(`${n} open ${n === 1 ? "role" : "roles"}`, `${n} وظيفة`) : tr("No listings yet", "لا توجد وظائف بعد")}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
  );
}
