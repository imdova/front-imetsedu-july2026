import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Users, Award, ShieldCheck, GraduationCap, ClipboardCheck,
  BookOpen, Globe2, TrendingUp, HelpCircle, Target, Briefcase, Wallet,
  ArrowUpRight, FileCheck2, HeartCrack, Compass, UserCheck, ArrowLeftRight,
} from "lucide-react";

import {
  FreeLectureArabLanding,
  type ArabLandingContent,
} from "@/features/marketing/components/free-lecture-arab-landing";

const PATH = "/lp/free-lecture-cphq";
const COURSE = "CPHQ Free Lecture";

export const metadata: Metadata = {
  title: "محاضرة CPHQ المجانية | طريقك لقسم الجودة الصحية — IMETS",
  description:
    "عايز تنتقل لقسم الجودة الصحية بس مش عارف تبدأ منين؟ احضر محاضرة CPHQ المجانية (90 دقيقة) واعرف الطريق الصحيح قبل ما تدفع في أي دورة. مخصوصة للـ Healthcare Professionals في مصر.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "طريقك لقسم الجودة الصحية يبدأ من محاضرة CPHQ المجانية",
    description: "90 دقيقة تعرّفك الطريق الصحيح قبل ما تدفع في أي دورة. مجانًا وأونلاين.",
    type: "website",
  },
};

const HERO_BULLETS = [
  "هل CPHQ مناسبة لك؟",
  "كيف تبدأ؟",
  "وما هي فرص العمل؟",
];

const TRUST = [
  { icon: Globe2, label: "منهج مبني على NAHQ" },
  { icon: FileCheck2, label: "اعتماد CME / CPD" },
  { icon: ShieldCheck, label: "معايير JCI · CBAHI · GAHAR" },
  { icon: Award, label: "شهادة حضور معتمدة" },
];

/* ── FOMO: last cohort funnel ── */
const LAST_COHORT = [
  { value: "430", label: "شخص سجّلوا", icon: UserCheck },
  { value: "312", label: "حضروا المحاضرة", icon: Users },
  { value: "94", label: "التحقوا بالدبلومة", icon: GraduationCap },
];

/* ── Pain points ── */
const PAINS = [
  { icon: Compass, t: "تايه في البداية", b: "عايز تنتقل لقسم الجودة الصحية بس مش عارف الخطوة الأولى فين." },
  { icon: HelpCircle, t: "مش متأكد من CPHQ", b: "سمعت عن الشهادة بس مش عارف تستاهل الاستثمار ولا لأ." },
  { icon: HeartCrack, t: "خايف تدفع غلط", b: "قلقان تدفع في دورة وتكتشف بعدها إنها مش مناسبة ليك." },
  { icon: ArrowLeftRight, t: "ضايع بين الكورسات", b: "خيارات كتير ومصادر متضاربة ومش عارف الصح فين." },
];

const OUTCOMES = [
  { icon: Globe2, t: "تفهم CPHQ بوضوح", b: "تعرف يعني إيه الشهادة، مين بيصدرها، وليه بقت مطلوبة." },
  { icon: Briefcase, t: "تعرف فرص العمل", b: "أماكن الشغل والمسارات المهنية المتاحة قدامك في مصر والخليج." },
  { icon: Target, t: "تقيّم جاهزيتك", b: "تعرف إنت جاهز للامتحان لأي درجة، وإيه اللي ناقصك." },
  { icon: BookOpen, t: "تختار خطة الدراسة", b: "تحدد أفضل خطة مذاكرة تناسب وقتك وخبرتك." },
];

const AGENDA = [
  { icon: Globe2, t: "ما هي CPHQ؟", b: "الشهادة والجهة المانحة (NAHQ) ومكانتها في السوق." },
  { icon: ShieldCheck, t: "أهمية الجودة", b: "دور Healthcare Quality في المستشفيات (JCI · CBAHI · GAHAR)." },
  { icon: ClipboardCheck, t: "محتوى الامتحان", b: "توزيع الدرجات والمهارات اللي بتتقاس بالظبط." },
  { icon: BookOpen, t: "خطة مذاكرة", b: "خطوات عملية توصّلك للنجاح حتى لو شغلك full-time." },
  { icon: Target, t: "أخطاء الرسوب", b: "الأخطاء الشائعة وإزاي تعديها من أول مرة." },
  { icon: ArrowUpRight, t: "الخطوة الجاية", b: "الـ Eligibility وطريقة التسجيل للامتحان." },
];

const AUDIENCE = [
  { emoji: "👨‍⚕️", label: "الأطباء / Physicians" },
  { emoji: "💊", label: "الصيادلة / Pharmacists" },
  { emoji: "🩺", label: "التمريض / Nurses" },
  { emoji: "📋", label: "أخصائيو الجودة / Quality" },
  { emoji: "🎓", label: "الخريجون الجدد / Fresh Grads" },
  { emoji: "🏥", label: "العاملون بالمستشفيات" },
];

const BENEFITS = [
  { icon: Wallet, ar: "زيادة الراتب", en: "Salary" },
  { icon: TrendingUp, ar: "الترقية داخل المستشفى", en: "Promotion" },
  { icon: Users, ar: "قيادة فرق الجودة", en: "Leadership" },
  { icon: ArrowLeftRight, ar: "تغيير مسارك المهني", en: "Career Shift" },
  { icon: ClipboardCheck, ar: "دخول قسم الجودة", en: "Quality Dept." },
  { icon: Globe2, ar: "فرص عمل في الخليج", en: "Gulf Jobs" },
];

