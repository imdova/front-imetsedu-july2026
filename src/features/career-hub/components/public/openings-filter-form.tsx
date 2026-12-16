import { Search } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";
import { localeUrl } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import {
  CAREER_PROFESSIONS,
  CAREER_TRACKS,
  countryOf,
  pick,
} from "@/features/career-hub/lib/career-taxonomy";
import { PATH, type JobFilters, type JobLinks } from "@/features/career-hub/lib/job-filters";

export function OpeningsFilterForm({
  locale,
  filters: f,
  hrefWith,
}: {
  locale: string;
  filters: JobFilters;
  hrefWith: JobLinks["hrefWith"];
}) {
  const tr = inlineText(locale);

  return (
    <>
        {/* A plain GET form: works without JavaScript and keeps every view linkable. */}
        <form action={localeUrl(PATH, locale).replace(/^https?:\/\/[^/]+/, "")} method="get" className="mt-6 grid gap-3 rounded-2xl border border-border/70 bg-card p-3 shadow-sm sm:grid-cols-[1fr_auto_auto_auto_auto]">
          {f.country && <input type="hidden" name="country" value={f.country} />}
          <label className="relative">
            <span className="sr-only">{tr("Search", "بحث")}</span>
            <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              name="q"
              defaultValue={f.q}
              placeholder={tr("Job title, employer or city", "المسمى الوظيفي أو جهة العمل أو المدينة")}
              className="h-10 w-full rounded-xl border border-input bg-background ps-9 pe-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            />
          </label>
          <select
            name="profession"
            defaultValue={f.profession ?? ""}
            aria-label={tr("Profession", "المهنة")}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
          >
            <option value="">{tr("All professions", "كل المهن")}</option>
            {CAREER_PROFESSIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {pick(p, locale)}
              </option>
            ))}
          </select>
          <select
            name="track"
            defaultValue={f.track ?? ""}
            aria-label={tr("Area", "المجال")}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
          >
            <option value="">{tr("All areas", "كل المجالات")}</option>
            {CAREER_TRACKS.map((t) => (
              <option key={t.value} value={t.value}>
                {pick(t, locale)}
              </option>
            ))}
          </select>
          <Button type="submit" className="h-10 gap-1.5">
            <Search className="size-4" />
            {tr("Search", "بحث")}
          </Button>
          {f.country && (
            <Link
              href={hrefWith({ country: undefined })}
              className="inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-primary/10 px-3 text-xs font-semibold text-primary"
            >
              {countryOf(f.country)?.flag} {pick(countryOf(f.country), locale)} ✕
            </Link>
          )}
        </form>
    </>
  );
}
