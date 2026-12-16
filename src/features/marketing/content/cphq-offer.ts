/**
 * Copy and lists shared by the CPHQ course offer pages (/lp/mix/cphq, /arab/mix/cphq, /lp/mix/cphq2)
 * and, except the feature list, by /lp/mix/quality-diploma.
 */
import {
  Award, Banknote, BadgeCheck, BookOpen, CheckCircle2, Clock, CreditCard,
  GraduationCap, Landmark, MessageCircle, PlayCircle, Users, Wallet,
} from "lucide-react";

import type { StudentReviewVideo } from "@/features/marketing/components/student-video-reviews";

export const AUTH = ["NAHQ · CPHQ", "SCFHS", "DHA", "DOH", "QCHP", "Prometric"];

export const CPHQ_FEATURES = [
  { icon: PlayCircle, title: "محاضرات مباشرة على Zoom", body: "بثّ مباشر أسبوعي مع تسجيلات متاحة لمدة ١٢ شهرًا تراجعها وقتما تشاء." },
  { icon: MessageCircle, title: "دعم بالعربية والإنجليزية", body: "شرح ثنائي اللغة لكل مفهوم — باللغة التي تفهمها بوضوح أكبر." },
  { icon: BookOpen, title: "+٥٠٠ سؤال محاكاة", body: "بنك أسئلة اختيار من متعدد مع شروح مفصّلة لكل إجابة." },
  { icon: CheckCircle2, title: "امتحان محاكاة شامل", body: "اختبار كامل بوقت محدد يحاكي تجربة امتحان CPHQ الحقيقي." },
  { icon: Users, title: "مجموعة دراسة على واتساب", body: "مجتمع داعم للأسئلة والمتابعة اليومية مع الزملاء والمدرّب." },
  { icon: Award, title: "شهادة دولية معتمدة", body: "استعداد كامل لاجتياز CPHQ المعتمدة من NAHQ عالميًا." },
];

export const STATS = [
  { icon: BadgeCheck, value: "92%", label: "First-attempt pass rate" },
  { icon: Clock, value: "10 weeks", label: "Program duration" },
  { icon: BookOpen, value: "8 units", label: "Built on the Exam Blueprint" },
  { icon: GraduationCap, value: "+500", label: "Practice questions" },
  { icon: Users, value: "+3,200", label: "Practitioners trained" },
  { icon: Award, value: "15 years", label: "Training experience" },
];

export const STEPS = [
  { title: "سجّل بياناتك", body: "احجز مقعدك مجانًا في الدفعة القادمة خلال 60 ثانية." },
  { title: "تأكيد المقعد", body: "يتواصل معك المستشار لتأكيد الأهلية والإجابة عن أسئلتك." },
  { title: "ابدأ التعلّم", body: "محاضرات مباشرة على Zoom + تسجيلات ومراجعة أسبوعية." },
  { title: "اجتَز الامتحان", body: "مع دعم متواصل واختبارات محاكية حتى النجاح." },
];

export const PAY_METHODS = [
  { icon: CreditCard, title: "بطاقات الائتمان", body: "Visa و Mastercard و مدى — دفع فوري وآمن." },
  { icon: Landmark, title: "تحويل بنكي", body: "حوّل الرسوم مباشرة إلى الحساب البنكي للمعهد." },
  { icon: Wallet, title: "محافظ إلكترونية", body: "فودافون كاش و InstaPay وغيرها من المحافظ." },
  { icon: Banknote, title: "الدفع النقدي", body: "ادفع نقدًا في مقر المعهد عند التسجيل." },
];

// Student video testimonials. Each keeps its natural orientation — set
// `orientation: "portrait"` for Shorts/vertical clips, "landscape" for normal
// videos. One video → centered; multiple → centered wrap.
export const STUDENT_VIDEOS: StudentReviewVideo[] = [
  { id: "dP_Mdn8VJGQ", name: "مراجعة طالب IMETS", role: "تجربة حقيقية", orientation: "portrait" },
  { id: "ZxFvcJidtII", name: "مراجعة طالب IMETS", role: "تجربة حقيقية", orientation: "portrait" },
  { id: "vHWOcdf88y4", name: "مراجعة طالب IMETS", role: "تجربة حقيقية", orientation: "landscape" },
  { id: "aPdec-1kBnQ", name: "مراجعة طالب IMETS", role: "تجربة حقيقية", orientation: "landscape" },
];

