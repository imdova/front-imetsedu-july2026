import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  Award, BarChart3, Check, ChevronRight, Clock, Globe, GraduationCap, Home, Infinity as InfinityIcon,
  Layers, ListChecks, PlayCircle,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { SmartImage } from "@/components/shared/smart-image";
import { mergeSeo } from "@/lib/public-seo";
import {
  SITE_NAME, breadcrumbLd, localeUrl, metaDescription, schemaDescription, seoAlternates, socialMeta,
} from "@/lib/seo";
import { extractYouTubeVideoId } from "@/features/marketing/lib/youtube-id";
import {
  AudienceCard, CARD, CareerCard, CertificateCard, CtaBand, FaqGrid, GOLD_BUTTON, GlanceCard, InstructorCard,
  SectionTitle,
} from "@/features/recorded-courses/components/course-sections";
import { CurriculumList } from "@/features/recorded-courses/components/curriculum";
import { EnrollCard } from "@/features/recorded-courses/components/enroll-card";
import { SectionTabs } from "@/features/recorded-courses/components/section-tabs";
import { coursePath, duration, field, learnPath, lines, tr } from "@/features/recorded-courses/lib/text";

export const revalidate = 120;

type Params = Promise<{ locale: string; slug: string }>;

// Cached like the live course pages; a course published later renders on first visit.
export async function generateStaticParams() {
  const res = await recorded.listCourses();
  return res.ok ? res.data.map((c) => ({ slug: c.slug })) : [];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const res = await recorded.getCourse(slug);
  if (!res.ok) return {};
  const course = res.data;
  const name = field(course, "title", locale);
  const title = field(course, "seoTitle", locale) || tr(locale, `${name} — Recorded course`, `${name} — دورة مسجلة`);
  const description =
    field(course, "seoDescription", locale) ||
    metaDescription(field(course, "shortDescription", locale) || field(course, "description", locale), `${name} — ${SITE_NAME}`);
  const path = coursePath(slug);
  return mergeSeo(path, {
    title,
    description,
    alternates: seoAlternates(path, locale),
    ...socialMeta({ title: name, description, path, locale, image: course.thumbnailUrl }),
  });
}

const isoDuration = (seconds: number) => {
  const minutes = Math.round(seconds / 60);
  return `PT${Math.floor(minutes / 60)}H${minutes % 60}M`;
};

/** The part of the title shown in gold: what is in brackets, else the last word. */
function splitTitle(title: string): [string, string] {
  const bracket = title.match(/^(.*?)\s*(\([^)]*\))$/);
  if (bracket) return [bracket[1], bracket[2]];
  const space = title.lastIndexOf(" ");
  return space > 0 ? [title.slice(0, space), title.slice(space + 1)] : [title, ""];
}

