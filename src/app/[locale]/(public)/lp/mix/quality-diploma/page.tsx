import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Award, BadgeCheck, Briefcase, Building2, CheckCircle2, ChevronLeft, GraduationCap, Layers,
  MessageCircle, Phone, PlayCircle, TrendingUp, Users,
} from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import {
  AboutImetsSection, ApplySection, AudienceSection, AuthoritiesStrip, BLUE_GRAD, BLUE_ICON, BTN, ComparisonSection,
  ContactStrip, FaqSection, FeaturesSection, GOLD_CTA, OfferHero, OutcomesSection, PaymentSection, StatsBand,
  StepsSection, StudentVideosSection,
} from "@/features/marketing/components/offer/blue-offer";
import { DiscountCountdown } from "@/features/marketing/components/discount-countdown";
import { LeadFormModal } from "@/features/marketing/components/lead-form-modal";
import { MasterCurriculumAccordion } from "@/features/marketing/components/master-curriculum-accordion";
import { WhatsAppFab } from "@/features/marketing/components/whatsapp-fab";
import { CPHQ_FAQS } from "@/features/marketing/content/cphq-offer";
import { dal } from "@/lib/dal";
import { resolveSeoMetadata } from "@/lib/public-seo";
import { cn } from "@/lib/utils";

const PATH = "/lp/mix/quality-diploma";

const COURSE = "Healthcare Quality Diploma (AIHCM)";

const WEBHOOK = "https://aut.jobova.net/webhook/cphq";

const FEATURES = [
  { icon: PlayCircle, title: "🎥 محاضرات عملية مع خبراء الجودة", body: "تتعلّم من متخصصين معتمدين بأمثلة واقعية من داخل المستشفيات — بثّ مباشر أسبوعي وتسجيلات متاحة ١٢ شهرًا." },
  { icon: GraduationCap, title: "👨‍🏫 متابعة حتى التخرّج", body: "مدرّب يتابع تقدّمك خطوة بخطوة ويجيب أسئلتك حتى تُنهي الدبلوم بثقة — لا تُترك وحدك." },
  { icon: CheckCircle2, title: "📋 مشاريع تحاكي بيئة العمل الحقيقية", body: "تطبّق ما تتعلّمه على حالات عملية شبيهة بما ستواجهه فعليًا في وظائف الجودة الصحية." },
  { icon: MessageCircle, title: "🗣️ شرح بالعربية والإنجليزية", body: "كل مفهوم يُشرح باللغة التي تفهمها بوضوح — ومصطلحات مهنية جاهزة لبيئة العمل." },
  { icon: Users, title: "🤝 مجتمع ودعم على واتساب", body: "مجموعة داعمة للأسئلة والمتابعة اليومية مع الزملاء والمدرّب طوال البرنامج." },
  { icon: Award, title: "🏅 شهادة معتمدة من AIHCM", body: "دبلوم مهني تُعزّز سيرتك الذاتية — باعتماد المعهد الأمريكي للرعاية الصحية وإدارة المستشفيات." },
];

// Realistic, supportable outcomes — deliberately no unguaranteed promises
// (e.g. "you'll travel" / "your salary will rise").
const OUTCOMES = [
  { icon: Building2, title: "فرص أفضل في المستشفيات", body: "مؤهل مطلوب في المستشفيات والمنشآت الساعية لاعتماد الجودة." },
  { icon: GraduationCap, title: "تعزيز فرص الترقية", body: "خطوة معتمدة نحو أدوار قيادة الجودة وسلامة المرضى." },
  { icon: BadgeCheck, title: "شهادة معتمدة تُقوّي سيرتك", body: "دبلوم مهني باعتماد المعهد الأمريكي AIHCM — يعزّز حضورك المهني في الجودة الصحية." },
  { icon: Award, title: "ميزة تنافسية", body: "تميّزك عند التقديم على وظائف الجودة والاعتماد." },
];

// "Is this diploma for you?" — audience fit (placed right after the hero).
const AUDIENCE = ["أطباء", "صيادلة", "تمريض", "أطباء أسنان", "أخصائيو الجودة", "خريجو العلوم الصحية", "حديثو التخرّج", "إداريو المستشفيات"];

// Point 9 — what the student gets immediately after signing up (reassurance before the form).
const POST_SIGNUP = [
  "الدخول الفوري إلى المنصة",
  "المحاضرات المباشرة والمسجّلة",
  "مجموعة الواتساب للدعم والمتابعة",
  "الشهادة المعتمدة عند الإتمام",
  "المشاريع التطبيقية العملية",
  "المتابعة المستمرة حتى التخرّج",
];

// Why IMETS vs. other academies / online courses.
const COMPARE = [
  { feature: "دعم وتوجيه مهني للتقديم على الوظائف (Career Support)", others: "❌" },
  { feature: "حضور أونلاين لايف عن طريق ZOOM", others: "أحيانًا" },
  { feature: "متابعة مستمرة حتى التخرّج", others: "❌" },
  { feature: "محاضرون معتمدون من خبراء الجودة", others: "أحيانًا" },
  { feature: "تسجيلات متاحة ١٢ شهرًا", others: "❌" },
  { feature: "مشاريع عملية تحاكي بيئة العمل", others: "❌" },
  { feature: "مجتمع خريجين وتواصل مستمر", others: "❌" },
];

