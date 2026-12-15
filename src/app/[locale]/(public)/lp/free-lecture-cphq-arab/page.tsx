import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Users, Award, ShieldCheck, GraduationCap, ClipboardCheck,
  BookOpen, Globe2, TrendingUp, HelpCircle, Target, Briefcase, Wallet,
  ArrowUpRight, FileCheck2, HeartCrack, Compass, UserCheck, ArrowLeftRight,
} from "lucide-react";

import {
  FreeLectureArabLanding, MEDICAL_AUDIENCE,
  type ArabLandingContent,
} from "@/features/marketing/components/free-lecture-arab-landing";

// Arab-international variant of /lp/free-lecture-cphq: same design/layout/funnel,
// simplified Modern Standard Arabic copy for the Gulf & Levant audience.
const PATH = "/lp/free-lecture-cphq-arab";
const COURSE = "CPHQ Free Lecture (Arab)";

export const metadata: Metadata = {
  title: "محاضرة CPHQ المجانية | طريقك إلى قسم الجودة الصحية — IMETS",
  description:
    "هل ترغب في الانتقال إلى قسم الجودة الصحية لكنك لا تعرف من أين تبدأ؟ احضر محاضرة CPHQ المجانية (90 دقيقة) واكتشف الطريق الصحيح قبل أن تدفع في أي دورة. مخصّصة للكوادر الصحية في السعودية والإمارات والكويت وقطر وعُمان والأردن والدول العربية.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "طريقك إلى قسم الجودة الصحية يبدأ من محاضرة CPHQ المجانية",
    description: "90 دقيقة تكشف لك الطريق الصحيح قبل أن تدفع في أي دورة. مجانًا وعبر الإنترنت.",
    type: "website",
  },
};

const HERO_BULLETS = [
  "هل شهادة CPHQ مناسبة لك؟",
  "كيف تبدأ الطريق الصحيح؟",
  "وما هي فرص العمل المتاحة؟",
];

const TRUST = [
  { icon: Globe2, label: "منهج مبني على NAHQ" },
  { icon: FileCheck2, label: "اعتماد CME / CPD" },
  { icon: ShieldCheck, label: "معايير JCI الدولية" },
  { icon: Award, label: "شهادة حضور معتمدة" },
];

/* ── FOMO: last cohort funnel ── */
const LAST_COHORT = [
  { value: "430", label: "شخصًا سجّلوا", icon: UserCheck },
  { value: "312", label: "حضروا المحاضرة", icon: Users },
  { value: "94", label: "التحقوا بالدبلومة", icon: GraduationCap },
];

/* ── Pain points ── */
const PAINS = [
  { icon: Compass, t: "تائه في البداية", b: "ترغب في الانتقال إلى قسم الجودة الصحية لكنك لا تعرف أين تبدأ الخطوة الأولى." },
  { icon: HelpCircle, t: "غير متأكد من CPHQ", b: "سمعت عن الشهادة لكنك لا تعرف هل تستحق الاستثمار أم لا." },
  { icon: HeartCrack, t: "تخشى قرارًا خاطئًا", b: "قلق من أن تدفع في دورة ثم تكتشف أنها غير مناسبة لك." },
  { icon: ArrowLeftRight, t: "ضائع بين الدورات", b: "خيارات كثيرة ومصادر متضاربة ولا تعرف أين الصواب." },
];

const OUTCOMES = [
  { icon: Globe2, t: "تفهم CPHQ بوضوح", b: "تعرف ما هي الشهادة، ومن يمنحها، ولماذا أصبحت مطلوبة." },
  { icon: Briefcase, t: "تعرف فرص العمل", b: "أماكن العمل والمسارات المهنية المتاحة أمامك في الخليج والدول العربية." },
  { icon: Target, t: "تقيّم جاهزيتك", b: "تعرف مدى جاهزيتك للامتحان، وما الذي ينقصك." },
  { icon: BookOpen, t: "تختار خطة الدراسة", b: "تحدّد أفضل خطة دراسية تناسب وقتك وخبرتك." },
];

const AGENDA = [
  { icon: Globe2, t: "ما هي CPHQ؟", b: "الشهادة والجهة المانحة (NAHQ) ومكانتها في السوق." },
  { icon: ShieldCheck, t: "أهمية الجودة", b: "دور الجودة الصحية في المستشفيات ومعايير الاعتماد الدولية (JCI)." },
  { icon: ClipboardCheck, t: "محتوى الامتحان", b: "توزيع الدرجات والمهارات التي يتم قياسها بالتحديد." },
  { icon: BookOpen, t: "خطة الدراسة", b: "خطوات عملية توصلك إلى النجاح حتى لو كنت تعمل بدوام كامل." },
  { icon: Target, t: "أسباب الرسوب", b: "الأخطاء الشائعة وكيف تتجنّبها من أول مرة." },
  { icon: ArrowUpRight, t: "الخطوة التالية", b: "شروط الأهلية (Eligibility) وطريقة التسجيل للامتحان." },
];

