import {
  ArrowRight, Award, Briefcase, Check, GraduationCap, HelpCircle, Plus, TrendingUp, User, Users,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { SmartImage } from "@/components/shared/smart-image";
import { tr } from "../lib/text";

/* The blocks of the public recorded-course page. */

export const CARD = "rounded-2xl border border-border/70 bg-card shadow-sm";
export const GOLD_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-amber-300 to-amber-400 font-bold text-slate-900 shadow-sm transition hover:from-amber-200 hover:to-amber-300";

/** A heading with the gold bar beside it. */
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 flex items-center gap-3 font-heading text-xl font-bold">
      <span aria-hidden className="h-6 w-1.5 rounded-full bg-amber-400" />
      {children}
    </h2>
  );
}

function CardTitle({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 font-heading text-lg font-bold">
      <Icon className="size-6 shrink-0 text-primary" /> {children}
    </h2>
  );
}

export function GlanceCard({ title, rows }: { title: string; rows: { icon: LucideIcon; label: string; value: string }[] }) {
  return (
    <section className={cn(CARD, "p-5")}>
      <CardTitle icon={GraduationCap}>{title}</CardTitle>
      <dl className="mt-3 divide-y divide-border/70 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center gap-3 py-2.5">
            <row.icon className="size-4 shrink-0 text-primary" />
            <dt className="w-24 shrink-0 font-semibold">{row.label}</dt>
            <dd className="min-w-0 text-muted-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function InstructorCard({ locale, name, role, bio, image }: { locale: string; name: string; role: string; bio: string; image: string }) {
  return (
    <section id="instructor" className={cn(CARD, "scroll-mt-32 p-5")}>
      <CardTitle icon={User}>{tr(locale, "Instructor", "المحاضر")}</CardTitle>
      <div className="mt-4 flex items-center gap-4">
        <div className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-full bg-muted">
          {image
            ? <SmartImage src={image} alt={name} fill sizes="80px" className="object-cover" />
            : <User className="size-8 text-muted-foreground" />}
        </div>
        <div className="min-w-0">
          <p className="font-heading font-bold text-primary">{name}</p>
          {role && <p className="text-sm text-muted-foreground">{role}</p>}
        </div>
      </div>
      {bio && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{bio}</p>}
    </section>
  );
}

export function CertificateCard({ locale, course, issuer }: { locale: string; course: string; issuer: string }) {
  return (
    <section className={cn(CARD, "p-5")}>
      <CardTitle icon={Award}>{tr(locale, "Certificate", "الشهادة")}</CardTitle>
      <div className="mt-4 flex items-center gap-4">
        {/* A drawing of a certificate, not a real one. */}
        <div aria-hidden className="relative flex aspect-[4/3] w-32 shrink-0 flex-col items-center justify-center gap-1 rounded-md border-4 border-[#0b1f5e] bg-[#fdfaf1] p-2 text-center text-[#0b1f5e]">
          <span className="text-[9px] font-extrabold tracking-wide">IMETS</span>
          <span className="text-[7px] font-bold leading-tight">{tr(locale, "Certificate of Completion", "شهادة إتمام")}</span>
          <span className="line-clamp-2 text-[6px] leading-tight text-slate-500">{course}</span>
          <Award className="absolute -bottom-1 -end-1 size-7 rounded-full bg-amber-300 p-1 text-[#0b1f5e]" />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {tr(
            locale,
            `Receive a certificate of completion from ${issuer} when you finish the course.`,
            `تحصل على شهادة إتمام من ${issuer} عند إنهاء الدورة.`,
          )}
        </p>
      </div>
    </section>
  );
}

function HighlightPanel({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-primary/5 p-4 text-center">
      <Icon className="size-10 text-primary" />
      <p className="text-sm font-semibold text-primary">{children}</p>
    </div>
  );
}

export function AudienceCard({ locale, audience, requirements, className }: { locale: string; audience: string[]; requirements: string[]; className?: string }) {
  return (
    <section className={cn(CARD, "p-5", className)}>
      <CardTitle icon={Users}>{tr(locale, "Who can attend this course?", "لمن هذه الدورة؟")}</CardTitle>
      <p className="mt-2 text-sm font-medium">
        {tr(
          locale,
          "Designed for people who want to build or strengthen their skills and open new career opportunities.",
          "مصممة لمن يريد بناء مهاراته أو تطويرها وفتح فرص مهنية جديدة.",
        )}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
        <div className="space-y-2">
          {audience.map((item) => (
            <p key={item} className="flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2 text-sm">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white"><Check className="size-3" /></span>
              {item}
            </p>
          ))}
          {requirements.length > 0 && (
            <div className="pt-1 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">{tr(locale, "Requirements", "المتطلبات")}</p>
              {requirements.map((item) => <p key={item}>{item}</p>)}
            </div>
          )}
        </div>
        <HighlightPanel icon={Users}>
          {tr(locale, "Ideal for anyone who wants to grow, lead and make an impact.", "مناسبة لكل من يريد أن يتقدم ويقود ويصنع فرقًا.")}
        </HighlightPanel>
      </div>
    </section>
  );
}

export function CareerCard({ locale, paths, className }: { locale: string; paths: string[]; className?: string }) {
  return (
    <section className={cn(CARD, "p-5", className)}>
      <CardTitle icon={Briefcase}>{tr(locale, "Career paths after this course", "المسارات المهنية بعد الدورة")}</CardTitle>
      <p className="mt-2 text-sm text-muted-foreground">
        {tr(locale, "Roles this course can help you work towards.", "وظائف تساعدك هذه الدورة على التقدم نحوها.")}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
        <ul className="space-y-2">
          {paths.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2 text-sm">
              <ArrowRight className="size-4 shrink-0 text-primary rtl:rotate-180" /> {item}
            </li>
          ))}
        </ul>
        <HighlightPanel icon={TrendingUp}>{tr(locale, "Build your career", "ابنِ مسارك المهني")}</HighlightPanel>
      </div>
    </section>
  );
}

export function FaqGrid({ title, faqs }: { title: string; faqs: { question: string; answer: string }[] }) {
  return (
    <section id="faqs" className={cn(CARD, "scroll-mt-32 p-5")}>
      <CardTitle icon={HelpCircle}>{title}</CardTitle>
      <div className="mt-4 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {faqs.map((f, i) => (
          <details key={i}className="group rounded-xl border border-border/70 bg-background px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              {f.question}
              <Plus className="size-4 shrink-0 transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ locale, course }: { locale: string; course: string }) {
  return (
    <section className="border-t-4 border-amber-400 bg-gradient-to-r from-[#071747] via-[#0b1f5e] to-[#123a8f] text-white rtl:bg-gradient-to-l">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
        <GraduationCap className="size-14 shrink-0" />
        <div className="flex-1">
          <h2 className="font-heading text-2xl font-bold">{tr(locale, "Ready to advance your career?", "جاهز للخطوة التالية في مسارك؟")}</h2>
          <p className="mt-1 text-sm text-white/80">
            {tr(locale, `Join ${course} today and take the next step.`, `انضم إلى ${course} اليوم وابدأ خطوتك التالية.`)}
          </p>
        </div>
        <a href="#enroll" className={cn(GOLD_BUTTON, "px-10 py-3 text-base")}>
          {tr(locale, "Enroll now", "اشترك الآن")} <ArrowRight className="size-4 rtl:rotate-180" />
        </a>
      </div>
    </section>
  );
}
