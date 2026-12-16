import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { JsonLd } from "@/components/seo/json-ld";
import { JobPage } from "@/features/jobs/components/job-page";
import { findJob, JOBS } from "@/features/jobs/jobs.config";
import { jobPostingJsonLd } from "@/features/jobs/lib/job-posting";
import { jobIsOpen, jobsLogo } from "@/features/jobs/lib/page-data";
import { localeUrl, SITE_NAME } from "@/lib/seo";

/** A slug that is not in the config is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = findJob((await params).slug);
  if (!job) return {};
  const url = localeUrl(`/jobs/${job.slug}`, "ar");
  const { title, description, ogImage } = job.seo;
  const image = { url: ogImage, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { ar: url, "x-default": url } },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "ar_EG", url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const job = findJob(slug);
  if (!job || locale !== "ar") notFound();
  setRequestLocale(locale);
  const [isOpen, logo] = await Promise.all([jobIsOpen(job), jobsLogo()]);

  return (
    <>
      {/* A closed job must not be offered to job search. */}
      {isOpen && <JsonLd data={jobPostingJsonLd(job)} />}
      <JobPage job={job} isOpen={isOpen} logo={logo} />
    </>
  );
}
