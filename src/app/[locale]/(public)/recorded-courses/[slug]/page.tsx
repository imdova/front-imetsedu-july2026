import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Award, Check, ChevronRight, Clock, Globe, GraduationCap, PlayCircle } from "lucide-react";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { JsonLd } from "@/components/seo/json-ld";
import { SmartImage } from "@/components/shared/smart-image";
import { mergeSeo } from "@/lib/public-seo";
import {
  SITE_NAME, breadcrumbLd, localeUrl, metaDescription, schemaDescription, seoAlternates, socialMeta,
} from "@/lib/seo";
import { extractYouTubeVideoId } from "@/features/marketing/lib/youtube-id";
import { CurriculumList } from "@/features/recorded-courses/components/curriculum";
import { EnrollCard } from "@/features/recorded-courses/components/enroll-card";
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

export default async function RecordedCoursePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const res = await recorded.getCourse(slug);
  if (!res.ok) notFound();
  const course = res.data;

  const name = field(course, "title", locale);
  const short = field(course, "shortDescription", locale);
  const description = field(course, "description", locale);
  const learn = lines(course as unknown as Record<string, unknown>, "learn", locale);
  const requirements = lines(course as unknown as Record<string, unknown>, "requirements", locale);
  const faqs = course.faqs.filter((f) => field(f, "question", locale) && field(f, "answer", locale));
  const instructor = course.instructor;
  const instructorName = field(instructor, "name", locale);
  const url = localeUrl(coursePath(slug), locale);
  const promo = course.promoVideoUrl ? extractYouTubeVideoId(course.promoVideoUrl) : "";
  const { curriculum } = course;

  const LEVELS = {
    beginner: tr(locale, "Beginner", "مبتدئ"),
    intermediate: tr(locale, "Intermediate", "متوسط"),
    advanced: tr(locale, "Advanced", "متقدم"),
  };
  const LANGUAGES = {
    ar: tr(locale, "Arabic", "العربية"),
    en: tr(locale, "English", "الإنجليزية"),
    both: tr(locale, "Arabic and English", "العربية والإنجليزية"),
  };
  const facts = [
    { icon: PlayCircle, text: `${curriculum.lessonCount} ${tr(locale, "lessons", "دروس")}` },
    ...(course.totalDurationSec ? [{ icon: Clock, text: duration(course.totalDurationSec, locale) }] : []),
    { icon: GraduationCap, text: LEVELS[course.level] },
    { icon: Globe, text: LANGUAGES[course.language] },
    { icon: Award, text: tr(locale, "Certificate of completion", "شهادة إتمام") },
  ];

  return (
    <>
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
                  name: field(f, "question", locale),
                  acceptedAnswer: { "@type": "Answer", text: field(f, "answer", locale) },
                })),
              }]
            : []),
        ]}
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">{tr(locale, "Home", "الرئيسية")}</Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" />
          <Link href="/recorded-courses" className="hover:text-foreground">{tr(locale, "Recorded courses", "الدورات المسجلة")}</Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" />
          <span className="text-foreground">{name}</span>
        </nav>

        <header className="mb-8 max-w-3xl">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">{name}</h1>
          {short && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{short}</p>}
          <ul className="mt-4 flex flex-wrap gap-2">
            {facts.map((f) => (
              <li key={f.text} className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium">
                <f.icon className="size-3.5 text-primary" /> {f.text}
              </li>
            ))}
          </ul>
        </header>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* First on phones, so the price is not below the whole page. */}
          <aside className="space-y-4 lg:order-last lg:sticky lg:top-24 lg:self-start">
            {promo ? (
              <iframe
                title={name}
                src={`https://www.youtube-nocookie.com/embed/${promo}`}
                loading="lazy"
                allowFullScreen
                className="aspect-video w-full rounded-2xl border-0 bg-black"
              />
            ) : course.thumbnailUrl ? (
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
                <SmartImage src={course.thumbnailUrl} alt={name} fill priority sizes="(min-width:1024px) 340px, 100vw" className="object-cover" />
              </div>
            ) : null}
            <EnrollCard slug={slug} title={name} />
            {curriculum.firstFreeLessonId && (
              <Link
                href={learnPath(slug, curriculum.firstFreeLessonId)}
                prefetch={false}
                className="flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <PlayCircle className="size-4" /> {tr(locale, "Watch the first lesson free", "شاهد الدرس الأول مجانًا")}
              </Link>
            )}
          </aside>

          <div className="space-y-10">
            {learn.length > 0 && (
              <section>
                <h2 className="mb-3 font-heading text-xl font-bold">{tr(locale, "What you will learn", "ماذا ستتعلم")}</h2>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {learn.map((item) => (
                    <li key={item} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" /> <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h2 className="mb-3 font-heading text-xl font-bold">{tr(locale, "Course content", "محتوى الدورة")}</h2>
              <CurriculumList slug={slug} curriculum={curriculum} locale={locale} />
            </section>

            {description && (
              <section>
                <h2 className="mb-3 font-heading text-xl font-bold">{tr(locale, "About this course", "عن الدورة")}</h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{description}</p>
              </section>
            )}

            {requirements.length > 0 && (
              <section>
                <h2 className="mb-3 font-heading text-xl font-bold">{tr(locale, "Requirements", "المتطلبات")}</h2>
                <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
                  {requirements.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}

            {instructorName && (
              <section className="flex gap-4 rounded-2xl border border-border/70 bg-card p-5">
                {instructor.image && (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-muted">
                    <SmartImage src={instructor.image} alt={instructorName} fill sizes="64px" className="object-cover" />
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{tr(locale, "Instructor", "المحاضر")}</p>
                  <h2 className="font-heading text-lg font-bold">{instructorName}</h2>
                  {field(instructor, "title", locale) && <p className="text-sm text-muted-foreground">{field(instructor, "title", locale)}</p>}
                  {field(instructor, "bio", locale) && <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{field(instructor, "bio", locale)}</p>}
                </div>
              </section>
            )}

            {faqs.length > 0 && (
              <section>
                <h2 className="mb-3 font-heading text-xl font-bold">{tr(locale, "Common questions", "أسئلة شائعة")}</h2>
                <div className="space-y-2">
                  {faqs.map((f) => (
                    <details key={field(f, "question", locale)} className="rounded-xl border border-border/70 bg-card px-4 py-3">
                      <summary className="cursor-pointer text-sm font-semibold">{field(f, "question", locale)}</summary>
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{field(f, "answer", locale)}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
