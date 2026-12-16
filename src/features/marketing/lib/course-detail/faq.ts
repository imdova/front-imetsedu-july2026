import type { CourseRow } from "@/types";
import type { getCourseContent } from "@/features/marketing/lib/course-content";
import { parseAudienceItems } from "@/features/marketing/components/course-who-should-attend";

/** The FAQ shown on the page, and the flat list the FAQPage markup mirrors. */
export function courseFaqs({
  course,
  content,
  whoShouldAttend,
  tr,
  pick,
}: {
  course: CourseRow;
  content: ReturnType<typeof getCourseContent>;
  whoShouldAttend: string;
  tr: (en: string, ar: string) => string;
  pick: (en?: string, ar?: string) => string;
}) {
  // Grouped FAQs (hospital etc.) win; else admin flat list / defaults as one group.
  const defaultFaqItems = [
    ...(whoShouldAttend
      ? [
          {
            q: tr("Who can join?", "من يمكنه الالتحاق؟"),
            a: parseAudienceItems(whoShouldAttend).join(" · "),
          },
        ]
      : []),
    ...(course.duration
      ? [
          {
            q: tr("How long is the program?", "ما مدة البرنامج؟"),
            a: tr(
              `${course.duration}, with live weekly sessions plus self-paced material you can revisit anytime.`,
              `${course.duration}، مع جلسات مباشرة أسبوعية ومواد بوتيرتك يمكنك مراجعتها في أي وقت.`,
            ),
          },
        ]
      : []),
    {
      q: tr("Do I need prior experience?", "هل أحتاج خبرة سابقة؟"),
      a: tr(
        "No — the program starts from the fundamentals and builds up, with mentor support throughout.",
        "لا — يبدأ البرنامج من الأساسيات ويتدرّج، مع دعم المرشدين طوال الوقت.",
      ),
    },
    {
      q: tr("Is the course online or in person?", "هل الدورة أونلاين أم حضوريًا؟"),
      a: tr(
        "100% online — live sessions over Zoom plus self-paced lessons you can revisit anytime.",
        "أونلاين 100% — جلسات مباشرة عبر Zoom ودروس بوتيرتك يمكنك مراجعتها في أي وقت.",
      ),
    },
    {
      q: tr("Will I get a certificate?", "هل سأحصل على شهادة؟"),
      a: tr(
        "Yes — you earn a verifiable certificate of completion to add to your CV and LinkedIn.",
        "نعم — تحصل على شهادة إتمام موثّقة تضيفها لسيرتك الذاتية وLinkedIn.",
      ),
    },
    {
      q: tr(
        "Can I study from Saudi Arabia or any GCC country?",
        "هل يمكنني الدراسة من السعودية أو أي دولة خليجية؟",
      ),
      a: tr(
        "Absolutely. The program is 100% online and our students join from across the GCC and the wider Middle East — all you need is an internet connection.",
        "بالتأكيد. البرنامج أونلاين 100% وطلابنا ينضمّون من جميع أنحاء الخليج والشرق الأوسط — كل ما تحتاجه هو اتصال بالإنترنت.",
      ),
    },
    {
      q: tr("Do I receive recordings of the sessions?", "هل أحصل على تسجيلات الجلسات؟"),
      a: tr(
        "Yes — every live session is recorded and added to your account, so you can rewatch anytime and never miss a thing.",
        "نعم — تُسجَّل كل جلسة مباشرة وتُضاف إلى حسابك، لتتمكّن من إعادة المشاهدة في أي وقت دون أن يفوتك شيء.",
      ),
    },
    {
      q: tr("What if I miss a live class?", "ماذا لو فاتتني جلسة مباشرة؟"),
      a: tr(
        "No problem — you'll find the full recording in your account within hours, plus the session materials, so you stay on track.",
        "لا مشكلة — ستجد التسجيل الكامل في حسابك خلال ساعات، بالإضافة إلى مواد الجلسة، لتبقى على المسار.",
      ),
    },
    {
      q: tr("Will I get lifetime access to the materials?", "هل سأحصل على وصول مدى الحياة للمواد؟"),
      a: tr(
        "You keep access to the course materials and recordings so you can revise for your exam and refresh your knowledge whenever you need.",
        "تحتفظ بالوصول إلى مواد الدورة والتسجيلات لتراجع قبل امتحانك وتنعش معلوماتك متى احتجت.",
      ),
    },
    {
      q: tr("How do I enroll?", "كيف أسجّل؟"),
      a: tr(
        "Tap Apply Now, fill the short form, and an advisor will contact you to confirm your seat and answer any questions.",
        "اضغط قدّم الآن، واملأ النموذج القصير، وسيتواصل معك مستشار لتأكيد مقعدك والإجابة عن أسئلتك.",
      ),
    },
  ];
  // Precedence, most specific first: FAQs typed into the course form win, then
  // the bundled grouped copy, then the shared defaults.
  const faqGroups = course.faqs?.length
    ? [
        {
          title: tr("General", "عام"),
          items: course.faqs.map((f) => ({
            q: pick(f.questionEn, f.questionAr),
            a: pick(f.answerEn, f.answerAr),
          })),
        },
      ]
    : content.faqs?.length
      ? content.faqs
      : [{ title: tr("General", "عام"), items: defaultFaqItems }];
  // FAQPage schema follows what's actually on the page: when a sales FAQ is
  // shown inside the Knowledge Center, mark that up (the standalone FAQ is
  // hidden in that case); otherwise mark up the regular FAQ.
  const faqsFlat = content.salesFaq?.length ? content.salesFaq : faqGroups.flatMap((g) => g.items);
  return { faqGroups, faqsFlat };
}
