import { CourseCurriculum } from "@/features/marketing/components/course-curriculum";
import { resolveModuleOutcomes, resolveModuleTopics } from "@/features/marketing/lib/course-content";
import { resolveModuleDetail } from "@/features/marketing/lib/hospital-curriculum";
import { CourseSectionBand } from "./sections/section-band";
import type { CourseDetailProps } from "./types";

/** Live curriculum; renders nothing for a course without modules. */
export function CourseCurriculumBand({ course, view, locale, t }: CourseDetailProps) {
  const { tr } = view;
  return course.modules?.length ? (
    <CourseSectionBand
      tone="muted"
      spacing="lg"
      className="!bg-[#F8FAFF] dark:!bg-primary/[0.07] lg:!px-10 xl:!px-12"
    >
      <section id="curriculum" className="scroll-mt-32 w-full">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {tr("Live Curriculum", "منهج مباشر")}
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            {t("curriculum")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {tr(
              "Every module is taught live via Zoom — expand a step to see outcomes and sessions.",
              "كل وحدة تُدرَّس مباشرة عبر زووم — افتح الخطوة لترى المخرجات والجلسات.",
            )}
          </p>
        </div>
        <div className="mt-8 w-full lg:mt-10">
          <CourseCurriculum
            modules={course.modules}
            locale={locale}
            moduleOutcomes={course.modules.map((m) =>
              resolveModuleOutcomes(course.slug, m.titleEn || m.titleAr || "", locale),
            )}
            moduleTopics={course.modules.map((m) =>
              resolveModuleTopics(course.slug, m.titleEn || m.titleAr || "", locale),
            )}
            moduleDetails={course.modules.map((m) =>
              resolveModuleDetail(course.slug, m.titleEn || m.titleAr || ""),
            )}
          />
        </div>
      </section>
    </CourseSectionBand>
  ) : null;
}