const BENEFITS = [
  { icon: Wallet, ar: "زيادة الراتب", en: "Salary" },
  { icon: TrendingUp, ar: "الترقّي داخل المستشفى", en: "Promotion" },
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
  { q: "هل سيتم إرسال رابط المحاضرة عبر الواتساب؟", a: "نعم — يصلك رابط المحاضرة والتذكيرات على الواتساب والبريد الإلكتروني قبل موعدها، فلا تقلق بشأن نسيان الموعد." },
  { q: "هل المحاضرة مجانية فعلًا؟", a: "نعم، مجانية 100% — لكن الأماكن محدودة لضمان جودة التفاعل وجلسة الأسئلة." },
  { q: "هل يوجد بث مباشر؟", a: "نعم، المحاضرة مباشرة عبر الإنترنت على Zoom في موعد محدد — وليست فيديو مسجّلًا." },
  { q: "هل المحاضرة مسجّلة؟ وهل يمكن الرجوع إليها؟", a: "نعم، نسجّل المحاضرة ويصل المشتركين رابط التسجيل بعدها للمراجعة." },
  { q: "هل يمكنني طرح الأسئلة؟", a: "بالتأكيد — هناك جلسة أسئلة مباشرة تطرح فيها على الخبير أي سؤال." },
  { q: "هل توجد شهادة حضور؟", a: "نعم، كل مشترك يحصل على Certificate of Attendance من IMETS." },
  { q: "بأي لغة تُقدَّم المحاضرة؟", a: "الشرح بالعربية الميسّرة مع المصطلحات الطبية بالإنجليزية كما تُستخدم في المجال." },
  { q: "هل أحتاج خبرة سابقة؟", a: "لا. مناسبة للمبتدئين ولأصحاب الخبرة الراغبين في توثيقها بشهادة." },
];

const TESTIMONIALS = [
  { quote: "المحاضرة وضّحت لي الصورة كاملة. قررت أن أُكمل مع IMETS ونجحت في CPHQ من أول مرة.", name: "د. نورة", role: "أخصائية جودة — الرياض" },
  { quote: "كنت ضائعًا بين الدورات. هذه المحاضرة المجانية رتّبت أفكاري ووضعتني على أول الطريق.", name: "خالد", role: "صيدلي — دبي" },
  { quote: "الشرح بالعربية مع المصطلحات بالإنجليزية جعل المعلومة تثبت. تجربة محترمة جدًا.", name: "ريم", role: "Nurse — عمّان" },
];

const content: ArabLandingContent = {
  path: PATH,
  courseName: COURSE,
  countdownKey: "imets_reg_deadline_cphq_arab",
  whatsappNumber: "201142293143",
  thankYouPath: "/lp/free-lecture-cphq-arab/thank-you",
  portrait: "/instructor-cphq.webp",
  portraitAlt: "محاضر CPHQ — استشاري الجودة الصحية في IMETS",

  heroTitle: (
    <>
      هل ترغب في الانتقال إلى قسم <span className="text-[#f4c430]">الجودة الصحية؟</span>
      <br />
      لكنك لا تعرف من أين تبدأ؟
    </>
  ),
  heroLead: "احضر محاضرة مجانية تساعدك على معرفة:",
  heroBullets: HERO_BULLETS,
  heroCtaLabel: "احجز مقعدي المجاني",

  trust: TRUST,
  lastCohort: LAST_COHORT,

  painsEyebrow: "إن كان هذا يحدث لك…",
  painsTitle: "هل تواجه واحدة من هذه؟",
  pains: PAINS,
  painsFooter: "هذه المحاضرة صُمّمت من أجلك تحديدًا — تخرج منها وأنت تعرف الطريق الصحيح قبل أن تنفق أي مبلغ.",

  outcomesTitle: "بعد المحاضرة ستكون قادرًا على:",
  outcomesSub: "نتائج ملموسة تخرج بها — لا مجرد معلومات.",
  outcomes: OUTCOMES,

  agendaTitle: "المحاور التي سنغطّيها",
  agenda: AGENDA,

  audienceTitle: "هذه المحاضرة مناسبة لك إذا كنت:",
  audience: MEDICAL_AUDIENCE,

  benefitsEyebrow: "لماذا CPHQ تحديدًا؟",
  benefitsTitle: "أكثر من مجرد شهادة",
  benefitsSub: "استثمار مباشر في مستقبلك المهني.",
  benefits: BENEFITS,

  speakerBadge: "محاضرك · CPHQ Certified",
  speakerRole: "استشاري الجودة الصحية",
  speakerFaculty: "IMETS Faculty · CPHQ",
  speakerTitle: "لماذا تثق بمن سيشرح لك؟",
  speakerBio:
    "نخبة من استشاريي الجودة المعتمدين بخبرة عملية داخل المستشفيات — لا تنظير. يشرحون بالعربية ويركّزون على ما يفيدك في الامتحان وفي عملك من أول يوم.",
  speakerTrainedLine: "درّب أكثر من 5,000 متخصص صحي من مختلف الدول العربية.",
  speakerStudentsLabel: "طالب دربهم",
  speakerPoints: SPEAKER_POINTS,

  testimonials: TESTIMONIALS,
  faqs: FAQS,

  finalTitle: "ابدأ رحلتك في الجودة الصحية اليوم",
  finalSub: "احجز مقعدك المجاني قبل اكتمال العدد — محاضرة مباشرة عبر الإنترنت، 90 دقيقة، وبشهادة حضور.",
  finalCtaLabel: "ابدأ رحلتي في الجودة الصحية",
  stickyLabel: "محاضرة CPHQ التمهيدية",
};

export default async function FreeLectureCphqArabPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <FreeLectureArabLanding content={content} />;
}
