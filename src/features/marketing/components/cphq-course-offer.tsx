import type { Metadata } from "next";
import {
  CheckCircle2, CalendarDays, Stethoscope, ChevronLeft,
  Layers, ListChecks, ChevronRight, Building2, CreditCard, ShieldCheck,
} from "lucide-react";

import { resolveSeoMetadata } from "@/lib/public-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { cn } from "@/lib/utils";
import { SimpleLeadForm } from "@/features/marketing/components/simple-lead-form";
import { YouTubePlayer } from "@/features/marketing/components/youtube-player";
import { BrandImage } from "@/components/shared/brand-image";
import { BRAND } from "@/constants/navigation";
import { DiscountCountdown } from "@/features/marketing/components/discount-countdown";
import { StudentVideoReviews } from "@/features/marketing/components/student-video-reviews";
import { WhatsAppFab } from "@/features/marketing/components/whatsapp-fab";
import { dal } from "@/lib/dal";
import { MasterCurriculumAccordion } from "@/features/marketing/components/master-curriculum-accordion";
import {
  AUTH, CPHQ_FAQS, CPHQ_FEATURES, PAY_METHODS, STATS, STEPS, STUDENT_VIDEOS,
} from "@/features/marketing/content/cphq-offer";

/**
 * The CPHQ course offer page, shared by /lp/mix/cphq and /arab/mix/cphq. The two differ only in
 * their route (tracking, admin record) and the WhatsApp number used when the admin has set none.
 */
const COURSE = "CPHQ Course";

/* Source palette: deep navy + orange accent */
const NAVY = "#0b2545";
const BTN = "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition";
const ORANGE = "bg-[#B8860B] text-white shadow-sm hover:bg-[#9a7209]";

// This page shows the first 15 questions of the shared list.
const FAQS = CPHQ_FAQS.slice(0, 15);

export async function cphqOfferMetadata(path: string): Promise<Metadata> {
  const admin = await resolveSeoMetadata(path).catch(() => ({} as Metadata));
  return {
    ...admin,
    title: "كورس تحضير امتحان CPHQ — اجتزه من أول مرة | IMETS",
    description: "كورس CPHQ تحضيري مباشر على Zoom لمدة ١٠ أسابيع: الدومينز السبعة، +٥٠٠ سؤال محاكاة، وامتحان تجريبي شامل. احجز مقعدك.",
  };
}

