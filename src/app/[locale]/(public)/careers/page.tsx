import type { Metadata } from "next";
import { Briefcase, Globe2, TrendingUp } from "lucide-react";
import { setRequestLocale } from "next-intl/server";

import { inlineText } from "@/i18n/inline-text";
import { dal } from "@/lib/dal";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbLd, localeUrl, staticPageMeta } from "@/lib/seo";
import { CareerGuides } from "@/features/career-hub/components/public/career-guides";
import { CareerLadders } from "@/features/career-hub/components/public/career-ladders";
import { CareersHero } from "@/features/career-hub/components/public/careers-hero";
import { EmployerCta } from "@/features/career-hub/components/public/employer-cta";
import { OpeningsSection } from "@/features/career-hub/components/public/openings-section";
import {
  jobLinks,
  PAGE_SIZE,
  PATH,
  readFilters,
  type SearchParams,
} from "@/features/career-hub/lib/job-filters";

/** Job listing; postings open and close often. Cleared early by the cache tags on its data. */
export const revalidate = 900;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { locale } = await params;
  const f = readFilters(await searchParams);
  const ar = locale === "ar";
  const meta = await staticPageMeta({
    title: ar ? "وظائف الرعاية الصحية في مصر والخليج" : "Healthcare Jobs in Egypt & the Gulf",
    description: ar
      ? "مركز وظائف IMETS: وظائف موثّقة للأطباء والتمريض والصيادلة وأخصائيي الجودة ومكافحة العدوى في مصر والسعودية والإمارات ودول الخليج."
      : "IMETS Career Hub: verified openings for doctors, nurses, pharmacists and quality and infection control professionals across Egypt and the Gulf.",
    path: PATH,
    locale,
  });
  // A filtered or paged view is a slice of this page, not a page of its own.
  const filtered = !!(f.country || f.profession || f.track || f.q || f.page > 1);
  return filtered ? { ...meta, robots: { index: false, follow: true } } : meta;
}

/**
 * IMETS Career Hub — public face.
 *
 * Replaces a page that listed five invented IMETS vacancies. Everything here is
 * live: openings are added by the IMETS team with their source recorded, career
 * ladders come from published courses, and guides from the blog. With no
 * listings the page says exactly that, and still earns its place with the
 * career paths — it does not fill the gap with sample jobs.
 */
export default async function CareersPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tr = inlineText(locale);
  const f = readFilters(await searchParams);

  const [jobsRes, coursesRes, postsRes] = await Promise.all([
    dal.careerHub.fetchJobs({ ...f, limit: PAGE_SIZE }),
    dal.courses.fetchPublishedCourses(),
    dal.blog.fetchPublicArticles({ limit: 200 }),
  ]);

  const list = jobsRes.ok ? jobsRes.data : null;
  const facets = list?.facets;
  const totalOpen = facets?.total ?? 0;
  const { hrefWith, pageHref } = jobLinks(f);

  const ladders = (coursesRes.ok ? coursesRes.data : [])
    .map((c) => ({ ...c, roles: (c.careerRoles ?? []).filter((r) => r.titleEn || r.titleAr) }))
    .filter((c) => c.roles.length > 0);

  const guides = (postsRes.ok ? postsRes.data.data : [])
    .filter((p) => /career|salar|job|وظائف|رواتب/i.test(`${p.slug} ${p.title}`))
    .slice(0, 6);

  const countriesWithRoles = Object.keys(facets?.countries ?? {}).length;
  const stats = [
    { value: totalOpen, label: tr("open roles", "وظيفة متاحة"), icon: Briefcase },
    { value: countriesWithRoles, label: tr("countries hiring", "دول تُوظّف"), icon: Globe2 },
    { value: ladders.length, label: tr("programme career paths", "مسار مهني للبرامج"), icon: TrendingUp },
  ].filter((s) => s.value > 0);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: tr("Home", "الرئيسية"), url: localeUrl("/", locale) },
            { name: tr("Career Hub", "مركز الوظائف"), url: localeUrl(PATH, locale) },
          ]),
        ]}
      />

      <CareersHero locale={locale} filters={f} facets={facets} stats={stats} hrefWith={hrefWith} />

      <OpeningsSection locale={locale} filters={f} list={list} hrefWith={hrefWith} pageHref={pageHref} />

      {/* Career ladders — from published course data */}
      {ladders.length > 0 && <CareerLadders locale={locale} ladders={ladders} />}

      {/* Career guides from the blog */}
      {guides.length > 0 && <CareerGuides locale={locale} guides={guides} />}

      <EmployerCta locale={locale} />
    </>
  );
}
