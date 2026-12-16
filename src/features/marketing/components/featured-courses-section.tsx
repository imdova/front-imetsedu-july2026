import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/features/marketing/components/course-card";
import { toCourseCardData } from "@/features/marketing/lib/course-card-data";
import type { CourseRow } from "@/types";

/** Home: the grid of published courses with a link to the full catalog. */
export async function FeaturedCoursesSection({ courses }: { courses: CourseRow[] }) {
  const t = await getTranslations("Marketing");

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2.5">
          <h2 className="text-balance font-heading text-2xl font-bold tracking-[-0.01em] text-brand-navy sm:text-3xl lg:text-[2rem]">
            {t("featuredTitle")}
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            {t("featuredSubtitle")}
          </p>
        </div>
        <Button asChild variant="ghost" className="gap-1.5">
          <Link href="/courses">
            {t("viewAllCourses")}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </Button>
      </div>
      <div className="mt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((c) => (
            <CourseCard key={c.id} course={toCourseCardData(c)} />
          ))}
        </div>
      </div>
    </section>
  );
}
