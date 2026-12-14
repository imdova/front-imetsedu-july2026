import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import * as recorded from "@/lib/dal/recorded";
import { staticPageMeta } from "@/lib/seo";
import { RecordedCourseCard } from "@/features/recorded-courses/components/course-card";
import { tr } from "@/features/recorded-courses/lib/text";

export const revalidate = 120;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const res = await recorded.listCourses();
  return staticPageMeta({
    title: tr(locale, "Self-paced healthcare courses", "دورات صحية مسجلة"),
    description: tr(
      locale,
      "Recorded healthcare courses you study at your own pace, with free preview lessons, quizzes and a certificate.",
      "دورات صحية مسجلة تدرسها في الوقت المناسب لك، مع دروس مجانية واختبارات وشهادة إتمام.",
    ),
    path: "/recorded-courses",
    locale,
    // Nothing to offer yet: stay out of the index.
    noindex: !res.ok || res.data.length === 0,
  });
}

export default async function RecordedCoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const res = await recorded.listCourses();
  const courses = res.ok ? res.data : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 max-w-2xl">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {tr(locale, "Recorded courses", "الدورات المسجلة")}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {tr(
            locale,
            "Study at your own pace. Watch the free lessons first, then enroll to open the rest.",
            "ادرس في الوقت المناسب لك. شاهد الدروس المجانية أولًا ثم اشترك لفتح باقي الدورة.",
          )}
        </p>
      </header>

      {courses.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          {tr(locale, "New recorded courses are on the way.", "دورات مسجلة جديدة قريبًا.")}
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <RecordedCourseCard key={course._id} course={course} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
