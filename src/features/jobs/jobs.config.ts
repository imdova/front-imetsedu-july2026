/**
 * Every job under /ar/jobs/<slug> comes from this file: its numbers, its rules
 * and its copy. Components hold layout only.
 *
 * The API enforces the same rules on its side (backend
 * `src/job-applications/jobs.config.ts`), so a new job needs an entry there too,
 * and `isOpen` has to change in both places.
 *
 * Imported by next.config.ts, so it must not import anything through `@/`.
 */

export type IconName = "money" | "briefcase" | "clock" | "pin" | "chart" | "document" | "chat" | "people" | "book";

/** A sentence with an optional bold opening. */
export interface Point {
  strong?: string;
  text: string;
}

export type StopReason = "english" | "experience" | "availability";

export interface Choice {
  value: string;
  label: string;
}

export interface JobNumbers {
  slug: string;
  isOpen: boolean;
  /** First published, for search engines. */
  datePosted: string;
  currency: "EGP";
  baseSalary: number;
  commissionCourse: number;
  commissionPlus: number;
  hoursFrom: number;
  hoursTo: number;
  hoursPerDay: number;
  country: { code: string; name: string };
  retentionMonths: number;
  replyWords: { min: number; max: number };
  voice: { minSeconds: number; maxSeconds: number; maxBytes: number };
  cvMaxBytes: number;
}

