import { Button } from "@/components/ui/button";
import { CourseAbout } from "@/features/marketing/components/course-about";
import { CourseApplyDialog } from "@/features/marketing/components/course-apply-dialog";
import { CourseAudienceCards } from "@/features/marketing/components/course-audience-cards";
import { CourseKnowledgeArticles } from "@/features/marketing/components/course-knowledge-articles";
import { CourseWhatYouLearn } from "@/features/marketing/components/course-what-you-learn";
import { CourseWhoShouldAttend } from "@/features/marketing/components/course-who-should-attend";
import type { loadCourseExtras } from "@/features/marketing/lib/course-detail/data";
import { CourseCrossLinks } from "./cross-links";
import { CourseCurriculumBand } from "./curriculum-band";
import { CourseCareerGrowth } from "./sections/career-growth";
import { CourseFaq } from "./sections/faq";
import { CourseFinalCta } from "./sections/final-cta";
import { CourseInstructor } from "./sections/instructor";
import { CourseKnowledgeCenter } from "./sections/knowledge-center";
import { CourseLearningExperience } from "./sections/learning-experience";
import { CoursePullQuote } from "./sections/pull-quote";
import { CourseReviews } from "./sections/reviews";
import { CourseSectionBand } from "./sections/section-band";
import { CourseSeoContent } from "./sections/seo-content";
import { CourseTrustBar } from "./sections/trust-bar";
import type { CourseDetailProps } from "./types";

