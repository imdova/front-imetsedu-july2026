import {
  Banknote,
  BriefcaseBusiness,
  CalendarClock,
  GraduationCap,
  MapPin,
  Timer,
} from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import type { CareerJobDto } from "@/lib/dal/career-hub";
import {
  countryOf,
  educationOf,
  employmentOf,
  formatDate,
  formatSalary,
  pick,
} from "@/features/career-hub/lib/career-taxonomy";

/** Location, type, salary, experience, education and closing date, when known. */
export function JobFacts({ job, locale }: { job: CareerJobDto; locale: string }) {
  const tr = inlineText(locale);
  const ar = locale === "ar";
  const country = countryOf(job.country);
  const salary = formatSalary(job, locale);
  const where = [job.city, pick(country, locale)].filter(Boolean).join(ar ? "، " : ", ");

  const facts = [
    { icon: MapPin, label: tr("Location", "الموقع"), value: where },
    { icon: BriefcaseBusiness, label: tr("Type", "نوع الوظيفة"), value: pick(employmentOf(job.employmentType), locale, job.employmentType) },
    salary ? { icon: Banknote, label: tr("Salary", "الراتب"), value: salary, ltr: true } : null,
    job.experienceMin != null
      ? { icon: Timer, label: tr("Experience", "الخبرة"), value: tr(`${job.experienceMin}+ years`, `${job.experienceMin}+ سنوات`) }
      : null,
    job.minEducation
      ? { icon: GraduationCap, label: tr("Education", "المؤهل"), value: pick(educationOf(job.minEducation), locale) }
      : null,
    job.expiresAt ? { icon: CalendarClock, label: tr("Apply by", "آخر موعد"), value: formatDate(job.expiresAt, locale) } : null,
  ].filter((x): x is { icon: typeof MapPin; label: string; value: string; ltr?: boolean } => !!x && !!x.value);

  return (
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((x) => (
              <div key={x.label} className="rounded-2xl border border-border/60 bg-card p-4">
                <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <x.icon className="size-3.5" />
                  {x.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold" dir={x.ltr ? "ltr" : undefined}>
                  {x.value}
                </dd>
              </div>
            ))}
          </dl>
  );
}
