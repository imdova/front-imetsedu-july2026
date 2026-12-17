/** Infection Control Diploma: page content and its Knowledge Center. */

import type { CourseContent, FaqItem, KnowledgeGroup } from "./types.ts";
import { isAr, whyChooseReasons, whyThisDiplomaCards } from "./shared.ts";
import { DIPLOMA_GROUPS, diplomaSalesFaq } from "./diploma-shared.ts";

/**
 * Bespoke Infection Control Diploma content.
 *
 * Note the honesty line this page has to walk: this is an IMETS training
 * diploma, not a credential from a certification board. CIC is the board
 * credential (CBIC). The FAQ says so plainly rather than blurring the two —
 * a reader who confuses them will be disappointed at the point of applying for
 * a job, which is a worse outcome than losing the lead here.
 *
 * Deliberately absent: any claim that a licensing authority (SCFHS, DHA, QCHP,
 * MOH) recognises or accredits this diploma. No such approval has been shown to
 * me, and inventing one is the kind of claim a regulator acts on. If IMETS holds
 * a specific accreditation, add it here by name with its reference.
 */
export function infectionControlDiplomaContent(locale: string): CourseContent {
  const ar = isAr(locale);
  return {
    knowledgeCenter: infectionControlKnowledgeCenter(ar),
    knowledgeGroups: infectionControlKnowledgeGroups(ar),
    knowledgeTitle: ar
      ? "مركز معرفة مكافحة العدوى"
      : "Infection Control Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن دبلومة مكافحة العدوى — محتواها، ولمن هي، والفرص المهنية التي تفتحها، وشهادة IMETS، ولماذا تهمّ الوقاية من العدوى."
      : "Everything you need to know about the Infection Control Diploma — what it covers, who it's for, the careers it opens, your IMETS certificate, and why infection prevention matters.",
    knowledgeCta: ar
      ? "جاهز لبدء مسارك في مكافحة العدوى؟"
      : "Ready to Start Your Infection Control Career?",
    salesFaq: diplomaSalesFaq(
      ar,
      "This program is ideal for nurses and healthcare professionals working in — or moving into — infection prevention and control: infection control nurses, quality and patient-safety staff, and clinicians who want a structured foundation. If your role touches infection prevention in a hospital or clinic it is built for you, and fresh graduates aiming for an infection-control career are welcome too.",
      "البرنامج مثالي للممرضين ومتخصصي الرعاية الصحية العاملين في — أو المنتقلين إلى — الوقاية من العدوى ومكافحتها: ممرضو مكافحة العدوى، وكوادر الجودة وسلامة المرضى، والإكلينيكيون الراغبون في أساس منظّم. وإذا كان دورك يمسّ الوقاية من العدوى في مستشفى أو عيادة فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في مكافحة العدوى.",
    ),
    // 55 chars + brand, so the SERP shows it whole; the primary keyword leads.
    // "Online Live Program for Healthcare Professionals" lives in the
    // description instead — there is no room for it in a 60-char title.
    // Note this deliberately drops the admin panel's "Earn an international
    // certificate": no licensing-authority approval has been evidenced, and the
    // FAQ on this same page says so. The two must not contradict each other.
    pageSeo: {
      metaTitleEn: "Infection Control Diploma Online | IMETS",
      metaTitleAr: "دبلومة مكافحة العدوى أونلاين | IMETS",
      metaDescriptionEn:
        "IMETS Infection Control Diploma: live online classes for healthcare professionals. Practical infection prevention skills, expert instructors, certificate.",
      metaDescriptionAr:
        "دبلومة مكافحة العدوى من IMETS: جلسات مباشرة أونلاين لمتخصصي الرعاية الصحية. مهارات عملية في الوقاية من العدوى، ومدرّبون خبراء، وشهادة إتمام.",
    },
    headings: {
      whyChoose: ar
        ? "لماذا تختار دبلومة مكافحة العدوى من IMETS"
        : "Why Choose the IMETS Infection Control Diploma",
      audience: ar
        ? "لمن دبلومة مكافحة العدوى هذه"
        : "Who Should Join This Infection Control Diploma",
      learn: ar
        ? "ماذا ستتعلّم في دبلومة مكافحة العدوى"
        : "What You'll Learn in This Infection Control Diploma",
      careers: ar
        ? "الفرص المهنية بعد دبلومة مكافحة العدوى"
        : "Career Opportunities After an Infection Control Diploma",
    },
    // Verified against the live catalogue on 2026-07-16. `healthcare-quality-diploma`
    // and `healthcare-hr-diploma` do NOT exist — the real slugs carry "-management-".
    relatedSlugs: [
      "cic-preparation",
      "healthcare-quality-management-diploma",
      "hospital-management-diploma",
      "healthcare-hr-management-diploma",
    ],
    finalCta: {
      heading: ar
        ? "مستعد لبناء مسارك المهني في مكافحة العدوى؟"
        : "Ready to Build Your Infection Control Career?",
      body: ar
        ? "انتقل من الرعاية المباشرة إلى الوقاية من العدوى — بجلسات مباشرة أسبوعية بينما تواصل عملك."
        : "Move from bedside care into infection prevention — with live weekly sessions you can take while you work.",
    },
    audience: null,
    about: {
      summary: ar
        ? "عدوى الرعاية الصحية من أكثر ما يُقاس في برامج الاعتماد بمستشفيات الخليج والشرق الأوسط. المنشآت تحتاج متخصص وقاية من العدوى يقود الوقاية من العدوى في المستشفى يوميًا — ترصّد العدوى، ووبائيات المستشفيات، وسلامة المرضى — لا من يعرفها نظريًا فقط."
        : "Healthcare-associated infections are among the most closely measured outcomes in GCC and Middle East hospital accreditation. Facilities need an infection prevention professional who can run hospital infection prevention day to day — infection surveillance, hospital epidemiology and patient safety — not only know it in theory.",
      more: ar
        ? [
            "دبلومة مكافحة العدوى من IMETS تنقلك من الممارسة الإكلينيكية إلى الوقاية من العدوى: التحقيق في الفاشيات، والتعقيم، وصحة العاملين — بمنهج قابل للتطبيق داخل منشأتك من الأسبوع الأول، سواء كنت تستهدف دور ممرض مكافحة عدوى أو أخصائي وقاية من العدوى.",
          ]
        : [
            "The IMETS Infection Control Diploma moves you from clinical practice into infection prevention: outbreak investigation, sterilisation and occupational health — taught so you can apply it inside your own facility from week one, whether you are aiming at an infection control nurse or infection prevention specialist role.",
          ],
    },
    faqs: [
      {
        title: ar ? "من يمكنه الالتحاق" : "Who can join",
        items: [
          {
            q: ar
              ? "هل هذه الدبلومة مناسبة للتمريض؟"
              : "Is this diploma suitable for nurses?",
            a: ar
              ? "نعم — التمريض هو أكثر من يلتحق بها. فريق التمريض أقرب الناس لسلامة المرضى يوميًا، والدبلومة مصمّمة لتنقلك من الرعاية المباشرة إلى دور مخصص في الوقاية من العدوى."
              : "Yes — nurses are the largest group who take it. Nursing sits closest to patient safety day to day, and the diploma is built to move you from bedside care into a dedicated infection prevention role.",
          },
          {
            q: ar ? "هل يمكن للأطباء الالتحاق؟" : "Can doctors join?",
            a: ar
              ? "نعم. الأطباء والصيادلة وأخصائيو المختبرات والصحة العامة والإداريون يلتحقون جميعًا. مكافحة العدوى عمل متعدد التخصصات — القرار الإكلينيكي والسياسة والبيانات تلتقي فيه."
              : "Yes. Doctors, pharmacists, laboratory and public-health specialists and administrators all take it. Infection control is multidisciplinary work — clinical judgement, policy and data meet in it.",
          },
        ],
      },
      {
        title: ar ? "الشهادة والاعتراف" : "Certificate & recognition",
        items: [
          {
            q: ar
              ? "ما الفرق بين شهادة CIC ودبلومة مكافحة العدوى؟"
              : "What's the difference between CIC and the Infection Control Diploma?",
            a: ar
              ? "شيئان مختلفان. CIC شهادة اعتماد يصدرها مجلس مستقل هو CBIC: تتقدّم لامتحانه بشروط أهلية يضعها المجلس (مسؤولية مباشرة، وتعليم صحي، وخبرة عمل)، وهو من يمنح اللقب. أما دبلومة مكافحة العدوى فهي برنامج تدريبي من IMETS: تُعلّمك الممارسة ولا تشترط خبرة سابقة للالتحاق، وتحصل في نهايتها على شهادة إتمام من IMETS — لا على لقب CIC. كثيرون يبدأون بالدبلومة لبناء الأساس، ثم يتقدّمون لامتحان CIC حين تكتمل شروط أهليتهم."
              : "They are two different things. CIC is a certification awarded by an independent board, CBIC: you sit their exam under eligibility rules they set (direct responsibility, health-related education, work experience), and they grant the credential. The Infection Control Diploma is an IMETS training program: it teaches the practice, needs no prior experience to join, and ends in an IMETS certificate of completion — not the CIC title. Many people take the diploma to build the foundation, then sit the CIC exam once they meet CBIC's eligibility.",
          },
          {
            q: ar
              ? "هل الدبلومة معترف بها في دول الخليج؟"
              : "Is this diploma recognized in GCC countries?",
            a: ar
              ? "نكون دقيقين هنا: الشهادة يصدرها IMETS وهي قابلة للتحقق، وطلابنا يعملون في منشآت عبر الخليج والشرق الأوسط. لكن «الاعتراف» يعني أشياء مختلفة — تقدير جهة العمل للتدريب شيء، واعتماد جهة ترخيص مثل SCFHS أو DHA أو QCHP شيء آخر تحدده تلك الجهة وحدها لا نحن. إن كان هدفك متطلبًا تنظيميًا محددًا، تحقّق منه مع جهتك أولًا. وإن كان هدفك لقبًا من مجلس اعتماد دولي، فذلك هو CIC من CBIC."
              : 'Let us be precise. The certificate is issued by IMETS and is verifiable, and our students work in facilities across the GCC and wider Middle East. But "recognized" means different things: an employer valuing the training is one thing; approval by a licensing authority such as SCFHS, DHA or QCHP is another, and that is decided by those authorities, not by us. If you need it for a specific regulatory requirement, confirm with that authority first. If what you want is a title from an international certifying board, that is CIC from CBIC.',
          },
          {
            q: ar ? "هل سأحصل على شهادة؟" : "Will I receive a certificate?",
            a: ar
              ? "نعم — شهادة إتمام موثّقة من IMETS يمكن التحقق منها، تضيفها إلى سيرتك الذاتية وLinkedIn."
              : "Yes — a verifiable IMETS certificate of completion, to add to your CV and LinkedIn.",
          },
        ],
      },
      {
        title: ar ? "الدراسة" : "Studying",
        items: [
          {
            q: ar
              ? "هل يمكنني الدراسة أثناء العمل؟"
              : "Can I study while working?",
            a: ar
              ? "نعم — هذا هو التصميم. جلسات مباشرة أسبوعية خارج ساعات العمل المعتادة، وكل جلسة تُسجَّل وتُضاف إلى حسابك، فإن فاتتك مناوبة أو جلسة تتابعها لاحقًا بوتيرتك."
              : "Yes — that is the design. Live weekly sessions outside typical working hours, and every session is recorded and added to your account, so a shift that clashes with a class costs you nothing.",
          },
        ],
      },
    ],
    outcomes: ar
      ? [
          "بناء وتشغيل برنامج مكافحة العدوى في منشأتك",
          "تصميم المراقبة الوبائية وتفسير بياناتها",
          "التحقيق في الفاشيات والاستجابة لها",
          "تطبيق سياسات التنظيف والتطهير والتعقيم",
          "إدارة صحة العاملين والتعرّض المهني",
          "تجهيز منشأتك لمتطلبات الاعتماد",
        ]
      : [
          "Build and run an infection control program in your facility",
          "Design infection surveillance and interpret its data",
          "Investigate and respond to outbreaks using hospital epidemiology",
          "Apply cleaning, disinfection and sterilisation policy",
          "Manage occupational health and exposure",
          "Prepare your facility for accreditation requirements",
        ],
    demandLine: ar
      ? "مع توسّع برامج الاعتماد مثل JCI وCBAHI وGAHAR، تستمر الحاجة لمتخصصي مكافحة العدوى في مستشفيات الخليج والشرق الأوسط."
      : "As accreditation programs like JCI, CBAHI and GAHAR expand, hospitals across the GCC and wider Middle East keep hiring for infection control roles.",
    whyChoose: whyChooseReasons(locale),
    whyThisDiploma: whyThisDiplomaCards(locale),
    // Progression, not a list of job titles: it starts where most readers
    // actually are (still at the bedside) so they can locate themselves on it.
    careerRoles: [
      { title: ar ? "ممرض إكلينيكي" : "Clinical Nurse" },
      { title: ar ? "ممرض مكافحة عدوى" : "Infection Control Nurse" },
      {
        title: ar
          ? "أخصائي وقاية من العدوى أول"
          : "Senior Infection Prevention Specialist",
      },
      { title: ar ? "رئيس قسم" : "Department Lead" },
      { title: ar ? "استشاري" : "Consultant" },
    ],
    careerOpportunities: [],
    seoSections: [],
  };
}

