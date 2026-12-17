/**
 * Long-form, conversion-focused content for the course detail page.
 *
 * Everything here is derived per-course + per-locale so the same detail page can
 * render a rich, "sells itself" experience for any course, while CPHQ (our flagship)
 * gets fully bespoke copy. Sections that don't apply to a course simply return
 * `undefined`/`[]` and the page skips them.
 */


import { cicContent } from "./cic.ts";
import { cphqContent } from "./cphq.ts";
import { genericContent } from "./generic.ts";
import { hospitalManagementContent } from "./hospital-management.ts";
import { infectionControlDiplomaContent } from "./infection-control.ts";
import type { CourseContent } from "./types.ts";

export type { AudiencePersona, CareerOpportunity, CareerRole, CourseContent, CourseReview, FaqGroup, FaqItem, KnowledgeGroup, SeoSection } from "./types.ts";
export { resolveModuleOutcomes, resolveModuleTopics } from "./module-curriculum.ts";

export function getCourseContent(opts: {
  slug: string;
  titleEn: string;
  titleAr: string;
  locale: string;
}): CourseContent {
  if (opts.slug === "cphq-preparation") return cphqContent(opts.locale);
  if (opts.slug === "hospital-management-diploma")
    return hospitalManagementContent(opts.locale);
  if (opts.slug === "cic-preparation") return cicContent(opts.locale);
  if (opts.slug === "infection-control-diploma")
    return infectionControlDiplomaContent(opts.locale);
  return genericContent(opts.slug, opts.titleEn, opts.titleAr, opts.locale);
}

/**
 * Review-distribution bars derived from the overall rating so the wall always
 * matches the headline number (no fake precision, just a believable spread).
 */
export function ratingDistribution(
  rating: number,
): { star: number; pct: number }[] {
  // Anchor the top two buckets on the rating, taper the rest.
  const five = Math.min(92, Math.max(60, Math.round((rating - 3.6) * 55 + 60)));
  const four = Math.round((100 - five) * 0.62);
  const three = Math.round((100 - five - four) * 0.6);
  const two = Math.max(1, Math.round((100 - five - four - three) * 0.6));
  const one = Math.max(1, 100 - five - four - three - two);
  return [
    { star: 5, pct: five },
    { star: 4, pct: four },
    { star: 3, pct: three },
    { star: 2, pct: two },
    { star: 1, pct: one },
  ];
}
