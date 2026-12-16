import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { staticPageMeta } from "@/lib/seo";
import { HealthcareFacultySection } from "@/features/marketing/components/healthcare-faculty-section";
import {
  AboutCorporate,
  AboutFinalCta,
  AboutFounderLetter,
  AboutFuture,
  AboutImpact,
} from "@/features/marketing/components/about/closing-sections";
import {
  AboutHero,
  AboutJourney,
  AboutMissionVision,
  AboutStory,
} from "@/features/marketing/components/about/intro-sections";
import {
  AboutCountries,
  AboutLeadership,
  AboutPartners,
} from "@/features/marketing/components/about/reach-sections";
import {
  AboutApproach,
  AboutNumbers,
  AboutValues,
  AboutWhy,
} from "@/features/marketing/components/about/strength-sections";

/** Evergreen marketing copy. Cleared early by the cache tags on its data. */
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About" });
  return staticPageMeta({ title: t("metaTitle"), description: t("metaDesc"), path: "/about", locale });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="bg-white text-slate-800">
      <AboutHero />
      <AboutStory />
      <AboutMissionVision />
      <AboutJourney />
      <AboutValues />
      <AboutWhy />
      <AboutNumbers />
      <AboutApproach />
      <AboutLeadership />
      <HealthcareFacultySection />
      <AboutPartners />
      <AboutCountries />
      <AboutCorporate />
      <AboutFuture />
      <AboutFounderLetter />
      <AboutImpact />
      <AboutFinalCta />
    </div>
  );
}