export async function CphqCourseOffer({
  path,
  locale,
  fallbackWhatsapp,
}: {
  /** Unprefixed route of the page using this offer; drives tracking and its Admin → Landing record. */
  path: string;
  locale: string;
  fallbackWhatsapp: string;
}) {
  const trackPath = locale === "ar" ? `/ar${path}` : path;
  // Connected WhatsApp number — editable from Admin → Marketing → Landing; falls back to the default.
  const WA = (await dal.landing.fetchLandingWhatsapp(path)) || fallbackWhatsapp;

  const courseLd = {
    "@context": "https://schema.org", "@type": "Course", name: "CPHQ Preparation Course",
    description: "CPHQ exam preparation — 10-week live program covering the seven domains, 500+ practice questions and a full mock exam.",
    provider: { "@type": "Organization", name: "IMETS", sameAs: process.env.NEXT_PUBLIC_SITE_URL || "https://imetsedu.com" },
  };
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div dir="rtl" className="bg-white pb-24 text-slate-800 lg:pb-0">
      <JsonLd data={[courseLd, faqLd]} />

      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16 lg:px-8">
          <div className="space-y-5">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0b2545] sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              احصل على شهادة <span className="text-[#B8860B]">CPHQ الأمريكية</span> وابدأ مسيرتك في الجودة الصحية بثقة
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-600">
              برنامج تدريبي شامل يؤهلك لاجتياز امتحان CPHQ من أول مرة مع محاضرين معتمدين ودعم مستمر حتى الامتحان.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#apply" className={cn(BTN, ORANGE)}>ابدأ الآن <ChevronLeft className="size-4" /></a>
              <a href="#apply" className={cn(BTN, "border border-[#0b2545]/20 bg-white text-[#0b2545] shadow-sm hover:bg-[#0b2545]/5")}>واحجز مكانك</a>
            </div>
          </div>

          {/* video / preview card */}
          <div className="overflow-hidden rounded-2xl bg-[#0b2545] text-white shadow-xl ring-1 ring-black/5">
            <YouTubePlayer videoId="R9-6cBqzczo" unmuteLabel="اضغط لتشغيل الصوت" />
            <div className="grid grid-cols-3 gap-2 p-4 text-center text-xs">
              {[
                { icon: CalendarDays, v: "10", l: "Weeks" },
                { icon: Layers, v: "7", l: "Domains" },
                { icon: ListChecks, v: "+500", l: "Questions" },
              ].map((s) => (
                <div key={s.l} className="flex flex-col items-center rounded-lg bg-white/5 py-3">
                  <s.icon className="mb-1 size-5 text-[#e8c14d]" />
                  <p className="text-lg font-bold">{s.v}</p>
                  <p className="text-white/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Authorities */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 py-6 sm:px-6 lg:px-8">
          <span className="text-xs font-medium text-slate-500">معتمد ومتوافق مع</span>
          {AUTH.map((a) => <span key={a} className="rounded-md bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">{a}</span>)}
        </div>
      </section>

      {/* Limited-time 50% discount + countdown */}
      <DiscountCountdown className="bg-white py-10 sm:py-14" lang="en" showPrice={false} ctaHref="#apply" />

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0b2545]">مميزات الدبلومة كاملة</h2>
          <p className="mt-3 text-slate-600">كل ما تحتاجه لاجتياز CPHQ بثقة — في برنامج واحد.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CPHQ_FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="grid size-12 place-items-center rounded-xl bg-[#B8860B]/10 text-[#B8860B]"><f.icon className="size-6" /></div>
              <h3 className="mt-4 font-bold text-[#0b2545]">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About IMETS Medical School */}
      <section dir="ltr" className="border-y border-slate-200 bg-slate-50 text-left">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-5">
            <BrandImage
              kind="navbar"
              alt={BRAND.fullName}
              className="h-12 w-auto max-w-[200px] object-contain"
              fallback={
                <span className="inline-flex items-center gap-2 text-xl font-extrabold text-[#0b2545]">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#0b2545] text-white"><Building2 className="size-5" /></span>
                  {BRAND.fullName}
                </span>
              }
            />
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0b2545]">
              About IMETS Medical School
            </h2>
            <p className="leading-relaxed text-slate-600">
              IMETS Medical School is a specialized healthcare-education institute helping doctors, dentists,
              pharmacists, nurses and quality professionals earn internationally recognized certifications and
              advance their careers. For over 15 years we&apos;ve trained more than 3,200 practitioners across the
              region — combining expert faculty, exam-focused curricula, and bilingual (Arabic &amp; English) support.
            </p>
            <a href="#apply" className={cn(BTN, ORANGE)}>Join the next cohort <ChevronRight className="size-4" /></a>
          </div>
          <div className="overflow-hidden rounded-2xl bg-[#0b2545] shadow-xl ring-1 ring-black/5">
            <YouTubePlayer videoId="SSlmmUH2Ado" autoPlay={false} />
          </div>
        </div>
      </section>

      {/* Stats band (navy) */}
      <section style={{ backgroundColor: NAVY }} className="text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-[#e8c14d]"><s.icon className="size-6" /></span>
              <div>
                <p className="text-2xl font-extrabold tracking-tight">{s.value}</p>
                <p className="text-sm text-white/70">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <MasterCurriculumAccordion />

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-[#0b2545]">خطوات الالتحاق</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="grid size-10 place-items-center rounded-full bg-[#B8860B] text-base font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-bold text-[#0b2545]">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Student video testimonials */}
      <div className="border-y border-slate-200 bg-slate-50">
        <StudentVideoReviews videos={STUDENT_VIDEOS} />
      </div>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight text-[#0b2545]">إجابات مريحة لكل ما تسأل</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-xl border border-slate-200 bg-white px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0b2545]">
                {f.q}
                <ChevronLeft className="size-4 shrink-0 text-slate-400 transition-transform group-open:-rotate-90" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Payment & installment */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8860B]">
              <CreditCard className="size-4" /> طرق الدفع المتاحة
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0b2545]">الدفع والتقسيط</h2>
            <p className="mt-3 text-slate-600">ادفع بالطريقة الأنسب لك — مع خيار التقسيط بدون فوائد.</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {PAY_METHODS.map((m) => (
                <div key={m.title} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#B8860B]/10 text-[#B8860B]"><m.icon className="size-5" /></span>
                  <div>
                    <h3 className="font-bold text-[#0b2545]">{m.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{m.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-center rounded-2xl bg-[#0b2545] p-6 text-white shadow-xl ring-1 ring-black/5">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#B8860B] px-3 py-1 text-xs font-bold">
                <CalendarDays className="size-3.5" /> الأكثر مرونة
              </span>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight">تقسيط بدون فوائد</h3>
              <p className="mt-2 text-white/80">قسّم رسوم الكورس على ٣ دفعات شهرية متساوية — بدون أي فوائد أو رسوم إضافية.</p>
              <ul className="mt-4 space-y-2 text-sm">
                {["٣ أقساط شهرية متساوية", "بدون فوائد أو رسوم خفية", "تبدأ الدراسة فور دفع القسط الأول"].map((b) => (
                  <li key={b} className="inline-flex items-center gap-2 text-white/90"><CheckCircle2 className="size-4 text-[#e8c14d]" /> {b}</li>
                ))}
              </ul>
              <a href="#apply" className={cn(BTN, ORANGE, "mt-5 w-fit")}>اطلب خطة التقسيط <ChevronLeft className="size-4" /></a>
            </div>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
            <ShieldCheck className="size-4 text-emerald-600" /> جميع المدفوعات آمنة ومشفّرة.
          </p>
        </div>
      </section>

      {/* Apply (navy) — English lead capture */}
      <section id="apply" dir="ltr" style={{ backgroundColor: NAVY }} className="text-left text-white">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight">Book your seat in the next cohort</h2>
            <p className="text-white/80">Apply in 60 seconds and an admissions advisor will reach out to confirm your seat and study plan — free, no obligation.</p>
            <ul className="space-y-2 text-sm">
              {["Seats are limited — next cohort starts soon", "Free eligibility review & personalized study plan", "Support guaranteed until you pass"].map((b) => (
                <li key={b} className="inline-flex items-center gap-2 text-white/90"><CheckCircle2 className="size-4 text-[#e8c14d]" /> {b}</li>
              ))}
            </ul>
            <p className="inline-flex items-center gap-2 text-sm text-white/70"><Stethoscope className="size-4" /> For doctors, dentists, pharmacists, nurses & quality professionals</p>
          </div>
          <SimpleLeadForm path={trackPath} courseName={COURSE} webhookUrl="https://aut.jobova.net/webhook/cphq" />
        </div>
      </section>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
        <a href="#apply" className={cn(BTN, ORANGE, "flex-1")}>ابدأ الآن <ChevronLeft className="size-4" /></a>
      </div>

      {/* Floating WhatsApp */}
      <WhatsAppFab phone={WA} message="مرحبًا، أريد الاستفسار عن كورس CPHQ" />
    </div>
  );
}
