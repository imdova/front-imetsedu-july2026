/**
 * Sections of the royal-blue offer design, shared by /lp/mix/cphq2 and /lp/mix/quality-diploma.
 * Each page composes them in its own order and supplies its own copy.
 */
import type { ReactNode } from "react";
import {
  Building2, CalendarDays, CheckCircle2, ChevronLeft, CreditCard, Layers, ListChecks,
  MessageCircle, Phone, Send, ShieldCheck, Stethoscope, type LucideIcon,
} from "lucide-react";

import { BrandImage } from "@/components/shared/brand-image";
import { BRAND } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { CountUp } from "@/features/marketing/components/count-up";
import { LeadFormModal } from "@/features/marketing/components/lead-form-modal";
import { SimpleLeadForm } from "@/features/marketing/components/simple-lead-form";
import { StudentVideoReviews } from "@/features/marketing/components/student-video-reviews";
import { YouTubePlayer } from "@/features/marketing/components/youtube-player";
import { AUTH, PAY_METHODS, STATS, STEPS, STUDENT_VIDEOS } from "@/features/marketing/content/cphq-offer";

/* Palette: royal blue = primary identity · gold = CTA / accent only (matches campaign creative) */
export const BLUE_GRAD =
  "bg-[radial-gradient(ellipse_120%_90%_at_50%_-10%,#1e6ef0_0%,#0b3fa8_42%,#051a4a_100%)]";
export const BLUE_ICON = "bg-[#0b3fa8]/12 text-[#0b3fa8]";
export const BTN = "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition";
export const GOLD_CTA = "bg-[#f4c430] text-[#051a4a] shadow-md hover:bg-[#e0b020]";

/** Where a page's registrations go: passed to every form on it. */
export interface OfferLead {
  /** Tracked route of the page (with the locale prefix when there is one). */
  path: string;
  courseName: string;
  webhookUrl: string;
}

export interface OfferCard {
  icon: LucideIcon;
  title: string;
  body: string;
}

