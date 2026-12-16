import type { CourseRow } from "@/types";
import {
  localeUrl,
  metaDescription,
  schemaDescription,
  courseLd,
  courseVideoLd,
  breadcrumbLd,
  isoWeeks,
} from "@/lib/seo";
import type { CourseDetailView } from "./view-model";

/** Course, breadcrumb, FAQ and video JSON-LD of one course page. */
export function courseDetailJsonLd({
  course,
  view,
  locale,
  t,
  instructorProfileUrl,
}: {
  course: CourseRow;
  view: CourseDetailView;
  locale: string;
  t: (key: string) => string;
  instructorProfileUrl: string | undefined;
}) {
  const {
    courseTitle,
    description,
    courseUrl,
    price,
    outcomes,
    courseLanguages,
    offerPrices,
    instructorName,
    hasRealReviews,
    realReviews,
    faqsFlat,
    previewVideoId,
  } = view;
  return [
    courseLd({
      slug: course.slug,
      name: courseTitle,
      // The full description, cut at a sentence — not the 160-character
      // meta snippet, which reached Google ending in an ellipsis.
      description: schemaDescription(description, courseTitle),
      url: courseUrl,
      image: course.thumbnailUrl,
      locale,
      price,
      currency: "EGP",
      // Everything below is stored on the course record; blank fields are
      // omitted from the markup rather than emitted empty.
      alternateName: locale === "ar" ? course.titleEn : course.titleAr,
      courseCode: course.courseCode,
      educationalLevel: course.educationalLevel || course.difficulty,
      timeRequired: isoWeeks(course.duration),
      credentialAwarded:
        (locale === "ar" ? course.credentialAwardedAr : course.credentialAwardedEn) ||
        course.credentialAwardedEn,
      prerequisites:
        (locale === "ar" ? course.prerequisitesAr : course.prerequisitesEn) || course.prerequisitesEn,
      teaches: ((locale === "ar" ? course.teachesAr : course.teachesEn) ?? []).length
        ? locale === "ar"
          ? course.teachesAr
          : course.teachesEn
        : outcomes,
      audience: locale === "ar" ? course.whoCanAttendAr : course.whoCanAttendEn,
      availableLanguage: courseLanguages,
      // One offer per currency, quoting the price a buyer is ACTUALLY
      // charged — the sale price where one is set. Emitting the struck-
      // through list price while the page charges less is a structured-
      // data/visible-content mismatch, which is a spam-policy problem
      // rather than a cosmetic one.
      offers: offerPrices,
      // Future cohorts only — `courseLd` drops past-dated ones itself.
      instances: course.intakes,
      courseMode: "online",
      instructors: instructorName ? [{ name: instructorName, url: instructorProfileUrl }] : undefined,
      // Gated: real, consented reviews only. A course with none emits no
      // rating and no Review markup — silence beats claiming stars nobody gave.
      rating: hasRealReviews && course.rating > 0 ? course.rating : undefined,
      reviewCount: hasRealReviews ? realReviews.length : undefined,
      reviews: hasRealReviews
        ? realReviews.map((r) => ({
            author: r.reviewerName,
            rating: r.rating,
            body: r.comment,
            datePublished: r.datePublished || undefined,
          }))
        : undefined,
    }),
    breadcrumbLd([
      {
        name: locale === "ar" ? "الرئيسية" : "Home",
        url: localeUrl("/", locale),
      },
      {
        name: t("catalogBreadcrumb"),
        url: localeUrl("/courses", locale),
      },
      { name: courseTitle, url: courseUrl },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqsFlat.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    // Only for a course that actually has a preview video — most do not.
    ...(previewVideoId
      ? [
          courseVideoLd({
            name: courseTitle,
            description: metaDescription(description, courseTitle),
            videoId: previewVideoId,
            contentUrl: course.previewVideoUrl ?? "",
          }),
        ]
      : []),
  ];
}
