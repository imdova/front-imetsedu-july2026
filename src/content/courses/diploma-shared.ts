/** Building blocks shared by the IMETS diplomas: Knowledge Center groups and the sales FAQ. */

import type { FaqItem, KnowledgeGroup } from "./types.ts";

/* ================================================================== */
/* Knowledge Center content — IMETS diplomas (IMETS-certificate        */
/* framing; no external accreditation, salary, or job guarantees).     */
/* ================================================================== */

export const DIPLOMA_GROUPS = (
  ar: boolean,
  overviewEmoji: string,
  domainKey: string,
  domainEn: string,
  domainAr: string,
  domainEmoji: string,
): KnowledgeGroup[] => [
  { key: "overview", en: "Overview", ar: "نظرة عامة", emoji: overviewEmoji },
  { key: "curriculum", en: "Curriculum", ar: "المنهج", emoji: "📘" },
  { key: "audience", en: "Who Should Enroll", ar: "لمن الدبلومة", emoji: "✅" },
  { key: "career", en: "Career", ar: "المسار المهني", emoji: "💼" },
  { key: "certificate", en: "Certificate", ar: "الشهادة", emoji: "🎓" },
  { key: domainKey, en: domainEn, ar: domainAr, emoji: domainEmoji },
];
/**
 * Shared "Program & Enrollment" sales FAQ for IMETS DIPLOMAS (not external-exam
 * prep). The certificate answer is IMETS-only — no external awarding body — and
 * no duration/price is invented. Pass the program's "who should join" line.
 */
export function diplomaSalesFaq(ar: boolean, whoEn: string, whoAr: string): FaqItem[] {
  return [
    {
      q: ar ? "لمن هذا البرنامج؟" : "Who should join this program?",
      a: ar ? whoAr : whoEn,
    },
    {
      q: ar ? "هل البرنامج مباشر أم مسجّل؟" : "Is the program live or recorded?",
      a: ar
        ? "كلاهما. يُقدَّم البرنامج عبر جلسات مباشرة أونلاين يقودها خبراء ويمكنك طرح أسئلتك فيها مباشرةً — وتُسجَّل كل جلسة وتُضاف إلى حسابك لتعيد مشاهدتها في أي وقت دون أن يفوتك شيء إذا طرأت وردية أو حالة طارئة."
        : "Both. It is delivered through live, expert-led online sessions where you can ask questions in real time — and every session is recorded and added to your account, so you can rewatch anytime and never miss a thing if a shift or emergency comes up.",
    },
    {
      q: ar ? "هل سأحصل على شهادة؟" : "Will I receive a certificate?",
      a: ar
        ? "نعم. عند إتمام البرنامج تحصل على شهادة إتمام موثّقة من IMETS Medical School يمكن التحقّق منها، تضيفها إلى سيرتك الذاتية وحسابك على LinkedIn لتوثيق المهارات التي اكتسبتها."
        : "Yes. On completing the program you receive a verifiable certificate of completion from IMETS Medical School to add to your CV and LinkedIn, documenting the skills you have gained.",
    },
    {
      q: ar ? "ما مدة البرنامج؟" : "How long is the program?",
      a: ar
        ? "يمتد البرنامج على عدة أسابيع من الدراسة المنظّمة بدوام جزئي — مزيج من جلسات مباشرة أسبوعية ومواد بوتيرتك تناسب عملًا بدوام كامل. ولمعرفة الجدول القادم وتاريخ البدء بدقة، اضغط «قدّم الآن» وسيؤكّد لك المستشار التفاصيل."
        : "It runs over several weeks of structured, part-time study — a mix of live weekly sessions and self-paced material you can fit around a full-time job. For the exact upcoming schedule and start date, tap Apply Now and an advisor will confirm the details.",
    },
    {
      q: ar ? "كيف أسجّل؟" : "How do I register?",
      a: ar
        ? "التسجيل بسيط: اضغط «قدّم الآن» واملأ النموذج القصير، وسيتواصل معك مستشار القبول لتأكيد مقعدك والإجابة عن أسئلتك وإتمام التسجيل. ويمكنك أيضًا التواصل معنا عبر واتساب إن فضّلت الحديث أولًا."
        : "Registering is simple: tap Apply Now and fill in the short form, and an admissions advisor will contact you to confirm your seat, answer your questions, and complete enrollment. You can also reach us on WhatsApp if you'd prefer to talk it through first.",
    },
    {
      q: ar ? "ما خيارات الدفع؟" : "What are the payment options?",
      a: ar
        ? "نوفّر خيارات دفع مرنة ويمكننا إصدار الفاتورة بعملتك المحلية. ولضمان الدقة حسب بلدك وأي عروض أو خطط تقسيط حالية، اضغط «قدّم الآن» أو راسلنا عبر واتساب وسيشرح لك المستشار الخيارات المتاحة ويؤكّد الإجمالي."
        : "We offer flexible payment options and can bill in your local currency. To keep things accurate for your country and any current offers or instalment plans, tap Apply Now or message us on WhatsApp and an advisor will walk you through the available options and confirm the total.",
    },
  ];
}