export default async function RecordedCoursePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const res = await recorded.getCourse(slug);
  if (!res.ok) notFound();
  const course = res.data;

  const name = field(course, "title", locale);
  const [lead, accent] = splitTitle(name);
  const short = field(course, "shortDescription", locale);
  const description = field(course, "description", locale);
  const source = course as unknown as Record<string, unknown>;
  const learn = lines(source, "learn", locale);
  const requirements = lines(source, "requirements", locale);
  const audience = lines(source, "audience", locale);
  const careers = lines(source, "careerPaths", locale);
  const faqs = course.faqs
    .map((f) => ({ question: field(f, "question", locale), answer: field(f, "answer", locale) }))
    .filter((f) => f.question && f.answer);
  const instructor = course.instructor;
  const instructorName = field(instructor, "name", locale);
  const url = localeUrl(coursePath(slug), locale);
  const promo = course.promoVideoUrl ? extractYouTubeVideoId(course.promoVideoUrl) : "";
  const feedback = (course.feedbackVideos ?? []).map((u) => extractYouTubeVideoId(u)).filter((id): id is string => !!id);
  const { curriculum } = course;
  const hasAudience = audience.length > 0 || requirements.length > 0;

  const level = {
    beginner: tr(locale, "Beginner", "مبتدئ"),
    intermediate: tr(locale, "Intermediate", "متوسط"),
    advanced: tr(locale, "Advanced", "متقدم"),
  }[course.level];
  const language = {
    ar: tr(locale, "Arabic", "العربية"),
    en: tr(locale, "English", "الإنجليزية"),
    both: tr(locale, "Arabic and English", "العربية والإنجليزية"),
  }[course.language];
  const length = duration(course.totalDurationSec, locale);
  const moduleCount = `${curriculum.modules.length} ${tr(locale, "modules", "وحدات")}`;
  const lessonCount = `${curriculum.lessonCount} ${tr(locale, "lessons", "دروس")}`;
  const certificate = tr(locale, "Certificate of completion", "شهادة إتمام");

  const glance = [
    { icon: PlayCircle, label: tr(locale, "Format", "النظام"), value: tr(locale, "Recorded (on demand)", "مسجلة (حسب وقتك)") },
    ...(length ? [{ icon: Clock, label: tr(locale, "Duration", "المدة"), value: length }] : []),
    { icon: Layers, label: tr(locale, "Modules", "الوحدات"), value: moduleCount },
    { icon: ListChecks, label: tr(locale, "Lessons", "الدروس"), value: lessonCount },
    { icon: BarChart3, label: tr(locale, "Level", "المستوى"), value: level },
    { icon: Globe, label: tr(locale, "Language", "اللغة"), value: language },
    { icon: InfinityIcon, label: tr(locale, "Access", "الوصول"), value: tr(locale, "Lifetime access", "مدى الحياة") },
    { icon: Award, label: tr(locale, "Certificate", "الشهادة"), value: certificate },
  ];

  const tabs = [
    { id: "overview" as const, label: tr(locale, "Overview", "نظرة عامة") },
    { id: "curriculum" as const, label: tr(locale, "Curriculum", "المحتوى") },
    ...(instructorName ? [{ id: "instructor" as const, label: tr(locale, "Instructor", "المحاضر") }] : []),
    ...(faqs.length ? [{ id: "faqs" as const, label: tr(locale, "FAQs", "الأسئلة") }] : []),
  ];

  return (
    <div className="overflow-x-clip">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name,
            description: schemaDescription(short || description, name),
            url,
            ...(course.thumbnailUrl ? { image: course.thumbnailUrl } : {}),
            inLanguage: course.language === "both" ? ["ar", "en"] : course.language,
            provider: { "@type": "EducationalOrganization", name: SITE_NAME },
            // The price depends on the visitor's country, so none is declared here.
            offers: { "@type": "Offer", category: "Paid", url },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "Online",
              ...(course.totalDurationSec ? { courseWorkload: isoDuration(course.totalDurationSec) } : {}),
            },
            ...(instructorName ? { instructor: { "@type": "Person", name: instructorName } } : {}),
          },
          breadcrumbLd([
            { name: tr(locale, "Home", "الرئيسية"), url: localeUrl("/", locale) },
            { name: tr(locale, "Recorded courses", "الدورات المسجلة"), url: localeUrl("/recorded-courses", locale) },
            { name, url },
          ]),
          ...(faqs.length
            ? [{
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map((f) => ({
                  "@type": "Question",
                  name: f.question,
                  acceptedAnswer: { "@type": "Answer", text: f.answer },
                })),
              }]
            : []),
        ]}
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
        {/* The blue band behind the title, stretched to the edges of the screen. */}
        <div aria-hidden className="relative col-start-1 row-start-1 mx-[calc(50%-50vw)] overflow-hidden bg-gradient-to-br from-[#071747] via-[#0b1f5e] to-[#1c5bb8] lg:col-end-3 lg:mb-8">
          {course.thumbnailUrl && (
            <>
              <SmartImage src={course.thumbnailUrl} alt="" fill priority sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071747] via-[#0b1f5e]/90 to-[#0b1f5e]/40 rtl:bg-gradient-to-l" />
            </>
          )}
          <span className="absolute inset-x-0 bottom-0 h-1 bg-amber-400" />
        </div>

        <header className="relative col-start-1 row-start-1 min-w-0 py-8 text-white lg:pb-16">
          {!course.thumbnailUrl && (
            <svg aria-hidden viewBox="0 0 160 160" className="absolute bottom-10 end-0 hidden w-36 text-white/20 lg:block rtl:-scale-x-100">
              <path fill="currentColor" d="M8 160v-30h24v30zM48 160v-52h24v52zM88 160v-76h24v76zM128 160v-104h24v104z" />
              <path fill="none" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M6 112C54 108 104 76 146 16m-28 4 28-4-4 28" />
            </svg>
          )}
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-white/80">
            <Link href="/" aria-label={tr(locale, "Home", "الرئيسية")} className="hover:text-white"><Home className="size-3.5" /></Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <Link href="/recorded-courses" className="hover:text-white">{tr(locale, "Recorded courses", "الدورات المسجلة")}</Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <span>{name}</span>
          </nav>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-400 bg-black/20 px-4 py-1.5 text-sm font-semibold text-amber-200">
            <PlayCircle className="size-4" /> {tr(locale, "Recorded course", "دورة مسجلة")}
          </p>
          <h1 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
            {lead} {accent && <span className="text-amber-300">{accent}</span>}
          </h1>
          {short && <p className="mt-3 max-w-xl text-base font-medium leading-relaxed sm:text-lg">{short}</p>}
          <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
            <li className="inline-flex items-center gap-1.5"><PlayCircle className="size-4 text-amber-300" /> {lessonCount}</li>
            {length && <li className="inline-flex items-center gap-1.5"><Clock className="size-4 text-amber-300" /> {length}</li>}
            <li className="inline-flex items-center gap-1.5"><GraduationCap className="size-4 text-amber-300" /> {level}</li>
            <li className="inline-flex items-center gap-1.5"><Award className="size-4 text-amber-300" /> {certificate}</li>
          </ul>
          {curriculum.firstFreeLessonId && (
            <Link href={learnPath(slug, curriculum.firstFreeLessonId)} prefetch={false} className={cn(GOLD_BUTTON, "mt-5 px-6 py-2.5 text-sm")}>
              <PlayCircle className="size-4" /> {tr(locale, "Watch the first lesson free", "شاهد الدرس الأول مجانًا")}
            </Link>
          )}
        </header>

        {/* Second on phones, so the price is not below the whole page. */}
        <div id="enroll" className="relative row-start-2 -mt-4 scroll-mt-24 self-start lg:col-start-2 lg:row-start-1 lg:mt-6">
          <EnrollCard slug={slug} title={name} />
        </div>

        <div className="row-start-3 min-w-0 space-y-8 py-6 lg:col-start-1 lg:row-start-2">
          <SectionTabs tabs={tabs} />

          <div id="overview" className="scroll-mt-32 space-y-8">
            {(description || short) && (
              <section>
                <SectionTitle>{tr(locale, "About this course", "عن الدورة")}</SectionTitle>
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{description || short}</p>
              </section>
            )}

            {(learn.length > 0 || promo) && (
              <section className={cn("grid items-start gap-6", promo && learn.length > 0 && "md:grid-cols-2")}>
                {learn.length > 0 && (
                  <div>
                    <SectionTitle>{tr(locale, "What you will learn", "ماذا ستتعلم")}</SectionTitle>
                    <ul className="space-y-2.5">
                      {learn.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white"><Check className="size-3" /></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {promo && (
                  <iframe
                    title={tr(locale, "Course introduction", "مقدمة الدورة")}
                    src={`https://www.youtube-nocookie.com/embed/${promo}`}
                    loading="lazy"
                    allowFullScreen
                    className="aspect-video w-full rounded-2xl border-0 bg-black shadow-sm"
                  />
                )}
              </section>
            )}
          </div>

          <section id="curriculum" className={cn(CARD, "scroll-mt-32 overflow-hidden")}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-4">
              <h2 className="flex items-center gap-3 font-heading text-lg font-bold">
                <Layers className="size-5 text-amber-500" /> {tr(locale, "Course curriculum", "محتوى الدورة")}
              </h2>
              <p className="text-xs font-medium text-muted-foreground">
                {[moduleCount, lessonCount, length].filter(Boolean).join(" • ")}
              </p>
            </div>
            <CurriculumList compact slug={slug} curriculum={curriculum} locale={locale} />
          </section>

          {feedback.length > 0 && (
            <section>
              <SectionTitle>{tr(locale, "What our trainees say", "آراء متدربينا")}</SectionTitle>
              {/* They attended taught programmes, not this recorded edition; say so. */}
              <p className="mb-4 text-sm text-muted-foreground">
                {tr(locale, "Video feedback from trainees of IMETS preparation courses.", "آراء مصورة من متدربين في كورسات التحضير بـ IMETS.")}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {feedback.map((id, i) => (
                  <iframe
                    key={id}
                    title={`${tr(locale, "Trainee feedback", "رأي متدرب")} ${i + 1}`}
                    src={`https://www.youtube-nocookie.com/embed/${id}`}
                    loading="lazy"
                    allowFullScreen
                    className="aspect-video w-full rounded-2xl border-0 bg-black shadow-sm"
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="row-start-4 min-w-0 space-y-4 pb-6 lg:col-start-2 lg:row-start-2 lg:pt-6">
          <GlanceCard title={tr(locale, "Course at a glance", "الدورة في لمحة")} rows={glance} />
          {instructorName && (
            <InstructorCard
              locale={locale}
              name={instructorName}
              role={field(instructor, "title", locale)}
              bio={field(instructor, "bio", locale)}
              image={instructor.image}
            />
          )}
          <CertificateCard locale={locale} course={name} issuer={SITE_NAME} />
        </aside>

        <div className="row-start-5 space-y-6 pb-10 lg:col-span-2 lg:row-start-3">
          {(hasAudience || careers.length > 0) && (
            <div className="grid gap-6 lg:grid-cols-2">
              {hasAudience && (
                <AudienceCard locale={locale} audience={audience} requirements={requirements} className={careers.length ? undefined : "lg:col-span-2"} />
              )}
              {careers.length > 0 && <CareerCard locale={locale} paths={careers} className={hasAudience ? undefined : "lg:col-span-2"} />}
            </div>
          )}
          {faqs.length > 0 && <FaqGrid title={tr(locale, "Frequently asked questions", "الأسئلة الشائعة")} faqs={faqs} />}
        </div>
      </div>

      <CtaBand locale={locale} course={name} />
    </div>
  );
}
