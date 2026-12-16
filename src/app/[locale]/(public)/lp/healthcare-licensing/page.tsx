import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Stethoscope,
  ClipboardCheck,
  FileText,
  Briefcase,
  BadgeCheck,
  Award,
  Users,
  Star,
  CheckCircle2,
  Clock,
  Globe,
  ShieldCheck,
  MessageCircle,
  GraduationCap,
  Quote,
} from "lucide-react";

import { resolveSeoMetadata } from "@/lib/public-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Card, CardContent } from "@/components/ui/card";
import { CourseApplyForm } from "@/features/marketing/components/course-apply-form";
import {
  IconCards,
  IconColumns,
  SectionHeading,
  StepCards,
  TestimonialCards,
} from "@/features/marketing/components/landing/blocks";
import { FormEyebrow, LandingHero } from "@/features/marketing/components/landing/hero";
import {
  ApplySection,
  AuthoritiesStrip,
  FaqSection,
  InstructorSection,
  PricingSection,
  StatsBand,
  StickyApplyBar,
} from "@/features/marketing/components/landing/sections";
import { AR, EN } from "@/features/marketing/content/landing/healthcare-licensing";

const PATH = "/lp/healthcare-licensing";
const COURSE = "Gulf Healthcare Licensing & Placement Program";

const STAT_ICONS = [Users, BadgeCheck, Briefcase, Star];
const OUTCOME_ICONS = [ClipboardCheck, FileText, GraduationCap, Briefcase];
const WHY_ICONS = [Globe, Clock, ShieldCheck, MessageCircle];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";
  const admin = await resolveSeoMetadata(PATH).catch(() => ({}) as Metadata);
  return {
    ...admin,
    title: ar
      ? "اعمل في الخليج — ترخيص ووظائف للمهن الصحية | IMETS"
      : "Get Licensed to Work in the Gulf — Healthcare Licensing & Placement | IMETS",
    description: ar
      ? "تحضير امتحانات SCFHS وDHA وDOH وMOH وQCHP، ومساعدة DataFlow، وسيرة ذاتية جاهزة، ودعم التوظيف للممرضين والأطباء والصيادلة والمهن الصحية. قدّم مجانًا."
      : "Exam prep for SCFHS, DHA, DOH, MOH & QCHP, DataFlow help, a Gulf-ready CV and job placement support for nurses, doctors, pharmacists and allied health. Apply free.",
  };
}

export default async function HealthcareLicensingLandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = locale === "ar" ? AR : EN;
  const trackPath = locale === "ar" ? "/ar/lp/healthcare-licensing" : PATH;
  const lang = locale === "ar" ? "ar" : "en";

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: COURSE,
    description:
      "Licensing exam preparation (SCFHS, DHA, DOH, MOH, QCHP), DataFlow guidance, CV building and job placement for healthcare professionals seeking to work in the Gulf.",
    provider: {
      "@type": "Organization",
      name: "IMETS",
      sameAs: process.env.NEXT_PUBLIC_SITE_URL || "https://imetsedu.com",
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="pb-24 lg:pb-0">
      <JsonLd data={[courseLd, faqLd]} />

      <LandingHero
        icon={Stethoscope}
        badge={c.badge}
        h1a={c.h1a}
        h1b={c.h1b}
        sub={c.sub}
        primary={{ label: c.ctaApply, href: "#apply" }}
        secondary={{ label: c.ctaLearn, href: "#curriculum" }}
        facts={c.facts}
      >
        <div className="lg:ps-4">
          <FormEyebrow>{c.formEyebrow}</FormEyebrow>
          <CourseApplyForm path={trackPath} courseName={COURSE} lang={lang} />
        </div>
      </LandingHero>

      <AuthoritiesStrip label={c.authLabel} items={c.auth} />

      <StatsBand stats={c.stats} icons={STAT_ICONS} className="border-b" />

      {/* Outcomes */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title={c.outcomesTitle} sub={c.outcomesSub} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconCards items={c.outcomes} icons={OUTCOME_ICONS} />
        </div>
      </section>

      {/* Curriculum + audience */}
      <section id="curriculum" className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{c.curriculumTitle}</h2>
            <ol className="mt-6 space-y-4">
              {c.modules.map((m, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-foreground/90">{m}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-4">
            <Card>
              <CardContent className="space-y-3 py-6">
                <h3 className="flex items-center gap-2 font-semibold">
                  <Users className="size-5 text-primary" /> {c.audienceTitle}
                </h3>
                <ul className="grid grid-cols-1 gap-1.5 text-sm text-muted-foreground">
                  {c.audience.map((a) => (
                    <li key={a} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 text-success" /> {a}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="space-y-2 py-6">
                <h3 className="flex items-center gap-2 font-semibold">
                  <Award className="size-5 text-primary" /> {c.finishTitle}
                </h3>
                <p className="text-sm text-muted-foreground">{c.finishBody}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">{c.stepsTitle}</h2>
        <StepCards steps={c.steps} className="relative" />
      </section>

      <InstructorSection instructor={c.instructor} />

      {/* Why */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mx-auto mb-10 max-w-2xl text-center text-3xl font-bold tracking-tight">
          {c.whyTitle}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconColumns items={c.why} icons={WHY_ICONS} />
        </div>
      </section>

      <PricingSection
        title={c.pricingTitle}
        sub={c.pricingSub}
        plans={c.plans}
        popular={lang === "ar" ? "الأكثر اختيارًا" : "Most popular"}
      />

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">{c.testimonialsTitle}</h2>
        <TestimonialCards testimonials={c.testimonials} mark={<Quote className="size-6 text-primary/40" />} />
      </section>

      <FaqSection title={c.faqTitle} faqs={c.faqs} />

      <ApplySection title={c.applyTitle} sub={c.applySub} bullets={c.applyBullets}>
        <CourseApplyForm path={trackPath} courseName={COURSE} lang={lang} />
      </ApplySection>

      <StickyApplyBar href="#apply" label={c.sticky} />
    </div>
  );
}
