import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Stethoscope,
  Users,
  Star,
  Clock,
  ShieldCheck,
  MessageCircle,
  GraduationCap,
  ClipboardCheck,
  BookOpen,
  BadgeCheck,
  CreditCard,
  Briefcase,
} from "lucide-react";

import { resolveSeoMetadata } from "@/lib/public-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { CourseApplyForm } from "@/features/marketing/components/course-apply-form";
import { LandingHeroVideo } from "@/features/marketing/components/landing-hero-video";
import {
  IconCards,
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
import { AR, EN } from "@/features/marketing/content/landing/cphq";

const PATH = "/lp/cphq";
const COURSE = "CPHQ Exam Prep";

const STAT_ICONS = [BadgeCheck, Users, Clock, Star];
const FEATURE_ICONS = [ClipboardCheck, BookOpen, GraduationCap, Clock, MessageCircle, Users, ShieldCheck];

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
      ? "تحضير امتحان CPHQ — اجتزه من أول مرة | IMETS"
      : "CPHQ Exam Prep — Pass on Your First Attempt | IMETS",
    description: ar
      ? "برنامج CPHQ بالعربية والإنجليزية: بنوك أسئلة، اختبارات محاكية، مراجعة مباشرة وإرشاد فردي مع ضمان النجاح. احجز مقعدك مجانًا."
      : "Bilingual CPHQ exam-prep program: question banks, mock exams, weekly live review and 1:1 mentoring with a pass guarantee. Reserve your seat free.",
  };
}

export default async function CphqLandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = locale === "ar" ? AR : EN;
  const trackPath = locale === "ar" ? "/ar/lp/cphq" : PATH;
  const lang = locale === "ar" ? "ar" : "en";

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "CPHQ Exam Preparation",
    description:
      "Bilingual CPHQ exam preparation: question banks, mock exams, live review and mentoring for healthcare quality professionals.",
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
        <div className="space-y-4 lg:ps-4">
          <LandingHeroVideo path={trackPath} />
          <FormEyebrow>{c.formEyebrow}</FormEyebrow>
          <CourseApplyForm path={trackPath} courseName={COURSE} lang={lang} />
        </div>
      </LandingHero>

      <AuthoritiesStrip label={c.authLabel} items={c.auth} />

      {/* Features (diploma advantages) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title={c.featuresTitle} sub={c.featuresSub} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <IconCards items={c.features} icons={FEATURE_ICONS} />
        </div>
      </section>

      <StatsBand stats={c.stats} icons={STAT_ICONS} className="border-y" />

      {/* Curriculum */}
      <section id="curriculum" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">{c.curriculumTitle}</h2>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <BookOpen className="size-4" /> {c.curriculumNote}
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {c.modules.map((m, i) => (
            <li key={i} className="flex gap-4 rounded-xl border border-border/70 bg-card p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <p className="pt-1 text-sm leading-relaxed text-foreground/90">{m}</p>
            </li>
          ))}
        </ol>
      </section>

      <InstructorSection instructor={c.instructor} />

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">{c.stepsTitle}</h2>
        <StepCards steps={c.steps} />
      </section>

      <PricingSection title={c.pricingTitle} sub={c.pricingSub} plans={c.plans} popular={c.popular}>
        {/* Payment methods */}
        <div className="mt-10 text-center">
          <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <CreditCard className="size-4" /> {c.paymentsTitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {c.payments.map((m) => (
              <span
                key={m}
                className="rounded-md border border-border/70 bg-card px-3 py-1.5 text-xs font-medium"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </PricingSection>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">{c.testimonialsTitle}</h2>
        <TestimonialCards
          testimonials={c.testimonials}
          mark={
            <div className="flex gap-0.5 text-warning">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
          }
        />
      </section>

      <FaqSection title={c.faqTitle} faqs={c.faqs} />

      <ApplySection
        title={c.applyTitle}
        sub={c.applySub}
        bullets={c.applyBullets}
        footnote={
          <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Briefcase className="size-4" /> {c.badge}
          </p>
        }
      >
        <CourseApplyForm path={trackPath} courseName={COURSE} lang={lang} />
      </ApplySection>

      <StickyApplyBar href="#apply" label={c.sticky} row>
        <span className="shrink-0 text-sm font-semibold text-primary">{c.plans[1]?.price}</span>
      </StickyApplyBar>
    </div>
  );
}