/* ---- Infection Control Diploma ---- */
function infectionControlKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  return DIPLOMA_GROUPS(ar, "🦠", "practice", "In Practice", "في الممارسة", "🛡️");
}
function infectionControlKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar ? "ما هي دبلومة مكافحة العدوى؟" : "What is the Infection Control Diploma?",
      group: "overview",
      a: ar
        ? "دبلومة مكافحة العدوى هي برنامج تدريبي منظّم من IMETS يبني المعرفة والمهارات العملية اللازمة للوقاية من العدوى ومكافحتها في المنشآت الصحية. تمنحك الدبلومة أساسًا تطبيقيًا متكاملًا في الوقاية من العدوى — من كيفية انتشار العدوى إلى كيفية إيقافها — لتحمي المرضى والطاقم بثقة.\n\nعبر الدبلومة تدرس ركائز مكافحة العدوى في المستشفى: سلسلة العدوى، والاحتياطات القياسية والقائمة على طريقة الانتقال، ونظافة اليدين، والتنظيف والتطهير والتعقيم، وترصّد العدوى المرتبطة بالرعاية الصحية (HAIs)، والاستجابة للفاشيات. وتركّز دبلومة مكافحة العدوى على كيفية عمل هذه الممارسات فعليًا في الأجنحة والعيادات وغرف العمليات لا على النظرية وحدها.\n\nدبلومة مكافحة العدوى مثالية للقادمين الجدد وللعاملين بالفعل في الوقاية من العدوى الراغبين في مؤهل رسمي متكامل، وهي أساس قوي لمن يخطط لاحقًا للحصول على مؤهل CIC الدولي. وعند الإتمام تنال شهادة إتمام موثّقة من IMETS Medical School. (الدبلومة تدريب من IMETS؛ أما شهادة CIC فيمنحها مجلس CBIC بشكل منفصل.)"
        : "The Infection Control Diploma is a structured IMETS training program that builds the practical knowledge and skills needed to prevent and control infection in healthcare settings. It gives you a complete, applied foundation in infection prevention — from how infections spread to how to stop them — so you can protect patients and staff with confidence.\n\nAcross the diploma you study the core pillars of hospital infection control: the chain of infection, standard and transmission-based precautions, hand hygiene, cleaning, disinfection and sterilization, surveillance of healthcare-associated infections (HAIs), and outbreak response. Rather than theory alone, the Infection Control Diploma focuses on how these practices work on real wards, in clinics, and in operating theatres.\n\nThe Infection Control Diploma suits both professionals new to the field and those already working in infection prevention who want a formal, well-rounded qualification, and it lays a strong foundation for anyone later pursuing the international CIC credential. On completion you earn a verifiable certificate of completion from IMETS Medical School. (The diploma is IMETS training; the CIC certification is awarded separately by CBIC.)",
    },
    {
      q: ar ? "ماذا تغطّي دبلومة مكافحة العدوى؟" : "What does the Infection Control Diploma cover?",
      group: "curriculum",
      a: ar
        ? "تغطّي دبلومة مكافحة العدوى نطاق الوقاية من العدوى ومكافحتها كما يُمارَس في المستشفيات الحديثة. تبدأ بالعلم — الكائنات الدقيقة، وسلسلة العدوى، وكيف تتطوّر العدوى المرتبطة بالرعاية الصحية (HAIs) — ثم تنتقل إلى الأنظمة العملية التي تحافظ على سلامة المرضى.\n\nتشمل الوحدات الأساسية الاحتياطات القياسية والقائمة على طريقة الانتقال، وبرامج نظافة اليدين، ومعدّات الحماية الشخصية، والتنظيف والتطهير والتعقيم الآمن للأدوات. كما تغطّي الدبلومة الترصّد: كيفية اكتشاف HAIs وتتبّع معدلات العدوى واستخدام البيانات لدفع التحسين. وتدرس احتياطات العزل، والتنظيف البيئي، والحقن الآمن، والوقاية من عدوى الأجهزة (مثل حزم القسطرة وأجهزة التنفّس).\n\nوأخيرًا تتناول دبلومة مكافحة العدوى التحقيق في الفاشيات والاستجابة لها، وتثقيف الطاقم، وكيف تدعم مكافحة العدوى برامج الاعتماد مثل CBAHI وGAHAR وJCI. وبنهايتها تفهم لا الممارسات الفردية فحسب، بل كيف يتكامل برنامج الوقاية من العدوى المنسّق عبر المنشأة كلها."
        : "The Infection Control Diploma covers the full scope of infection prevention and control as it is practiced in modern hospitals. You begin with the science — microorganisms, the chain of infection, and how healthcare-associated infections (HAIs) develop — then move into the practical systems that keep patients safe.\n\nCore modules include standard and transmission-based precautions, hand hygiene programs, personal protective equipment, and the safe cleaning, disinfection, and sterilization of equipment. The diploma also covers surveillance: how to detect HAIs, track infection rates, and use data to drive improvement. You study isolation precautions, environmental cleaning, safe injection practice, and device-related infection prevention such as catheter and ventilator bundles.\n\nFinally, the Infection Control Diploma addresses outbreak investigation and response, staff education, and how infection control supports accreditation programs such as CBAHI, GAHAR, and JCI. By the end you understand not just individual practices but how a coordinated infection prevention program fits together across a whole facility.",
    },
    {
      q: ar ? "لمن دبلومة مكافحة العدوى؟" : "Who should enroll in the Infection Control Diploma?",
      group: "audience",
      a: ar
        ? "دبلومة مكافحة العدوى مصمّمة لمتخصصي الرعاية الصحية الراغبين في الوقاية من العدوى وحماية المرضى — سواء كنت تدخل المجال أو تقوّي خبرة قائمة. التمريض هو الفئة الأكبر، خاصةً المنتقلين إلى أدوار ممرض مكافحة العدوى أو الممرض المرجعي، لكن الدبلومة تناسب طيفًا واسعًا من الإكلينيكيين.\n\nيستفيد الأطباء والصيادلة وعلماء المختبرات وممارسو الصحة العامة الذين يمسّ عملهم الوقاية من العدوى، وكذلك كوادر الجودة وسلامة المرضى الذين يحتاجون أساسًا متينًا في مكافحة العدوى بالمستشفى. ويستفيد مشرفو النظافة والخدمات المساندة المسؤولون عن التنظيف والتطهير من فهم «السبب» خلف البروتوكولات.\n\nلا تتطلّب دبلومة مكافحة العدوى خلفية متقدّمة للبدء — فهي تبني من الأساسيات إلى الممارسة التطبيقية، لذا نرحّب بالقادمين الجدد وحديثي التخرج الذين يستهدفون مسارًا في مكافحة العدوى. فإذا كان عملك اليومي يمسّ سلامة المرضى وتريد أساسًا منظّمًا ومعترفًا به في الوقاية من العدوى، فهذه الدبلومة لك."
        : "The Infection Control Diploma is designed for healthcare professionals who want to prevent infection and protect patients — whether you are entering the field or strengthening existing experience. Nurses are the largest group, especially those moving into infection control nurse or link-nurse roles, but the diploma suits a wide range of clinicians.\n\nPhysicians, pharmacists, laboratory scientists, and public-health practitioners whose work touches infection prevention all benefit, as do quality and patient-safety staff who need a solid grounding in hospital infection control. Facility and housekeeping supervisors responsible for cleaning and disinfection also gain from understanding the reasoning behind the protocols.\n\nNo advanced background is required to start the Infection Control Diploma — it builds from fundamentals to applied practice, so motivated newcomers and fresh graduates aiming for an infection-control career are welcome. If your daily work touches patient safety and you want a structured, recognized foundation in infection prevention, this diploma is for you.",
    },
    {
      q: ar
        ? "ما الفرص المهنية بعد دبلومة مكافحة العدوى؟"
        : "What career opportunities follow the Infection Control Diploma?",
      group: "career",
      a: ar
        ? "الوقاية من العدوى من أكثر مجالات الرعاية الصحية طلبًا، ودبلومة مكافحة العدوى تساعدك على تهيئة نفسك لها. فالمستشفيات والعيادات ومرافق الرعاية طويلة الأمد وجهات الصحة العامة كلها تحتاج كوادر مدرّبة لتشغيل أنشطة الوقاية من العدوى ومكافحتها، خصوصًا مع ارتفاع معايير الاعتماد في الخليج ومصر.\n\nمع الدبلومة تكون مؤهّلًا لأدوار مثل ممرض مكافحة العدوى، أو ممارس الوقاية من العدوى، أو الممرض المرجعي لمكافحة العدوى داخل الفريق الإكلينيكي. ويمكن لأصحاب الخبرة التقدّم نحو منسّق أو مشرف مكافحة العدوى، لدعم أو قيادة برنامج الوقاية من العدوى في المنشأة. كما تعزّز المهارات مسارات مجاورة في الجودة وسلامة المرضى والاعتماد.\n\nوتبني دبلومة مكافحة العدوى الأساس الذي يستخدمه كثيرون قبل السعي لمؤهل CIC الدولي، الذي قد يوسّع الفرص المتقدّمة أكثر. ويبقى التوظيف والترقّي معتمدين على خبرتك وسوقك المحلي — الدبلومة تُعِدّك وتوثّق تعلّمك، ولا تَعِد بوظيفة بعينها."
        : "Infection prevention is one of the most in-demand areas of healthcare, and the Infection Control Diploma helps you position yourself for it. Hospitals, clinics, long-term care facilities, and public-health bodies all need trained professionals to run infection prevention and control activities, especially as accreditation standards rise across the Gulf and Egypt.\n\nWith the diploma, you are prepared for roles such as infection control nurse, infection prevention practitioner, or infection control link nurse within a clinical team. Experienced professionals can move toward infection control coordinator or supervisor positions, supporting or leading a facility's infection prevention program. The skills also strengthen adjacent careers in quality, patient safety, and accreditation.\n\nThe Infection Control Diploma also builds the foundation many professionals use before pursuing the international CIC credential, which can further expand senior opportunities. Hiring and advancement always depend on your experience and local market — the diploma prepares and certifies your learning; it does not promise a specific job.",
    },
    {
      q: ar ? "ما الشهادة التي ستحصل عليها؟" : "What certificate will you receive?",
      group: "certificate",
      a: ar
        ? "عند إتمام دبلومة مكافحة العدوى تحصل على شهادة إتمام موثّقة يمكن التحقّق منها من IMETS Medical School. توثّق أنك درست وأظهرت الكفاءات الأساسية للوقاية من العدوى ومكافحتها، ويمكنك إضافتها إلى سيرتك الذاتية وحسابك على LinkedIn لإثبات تدريبك.\n\nشهادة IMETS اعتراف بالمعرفة والمهارات التي بنيتها عبر الدبلومة. تصدرها IMETS بوصفها جهة تدريب مستقلة، وهي منفصلة عن أي شهادة مهنية خارجية. وتحديدًا، دبلومة مكافحة العدوى ليست هي مؤهل CIC، الذي يمنحه مجلس CBIC بعد اجتياز امتحانه.\n\nويتعامل كثير من المتخصصين مع دبلومة مكافحة العدوى كأساس قوي ومنظّم، ثم يسعون لاحقًا لشهادة CIC للحصول على مؤهل معترف به دوليًا. وسواء توقّفت عند الدبلومة أو واصلت نحو CIC، يمنحك التدريب مهارات وقاية من العدوى تطبيقية ومحدّثة تقدّرها المستشفيات."
        : "On completing the Infection Control Diploma you receive a verifiable certificate of completion from IMETS Medical School. It documents that you have studied and demonstrated the core competencies of infection prevention and control, and you can add it to your CV and LinkedIn to evidence your training.\n\nThe IMETS certificate recognizes the knowledge and skills you have built through the diploma. It is issued by IMETS as an independent training provider and is separate from any external professional certification. In particular, the Infection Control Diploma is not the same as the CIC credential, which is awarded by CBIC after passing its own examination.\n\nMany professionals treat the Infection Control Diploma as a strong, structured foundation and later pursue the CIC certification to gain an internationally recognized credential. Whether you stop at the diploma or continue toward CIC, the training gives you applied, up-to-date infection prevention skills that hospitals value.",
    },
    {
      q: ar
        ? "لماذا تُعدّ مكافحة العدوى مهمة في المستشفيات؟"
        : "Why is infection control important in hospitals?",
      group: "practice",
      a: ar
        ? "مكافحة العدوى من أهم ضمانات الرعاية الصحية الحديثة، لأن المستشفيات تجمع في مكان واحد مرضى أكثر هشاشة، وإجراءات باضعة، وكائنات مقاومة. ومكافحة العدوى الفعّالة في المستشفى تمنع العدوى المرتبطة بالرعاية الصحية (HAIs) التي قد تُطيل الإقامة وترفع التكاليف وتُودي بالأرواح.\n\nوالوقاية القوية من العدوى تحمي المرضى والطاقم المعرّض يوميًا للمُمْرِضات. فبدون مكافحة عدوى موثوقة، قد يتحوّل خطأ واحد إلى فاشية تنتشر عبر الأجنحة والعناية المركزة. وتخفض مكافحة العدوى في المستشفى معدلات HAIs عبر ممارسات قائمة على الأدلّة — نظافة اليدين، والتقنية المعقّمة، واحتياطات العزل، والحقن الآمن، والتنظيف البيئي — وكلها مصمّمة لكسر سلسلة الانتقال.\n\nومكافحة العدوى محورية للاعتماد أيضًا: فبرامج مثل CBAHI وGAHAR وJCI تفحص أداء الوقاية من العدوى عن كثب. كما أن HAIs محرّك لمقاومة مضادات الميكروبات، فتدعم مكافحة العدوى الجيدة ترشيد المضادات الحيوية. وهذا بالضبط هو العمل التطبيقي الذي تُعِدّك له دبلومة مكافحة العدوى."
        : "Infection control is one of the most important safeguards in modern healthcare, because hospitals bring together vulnerable patients, invasive procedures, and resistant organisms in one place. Effective hospital infection control prevents healthcare-associated infections (HAIs) that can prolong stays, raise costs, and cost lives.\n\nStrong infection prevention protects patients and the staff who face daily exposure to pathogens. Without reliable infection control, a single lapse can become an outbreak that spreads across wards and intensive care. Hospital infection control reduces HAIs through evidence-based practices — hand hygiene, sterile technique, isolation precautions, safe injection, and environmental cleaning — each designed to break the chain of transmission.\n\nInfection control is also central to accreditation: programs such as CBAHI, GAHAR, and JCI examine infection prevention performance closely. HAIs drive antimicrobial resistance too, so good infection control supports antibiotic stewardship. This is exactly the practical work the Infection Control Diploma prepares you to do.",
    },
    {
      q: ar ? "ماذا يفعل ممرض مكافحة العدوى؟" : "What does an infection control nurse do?",
      group: "practice",
      a: ar
        ? "ممرض مكافحة العدوى إكلينيكي يقود العمل اليومي للوقاية من العدوى ومكافحتها في المنشأة الصحية. وهدفه الأساسي خفض العدوى المرتبطة بالرعاية الصحية (HAIs) وحماية المرضى والطاقم، وهو من أكثر الأدوار التي تُعِدّك لها دبلومة مكافحة العدوى.\n\nيوميًا، يُجري ممرض مكافحة العدوى ترصّدًا لاكتشاف العدوى مبكرًا، ويدقّق الالتزام بنظافة اليدين والاحتياطات، ويثقّف الفرق الإكلينيكية حول الممارسة الآمنة. ويساعد في وضع وإنفاذ سياسات العزل والعناية بالأجهزة والتنظيف والتعقيم، ويحقّق في التجمّعات أو الفاشيات عند ارتفاع معدلات العدوى.\n\nكما يتعاون ممرض مكافحة العدوى عبر الأقسام — مع الإكلينيكيين والنظافة والتعقيم المركزي والإدارة — لأن الوقاية من العدوى تمسّ المنشأة كلها. ويرفع البيانات للإدارة وجهات الاعتماد ويقود التحسين المستمر. وتبني دبلومة مكافحة العدوى هذه المهارات بالضبط، محوّلةً الخبرة الإكلينيكية إلى دور مركّز في الوقاية من العدوى."
        : "An infection control nurse is a clinician who leads the day-to-day work of preventing and controlling infection in a healthcare facility. Their core purpose is to reduce healthcare-associated infections (HAIs) and protect both patients and staff, and it is one of the most common roles the Infection Control Diploma prepares you for.\n\nDay to day, an infection control nurse conducts surveillance to detect infections early, audits hand hygiene and precaution compliance, and educates clinical teams on safe practice. They help develop and enforce policies for isolation, device care, cleaning, and sterilization, and they investigate clusters or outbreaks when infection rates rise.\n\nAn infection control nurse also collaborates across departments — with clinicians, housekeeping, sterile services, and management — because infection prevention touches the whole facility. They report data to leadership and accreditation bodies and drive continuous improvement. The Infection Control Diploma builds exactly these skills, turning clinical experience into a focused infection-prevention role.",
    },
  ];
}