/** 90 → "1:30". */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function healthcareProgramAdvisor() {
  const numbers: JobNumbers = {
    slug: "healthcare-program-advisor",
    isOpen: true,
    datePosted: "2026-12-16",
    currency: "EGP",
    baseSalary: 7000,
    commissionCourse: 400,
    commissionPlus: 700,
    hoursFrom: 5,
    hoursTo: 10,
    hoursPerDay: 5,
    country: { code: "EG", name: "Egypt" },
    retentionMonths: 6,
    replyWords: { min: 30, max: 120 },
    voice: { minSeconds: 20, maxSeconds: 90, maxBytes: 10 * 1024 * 1024 },
    cvMaxBytes: 5 * 1024 * 1024,
  };

  const n = numbers;
  const title = "Healthcare Program Advisor";
  const type = "Part-time";
  const salary = n.baseSalary.toLocaleString("en-US");
  const hours = `من ${n.hoursFrom} لـ ${n.hoursTo} مساءً`;
  const perDay = `${n.hoursPerDay} ساعات في اليوم`;
  const location = "Remote من أي محافظة";
  const school = "IMETS Medical School";

  return {
    ...numbers,
    title,
    type,
    school,
    /** Values that stop an application at step 1. */
    stop: {
      english: ["basic"],
      salesExperience: ["none", "under_1_year"],
      availability: ["no"],
    },
    seo: {
      title: `وظيفة ${type}، ${perDay} | ${title}`,
      description: `وظيفة ${type} في ${school}: ${salary} جنيه لـ ${perDay} + Commission، ${hours}، ${location}.`,
      // Not under /jobs: that path redirects to the Arabic pages, files included.
      ogImage: `/job-share/${numbers.slug}-og.png`,
      applyTitle: `التقديم | وظيفة ${type}، ${perDay} | ${title}`,
    },
    page: {
      headerLabel: "وظايف IMETS",
      badgeNote: `${n.hoursPerDay} ساعات بس في اليوم`,
      availableNow: `وظيفة متاحة دلوقتي في ${school}`,
      titleAr: "مستشار برامج الرعاية الصحية، قسم الـ Sales",
      facts: [
        { icon: "money", text: `${salary} جنيه لـ ${perDay} + Commission` },
        { icon: "clock", text: hours },
        { icon: "pin", text: location },
        { icon: "chat", text: "إنجليزي Very Good" },
      ] satisfies { icon: IconName; text: string }[],
      applyCta: "قدّم على الوظيفة",
      applyShort: "قدّم دلوقتي",
      applyNote: "4 خطوات في حوالي 10 دقايق",
      closed: "التقديم مقفول دلوقتي",
      summaryTitle: "ملخص الوظيفة",
      summary: [
        { icon: "money", term: `المرتب الشهري لـ ${perDay}`, value: `${salary} جنيه + Commission` },
        { icon: "briefcase", term: "نوع الوظيفة", value: `${perDay}، ${type}` },
        { icon: "clock", term: "المواعيد", value: hours },
        { icon: "pin", term: "المكان", value: location },
        { icon: "chart", term: "الخبرة", value: "سنة Sales على الأقل" },
        { icon: "document", term: "المؤهل", value: "مؤهل جامعي، أي تخصص" },
      ] satisfies { icon: IconName; term: string; value: string }[],
      about: {
        title: "عن الوظيفة",
        paragraphs: [
          {
            text: `${school} بتقدم برامج في الـ Healthcare Management والـ Quality للعاملين في الرعاية الصحية في مصر والوطن العربي. عملاءنا دكاترة وصيادلة وتمريض ومديرين مستشفيات.`,
          },
          { before: "دورك ", strong: "Consultative Selling", text: ": تفهم الـ Career Goal بتاع العميل، وترشح له البرنامج الصح، وتكمل معاه لحد الـ Enrollment." },
        ] as (Point & { before?: string })[],
      },
      tasks: {
        title: "المسؤوليات",
        items: [
          { strong: "ترد على الـ Leads", text: " اللي جاية من إعلاناتنا على واتساب خلال 10 دقايق." },
          { strong: "تفهم احتياج العميل", text: ": تخصصه، وخبرته، والخطوة اللي عايز يوصلها." },
          { strong: "ترشح البرنامج المناسب", text: " وتشرح الـ Outline والشهادة بالعربي والإنجليزي." },
          { strong: "تتعامل مع الـ Objections", text: " زي السعر والوقت، من غير ضغط ولا وعود مش حقيقية." },
          { strong: "تعمل Follow-up", text: " في ميعاده لحد ما العميل ياخد قراره." },
          { strong: "تسجل كل عميل", text: " ونتيجته في آخر اليوم، وتحقق الـ Target الشهري." },
        ] as Point[],
      },
      requirements: {
        title: "المتطلبات",
        items: [
          { strong: "إنجليزي Very Good", text: ": تقرا الـ Program Outline وتشرحه، وتكمل مكالمة بالإنجليزي لو العميل محتاج." },
          { strong: "سنة خبرة Sales على الأقل", text: "، والأفضل مع Professionals." },
          { strong: "مؤهل جامعي", text: " من أي كلية." },
          { strong: "كتابة Professional", text: ": رسايلك مرتبة وواضحة ومن غير أخطاء." },
          { text: "مكان هادي ونت ثابت، وتكون موجود طول الـ Shift." },
        ] as Point[],
        plusTitle: "يبقى ميزة لو عندك",
        plus: [
          { text: "خبرة في الـ Pharma أو الـ Medical Devices أو بيع الكورسات." },
          { text: "Medical Background، أو معرفة بـ CPHQ وCIC." },
        ] as Point[],
      },
      benefits: {
        title: "المميزات",
        items: [
          { icon: "money", title: "مرتب ثابت، ويومك فاضي", text: `${salary} جنيه لـ ${perDay} بس.` },
          { icon: "chart", title: "Commission على كل Enrollment", text: `${n.commissionCourse} جنيه للبرنامج، و${n.commissionPlus} جنيه لباقة Plus.` },
          { icon: "people", title: "Leads جاهزة", text: "العملاء جايين من إعلاناتنا. مفيش Cold Calls." },
          { icon: "book", title: "Training كامل", text: "على كل البرامج قبل ما تستلم أول عميل." },
          { icon: "pin", title: "Remote بالكامل", text: "تشتغل من بيتك من أي محافظة." },
          { icon: "document", title: "KPIs واضحة", text: "مكتوبة من أول يوم، وأول أسبوعين تجربة مدفوعة." },
        ] satisfies { icon: IconName; title: string; text: string }[],
      },
      programs: {
        title: "البرامج اللي هتبيعها",
        items: [
          { name: "CPHQ Preparation", audience: "Quality Specialists و Managers" },
          { name: "Healthcare Quality", audience: "دكاترة وصيادلة وتمريض" },
          { name: "Hospital Management", audience: "رؤساء أقسام ومديرين" },
          { name: "Infection Control", audience: "Infection Control Teams" },
          { name: "Healthcare Supply Chain", audience: "مسؤولين المشتريات والمخازن" },
        ],
      },
      example: {
        title: "مثال من الشغل",
        persona: "استشارية أطفال، 12 سنة خبرة",
        chat: [
          { from: "client", text: "بفكر أتحول للإدارة. أبدأ بـ CPHQ ولا Hospital Management؟" },
          { from: "advisor", text: "قبل ما أرشح لحضرتك: هدفك Management Role، ولا الشغل في الـ Quality Department؟" },
          { from: "client", text: "عايزة أتجه للـ Management، وأبقى Medical Director." },
          { from: "advisor", text: "يبقى Hospital Management أقرب لهدفك، والـ CPHQ خطوة بعدها لو حبيتي تتخصصي في الجودة. نراجع الـ Curriculum في مكالمة قصيرة؟" },
        ] as { from: "client" | "advisor"; text: string }[],
        caption: "ده المستوى اللي بندور عليه: سأل الأول، وبعدين رشح بسبب واضح.",
      },
      steps: {
        title: "خطوات التقديم",
        items: [
          { title: "1. التقديم أونلاين", text: "4 أسئلة، وSales Case، وتسجيل بالإنجليزي، والـ CV." },
          { title: "2. الرد عليك", text: "بنراجع كل طلب كامل ونرد خلال 3 أيام عمل." },
          { title: "3. Interview", text: "تعمل لنا Pitch لبرنامج واحد من برامجنا." },
          { title: "4. البداية", text: "Training، وبعده أسبوعين تجربة مدفوعة." },
        ],
      },
      banner: { title: "شايف نفسك في الوظيفة دي؟", text: "جهّز الـ CV ومكان هادي للتسجيل، وابدأ." },
      footer: { rights: `© ${school}. كل الحقوق محفوظة.`, privacy: "سياسة الخصوصية" },
      mobileBar: perDay,
    },
    apply: {
      detailsLink: "تفاصيل الوظيفة",
      summary: `${hours}، Remote`,
      progressLabel: "وصلت لفين في التقديم",
      steps: [
        { name: "Quick Check", time: "حوالي 10 دقايق" },
        { name: "Sales Case", time: "حوالي 8 دقايق" },
        { name: "English", time: "حوالي 4 دقايق" },
        { name: "بياناتك", time: "حوالي دقيقتين" },
      ],
      next: "كمّل",
      back: "رجوع",
      fit: {
        title: "الوظيفة مناسبة ليك؟",
        intro: "جاوب بصراحة، لأننا هنختبر الإجابات دي في الخطوات الجاية.",
        required: "اختار إجابة",
        questions: [
          {
            name: "english",
            legend: "مستواك في الإنجليزي",
            choices: [
              { value: "basic", label: "Basic" },
              { value: "intermediate", label: "Intermediate: بقرا وبفهم" },
              { value: "very_good", label: "Very Good: بتكلم وبكتب" },
              { value: "excellent", label: "Fluent: بشتغل بيه كل يوم" },
            ],
          },
          {
            name: "salesExperience",
            legend: "خبرتك في الـ Sales",
            choices: [
              { value: "none", label: "مفيش" },
              { value: "under_1_year", label: "أقل من سنة" },
              { value: "1_to_3_years", label: "من سنة لـ 3 سنين" },
              { value: "over_3_years", label: "أكتر من 3 سنين" },
            ],
          },
          {
            name: "soldTo",
            legend: "أكتر ناس بعت لهم؟",
            choices: [
              { value: "individuals", label: "أفراد عاديين" },
              { value: "students", label: "طلبة ومتدربين" },
              { value: "businesses", label: "شركات و Professionals" },
              { value: "healthcare", label: "دكاترة ومستشفيات" },
            ],
          },
          {
            name: "availability",
            legend: `تقدر تلتزم بالمواعيد ${hours}؟`,
            choices: [
              { value: "yes", label: "أيوه" },
              { value: "no", label: "لأ" },
            ],
          },
        ] as { name: "english" | "salesExperience" | "soldTo" | "availability"; legend: string; choices: Choice[] }[],
      },
      notFit: {
        title: "الوظيفة دي مش مناسبة ليك دلوقتي",
        reasons: {
          english: "الشغل مع عملاءنا وبرامجنا محتاج مستوى أعلى في الإنجليزي.",
          experience: "الشغل ده محتاج خبرة Sales سنة على الأقل.",
          availability: `الشغل محتاج تكون موجود ${hours} كل يوم شغل.`,
        } satisfies Record<StopReason, string>,
        note: "قلنا نقولك من دلوقتي بدل ما تكمل طلب مش هنقدر نقبله. لو الوضع اتغير، قدّم تاني في أي وقت.",
        wrong: "اخترت إجابة غلط؟",
        review: "راجع إجاباتك",
      },
      salesCase: {
        title: "رد على العميلة دي",
        intro: "Case تدريبية. اكتب ردك زي ما هتبعته على واتساب.",
        persona: "Quality Manager في مستشفى في الرياض، 8 سنين خبرة",
        message: "«أنا شغالة في الجودة من 8 سنين وعندي كل المراجع. ليه أدفع في كورس CPHQ وأنا أقدر أذاكر لوحدي؟»",
        label: "ردك على العميلة",
        hint: "بنقيّم إزاي فهمت الـ Objection ورديت عليه، مش معلوماتك عن الشهادة.",
        count: (words: number) => `${words} كلمة، والمطلوب من ${n.replyWords.min} لـ ${n.replyWords.max}`,
        error: `اكتب رد من ${n.replyWords.min} لـ ${n.replyWords.max} كلمة`,
      },
      english: {
        title: "سمّعنا الإنجليزي بتاعك",
        intro: `تسجيل واحد لحد ${n.voice.maxSeconds} ثانية، وتقدر تعيده قبل ما تبعته.`,
        question: "Tell us about a hesitant customer you convinced. What was holding them back, and what did you say?",
        start: "ابدأ التسجيل",
        stop: "وقّف التسجيل",
        again: "سجّل تاني",
        permissionNote: "هنطلب إذن المايك لما تبدأ.",
        asking: "مستنيين إذن المايك...",
        recording: `بنسجّل... أقل حاجة ${n.voice.minSeconds} ثانية.`,
        ready: "اسمع تسجيلك قبل ما تكمل.",
        upload: "أو ارفع ملف صوتي جاهز",
        fair: "بنقيّم وضوحك وقدرتك على الشرح، مش الـ Accent ولا صوتك.",
        errors: {
          required: "سجّل إجابتك أو ارفع ملف صوتي",
          denied: "مقدرناش نوصل للمايك. اسمح بيه من إعدادات المتصفح، أو ارفع ملف صوتي جاهز.",
          unsupported: "المتصفح ده مش بيدعم التسجيل. ارفع ملف صوتي جاهز.",
          failed: "التسجيل ماشتغلش. جرّب تاني، أو ارفع ملف صوتي جاهز.",
          too_short: `التسجيل أقل من ${n.voice.minSeconds} ثانية. سجّل تاني.`,
          too_long: `الملف أطول من ${n.voice.maxSeconds} ثانية. ارفع ملف أقصر.`,
          too_large: `الملف أكبر من ${n.voice.maxBytes / 1024 / 1024} ميجا.`,
          type: "الملف ده مش تسجيل صوتي نقدر نقراه. جرّب ملف تاني.",
          lost: "التسجيل اتمسح لما الصفحة اتعملها Refresh. سجّل تاني.",
        },
      },
      details: {
        title: "بياناتك والـ CV",
        intro: "آخر خطوة، وبعدها طلبك يوصل للفريق.",
        fields: {
          name: { label: "الاسم بالكامل", placeholder: "", error: "اكتب اسمك بالكامل" },
          phone: { label: "رقم واتساب", placeholder: "01XXXXXXXXX", error: "اكتب رقم موبايل مصري من 11 رقمًا" },
          email: { label: "الإيميل", placeholder: "name@email.com", error: "اكتب إيميل صحيح" },
          area: { label: "المدينة والمنطقة", placeholder: "", error: "اكتب مدينتك ومنطقتك" },
          linkedin: { label: "رابط LinkedIn (اختياري)", placeholder: "linkedin.com/in/", error: "اكتب رابط LinkedIn صحيح" },
        },
        cv: {
          label: "الـ CV",
          choose: "اختار ملف الـ CV",
          change: "غيّر الملف",
          hint: `PDF أو Word، لحد ${n.cvMaxBytes / 1024 / 1024} ميجا`,
          errors: {
            required: "ارفع الـ CV",
            too_large: `الملف أكبر من ${n.cvMaxBytes / 1024 / 1024} ميجا`,
            type: "ارفع ملف PDF أو Word",
          },
        },
        consent: {
          label: `موافق إن IMETS تستخدم بياناتي وتسجيلي لتقييم طلبي، وتمسحهم بعد ${n.retentionMonths} شهور. فيه نظام AI بيساعد في ترتيب الطلبات، والقرار للفريق.`,
          error: "لازم توافق عشان نقدر نراجع طلبك",
        },
        submit: "ابعت الطلب",
        sending: "بنبعت طلبك...",
        retry: "جرّب تاني",
        failed: "الإرسال ماكملش. بياناتك لسه هنا، جرّب تاني.",
        busy: "محاولات كتير في وقت قصير. استنى شوية وجرّب تاني.",
      },
      success: {
        title: "طلبك وصل",
        text: "هنراجع ردك وتسجيلك، ونرد عليك على واتساب خلال 3 أيام عمل.",
        interviewTitle: "لو وصلت للـ Interview",
        interviewBefore: "هنطلب منك تعمل لنا Pitch لبرنامج واحد كأننا عملاء. اختار برنامج من ",
        interviewLink: "صفحة برامجنا",
        interviewHref: "/ar/courses",
        interviewAfter: " واقرا الـ Outline بتاعه قبل الميعاد.",
      },
    },
  };
}

export type Job = ReturnType<typeof healthcareProgramAdvisor>;

export const JOBS: Job[] = [healthcareProgramAdvisor()];

export function findJob(slug: string): Job | undefined {
  return JOBS.find((job) => job.slug === slug);
}

export function openJobs(): Job[] {
  return JOBS.filter((job) => job.isOpen);
}

export const jobPath = (slug: string) => `/ar/jobs/${slug}`;
export const applyPath = (slug: string) => `/ar/jobs/${slug}/apply`;

/** The footer link into the jobs section. */
export const JOIN_LINK = { href: "/ar/jobs", label: "انضم لفريقنا" };
export const PRIVACY_PATH = "/ar/policy/privacy";
