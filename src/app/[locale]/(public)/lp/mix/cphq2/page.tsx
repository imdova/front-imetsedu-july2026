import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Award, BadgeCheck, Building2, ChevronLeft, GraduationCap,
} from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import {
  AboutImetsSection, ApplySection, AudienceSection, AuthoritiesStrip, BTN, ComparisonSection, ContactStrip,
  FaqSection, FeaturesSection, GOLD_CTA, OfferHero, OutcomesSection, PaymentSection, StatsBand, StepsSection,
  StudentVideosSection,
} from "@/features/marketing/components/offer/blue-offer";
import { DiscountCountdown } from "@/features/marketing/components/discount-countdown";
import { LeadFormModal } from "@/features/marketing/components/lead-form-modal";
import { MasterCurriculumAccordion } from "@/features/marketing/components/master-curriculum-accordion";
import { WhatsAppFab } from "@/features/marketing/components/whatsapp-fab";
import { CPHQ_FAQS, CPHQ_FEATURES } from "@/features/marketing/content/cphq-offer";
import { dal } from "@/lib/dal";
import { resolveSeoMetadata } from "@/lib/public-seo";
import { cn } from "@/lib/utils";

const PATH = "/lp/mix/cphq2";

const COURSE = "CPHQ Course";

const WEBHOOK = "https://aut.jobova.net/webhook/cphq";

// Realistic, supportable outcomes — deliberately no unguaranteed promises
// (e.g. "you'll travel" / "your salary will rise").
const OUTCOMES = [
  { icon: Building2, title: "فرص أفضل في المستشفيات", body: "مؤهل مطلوب في المستشفيات والمنشآت الساعية لاعتماد الجودة." },
  { icon: GraduationCap, title: "تعزيز فرص الترقية", body: "خطوة معتمدة نحو أدوار قيادة الجودة وسلامة المرضى." },
  { icon: BadgeCheck, title: "شهادة معترف بها دوليًا", body: "CPHQ من NAHQ الأمريكية — معيار عالمي في جودة الرعاية الصحية." },
  { icon: Award, title: "ميزة تنافسية", body: "تميّزك عند التقديم على وظائف الجودة والاعتماد." },
];

// "Is this for you?" — objection handling.
const AUDIENCE = ["طبيب", "صيدلي", "تمريض", "طبيب أسنان", "مدير / أخصائي جودة", "مكافحة عدوى", "إداري مستشفيات", "خريج يستهدف الجودة"];

// Why IMETS vs. other academies / online courses.
const COMPARE = [
  { feature: "حضور أونلاين لايف عن طريق ZOOM", others: "أحيانًا" },
  { feature: "متابعة مستمرة حتى الامتحان", others: "❌" },
  { feature: "محاضرون معتمدون", others: "أحيانًا" },
  { feature: "تسجيلات متاحة ١٢ شهرًا", others: "❌" },
  { feature: "بنك أسئلة شامل ومحدّث", others: "أحيانًا" },
  { feature: "مشاريع عملية وتطبيقية", others: "❌" },
  { feature: "مجتمع خريجين وتواصل مستمر", others: "❌" },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  await params;
  const admin = await resolveSeoMetadata(PATH).catch(() => ({} as Metadata));
  return {
    ...admin,
    title: "كورس تحضير امتحان CPHQ — اجتزه من أول مرة | IMETS",
    description: "كورس CPHQ تحضيري مباشر على Zoom لمدة ١٠ أسابيع: الدومينز السبعة، +٥٠٠ سؤال محاكاة، وامتحان تجريبي شامل. احجز مقعدك.",
  };
}

export default async function Cphq2MixPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const trackPath = locale === "ar" ? "/ar/lp/mix/cphq2" : PATH;
  // Connected WhatsApp number — editable from Admin → Marketing → Landing; falls back to the default.
  const WA = (await dal.landing.fetchLandingWhatsapp(trackPath)) || "201115782721";

  const courseLd = {
    "@context": "https://schema.org", "@type": "Course", name: "CPHQ Preparation Course",
    description: "CPHQ exam preparation — 10-week live program covering the seven domains, 500+ practice questions and a full mock exam.",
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
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
          إزاي تدخل مجال الجودة وتبقي <span className="text-[#f4c430]">أخصائي جودة صحية معتمد دوليا</span>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-white/80">
          برنامج تدريبي شامل يؤهّلك لاجتياز امتحان CPHQ — الذي تمنح شهادته NAHQ الأمريكية — من أول مرة، مع محاضرين معتمدين ودعم مستمر حتى الامتحان.
        </p>
      </OfferHero>

      <OutcomesSection
        title="ماذا ستحصل بعد اجتياز CPHQ؟"
        subtitle="الكورس وسيلة — والنتيجة هي ما يهمّك. إليك ما تفتحه لك شهادة CPHQ فعليًا."
        items={OUTCOMES}
      />

      <AuthoritiesStrip />

      {/* Limited-time 50% discount + countdown */}
      <DiscountCountdown className="bg-gradient-to-b from-white to-blue-50/60 py-10 sm:py-14" lang="en" showPrice={false} ctaHref="#apply" />

      <FeaturesSection subtitle="كل ما تحتاجه لاجتياز CPHQ بثقة — في برنامج واحد." items={CPHQ_FEATURES} />

      <AudienceSection
        title="هل الكورس مناسب لك؟"
        subtitle="إذا كنت من أيٍّ من هؤلاء، فالبرنامج مصمَّم لك."
        items={AUDIENCE}
        spacing="py-16"
      />

      <ComparisonSection rows={COMPARE} />

      <PaymentSection lead={lead} />

      <AboutImetsSection />

      <StatsBand />

      <MasterCurriculumAccordion />

      <StepsSection />

      <StudentVideosSection />

      <FaqSection faqs={CPHQ_FAQS} />

      <ContactStrip phone={WA} />

      <ApplySection lead={lead} />

      {/* Sticky mobile CTA — opens the form modal */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
        <LeadFormModal
          {...lead}
          triggerClassName={cn(BTN, GOLD_CTA, "w-full flex-1")}
          triggerLabel={<>احجز الآن <ChevronLeft className="size-4" /></>}
        />
      </div>

      {/* Floating WhatsApp */}
      <WhatsAppFab phone={WA} message="مرحبًا، أريد الاستفسار عن كورس CPHQ" />
    </div>
  );
}
