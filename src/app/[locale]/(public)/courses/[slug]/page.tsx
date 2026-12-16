import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { dal } from "@/lib/dal";
import { JsonLd } from "@/components/seo/json-ld";
import { CourseCard } from "@/features/marketing/components/course-card";
import { CourseSectionNav } from "@/features/marketing/components/course-section-nav";
import { CourseBody } from "@/features/marketing/components/course-detail/course-body";
import { CourseHero } from "@/features/marketing/components/course-detail/course-hero";
import { CourseEnrollCard } from "@/features/marketing/components/course-detail/enroll-card";
import { CourseMobileEnrollBar } from "@/features/marketing/components/course-detail/mobile-enroll-bar";
import { CourseSectionBand } from "@/features/marketing/components/course-detail/sections/section-band";
import { CourseWhyThisDiploma } from "@/features/marketing/components/course-detail/sections/why-this-diploma";
import { WhatsAppFab } from "@/features/marketing/components/whatsapp-fab";
import { toCourseCardData } from "@/features/marketing/lib/course-card-data";
import { loadCourseExtras } from "@/features/marketing/lib/course-detail/data";
import { courseDetailMetadata } from "@/features/marketing/lib/course-detail/metadata";
import { courseDetailJsonLd } from "@/features/marketing/lib/course-detail/structured-data";
import { buildCourseDetailView } from "@/features/marketing/lib/course-detail/view-model";

/*
 * Fallback only. The backend calls `/api/revalidate` after every course edit,
 * so a price change is live on the next request; this window is what catches
 * an edit made while the site was unreachable. It used to be a day, which is
 * how a changed price could sit behind the old one long enough for an admin to
 * conclude the save had failed.
 */
export const revalidate = 3600;

/**
 * Prerender every published course in both locales.
 *
 * Nothing on this page needs the request — the price is swapped client-side
 * from `/api/geo`, so one cached document serves every country. Without this
 * list, though, Next builds the route on demand and the pages were served with
 * `no-store`: dynamic for want of a slug list, not for want of a request.
 */
export async function generateStaticParams() {
  const res = await dal.courses.fetchPublishedCourses();
  const courses = res.ok ? res.data : [];
  return courses
    .filter((c) => !!c.slug)
    .flatMap((c) => [
      { locale: "en", slug: c.slug },
      { locale: "ar", slug: c.slug },
    ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const res = await dal.courses.fetchPublishedCourses();
  const course = (res.ok ? res.data : []).find((c) => c.slug === slug);
  if (!course) return {};
  return courseDetailMetadata(course, locale, slug);
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Marketing");

  const coursesRes = await dal.courses.fetchPublishedCourses();
  const courses = coursesRes.ok ? coursesRes.data : [];
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const view = buildCourseDetailView({ course, courses, locale, slug, t });
  const { instructorProfileUrl, knowledgeArticles } = await loadCourseExtras(course, locale);
  const { tr, related, heads, whyCards, navItems: baseNavItems } = view;
  const navItems = [
    ...baseNavItems,
    ...(knowledgeArticles.length ? [{ id: "articles", label: tr("Articles", "مقالات") }] : []),
  ];
  const shared = { course, view, locale, t };
  const enrollCard = <CourseEnrollCard {...shared} />;

  return (
    <>
      <JsonLd data={courseDetailJsonLd({ course, view, locale, t, instructorProfileUrl })} />
      {/* Hero + floating enroll card */}
      <div className="overflow-x-hidden">
        <div className="mx-auto w-full max-w-[100rem] px-4 pb-20 pt-4 sm:px-6 sm:pt-5 lg:px-8 lg:pb-0 lg:pt-6">
          <div className="mx-auto max-w-7xl">
            <CourseHero {...shared} />

            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-x-10 lg:-mt-1 xl:gap-x-12">
              <div className="min-w-0">
                <aside className="mt-6 lg:hidden">{enrollCard}</aside>

                <CourseSectionNav
                  items={navItems}
                  className="sticky top-16 z-20 -mx-4 mt-6 bg-background/90 px-4 backdrop-blur sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-2 lg:px-0"
                />

                {/* Flow: Interest → Trust → Content → Career → Experience → Proof → FAQ → Buy */}
                <div className="py-6 lg:pt-4">
                  <CourseSectionBand tone="white" spacing="lg">
                    <CourseWhyThisDiploma locale={locale} cards={whyCards} title={heads.whyChoose} />
                  </CourseSectionBand>
                </div>
              </div>

              <aside className="relative z-10 hidden lg:block">
                <div className="sticky top-24 -mt-32 xl:-mt-36">{enrollCard}</div>
              </aside>
            </div>

            {/* Full-width from About onward — the enroll card's 380px column
                squeezed this copy (and its image, which goes 2-up on lg) into
                roughly half the page. Long-form prose needs the room. */}
            <div className="pb-24 lg:pb-8">
              <CourseBody {...shared} knowledgeArticles={knowledgeArticles} />
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto w-full max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl py-14">
            <p className="font-heading text-2xl font-bold tracking-tight">
              {tr("Continue Your Professional Journey", "واصل مسيرتك المهنية")}
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((c) => (
                <CourseCard key={c.id} course={toCourseCardData(c)} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CourseMobileEnrollBar {...shared} />

      {course.slug === "cphq-preparation" && (
        <WhatsAppFab
          phone="201115782721"
          message={tr("Hello, I'd like to ask about the CPHQ course", "مرحبًا، أريد الاستفسار عن كورس CPHQ")}
          label={tr("Chat with us on WhatsApp", "تواصل معنا عبر واتساب")}
        />
      )}
    </>
  );
}
