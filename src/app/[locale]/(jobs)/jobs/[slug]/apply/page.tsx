import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { ApplicationForm } from "@/features/jobs/components/apply/application-form";
import { JobHeader } from "@/features/jobs/components/job-header";
import { findJob, jobPath, JOBS } from "@/features/jobs/jobs.config";
import { jobIsOpen, jobsLogo } from "@/features/jobs/lib/page-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = findJob((await params).slug);
  if (!job) return {};
  return {
    title: { absolute: job.seo.applyTitle },
    description: job.seo.description,
    // The job page is the one to find; the form is a step of it.
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const job = findJob(slug);
  if (!job || locale !== "ar") notFound();
  setRequestLocale(locale);
  const [isOpen, logo] = await Promise.all([jobIsOpen(job), jobsLogo()]);

  return (
    <div className="min-h-screen bg-[#F2F5FB]">
      <JobHeader logo={logo}>
        <a href={jobPath(slug)} className="flex min-h-11 items-center text-[16px] font-bold text-[#0B3FA8] no-underline">
          {job.apply.detailsLink}
        </a>
      </JobHeader>
      <main>
        <ApplicationForm slug={slug} isOpen={isOpen} />
      </main>
    </div>
  );
}