// Point 2 — "Why healthcare quality?" (sell the field before the provider).
const WHY_FIELD = [
  { icon: TrendingUp, title: "من أكثر التخصصات طلبًا", body: "الطلب على متخصصي الجودة في تزايد مع توسّع الاعتماد ومعايير سلامة المرضى." },
  { icon: Building2, title: "مطلوب في المستشفيات الخاصة والحكومية", body: "كل منشأة تسعى للاعتماد تحتاج كوادر جودة مؤهّلة — فرصك ليست محصورة في جهة واحدة." },
  { icon: Layers, title: "يفتح أمامك مجالات وأدوارًا جديدة", body: "من التمريض أو الصيدلة أو الإدارة إلى أدوار الجودة والاعتماد وتحسين العمليات." },
  { icon: Briefcase, title: "يعزّز فرص الترقّي المهني", body: "مؤهّل معتمد يميّزك أمام مديرك وعند التقديم على الأدوار القيادية في الجودة." },
];

// Point 4 — pain points from the ad, mirrored on the page → then "the solution".
const PAINS = [
  "شغّال في مستشفى وعايز تطوّر مسارك المهني؟",
  "عايز تتحوّل لمجال الجودة الصحية بخطوة واضحة؟",
  "مش عارف تبدأ منين ولا إيه أول خطوة؟",
  "محتاج شهادة قوية معتمدة تفرق في سيرتك الذاتية؟",
  "بتقدّم على وظائف والردود قليلة أو مفيش؟",
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  await params;
  const admin = await resolveSeoMetadata(PATH).catch(() => ({} as Metadata));
  return {
    ...admin,
    title: "الدبلوم المهني في الجودة الصحية باعتماد AIHCM | IMETS",
    description: "دبلوم مهني في الجودة الصحية معتمد من المعهد الأمريكي للرعاية الصحية وإدارة المستشفيات (AIHCM) — محاضرات مباشرة، بنك أسئلة، ودعم مستمر حتى الاحتراف. احجز مقعدك.",
  };
}