export const CPHQ_FAQS = [
  { q: "ما هي شهادة CPHQ ومن يصدرها؟", a: "هي شهادة Certified Professional in Healthcare Quality الصادرة عن الرابطة الوطنية لجودة الرعاية الصحية (NAHQ) في الولايات المتحدة، وتُعدّ المعيار الذهبي عالميًا لمتخصصي جودة الرعاية الصحية." },
  { q: "هل أحتاج خبرة قبل الكورس؟", a: "لا يوجد شرط صارم لسنوات الخبرة، لكن أي خلفية في الرعاية الصحية أو الجودة تساعدك. نراجع ملفّك مجانًا ونحدّد لك نقطة البداية المناسبة قبل التسجيل." },
  { q: "هل الكورس مناسب للأطباء؟", a: "نعم — البرنامج مصمَّم لكل العاملين في الرعاية الصحية، وللأطباء تحديدًا يغطي قيادة الجودة والاعتماد وسلامة المرضى وإدارة البيانات بما يناسب ممارستك السريرية والإدارية." },
  { q: "هل مناسب للتمريض؟", a: "بالتأكيد — كثير من خريجينا من التمريض. المحتوى يربط مباشرة بسلامة المرضى وتحسين العمليات والاعتماد، ومناسب لمسارات مشرف التمريض وضمان الجودة." },
  { q: "هل الشهادة معترف بها؟", a: "نعم — CPHQ صادرة عن NAHQ الأمريكية وهي معترف بها دوليًا في المستشفيات والهيئات الصحية والاعتماد (JCI وCBAHI وغيرها)، وتعزّز مسارك في إدارة الجودة." },
  { q: "هل فيه تقسيط؟", a: "نعم — تقسيط بدون فوائد على ٣ أقساط شهرية متساوية، وتبدأ الدراسة فور دفع القسط الأول." },
  { q: "هل فيه متابعة بعد انتهاء الكورس؟", a: "نعم — نواصل معك بعد انتهاء البرنامج حتى موعد امتحانك: مراجعات، أسئلة محاكية، ودعم من المدرّب حتى تجتاز CPHQ." },
  { q: "ما شكل الامتحان وكم مدته؟", a: "امتحان إلكتروني من ١٤٠ سؤال اختيار من متعدد (تتضمن أسئلة تجريبية غير محتسبة) يُؤدّى خلال ٣ ساعات عبر Prometric." },
  { q: "بأي لغة يُعقد امتحان CPHQ؟", a: "يُعقد الامتحان باللغة الإنجليزية، ولهذا نُقدّم الشرح وبنوك الأسئلة بالعربية والإنجليزية معًا لنجهّزك تمامًا للمصطلحات الإنجليزية." },
  { q: "بأي لغة يُقدَّم البرنامج؟", a: "بالعربية والإنجليزية — الدروس وبنوك الأسئلة والدعم ثنائية اللغة." },
  { q: "هل المحاضرات مباشرة أم مسجّلة؟", a: "مباشرة على Zoom أسبوعيًا، مع تسجيلات متاحة لمدة ١٢ شهرًا لمراجعتها وقتما تشاء." },
  { q: "أين أؤدّي امتحان CPHQ؟", a: "يُقدَّم من NAHQ عبر Prometric، أونلاين أو في مركز اختبار، ونساعدك في التسجيل وتحديد الموعد." },
  { q: "ما مدة صلاحية الشهادة وكيف أُجدّدها؟", a: "شهادة CPHQ صالحة لمدة سنتين، وتُجدَّد عبر استيفاء ساعات التعليم المستمر المعتمدة (CE) التي تحددها NAHQ." },
  { q: "ماذا لو لم أجتز الامتحان؟", a: "نوفّر دعمًا متواصلًا واختبارات محاكية حتى تجتاز؛ ويتابع معك المدرّب نقاط ضعفك ويعيد تأهيلك للمحاولة التالية بثقة." },
  { q: "متى تبدأ الدفعة القادمة؟", a: "تنطلق الدفعة القادمة قريبًا والمقاعد محدودة — سجّل بياناتك ليتواصل معك المستشار بموعد البدء وتفاصيل الجدول." },
  { q: "هل الشهادة من IMETS أم من NAHQ؟", a: "الشهادة نفسها تمنحها NAHQ الأمريكية بعد اجتيازك امتحان CPHQ عبر Prometric. دور IMETS هو تأهيلك وتدريبك لاجتياز الامتحان من أول مرة بثقة." },
  { q: "هل يوجد اختبار تجريبي؟", a: "نعم — امتحانات محاكية كاملة بوقت محدد تحاكي تجربة CPHQ الحقيقية، مع مراجعة تفصيلية لكل إجابة لمعرفة مستواك قبل الامتحان." },
  { q: "هل الكورس مناسب للمبتدئين؟", a: "نعم — لا يشترط عدد سنوات خبرة محدد؛ نبدأ من الأساسيات ونبني حتى إتقان الدومينات، ونراجع مستواك مجانًا وننصحك بنقطة البداية المناسبة قبل التسجيل." },
];