/** The full-width run of sections under the hero, from "About" to the closing call. */
export function CourseBody({
  course,
  view,
  locale,
  t,
  knowledgeArticles,
}: CourseDetailProps & {
  knowledgeArticles: Awaited<ReturnType<typeof loadCourseExtras>>["knowledgeArticles"];
}) {
  const {
    tr,
    aboutBlock,
    aboutHeading,
    imageAlt,
    description,
    heads,
    personas,
    whoShouldAttend,
    opportunities,
    careerRoles,
    outcomes,
    pullQuote,
    instructorName,
    hasRealReviews,
    rating,
    reviews,
    distribution,
    reviewWall,
    content,
    faqGroups,
    applyWebhook,
    ctaHeading,
    ctaBody,
    brochureHref,
  } = view;
  const isHtml = (s: string) => /<[a-z][\s\S]*>/i.test(s);
  const richBlock = (title: string, contentHtml: string) =>
    contentHtml ? (
      <div>
        <p className="font-heading text-xl font-semibold">{title}</p>
        {isHtml(contentHtml) ? (
          <div
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="prose prose-sm mt-4 max-w-none text-muted-foreground dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        ) : (
          <p
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground"
          >
            {contentHtml}
          </p>
        )}
      </div>
    ) : null;

  return (
    <>
      <CourseSectionBand tone="muted" spacing="lg" className="lg:mt-2">
        {aboutBlock ? (
          <CourseAbout
            locale={locale}
            about={aboutBlock}
            heading={aboutHeading}
            imageUrl={course.thumbnailUrl}
            // Same resolution as the enroll-card cover: admin-authored
            // alt text first, the title only as a fallback.
            imageAlt={imageAlt}
          />
        ) : description ? (
          <section id="overview" className="scroll-mt-32">
            {richBlock(t("courseDescription"), description)}
          </section>
        ) : null}
      </CourseSectionBand>

      {personas?.length ? (
        <CourseSectionBand tone="muted" spacing="md">
          <CourseAudienceCards
            title={heads.audience ?? tr("Who This Program Is For", "لمن هذا البرنامج")}
            personas={personas}
            locale={locale}
          />
        </CourseSectionBand>
      ) : whoShouldAttend ? (
        <CourseSectionBand tone="muted" spacing="md">
          <CourseWhoShouldAttend
            title={heads.audience ?? tr("Who This Program Is For", "لمن هذا البرنامج")}
            content={whoShouldAttend}
            locale={locale}
          />
        </CourseSectionBand>
      ) : null}

      <CourseSectionBand tone="white" spacing="lg">
        <CourseCareerGrowth
          locale={locale}
          opportunities={opportunities}
          roles={careerRoles}
          title={heads.careers}
          demandLine={undefined}
        />
      </CourseSectionBand>

      <CourseSectionBand tone="white" spacing="lg" className="lg:mt-2">
        <CourseWhatYouLearn
          title={heads.learn ?? tr("What You'll Learn", "ماذا ستتعلّم")}
          subtitle={t("whatYouLearnLead")}
          items={outcomes}
          locale={locale}
        />
      </CourseSectionBand>

      <CourseCurriculumBand course={course} view={view} locale={locale} t={t} />

      {pullQuote ? (
        <CourseSectionBand tone="emphasis" spacing="md">
          <CoursePullQuote locale={locale} quote={pullQuote} />
        </CourseSectionBand>
      ) : null}

      <CourseSectionBand tone="emphasis" spacing="lg">
        <CourseLearningExperience locale={locale} />
      </CourseSectionBand>

      {(course.instructorProfile || instructorName) && (
        <CourseSectionBand tone="white" spacing="sm">
          <CourseInstructor
            locale={locale}
            title={tr("Learn From Industry Experts", "تعلّم من خبراء المجال")}
            profile={course.instructorProfile}
            fallbackName={instructorName}
          />
        </CourseSectionBand>
      )}

      {/* Reviews render only when real, consented ones exist. */}
      <CourseSectionBand tone="muted" spacing="lg">
        <CourseTrustBar locale={locale} />
        {hasRealReviews && (
          <div className="mt-12">
            <CourseReviews
              locale={locale}
              rating={rating}
              reviewCount={reviews}
              distribution={distribution}
              reviews={reviewWall}
            />
          </div>
        )}
      </CourseSectionBand>

      {/* Standalone FAQ — hidden when a sales FAQ is incorporated into
                  the Knowledge Center (that section renders the FAQ itself). */}
      {!content.salesFaq?.length && (
        <CourseSectionBand tone="muted" spacing="md">
          <CourseFaq locale={locale} groups={faqGroups} title={heads.faq} />
        </CourseSectionBand>
      )}

      {content.knowledgeCenter && content.knowledgeCenter.length > 0 && (
        <CourseSectionBand tone="white" spacing="lg">
          <CourseKnowledgeCenter
            locale={locale}
            title={content.knowledgeTitle ?? tr("Knowledge Center", "مركز المعرفة")}
            description={content.knowledgeIntro ?? undefined}
            items={content.knowledgeCenter}
            groups={content.knowledgeGroups ?? []}
            faq={content.salesFaq ?? undefined}
            ctaHeading={content.knowledgeCta ?? tr("Ready to Start Your Journey?", "جاهز لبدء رحلتك؟")}
            cta={
              <CourseApplyDialog
                courseId={course.id}
                courseTitle={course.titleEn}
                webhookUrl={applyWebhook}
                trigger={
                  <Button size="lg" className="w-full">
                    {t("applyNow")}
                  </Button>
                }
              />
            }
          />
        </CourseSectionBand>
      )}

      {content.seoSections.length > 0 && (
        <CourseSectionBand tone="white" spacing="lg">
          <CourseSeoContent locale={locale} sections={content.seoSections} />
        </CourseSectionBand>
      )}

      <CourseCrossLinks view={view} locale={locale} />

      {knowledgeArticles.length > 0 && (
        <CourseSectionBand tone="muted" spacing="lg">
          <CourseKnowledgeArticles
            locale={locale}
            articles={knowledgeArticles}
            courseTitle={locale === "ar" ? course.titleAr || course.titleEn : course.titleEn}
          />
        </CourseSectionBand>
      )}

      <CourseSectionBand tone="white" spacing="xl" className="!bg-transparent !px-0">
        <CourseFinalCta locale={locale} heading={ctaHeading} body={ctaBody}>
          <CourseApplyDialog
            courseId={course.id}
            courseTitle={course.titleEn}
            webhookUrl={applyWebhook}
            trigger={
              <Button
                size="lg"
                className="h-12 min-w-[11rem] flex-1 rounded-full bg-white px-8 text-base font-semibold text-primary shadow-lg shadow-black/10 hover:bg-white/95"
              >
                {t("applyNow")}
              </Button>
            }
          />
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 min-w-[11rem] flex-1 rounded-full border-white/50 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
          >
            <a
              href={brochureHref || "#overview"}
              {...(brochureHref ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {tr("Download Brochure", "تحميل البروشور")}
            </a>
          </Button>
        </CourseFinalCta>
      </CourseSectionBand>
    </>
  );
}