export default async function QualityDiplomaMixPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const trackPath = locale === "ar" ? "/ar/lp/mix/quality-diploma" : PATH;
  // Connected WhatsApp number — editable from Admin → Marketing → Landing; falls back to the default.
  const WA = (await dal.landing.fetchLandingWhatsapp(trackPath)) || "201115782721";

  const courseLd = {
    "@context": "https://schema.org", "@type": "Course", name: "Professional Diploma in Healthcare Quality (AIHCM)",
    description: "Professional Diploma in Healthcare Quality accredited by the American Institute for Healthcare & Hospital Management (AIHCM) — live lectures, question bank and continuous support.",
    provider: { "@type": "Organization", name: "IMETS", sameAs: process.env.NEXT_PUBLIC_SITE_URL || "https://imetsedu.com" },
  };
  const lead = { path: trackPath, courseName: COURSE, webhookUrl: WEBHOOK };
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: CPHQ_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div dir="rtl" className="bg-white pb-24 text-slate-800 lg:pb-0">
      <JsonLd data={[courseLd, faqLd]} />

      <OfferHero lead={lead}>
        <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.4rem] lg:leading-tight">
          جهّز نفسك لـ <span className="text-[#f4c430]">وظائف الجودة الصحية</span> في المستشفيات وابدأ مسارك بثقة
        </h1>
        <p className="text-lg font-bold leading-relaxed text-white sm:text-xl">
          الدبلوم المهني في الجودة الصحية من IMETS — باعتماد المعهد الأمريكي للرعاية الصحية وإدارة المستشفيات (AIHCM).
        </p>
        <p className="max-w-xl leading-relaxed text-white/75">
          برنامج تدريبي عملي يؤهّلك للعمل في الجودة الصحية والاعتماد وسلامة المرضى — بمحاضرين خبراء ومشاريع تطبيقية ودعم مستمر حتى التخرّج.
        </p>
      </OfferHero>

      <AudienceSection
        title="هل الدبلوم ده مناسب ليك؟"
        subtitle="لو أنت من أيٍّ من هؤلاء، فالدبلوم مصمَّم لك."
        items={AUDIENCE}
        spacing="py-14"
      >
        <div className="mt-8 text-center">
          <a href="#apply" className={cn(BTN, GOLD_CTA)}>ينطبق عليّ — احجز مكاني <ChevronLeft className="size-4" /></a>
        </div>
      </AudienceSection>

      {/* Limited-time discount — kept right under the hero so the offer is seen early */}
      <DiscountCountdown className="bg-gradient-to-b from-white to-blue-50/60 py-8 sm:py-10" lang="en" showPrice={false} ctaHref="#apply" />

      {/* Pain → solution — mirror the ad's problem, then present the fix */}
      <section className="border-y border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0a2f7a]">هل ده بينطبق عليك؟</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">لو جاوبت بنعم على أيٍّ منها، فأنت في المكان الصحيح.</p>
          <div className="mx-auto mt-8 grid max-w-2xl gap-3">
            {PAINS.map((p) => (
              <div key={p} className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-3 text-[15px] font-semibold text-[#0a2f7a]">
                <CheckCircle2 className="size-5 shrink-0 text-[#0b3fa8]" /> {p}
              </div>
            ))}
          </div>
          <div className={cn("mx-auto mt-8 max-w-2xl rounded-2xl p-6 text-center text-white shadow-lg", BLUE_GRAD)}>
            <p className="text-sm font-semibold text-[#f4c430]">الحل</p>
            <p className="mt-1 text-xl font-extrabold sm:text-2xl">الدبلوم المهني في الجودة الصحية من IMETS</p>
            <p className="mt-2 text-white/80">خطوة واضحة تبدأ بها مسارك في الجودة الصحية — بمنهج عملي ودعم حتى التخرّج.</p>
            <div className="mt-5 flex justify-center">
              <LeadFormModal
                {...lead}
                triggerClassName={cn(BTN, GOLD_CTA)}
                triggerLabel={<>ابدأ الآن <ChevronLeft className="size-4" /></>}
              />
            </div>
          </div>
        </div>
      </section>

      <OutcomesSection
        title="ماذا ستحصل بعد الدبلوم؟"
        subtitle="البرنامج وسيلة — والنتيجة هي ما يهمّك. إليك ما يفتحه لك الدبلوم المهني فعليًا."
        items={OUTCOMES}
      />

      <AuthoritiesStrip />

      <FeaturesSection subtitle="كل ما تحتاجه لتحترف الجودة الصحية وتجهّز نفسك لسوق العمل — في برنامج واحد." items={FEATURES}>
        <div className="mt-10 text-center">
          <a href="#apply" className={cn(BTN, GOLD_CTA)}>احجز مكانك في الدبلوم <ChevronLeft className="size-4" /></a>
        </div>
      </FeaturesSection>

      {/* Why healthcare quality — sell the field before the provider */}
      <section className="border-y border-blue-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0a2f7a]">لماذا الجودة الصحية؟</h2>
            <p className="mt-3 text-slate-600">قبل أن تختار المعهد، اعرف لماذا يستحق هذا المجال استثمار وقتك.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_FIELD.map((w) => (
              <div key={w.title} className="rounded-2xl border border-blue-100 bg-blue-50/40 p-6 text-center shadow-sm transition hover:border-[#0b3fa8]/30 hover:shadow-md">
                <span className={cn("mx-auto grid size-12 place-items-center rounded-xl", BLUE_ICON)}><w.icon className="size-6" /></span>
                <h3 className="mt-4 font-bold text-[#0a2f7a]">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#apply" className={cn(BTN, GOLD_CTA)}>ابدأ مسارك في الجودة الصحية <ChevronLeft className="size-4" /></a>
          </div>
        </div>
      </section>

      <ComparisonSection rows={COMPARE}>
        <div className="mt-8 text-center">
          <a href="#apply" className={cn(BTN, GOLD_CTA)}>سجّل الآن في IMETS <ChevronLeft className="size-4" /></a>
        </div>
      </ComparisonSection>

      <PaymentSection lead={lead} />

      <AboutImetsSection />

      <StatsBand />

      <MasterCurriculumAccordion />

      <StepsSection />

      <StudentVideosSection />

      <FaqSection faqs={CPHQ_FAQS} />

      {/* What you get after signing up — reassurance right before the form */}
      <section dir="rtl" className="bg-white">
        <div className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0a2f7a]">ماذا ستحصل فور تسجيلك؟</h2>
          <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {POST_SIGNUP.map((item) => (
              <div key={item} className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-3 text-sm font-semibold text-[#0a2f7a]">
                <CheckCircle2 className="size-5 shrink-0 text-[#0b3fa8]" /> {item}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-lg font-extrabold text-[#0a2f7a]">
            احجز مكانك الآن لتكون من <span className="text-[#0b3fa8]">دفعة يوليو</span> — المقاعد محدودة.
          </p>
        </div>
      </section>

      <ContactStrip phone={WA} />

      <ApplySection lead={lead} />

      {/* Sticky mobile bar — call · whatsapp · book */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-slate-200 bg-white/95 p-2.5 backdrop-blur lg:hidden">
        <a href={`tel:+${WA}`} title="اتصال" className="grid size-11 shrink-0 place-items-center rounded-xl border border-blue-200 text-[#0b3fa8]">
          <Phone className="size-5" />
        </a>
        <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" title="واتساب" className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white">
          <MessageCircle className="size-5" />
        </a>
        <LeadFormModal
          {...lead}
          triggerClassName={cn(BTN, GOLD_CTA, "flex-1")}
          triggerLabel={<>احجز الآن <ChevronLeft className="size-4" /></>}
        />
      </div>

      {/* Floating WhatsApp */}
      <WhatsAppFab phone={WA} message="مرحبًا، أريد الاستفسار عن كورس CPHQ" />
    </div>
  );
}