const SPEAKER_POINTS = [
  "CPHQ Certified",
  "12 Years Experience",
  "5,000+ Students Trained",
  "Healthcare Consultant",
];

const FAQS = [
  { q: "المحاضرة مجانية فعلاً؟", a: "أيوه، 100% مجانية — بس الأماكن محدودة عشان نضمن جودة التفاعل والـ Q&A." },
  { q: "هل يوجد بث مباشر؟", a: "أيوه، المحاضرة Live أونلاين على Zoom في موعد محدد — مش فيديو مسجّل." },
  { q: "هل المحاضرة مسجلة؟ وهنقدر نرجعلها؟", a: "بنسجّل المحاضرة، والمشتركون بيوصلهم رابط التسجيل بعدها للمراجعة." },
  { q: "هل يمكنني طرح الأسئلة؟", a: "طبعًا — فيه جلسة Q&A مباشرة تقدر تسأل فيها الخبير أي سؤال." },
  { q: "هل يوجد شهادة حضور؟", a: "أيوه، كل مشترك بياخد Certificate of Attendance من IMETS." },
  { q: "المحاضرة بأي لغة؟", a: "الشرح بالعربي المصري السهل مع المصطلحات الطبية بالإنجليزي زي ما بتتقال في المجال." },
  { q: "محتاج خبرة قبلها؟", a: "لأ. مناسبة للمبتدئين وكمان للي عندهم خبرة وعايزين يوثّقوها بشهادة." },
];

const TESTIMONIALS = [
  { quote: "المحاضرة وضّحتلي الصورة كلها. قررت أكمّل مع IMETS ونجحت في CPHQ من أول مرة.", name: "د. مروة", role: "طبيبة جودة — القاهرة" },
  { quote: "كنت مضيّع بين الكورسات. المحاضرة المجانية دي رتّبتلي دماغي وحطّتني على أول الطريق.", name: "أحمد", role: "صيدلي — الإسكندرية" },
  { quote: "الشرح بالعربي مع الـ terms بالإنجليزي خلّى المعلومة تثبت. تجربة محترمة جدًا.", name: "منى", role: "Nurse — طنطا" },
];

const content: ArabLandingContent = {
  path: PATH,
  courseName: COURSE,
  whatsappNumber: "201142293143",
  dialect: "egyptian",
  portrait: "/instructor-cphq.webp",
  portraitAlt: "محاضر CPHQ — استشاري الجودة الصحية في IMETS",

  heroTitle: (
    <>
      عايز تنتقل لقسم <span className="text-[#f4c430]">الجودة الصحية؟</span>
      <br />
      لكن مش عارف تبدأ؟
    </>
  ),
  heroLead: "احضر محاضرة مجانية تساعدك على معرفة:",
  heroBullets: HERO_BULLETS,
  heroCtaLabel: "احجز مقعدي المجاني",

  trust: TRUST,
  lastCohort: LAST_COHORT,
  lastCohortNote: "المقاعد بتخلص بسرعة — احجز قبل ما الدفعة دي تكمل.",

  painsEyebrow: "لو ده بيحصلك…",
  painsTitle: "بتواجه واحدة من دي؟",
  pains: PAINS,
  painsFooter: "المحاضرة دي اتعملت عشانك بالظبط — تخرج منها وإنت عارف الطريق الصحيح قبل ما تصرف جنيه واحد.",

  outcomesTitle: "بعد المحاضرة ستكون قادرًا على:",
  outcomesSub: "نتائج ملموسة تخرج بيها — مش مجرد معلومات.",
  outcomes: OUTCOMES,

  agendaTitle: "المحاور اللي هنغطّيها",
  agenda: AGENDA,

  audienceTitle: "مناسبة ليك لو إنت واحد من دول",
  audience: AUDIENCE,

  benefitsEyebrow: "ليه CPHQ بالذات؟",
  benefitsTitle: "أكثر من مجرد شهادة",
  benefitsSub: "استثمار مباشر في مستقبلك المهني.",
  benefits: BENEFITS,

  speakerBadge: "محاضرك · CPHQ Certified",
  speakerRole: "استشاري الجودة الصحية",
  speakerFaculty: "IMETS Faculty · CPHQ",
  speakerTitle: "ليه تثق باللي هيشرحلك؟",
  speakerBio:
    "نخبة من استشاريي الجودة المعتمدين بخبرة عملية داخل المستشفيات — مش تنظير. بيشرحوا بالعربي ويركّزوا على اللي هيفيدك في الامتحان وفي شغلك من أول يوم.",
  speakerStudentsLabel: "طالب درّبهم",
  speakerPoints: SPEAKER_POINTS,

  testimonials: TESTIMONIALS,
  faqs: FAQS,

  finalTitle: "ابدأ رحلتك في الجودة الصحية اليوم",
  finalSub: "احجز مقعدي المجاني قبل اكتمال العدد — محاضرة Live أونلاين، 90 دقيقة، وبشهادة حضور.",
  finalCtaLabel: "احجز مقعدي المجاني الآن",
  finalMicroProof: "انضم إلى أكثر من 17,000 متخصص صحي",
  stickyLabel: "محاضرة CPHQ التمهيدية",
};

export default async function FreeLectureCphqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <FreeLectureArabLanding content={content} />;
}
