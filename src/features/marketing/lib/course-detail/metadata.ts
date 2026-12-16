import type { Metadata } from "next";

import type { CourseRow } from "@/types";
import { SITE_NAME, seoAlternates, socialMeta, metaDescription } from "@/lib/seo";
import { mergeSeo } from "@/lib/public-seo";
import { getCourseContent } from "@/features/marketing/lib/course-content";

/** Title, description, canonical, robots and social card of one course page. */
export function courseDetailMetadata(
  course: CourseRow,
  locale: string,
  slug: string,
): Promise<Metadata> {
  const ar = locale === "ar";
  const courseName = ar ? course.titleAr : course.titleEn;
  const pageSeo = getCourseContent({
    slug: course.slug,
    titleEn: course.titleEn,
    titleAr: course.titleAr,
    locale,
  }).pageSeo;
  // Precedence: the admin SEO panel wins, then the bundled pageSeo, then the
  // course name/description. It used to be the other way round, which made the
  // SEO panel silently dead on exactly the courses that had bundled copy — an
  // admin could edit the meta title and see no change, with nothing to explain it.
  const seo = course.seo;
  const adminTitle = ar ? seo?.metaTitleAr : seo?.metaTitleEn;
  const bundledTitle = ar ? pageSeo?.metaTitleAr : pageSeo?.metaTitleEn;
  const title = adminTitle || bundledTitle || courseName;
  const description =
    (ar ? seo?.metaDescriptionAr : seo?.metaDescriptionEn) ||
    (ar ? pageSeo?.metaDescriptionAr : pageSeo?.metaDescriptionEn) ||
    metaDescription(ar ? course.descriptionAr : course.descriptionEn, `${courseName} — ${SITE_NAME}`);
  const keywords = (ar ? seo?.metaKeywordsAr : seo?.metaKeywordsEn) ?? [];
  const path = `/courses/${slug}`;
  return mergeSeo(path, {
    /*
     * An authored meta title is the complete SERP title, not a fragment to
     * suffix.
     *
     * The layout template appended " · IMETS Medical School" — 23 characters
     * (now " | IMETS", 8, but the reasoning holds).
     * On top of an authored 58-character title that is 81, and Google truncates
     * around 60, so the tail that got cut was the brand the suffix existed to
     * add. Nine of the ten course pages were over the limit for exactly this
     * reason, in both locales, despite every stored title being a sensible
     * length on its own.
     *
     * So: authored (admin panel or bundled content) ⇒ absolute, because whoever
     * wrote it was writing the whole title. Nothing authored ⇒ the fallback is
     * just the course name, which genuinely does want the brand appended.
     */
    title: adminTitle || bundledTitle || course.suppressBrandSuffix ? { absolute: title } : title,
    description,
    ...(keywords.length ? { keywords } : {}),
    // Per-course canonical override wins over the computed one (retired cohorts,
    // duplicate landing pages); otherwise the normal alternates apply.
    alternates: course.canonicalOverride
      ? { ...seoAlternates(path, locale), canonical: course.canonicalOverride }
      : seoAlternates(path, locale),
    // Per-course robots directive — lets a retired course be de-indexed without
    // unpublishing it.
    ...(course.robotsDirective && course.robotsDirective !== "index,follow"
      ? {
          robots: {
            index: false,
            follow: course.robotsDirective === "noindex,follow",
          },
        }
      : {}),
    // Social cards keep the course's own name — a SERP-tuned meta title reads
    // oddly as a shared link headline. A dedicated 1200×630 image wins over the
    // course thumbnail, which is the wrong aspect ratio for social previews.
    ...socialMeta({
      title: courseName,
      description,
      path,
      locale,
      image: course.ogImage || course.thumbnailUrl,
    }),
  });
}
