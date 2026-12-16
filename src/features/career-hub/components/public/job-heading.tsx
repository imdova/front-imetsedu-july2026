import { ArrowLeft } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";
import type { CareerJobDto } from "@/lib/dal/career-hub";
import { countryOf, pick, trackOf } from "@/features/career-hub/lib/career-taxonomy";

export function JobHeading({ job, locale }: { job: CareerJobDto; locale: string }) {
  const tr = inlineText(locale);
  const country = countryOf(job.country);

  return (
      <section className="border-b border-border/60 bg-gradient-to-b from-primary/[0.07] to-background">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link href="/careers" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowLeft className="size-4 rtl:rotate-180" />
            {tr("All openings", "كل الوظائف")}
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-2xl bg-card text-4xl shadow-sm ring-1 ring-border/70">
              {country?.flag}
            </span>
            <div className="min-w-0" dir={job.language === "ar" ? "rtl" : "ltr"}>
              <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">{job.title}</h1>
              <p className="mt-2 text-lg text-muted-foreground">{job.employer}</p>
            </div>
          </div>
          {job.tracks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {job.tracks.map((t) => (
                <span key={t} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {pick(trackOf(t), locale, t)}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
  );
}
