import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { inlineText } from "@/i18n/inline-text";
import { dal } from "@/lib/dal";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbLd, localeUrl, staticPageMeta } from "@/lib/seo";
import { jobTitle } from "@/lib/seo-titles";
import { JobApplyButtons } from "@/features/career-hub/components/public/job-apply-buttons";
import { JobDescription } from "@/features/career-hub/components/public/job-description";
import { JobFacts } from "@/features/career-hub/components/public/job-facts";
import { JobHeading } from "@/features/career-hub/components/public/job-heading";
import { JobSidebar } from "@/features/career-hub/components/public/job-sidebar";
import { jobPostingLd } from "@/features/career-hub/lib/job-posting-ld";

/** Job posting. Cleared early by the cache tags on its data. */
export const revalidate = 900;

/**
 * Prerender the open postings. A job published after this build is still
 * served — it just renders on first request and is cached from then on.
 */
export async function generateStaticParams() {
  const res = await dal.careerHub.fetchJobs({ limit: 50 });
  const jobs = res.ok ? res.data.data : [];
  return jobs
    .map((j) => j.slug)
    .filter((slug): slug is string => !!slug)
    .flatMap((slug) => [
      { locale: "en", slug },
      { locale: "ar", slug },
    ]);
}

type Params = Promise<{ locale: string; slug: string }>;

const plain = (s: string, max: number) => {
  const flat = s.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1).trimEnd()}…` : flat;
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const res = await dal.careerHub.fetchJob(slug);
  if (!res.ok) return { robots: { index: false } };
  const job = res.data;
  const path = `/careers/${job.slug}`;
  const meta = await staticPageMeta({
    // "{Role} — {City} | IMETS Careers". The employer and the country were here
    // and pushed most titles past 60; both stay in the H1 and the JobPosting
    // JSON-LD, where they are structured data rather than title budget.
    title: jobTitle(job),
    description: plain(job.description, 155),
    path,
    locale,
  });
  /*
   * A listing exists in one language. The other locale renders the same text
   * under a translated shell, so it points its canonical at the real one and
   * stays out of the index.
   */
  return {
    ...meta,
    alternates: { canonical: localeUrl(path, job.language) },
    ...(locale !== job.language && { robots: { index: false, follow: true } }),
  };
}

/**
 * One Career Hub listing. Shows where it was found and sends the applicant to
 * the employer — IMETS is not a party to the application.
 */
export default async function CareerJobPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const tr = inlineText(locale);

  const [res, coursesRes] = await Promise.all([
    dal.careerHub.fetchJob(slug),
    dal.courses.fetchPublishedCourses(),
  ]);
  if (!res.ok) notFound();
  const job = res.data;

  const url = localeUrl(`/careers/${job.slug}`, job.language);
  const courseBySlug = new Map((coursesRes.ok ? coursesRes.data : []).map((c) => [c.slug, c]));
  const related = job.relatedCourseSlugs.map((s) => courseBySlug.get(s)).filter((c) => !!c);

  return (
    <>
      <JsonLd
        data={[
          jobPostingLd(job, url),
          breadcrumbLd([
            { name: tr("Home", "الرئيسية"), url: localeUrl("/", locale) },
            { name: tr("Career Hub", "مركز الوظائف"), url: localeUrl("/careers", locale) },
            { name: job.title, url: localeUrl(`/careers/${job.slug}`, locale) },
          ]),
        ]}
      />

      <JobHeading job={job} locale={locale} />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <div className="min-w-0 space-y-8">
          <JobFacts job={job} locale={locale} />

          <JobDescription job={job} locale={locale}>
            <div className="lg:hidden">
              <JobApplyButtons job={job} locale={locale} />
            </div>
          </JobDescription>
        </div>

        <JobSidebar job={job} locale={locale} related={related} />
      </div>
    </>
  );
}