/** The page's headline and lead paragraphs are the children. */
export function OfferHero({ lead, children }: { lead: OfferLead; children: ReactNode }) {
  return (
    <section className={cn("relative overflow-hidden border-b border-white/10 text-white", BLUE_GRAD)}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
      <div className="pointer-events-none absolute -left-20 top-10 size-72 rounded-full bg-[#f4c430]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 size-80 rounded-full bg-sky-400/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16 lg:px-8">
        <div className="space-y-5">
          {children}
          <div className="flex flex-wrap gap-3">
            <LeadFormModal
              {...lead}
              triggerClassName={cn(BTN, GOLD_CTA)}
              triggerLabel={<>احجز الآن <ChevronLeft className="size-4" /></>}
            />
            <a href="#apply" className={cn(BTN, "border-2 border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20")}>تعرّف على التفاصيل</a>
          </div>
        </div>

        {/* video / preview card */}
        <div className="overflow-hidden rounded-2xl border-2 border-[#f4c430]/70 bg-white/5 text-white shadow-2xl ring-1 ring-white/10 backdrop-blur-sm">
          <YouTubePlayer videoId="R9-6cBqzczo" unmuteLabel="اضغط لتشغيل الصوت" />
          <div className="grid grid-cols-3 gap-2 p-4 text-center text-xs">
            {[
              { icon: CalendarDays, v: "10", l: "Weeks" },
              { icon: Layers, v: "7", l: "Domains" },
              { icon: ListChecks, v: "+500", l: "Questions" },
            ].map((s) => (
              <div key={s.l} className="flex flex-col items-center rounded-lg bg-white/10 py-3 ring-1 ring-white/15">
                <s.icon className="mb-1 size-5 text-[#f4c430]" />
                <p className="text-lg font-bold">{s.v}</p>
                <p className="text-white/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OutcomesSection({ title, subtitle, items }: { title: string; subtitle: string; items: OfferCard[] }) {
  return (
    <section className="border-b border-blue-100 bg-gradient-to-b from-blue-50/80 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0a2f7a]">{title}</h2>
          <p className="mt-3 text-slate-600">{subtitle}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((o) => (
            <div key={o.title} className="rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-sm transition hover:border-[#0b3fa8]/30 hover:shadow-md">
              <span className={cn("mx-auto grid size-12 place-items-center rounded-xl", BLUE_ICON)}><o.icon className="size-6" /></span>
              <h3 className="mt-4 font-bold text-[#0a2f7a]">{o.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{o.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">فوائد واقعية مبنية على قيمة الشهادة المعتمدة — دون أي وعود غير مضمونة.</p>
      </div>
    </section>
  );
}

export function AuthoritiesStrip() {
  return (
    <section className={cn("border-b border-white/10 text-white", BLUE_GRAD)}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 py-6 sm:px-6 lg:px-8">
        <span className="text-xs font-medium text-white/70">معتمد ومتوافق مع</span>
        {AUTH.map((a) => <span key={a} className="rounded-md bg-white/10 px-3 py-1 text-sm font-semibold text-white ring-1 ring-white/20">{a}</span>)}
      </div>
    </section>
  );
}

export function FeaturesSection({ subtitle, items, children }: { subtitle: string; items: OfferCard[]; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#0a2f7a]">مميزات الدبلومة كاملة</h2>
        <p className="mt-3 text-slate-600">{subtitle}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f) => (
          <div key={f.title} className="rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-sm transition hover:border-[#0b3fa8]/30 hover:shadow-md sm:text-right">
            <div className={cn("mx-auto grid size-16 place-items-center rounded-2xl sm:mx-0", BLUE_ICON)}><f.icon className="size-8" /></div>
            <h3 className="mt-4 text-lg font-bold text-[#0a2f7a]">{f.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.body}</p>
          </div>
        ))}
      </div>
      {children}
    </section>
  );
}

export function AudienceSection({
  title,
  subtitle,
  items,
  spacing,
  children,
}: {
  title: string;
  subtitle: string;
  items: string[];
  /** Vertical padding classes. */
  spacing: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-blue-100 bg-blue-50/50">
      <div className={cn("mx-auto max-w-4xl px-4 sm:px-6 lg:px-8", spacing)}>
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0a2f7a]">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">{subtitle}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((a) => (
            <div key={a} className="inline-flex items-center gap-2.5 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-[#0a2f7a]">
              <CheckCircle2 className="size-5 shrink-0 text-[#0b3fa8]" /> {a}
            </div>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Comparison table. A value of "❌" in `others` shows a cross, anything else is printed as written. */
export function ComparisonSection({ rows, children }: { rows: { feature: string; others: string }[]; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <BrandImage
            kind="navbar"
            alt={BRAND.fullName}
            className="h-8 w-auto max-w-[110px] object-contain"
            fallback={
              <span className="grid size-8 place-items-center rounded-lg bg-[#0b3fa8] text-white"><Building2 className="size-4" /></span>
            }
          />
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0a2f7a]">لماذا IMETS Medical School؟</h2>
        </div>
        <p className="mt-3 text-slate-600">قبل أن تقرّر، قارن بيننا وبين الكورسات الأونلاين والأكاديميات الأخرى.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <table className="w-full">
          <thead>
            <tr className={cn("text-white", BLUE_GRAD)}>
              <th className="p-4 text-right text-sm font-semibold text-white/70"> </th>
              <th className="w-[26%] bg-white/10 p-4 text-center text-lg font-extrabold text-[#f4c430]">IMETS</th>
              <th className="w-[26%] p-4 text-center text-sm font-semibold text-white/70">الآخرون</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.feature} className={cn("border-t border-slate-100", i % 2 === 1 && "bg-slate-50/50")}>
                <td className="px-4 py-5 text-right text-[15px] font-semibold text-[#0a2f7a]">{r.feature}</td>
                <td className="bg-emerald-50/70 px-4 py-5 text-center">
                  <CheckCircle2 className="mx-auto size-7 text-emerald-600" strokeWidth={2.5} />
                </td>
                <td className="px-4 py-5 text-center">
                  {r.others === "❌"
                    ? <span className="inline-grid size-7 place-items-center rounded-full bg-rose-100 text-lg font-black text-rose-500">✕</span>
                    : <span className="text-[15px] font-bold text-amber-600">{r.others}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {children}
    </section>
  );
}

export function PaymentSection({ lead }: { lead: OfferLead }) {
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b3fa8]">
            <CreditCard className="size-4" /> طرق الدفع المتاحة
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0a2f7a]">الدفع والتقسيط</h2>
          <p className="mt-3 text-slate-600">ادفع بالطريقة الأنسب لك — مع خيار التقسيط بدون فوائد.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {PAY_METHODS.map((m) => (
              <div key={m.title} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", BLUE_ICON)}><m.icon className="size-5" /></span>
                <div>
                  <h3 className="font-bold text-[#0a2f7a]">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{m.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={cn("flex flex-col justify-center rounded-2xl p-6 text-white shadow-xl ring-1 ring-white/10", BLUE_GRAD)}>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f4c430] px-3 py-1 text-xs font-bold text-[#051a4a]">
              <CalendarDays className="size-3.5" /> الأكثر مرونة
            </span>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight">تقسيط بدون فوائد</h3>
            <p className="mt-2 text-white/80">قسّم رسوم الكورس على ٣ دفعات شهرية متساوية — بدون أي فوائد أو رسوم إضافية.</p>
            <ul className="mt-4 space-y-2 text-sm">
              {["٣ أقساط شهرية متساوية", "بدون فوائد أو رسوم خفية", "تبدأ الدراسة فور دفع القسط الأول"].map((b) => (
                <li key={b} className="inline-flex items-center gap-2 text-white/90"><CheckCircle2 className="size-4 text-[#f4c430]" /> {b}</li>
              ))}
            </ul>
            <LeadFormModal
              {...lead}
              triggerClassName={cn(BTN, GOLD_CTA, "mt-5 w-fit")}
              triggerLabel={<>اطلب خطة التقسيط <ChevronLeft className="size-4" /></>}
            />
          </div>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
          <ShieldCheck className="size-4 text-emerald-600" /> جميع المدفوعات آمنة ومشفّرة.
        </p>
      </div>
    </section>
  );
}

export function AboutImetsSection() {
  return (
    <section dir="rtl" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-5">
          <BrandImage
            kind="navbar"
            alt={BRAND.fullName}
            className="h-12 w-auto max-w-[200px] object-contain"
            fallback={
              <span className="inline-flex items-center gap-2 text-xl font-extrabold text-[#0a2f7a]">
                <span className="grid size-10 place-items-center rounded-xl bg-[#0b3fa8] text-white"><Building2 className="size-5" /></span>
                {BRAND.fullName}
              </span>
            }
          />
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0a2f7a]">عن IMETS Medical School</h2>
          <p className="text-xl font-bold leading-relaxed text-[#0a2f7a]">
            أكثر من 15 سنة من الخبرة في تدريب العاملين بالقطاع الصحي.
          </p>
          <p className="leading-relaxed text-slate-600">
            معهد متخصص في تعليم الرعاية الصحية — درّبنا أكثر من ٣٬٢٠٠ ممارس صحي على شهادات معتمدة دوليًا، بمحاضرين خبراء ومناهج مبنية على الامتحان، ودعم بالعربية والإنجليزية.
          </p>
          <a href="#apply" className={cn(BTN, GOLD_CTA)}>انضم إلى الدفعة القادمة <ChevronLeft className="size-4" /></a>
        </div>
        <div className={cn("overflow-hidden rounded-2xl shadow-xl ring-1 ring-white/10", BLUE_GRAD)}>
          <YouTubePlayer videoId="SSlmmUH2Ado" autoPlay={false} />
        </div>
      </div>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className={cn("text-white", BLUE_GRAD)}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        {STATS.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-[#f4cf5a]"><s.icon className="size-6" /></span>
            <div>
              <p className="text-2xl font-extrabold tracking-tight tabular-nums"><CountUp value={s.value} /></p>
              <p className="text-sm text-white/70">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StepsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-[#0a2f7a]">خطوات الالتحاق</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="grid size-10 place-items-center rounded-full bg-[#0b3fa8] text-base font-bold text-white">{i + 1}</span>
            <h3 className="mt-3 font-bold text-[#0a2f7a]">{s.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StudentVideosSection() {
  return (
    <div className="border-y border-slate-200 bg-slate-50">
      <StudentVideoReviews videos={STUDENT_VIDEOS} />
    </div>
  );
}

export function FaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight text-[#0a2f7a]">إجابات مريحة لكل ما تسأل</h2>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-xl border border-slate-200 bg-white px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0a2f7a]">
              {f.q}
              <ChevronLeft className="size-4 shrink-0 text-slate-400 transition-transform group-open:-rotate-90" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Urgency note and contact buttons, right above the form. */
export function ContactStrip({ phone }: { phone: string }) {
  return (
    <section dir="rtl" className="bg-white">
      <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600 ring-1 ring-rose-200">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-2 animate-ping rounded-full bg-rose-500/60" />
            <span className="relative inline-flex size-2 rounded-full bg-rose-500" />
          </span>
          المقاعد محدودة لهذه الدفعة — سجّل قبل انتهاء الأماكن
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center shadow-sm">
          <p className="font-bold text-[#0a2f7a]">هل لديك أي سؤال قبل التسجيل؟</p>
          <p className="mt-1 text-sm text-slate-500">تواصل معنا مباشرة وسنجيبك فورًا.</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-105">
              <MessageCircle className="size-4" /> واتساب
            </a>
            <a href={`tel:+${phone}`} className="inline-flex items-center gap-2 rounded-full bg-[#0b3fa8] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0a327f]">
              <Phone className="size-4" /> اتصال
            </a>
            <a href="https://m.me/imetsedu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#0084FF] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-105">
              <Send className="size-4" /> ماسنجر
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** English lead capture, the `#apply` target of every button on the page. */
export function ApplySection({ lead }: { lead: OfferLead }) {
  return (
    <section id="apply" dir="ltr" className={cn("text-left text-white", BLUE_GRAD)}>
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold tracking-tight">Book your seat in the next cohort</h2>
          <p className="text-white/80">Apply in 60 seconds and an admissions advisor will reach out to confirm your seat and study plan — free, no obligation.</p>
          <ul className="space-y-2 text-sm">
            {["Seats are limited — next cohort starts soon", "Free eligibility review & personalized study plan", "Support guaranteed until you pass"].map((b) => (
              <li key={b} className="inline-flex items-center gap-2 text-white/90"><CheckCircle2 className="size-4 text-[#f4cf5a]" /> {b}</li>
            ))}
          </ul>
          <p className="inline-flex items-center gap-2 text-sm text-white/70"><Stethoscope className="size-4" /> For doctors, dentists, pharmacists, nurses & quality professionals</p>
        </div>
        <SimpleLeadForm {...lead} />
      </div>
    </section>
  );
}
