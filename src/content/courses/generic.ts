/** Fallback content for any course without bespoke copy. */

import type { CourseContent } from "./types.ts";
import { isAr, whyChooseReasons, whyThisDiplomaCards } from "./shared.ts";
import { COURSE_EXTRAS } from "./diploma-extras.ts";

/** Generic, healthcare-flavoured content for any non-flagship course. */
export function genericContent(
  slug: string,
  titleEn: string,
  titleAr: string,
  locale: string,
): CourseContent {
  const ar = isAr(locale);
  const title = ar ? titleAr : titleEn;
  const base: CourseContent = {
    // Generic headings + same-category fallback: nothing course-specific to claim.
    headings: null,
    relatedSlugs: [],
    // null ⇒ the generic closing line. A course-specific CTA belongs in a
    // bespoke content block, not invented from the title.
    finalCta: null,
    audience: null,
    about: null,
    faqs: null,
    // Left empty on purpose: generic "learn professional models" filler helps
    // nobody. The page falls back to the course's own whatYouWillLearn, and if
    // that's empty too the section is skipped rather than faked.
    outcomes: [],
    demandLine: ar
      ? `تواصل المؤسسات الصحية في المنطقة توظيف المتخصصين المؤهّلين في مجال «${title}».`
      : `Healthcare organizations across the region continue hiring qualified professionals in ${title}.`,
    whyChoose: whyChooseReasons(locale),
    whyThisDiploma: whyThisDiplomaCards(locale),
    careerRoles: [
      { title: ar ? "أخصائي" : "Specialist" },
      { title: ar ? "أخصائي أول" : "Senior Specialist" },
      { title: ar ? "مشرف / قائد فريق" : "Supervisor / Team Lead" },
      { title: ar ? "مدير قسم" : "Department Manager" },
      { title: ar ? "مدير / استشاري" : "Director / Consultant" },
    ],
    careerOpportunities: [],
    seoSections: [],
  };
  // Slug-specific overrides last, so they beat the generic defaults above.
  return { ...base, ...(COURSE_EXTRAS[slug]?.(ar) ?? {}) };
}
