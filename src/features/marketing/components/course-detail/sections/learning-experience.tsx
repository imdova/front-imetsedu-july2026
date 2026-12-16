import {
  Award,
  ClipboardCheck,
  Compass,
  FileCheck2,
  MessageSquare,
  PencilLine,
  Rocket,
  Users,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* Learning Experience — enrollment timeline + delivery benefits       */
/* ------------------------------------------------------------------ */
export function CourseLearningExperience({ locale }: { locale: string }) {
  const steps = [
    { icon: Rocket, label: tr(locale, "Enroll", "التسجيل") },
    { icon: Compass, label: tr(locale, "Orientation", "جلسة تعريفية") },
    { icon: Video, label: tr(locale, "Live Classes", "جلسات مباشرة") },
    { icon: PencilLine, label: tr(locale, "Assignments", "واجبات") },
    {
      icon: ClipboardCheck,
      label: tr(locale, "Practice Exams", "اختبارات تدريبية"),
    },
    {
      icon: MessageSquare,
      label: tr(locale, "Instructor Feedback", "ملاحظات المدرّب"),
    },
    {
      icon: FileCheck2,
      label: tr(locale, "Final Assessment", "التقييم النهائي"),
    },
    {
      icon: Award,
      label: tr(locale, "Receive Your Diploma", "احصل على دبلومتك"),
    },
  ];
  const doneLabel = tr(locale, "Graduate", "تخرّج");

  const benefits: { icon: typeof Video; title: string; body: string }[] = [
    {
      icon: Video,
      title: tr(locale, "Live Interactive Classes", "جلسات مباشرة تفاعلية"),
      body: tr(
        locale,
        "Ask questions in the moment with healthcare experts — not a pre-recorded monologue.",
        "تسأل مباشرةً خبراء الرعاية الصحية — وليس تسجيلًا صامتًا.",
      ),
    },
    {
      icon: ClipboardCheck,
      title: tr(locale, "Practice Exams", "اختبارات تدريبية"),
      body: tr(
        locale,
        "Build confidence with realistic practice before your final assessment.",
        "تبني ثقتك باختبارات واقعية قبل التقييم النهائي.",
      ),
    },
    {
      icon: MessageSquare,
      title: tr(locale, "Arabic Support", "دعم باللغة العربية"),
      body: tr(
        locale,
        "Get help in your language on WhatsApp from real people.",
        "احصل على مساعدة بلغتك عبر واتساب من أشخاص حقيقيين.",
      ),
    },
    {
      icon: Award,
      title: tr(locale, "International Curriculum", "منهج دولي"),
      body: tr(
        locale,
        "Learn frameworks hospitals use worldwide — the language employers speak.",
        "أطر عالمية تستخدمها المستشفيات — نفس لغة أصحاب العمل.",
      ),
    },
    {
      icon: Compass,
      title: tr(locale, "Career Guidance", "توجيه مهني"),
      body: tr(
        locale,
        "Finish knowing which roles to target and how to present what you learned.",
        "تنهي وأنت تعرف أدوارك التالية وكيف تعرض ما تعلّمته.",
      ),
    },
    {
      icon: Users,
      title: tr(locale, "Ongoing Mentorship", "إرشاد مستمر"),
      body: tr(
        locale,
        "Instructors and support stay with you through the program — not only at enrollment.",
        "المدرّبون والدعم معك طوال البرنامج — وليس عند التسجيل فقط.",
      ),
    },
  ];

  return (
    <section id="journey" className="scroll-mt-32">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          {tr(locale, "Learning Experience", "تجربة التعلّم")}
        </p>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          {tr(
            locale,
            "From day one to your diploma — one clear path.",
            "من اليوم الأول حتى دبلومتك — مسار واضح واحد.",
          )}
        </p>
      </div>

      {/* Centered horizontal timeline — not another card grid */}
      <div className="relative mx-auto mt-12 max-w-5xl">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[4%] top-5 h-0.5 rounded-full bg-gradient-to-r from-primary/20 via-primary/55 to-amber-400/60 sm:top-[1.375rem]"
        />
        <ol className="grid grid-cols-4 gap-y-10 gap-x-1 sm:grid-cols-8 sm:gap-2">
          {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={s.label} className="relative z-10 flex min-w-0 flex-col items-center text-center">
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full shadow-md ring-[5px] ring-background sm:size-11",
                    last
                      ? "bg-gradient-to-br from-amber-400 to-amber-600 text-white"
                      : "bg-gradient-to-br from-primary to-brand-navy text-primary-foreground",
                  )}
                >
                  <s.icon className="size-3.5 sm:size-5" strokeWidth={2} />
                </span>
                <span
                  className={cn(
                    "mt-2.5 font-heading text-[10px] font-bold tabular-nums sm:text-sm",
                    last ? "text-amber-600 dark:text-amber-400" : "text-primary",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold leading-snug text-foreground sm:text-xs">
                  {s.label}
                </span>
                {last && (
                  <span className="mt-1.5 hidden rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 sm:inline-block dark:bg-amber-950/50 dark:text-amber-300">
                    {doneLabel}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Compact icon row — deliberately not full cards */}
      <ul className="mx-auto mt-14 grid max-w-4xl gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((it) => (
          <li key={it.title} className="flex gap-3 text-start">
            <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
              <it.icon className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{it.title}</p>
              <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{it.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
