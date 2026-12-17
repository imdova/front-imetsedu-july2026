import { MapPin, Scale } from "lucide-react";

import { Link } from "@/i18n/navigation";
import NextLink from "next/link";
import { comparisonContent, comparisonPath } from "@/features/marketing/lib/comparison-pages";
import { geoContent, geoCoursePath } from "@/features/marketing/lib/geo-course-pages";
import { CourseSectionBand } from "./sections/section-band";
import type { CourseDetailProps } from "./types";

/** Links to this course's country pages and to the comparisons that discuss it. */
export function CourseCrossLinks({ view, locale }: Pick<CourseDetailProps, "view" | "locale">) {
  const { tr, geoPages, comparisons } = view;
  return (
    <>
      {/* Country pages for this course. Also the crawl path to them —
                  an orphaned landing page in the sitemap and nowhere else is a
                  page Google is entitled to treat as low-value. */}
      {geoPages.length > 0 && (
        <CourseSectionBand tone="white" spacing="sm">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">
              {tr("Studying from:", "تدرس من:")}
            </span>
            {geoPages.map((g) => {
              const gc = geoContent(g, locale);
              return (
                <Link
                  key={g.country}
                  href={geoCoursePath(g)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-4 py-1.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <MapPin className="size-3.5" />
                  {tr(
                    `${gc.countryName} — fees in ${g.currency}`,
                    `${gc.countryName} — الأسعار بـ ${g.currency}`,
                  )}
                </Link>
              );
            })}
          </div>
        </CourseSectionBand>
      )}

      {comparisons.length > 0 && (
        <CourseSectionBand tone="muted" spacing="lg">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">
              {tr("Weighing it against something else?", "تقارنه بشيء آخر؟")}
            </span>
            {comparisons.map((cmp) => {
              // A comparison with no Arabic copy exists at /compare/<slug> only. The
              // locale-aware Link would send an Arabic reader to /ar/compare/<slug>, a 404.
              const Anchor = locale === "ar" && !cmp.ar ? NextLink : Link;
              return (
                <Anchor
                  key={cmp.slug}
                  href={comparisonPath(cmp)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-4 py-1.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Scale className="size-3.5" />
                  {comparisonContent(cmp, locale).h1}
                </Anchor>
              );
            })}
          </div>
        </CourseSectionBand>
      )}
    </>
  );
}
