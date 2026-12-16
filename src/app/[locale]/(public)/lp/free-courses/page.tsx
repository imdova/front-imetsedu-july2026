import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  GraduationCap,
  Award,
  Users,
  Star,
  Clock,
  PlayCircle,
  BookOpen,
  ShieldCheck,
  Stethoscope,
  Quote,
} from "lucide-react";

import { resolveSeoMetadata } from "@/lib/public-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Card, CardContent } from "@/components/ui/card";
import { CourseApplyForm } from "@/features/marketing/components/course-apply-form";
import {
  IconColumns,
  SectionHeading,
  TestimonialCards,
} from "@/features/marketing/components/landing/blocks";
import { FormEyebrow, LandingHero } from "@/features/marketing/components/landing/hero";
import {
  ApplySection,
  FaqSection,
  StatsBand,
  StickyApplyBar,
} from "@/features/marketing/components/landing/sections";
import { AR, EN } from "@/features/marketing/content/landing/free-courses";

const PATH = "/lp/free-courses";
const COURSE = "Free Healthcare Courses";

const STAT_ICONS = [Users, GraduationCap, Award, Star];
const STEP_ICONS = [Users, BookOpen, Award];
const WHY_ICONS = [ShieldCheck, GraduationCap, Award, ArrowRight];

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
    title: ar ? "دورات صحية مجانية بشهادات | IMETS" : "Free Healthcare Courses with Certificates | IMETS",
    description: ar
      ? "دورات صحية مجانية للممرضين والأطباء والصيادلة: أساسيات الامتحانات، الإنجليزية الطبية، السيرة الذاتية والمقابلات — مع شهادة إتمام. سجّل مجانًا."
      : "Free healthcare courses for nurses, doctors and pharmacists: exam foundations, medical English, CV & interviews — with a completion certificate. Sign up free.",
  };
}

export default async function FreeCoursesLandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = locale === "ar" ? AR : EN;
  const trackPath = locale === "ar" ? "/ar/lp/free-courses" : PATH;
  const lang = locale === "ar" ? "ar" : "en";

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: COURSE,
    itemListElement: c.courses.map((co, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: co.title,
        description: co.desc,
        provider: { "@type": "Organization", name: "IMETS" },
      },
    })),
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
      <JsonLd data={[itemListLd, faqLd]} />

      <LandingHero
        icon={Stethoscope}
        badge={c.badge}
        h1a={c.h1a}
        h1b={c.h1b}
        sub={c.sub}
        primary={{ label: c.ctaApply, href: "#apply" }}
        secondary={{ label: c.ctaBrowse, href: "#courses" }}
        facts={c.facts}
      >
        <div className="lg:ps-4">
          <FormEyebrow>{c.formEyebrow}</FormEyebrow>
          <CourseApplyForm path={trackPath} courseName={COURSE} lang={lang} />
        </div>
      </LandingHero>

      <StatsBand stats={c.stats} icons={STAT_ICONS} className="border-b" />

      {/* Free courses */}
      <section id="courses" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title={c.coursesTitle} sub={c.coursesSub} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.courses.map((co) => (
            <Card key={co.title} className="h-full">
              <CardContent className="space-y-3 py-6">
                <div className="flex items-center justify-between">
                  <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <PlayCircle className="size-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    <Clock className="size-3" /> {co.tag}
                  </span>
                </div>
                <h3 className="font-semibold">{co.title}</h3>
                <p className="text-sm text-muted-foreground">{co.desc}</p>
                <a
                  href="#apply"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  {c.ctaApply} <ArrowRight className="size-3.5 rtl:rotate-180" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">{c.howTitle}</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {c.steps.map((s, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <div key={s.title} className="rounded-xl border border-border/70 bg-card p-5 text-center">
                  <div className="mx-auto grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-3 font-semibold">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mx-auto mb-10 max-w-2xl text-center text-3xl font-bold tracking-tight">
          {c.whyTitle}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconColumns items={c.why} icons={WHY_ICONS} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">{c.testimonialsTitle}</h2>
          <TestimonialCards
            testimonials={c.testimonials}
            mark={<Quote className="size-6 text-primary/40" />}
          />
        </div>
      </section>

      <FaqSection title={c.faqTitle} faqs={c.faqs} />

      <ApplySection title={c.applyTitle} sub={c.applySub} bullets={c.applyBullets}>
        <CourseApplyForm path={trackPath} courseName={COURSE} lang={lang} />
      </ApplySection>

      <StickyApplyBar href="#apply" label={c.sticky} />
    </div>
  );
}
