import { BarChart3, CalendarDays, Clock, Globe, PlayCircle } from "lucide-react";

import type { CourseRow } from "@/types";
import { localeUrl } from "@/lib/seo";
import { getCourseContent, ratingDistribution } from "@/features/marketing/lib/course-content";
import { comparisonsForCourse } from "@/features/marketing/lib/comparison-pages";
import { geoCoursePagesFor } from "@/features/marketing/lib/geo-course-pages";
import { buildCourseAbout } from "@/features/marketing/lib/course-about";
import { extractYouTubeVideoId } from "@/features/marketing/lib/youtube-id";
import { courseFaqs } from "./faq";
import { courseOfferPrices } from "./offers";

/** Everything the course page shows, derived from the course record and bundled content. */
export function buildCourseDetailView({
  course,
  courses,
  locale,
  slug,
  t,
}: {
  course: CourseRow;
  courses: CourseRow[];
  locale: string;
  slug: string;
  t: (key: string) => string;
}) {
  // The course's REAL instructor. Previously this picked an arbitrary person via
  // `instructors[titleEn.length % instructors.length]` — a random staff member
  // presented as this course's instructor. Use the course's own data instead.
  const instructorName = course.instructorProfile?.name ?? course.instructorNames?.[0] ?? undefined;
  const onSale = course.salePriceEGP > 0 && course.salePriceEGP < course.priceEGP;
  const price = onSale ? course.salePriceEGP : course.priceEGP;
  const previewVideoId = extractYouTubeVideoId(course.previewVideoUrl);

  /*
   * "Updated … · Next cohort …" under the H1. Both halves come from the course
   * record — the stored `updatedAt` and the first cohort that hasn't started —
   * so the line can never claim a freshness the data doesn't have. Either half
   * is dropped when its date is missing.
   */
  const monthFmt = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
    month: "long",
    year: "numeric",
  });
  const dayFmt = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const todayIso = new Date().toISOString().slice(0, 10);
  const nextIntake = (course.intakes ?? [])
    .filter((i) => i.startDate && i.startDate >= todayIso)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
  const freshness = [
    course.updatedAt
      ? `${locale === "ar" ? "آخر تحديث" : "Updated"}: ${monthFmt.format(new Date(course.updatedAt))}`
      : null,
    nextIntake
      ? `${locale === "ar" ? "الدفعة القادمة" : "Next cohort"}: ${dayFmt.format(new Date(nextIntake.startDate))}`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");
  // Real reviews typed into the course form (Media & Reviews) are the source of
  // truth for the wall, the rating and the review count. `mapCourse` already
  // averages them into `course.rating`, so a real rating implies real reviews.
  const realReviews = course.textReviews ?? [];
  const hasRealReviews = realReviews.length > 0;

  // No invented fallbacks. A course with no consented reviews shows no rating
  // and no review count anywhere — visible page and markup alike. The previous
  // "4.9" / `students * 0.15` defaults presented fabricated numbers as student
  // feedback; they are gone.
  const rating = hasRealReviews ? course.rating : 0;
  const reviews = hasRealReviews ? realReviews.length : 0;

  // Long-form conversion + SEO content (bespoke for CPHQ, generic otherwise).
  const content = getCourseContent({
    slug: course.slug,
    titleEn: course.titleEn,
    titleAr: course.titleAr,
    locale,
  });
  const distribution = ratingDistribution(rating);

  // Course-specific outcomes ("this is what I'll be able to DO"), never generic
  // business filler. Falls back to the course record, then renders nothing.
  const courseOutcomes = (locale === "ar" ? course.whatYouWillLearnAr : course.whatYouWillLearnEn) ?? [];
  const outcomes = courseOutcomes.length > 0 ? courseOutcomes : content.outcomes;

  // "Continue Your Professional Journey": the slugs picked in the course form
  // win, in the order they were picked. Nothing picked ⇒ same-category, which is
  // what every course showed before this became editable.
  const curated = (course.relatedCourseSlugs?.length ? course.relatedCourseSlugs : content.relatedSlugs)
    .map((slug) => courses.find((c) => c.slug === slug && c.id !== course.id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const related = curated.length
    ? curated.slice(0, 4)
    : courses.filter((c) => c.id !== course.id && c.category === course.category).slice(0, 4);

  const tr = (en: string, ar: string) => (locale === "ar" ? ar : en);

  /** Country landing pages that exist for this course (SEO-08). */
  const geoPages = geoCoursePagesFor(course.slug);
  /*
   * Comparisons that discuss this course — including the ones where it is the
   * option we would not recommend. Linking to a page that sometimes argues
   * against this programme looks like an error and is not: the reader weighing
   * two options will find a comparison somewhere, and ours at least describes
   * both accurately.
   */
  const comparisons = comparisonsForCourse(course.slug);

  // The wall shows stored, consented reviews only. With none, the section is
  // not rendered at all — it must never fall back to sample testimonials.
  const reviewWall = realReviews.map((r) => ({
    name: r.reviewerName,
    role: r.title,
    country: r.country ?? "",
    rating: r.rating,
    text: r.comment,
  }));

  const offerPrices = courseOfferPrices(course, onSale);

  // Course cover alt text (course form → Indexing & Social).
  const imageAlt =
    (locale === "ar" ? course.imageAltAr : course.imageAltEn) ||
    course.imageAltEn ||
    (locale === "ar" ? course.titleAr : course.titleEn);

  // Languages the course is delivered in, for `availableLanguage`.
  const courseLanguages = (course.languages ?? []).filter((l) => l && l.trim().length > 0);

  const proof = course.proof;
  const passRateBasis =
    (locale === "ar" ? proof?.passRateBasisAr : proof?.passRateBasisEn) || proof?.passRateBasisEn || "";
  const passRate =
    proof && proof.passRate > 0 && passRateBasis
      ? {
          value: proof.passRate,
          verifiedOn: proof.passRateVerifiedAt
            ? new Date(proof.passRateVerifiedAt).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
                month: "short",
                year: "numeric",
              })
            : "",
        }
      : null;

  // Facts only, from the course record. Rows with no data are omitted rather
  // than filled with a hardcoded guess (duration/language used to be literals,
  // and "Registration Ends" was always today+14 — a deadline that never lands).
  const startsOn = course.nextStartDate
    ? new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(course.nextStartDate))
    : "";
  const meta = [
    { icon: BarChart3, label: t("level"), value: course.difficulty },
    ...(course.duration ? [{ icon: Clock, label: t("duration"), value: course.duration }] : []),
    ...(startsOn ? [{ icon: CalendarDays, label: tr("Starts", "يبدأ"), value: startsOn }] : []),
    ...(course.lectures > 0 ? [{ icon: PlayCircle, label: t("lessons"), value: `${course.lectures}` }] : []),
    ...(course.languages?.length
      ? [
          {
            icon: Globe,
            label: t("language"),
            value: course.languages.join(" · "),
          },
        ]
      : []),
  ];

  // Long-form content for the new sections — prefer the active locale, fall back.
  const pick = (en?: string, ar?: string) => (locale === "ar" ? ar || en : en || ar)?.trim() ?? "";
  const description = pick(course.descriptionEn, course.descriptionAr);
  const whoShouldAttend = pick(course.whoCanAttendEn, course.whoCanAttendAr);
  const aboutBlock = buildCourseAbout(description, content.about);

  // Closing CTA precedence: what was typed on the course record wins, then the
  // bundled per-course line, then the shared default inside CourseFinalCta.
  const dbCtaHeading = pick(course.finalCta?.headingEn, course.finalCta?.headingAr);
  const ctaHeading = dbCtaHeading || content.finalCta?.heading;
  const ctaBody =
    (dbCtaHeading ? pick(course.finalCta?.bodyEn, course.finalCta?.bodyAr) : "") ||
    (dbCtaHeading ? undefined : content.finalCta?.body);

  // Headings precedence, per heading: what was typed on the course wins, then
  // the bundled keyword heading, then the component's generic default (undefined).
  const h = course.headings;
  const heads = {
    whyChoose: pick(h?.whyChooseEn, h?.whyChooseAr) || content.headings?.whyChoose,
    audience: pick(h?.audienceEn, h?.audienceAr) || content.headings?.audience,
    learn: pick(h?.learnEn, h?.learnAr) || content.headings?.learn,
    careers: pick(h?.careersEn, h?.careersAr) || content.headings?.careers,
    about: pick(h?.aboutEn, h?.aboutAr) || content.headings?.about,
    faq: pick(h?.faqEn, h?.faqAr) || undefined,
  };

  // Personas and career-opportunity cards come from the bundled content only —
  // they are not editable in the course form.
  const personas = content.audience;
  const opportunities = content.careerOpportunities;

  const aboutHeading =
    heads.about ??
    (/diploma|دبلوم/i.test(`${course.titleEn} ${course.titleAr}`)
      ? tr("Why This Diploma Matters", "لماذا تهمّك هذه الدبلومة")
      : tr("Why This Program Matters", "لماذا يهمّك هذا البرنامج"));

  const courseUrl = localeUrl(`/courses/${slug}`, locale);
  const courseTitle = locale === "ar" ? course.titleAr : course.titleEn;
  // Optional marketing hero copy — falls back to the course title when blank.
  const heroHeadline = pick(course.headlineEn, course.headlineAr) || courseTitle;
  const heroSubheadline = pick(course.subHeadlineEn, course.subHeadlineAr);

  const applyWebhook = course.slug === "cphq-preparation" ? "https://aut.jobova.net/webhook/cphq" : undefined;

  const includes = [
    tr("Live Sessions", "جلسات مباشرة"),
    tr("Recordings", "التسجيلات"),
    tr("Practice Exams", "اختبارات تدريبية"),
    tr("Study Materials", "مواد دراسية"),
    tr("WhatsApp Support", "دعم عبر واتساب"),
    tr("Certificate", "شهادة معتمدة"),
  ];

  const { faqGroups, faqsFlat } = courseFaqs({ course, content, whoShouldAttend, tr, pick });

  // Career Outcomes ladder: the course form's roles win over the bundled ladder.
  // Array order IS the progression, so it is preserved as authored.
  const careerRoles = course.careerRoles?.length
    ? course.careerRoles
        .map((r) => ({
          title: pick(r.titleEn, r.titleAr),
          description: pick(r.descriptionEn, r.descriptionAr) || undefined,
        }))
        .filter((r) => r.title)
    : content.careerRoles;

  // Reason cards under the hero. The course form's cards win, then the bundled
  // per-course set, then the shared IMETS reasons. DB-first matches faqs and
  // careerRoles above; previously the bundled set always won, which silently
  // shadowed anything typed into the form.
  const whyCards = course.whyChoose?.length
    ? course.whyChoose.map((r) => ({
        title: pick(r.titleEn, r.titleAr),
        body: pick(r.bodyEn, r.bodyAr),
      }))
    : content.whyThisDiploma.length > 0
      ? content.whyThisDiploma
      : content.whyChoose;

  // Editorial pull-quote: the course form's quote wins, else the bundled
  // per-course demand line. DB-first, like the sections above.
  const pullQuote = pick(course.quote?.textEn, course.quote?.textAr) || content.demandLine;

  // "Download Brochure": a dedicated brochure/curriculum/program-guide URL if
  // set, else the uploaded course-overview PDF (the only one the admin form can
  // currently set). Empty ⇒ the button softly scrolls to the overview section.
  const brochureHref =
    course.brochureUrl || course.curriculumUrl || course.programGuideUrl || course.courseOverviewUrl || "";

  const navItems = [
    { id: "why-choose", label: tr("Highlights", "المميزات") },
    { id: "overview", label: tr("Why It Matters", "لماذا يهم") },
    { id: "audience", label: tr("Who Should Join", "لمن البرنامج") },
    { id: "careers", label: tr("Career Outcomes", "المخرجات المهنية") },
    { id: "learn", label: t("whatYouLearn") },
    ...(course.modules?.length ? [{ id: "curriculum", label: t("curriculum") }] : []),
    { id: "journey", label: tr("Experience", "التجربة") },
    { id: "reviews", label: tr("Reviews", "التقييمات") },
    { id: "faq", label: tr("Admissions", "القبول") },
    ...(content.knowledgeCenter?.length
      ? [{ id: "knowledge-center", label: tr("Knowledge Center", "مركز المعرفة") }]
      : []),
  ];

  return {
    instructorName,
    price,
    previewVideoId,
    freshness,
    realReviews,
    hasRealReviews,
    rating,
    reviews,
    content,
    distribution,
    outcomes,
    related,
    tr,
    geoPages,
    comparisons,
    reviewWall,
    offerPrices,
    imageAlt,
    courseLanguages,
    passRateBasis,
    passRate,
    startsOn,
    meta,
    description,
    whoShouldAttend,
    aboutBlock,
    ctaHeading,
    ctaBody,
    heads,
    personas,
    opportunities,
    aboutHeading,
    courseUrl,
    courseTitle,
    heroHeadline,
    heroSubheadline,
    applyWebhook,
    includes,
    faqGroups,
    faqsFlat,
    careerRoles,
    whyCards,
    pullQuote,
    brochureHref,
    navItems,
  };
}

export type CourseDetailView = ReturnType<typeof buildCourseDetailView>;
