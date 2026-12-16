import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  Handshake,
  Globe2,
  GraduationCap,
  Building2,
  Award,
  Users,
  BookOpen,
  Microscope,
  ShieldCheck,
  Layers,
} from "lucide-react";

import { resolveSeoMetadata } from "@/lib/public-seo";
import { seoAlternates, socialMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { PartnershipForm } from "@/features/marketing/components/partnership-form";
import { LandingHeroVideo } from "@/features/marketing/components/landing-hero-video";
import {
  CheckList,
  IconCards,
  SectionHeading,
  StepCards,
} from "@/features/marketing/components/landing/blocks";
import { FormEyebrow, LandingHero } from "@/features/marketing/components/landing/hero";
import { StickyApplyBar } from "@/features/marketing/components/landing/sections";
import { AR, EN } from "@/features/marketing/content/landing/partnership";

const PATH = "/lp/partnership";

const MODEL_ICONS = [GraduationCap, Award, Users, BookOpen, Building2, Microscope];
const WHY_ICONS = [Globe2, ShieldCheck, Layers, Users];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";
  const admin = await resolveSeoMetadata(PATH).catch(() => ({}) as Metadata);
  const description = ar
    ? "اشترك مع مدرسة IMETS الطبية: تدريب صحي معتمد وبرامج مشتركة وتطوير للكوادر للمستشفيات والجامعات ومعاهد التدريب."
    : "Partner with IMETS Medical School: accredited healthcare training, co-branded programs and workforce development for hospitals and universities.";
  return {
    ...admin,
    alternates: seoAlternates(PATH, locale),
    // Absolute: the title already names the school, and the layout template
    // would otherwise append it a second time.
    title: {
      absolute: ar
        ? "شراكة مع IMETS | للمستشفيات والمؤسسات التعليمية"
        : "Partner with IMETS | Hospitals & Educational Institutions",
    },
    description,
    // The page built its metadata by hand and so never emitted an OG image,
    // which is what a shared link shows.
    ...socialMeta({
      title: ar ? "شراكة مع IMETS Medical School" : "Partner with IMETS Medical School",
      description,
      path: PATH,
      locale,
    }),
  };
}

export default async function PartnershipLandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ar = locale === "ar";
  const c = ar ? AR : EN;
  const trackPath = ar ? "/ar/lp/partnership" : PATH;
  const lang = ar ? "ar" : "en";

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "IMETS Medical School",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://imetsedu.com",
    description:
      "IMETS Medical School partners with hospitals, universities and training institutes worldwide to deliver accredited healthcare training and workforce development.",
  };

  return (
    <div className="pb-24 lg:pb-0" dir={ar ? "rtl" : "ltr"}>
      <JsonLd data={[orgLd]} />

      <LandingHero
        icon={Handshake}
        badge={c.badge}
        h1a={c.h1a}
        h1b={c.h1b}
        sub={c.sub}
        primary={{ label: c.ctaPartner, href: "#partner" }}
        secondary={{ label: c.ctaModels, href: "#models" }}
        facts={c.facts}
        gridClassName="lg:grid-cols-[1.05fr_0.95fr]"
        headingClassName="font-heading"
      >
        <div className="space-y-4 lg:ps-4">
          <LandingHeroVideo path={trackPath} />
          <FormEyebrow>{c.formEyebrow}</FormEyebrow>
          <PartnershipForm path={trackPath} lang={lang} />
        </div>
      </LandingHero>

      {/* Why partner */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title={c.whyTitle} sub={c.whySub} titleClassName="font-heading" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconCards items={c.why} icons={WHY_ICONS} />
        </div>
      </section>

      {/* Partnership models */}
      <section id="models" className="scroll-mt-20 border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading title={c.modelsTitle} sub={c.modelsSub} titleClassName="font-heading" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <IconCards items={c.models} icons={MODEL_ICONS} />
          </div>
        </div>
      </section>

      {/* Who we partner with */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center font-heading text-3xl font-bold tracking-tight">{c.audienceTitle}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.audience.map((a) => (
            <li
              key={a}
              className="flex items-center gap-3 rounded-xl border border-border/70 bg-card px-4 py-3"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Building2 className="size-4" />
              </span>
              <span className="text-sm font-medium">{a}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Steps */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-heading text-3xl font-bold tracking-tight">{c.stepsTitle}</h2>
          <StepCards steps={c.steps} />
        </div>
      </section>

      {/* CTA band */}
      <section className="border-b border-border/60 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">{c.ctaBandTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-90">{c.ctaBandSub}</p>
          <Button asChild size="lg" variant="secondary" className="mt-6 gap-1.5">
            <a href="#partner">
              {c.ctaPartner} <ArrowRight className="size-4 rtl:rotate-180" />
            </a>
          </Button>
        </div>
      </section>

      {/* Apply */}
      <section id="partner" className="scroll-mt-20 bg-gradient-to-b from-background to-primary/5">
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-4 lg:pt-4">
            <h2 className="font-heading text-3xl font-bold tracking-tight">{c.applyTitle}</h2>
            <p className="text-muted-foreground">{c.applySub}</p>
            <CheckList items={c.applyBullets} />
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Handshake className="size-4" /> {c.badge}
            </p>
          </div>
          <PartnershipForm path={trackPath} lang={lang} />
        </div>
      </section>

      <StickyApplyBar href="#partner" label={c.ctaPartner} row />
    </div>
  );
}
