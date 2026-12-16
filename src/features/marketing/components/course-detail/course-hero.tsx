import { ChevronRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { CourseHeroMeta } from "@/features/marketing/components/course-hero-meta";
import type { CourseDetailProps } from "./types";

/** Breadcrumb and the gradient headline block. */
export function CourseHero({ course, view, locale, t }: CourseDetailProps) {
  const { tr, courseTitle, heroHeadline, heroSubheadline, freshness } = view;
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mb-3 flex flex-wrap items-center gap-1 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-foreground">
          {tr("Home", "الرئيسية")}
        </Link>
        <ChevronRight className="size-3.5 rtl:rotate-180" />
        <Link href="/courses" className="hover:text-foreground">
          {t("catalogBreadcrumb")}
        </Link>
        <ChevronRight className="size-3.5 rtl:rotate-180" />
        <span className="line-clamp-1 text-foreground">{courseTitle}</span>
      </nav>
      <section className="marketing-gradient-bg overflow-hidden rounded-2xl px-6 py-8 shadow-2xl shadow-blue-950/30 ring-1 ring-inset ring-white/10 sm:rounded-[1.75rem] sm:px-8 sm:py-9 lg:rounded-[2rem] lg:px-10 lg:py-10">
        <div className="space-y-4 lg:max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-base">
            {t("heroJourneyLead")}
          </p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            {courseTitle}
          </h1>
          {heroHeadline && heroHeadline !== courseTitle ? (
            <p className="max-w-2xl text-lg font-medium leading-snug text-white/95 sm:text-xl">
              {heroHeadline}
            </p>
          ) : null}
          {heroSubheadline && (
            <p className="max-w-2xl text-base leading-relaxed text-blue-50/90 sm:text-lg">
              {heroSubheadline}
            </p>
          )}
          {freshness && <p className="text-xs font-medium text-blue-50/80 sm:text-sm">{freshness}</p>}
          <CourseHeroMeta course={course} locale={locale} />
        </div>
      </section>
    </>
  );
}
