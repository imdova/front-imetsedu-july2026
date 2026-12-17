/** Hospital Management Diploma: page content and its Knowledge Center. */

import type { CourseContent, FaqItem, KnowledgeGroup } from "./types.ts";
import { isAr, whyChooseReasons, whyThisDiplomaCards } from "./shared.ts";
import { DIPLOMA_GROUPS, diplomaSalesFaq } from "./diploma-shared.ts";

/** Bespoke Hospital Management Diploma content. */
export function hospitalManagementContent(locale: string): CourseContent {
  const ar = isAr(locale);
  return {
    knowledgeCenter: hospitalMgmtKnowledgeCenter(ar),
    knowledgeGroups: hospitalMgmtKnowledgeGroups(ar),
    knowledgeTitle: ar
      ? "مركز معرفة إدارة المستشفيات"
      : "Hospital Management Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن دبلومة إدارة المستشفيات — محتواها، ولمن هي، والفرص المهنية التي تفتحها، وشهادة IMETS، ولماذا تهمّ إدارة الرعاية الصحية."
      : "Everything you need to know about the Hospital Management Diploma — what it covers, who it's for, the careers it opens, your IMETS certificate, and why healthcare management matters.",
    knowledgeCta: ar
      ? "جاهز للانتقال إلى قيادة الرعاية الصحية؟"
      : "Ready to Step Into Healthcare Leadership?",
    salesFaq: diplomaSalesFaq(
      ar,
      "This program is ideal for clinicians and administrators moving toward — or already in — a leadership role in healthcare: physicians, nurses, and pharmacists stepping into management, department managers, coordinators, and clinic owners. If you want to lead people, processes, and resources in a healthcare setting, it is built for you, and fresh graduates aiming for a management career are welcome too.",
      "البرنامج مثالي للإكلينيكيين والإداريين المنتقلين إلى — أو العاملين بالفعل في — دور قيادي في الرعاية الصحية: الأطباء والممرضون والصيادلة المنتقلون إلى الإدارة، ومديرو الأقسام والمنسّقون وأصحاب العيادات. وإذا أردت قيادة الأفراد والعمليات والموارد في بيئة صحية فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في الإدارة.",
    ),
    headings: {
      whyChoose: ar
        ? "لماذا تختار دبلومة إدارة المستشفيات من IMETS"
        : "Why Choose the IMETS Hospital Management Diploma",
      audience: ar
        ? "لمن دبلومة إدارة المستشفيات هذه"
        : "Who Should Join This Hospital Management Diploma",
      learn: ar
        ? "ماذا ستتعلّم في دبلومة إدارة المستشفيات"
        : "What You'll Learn in This Hospital Management Diploma",
      careers: ar
        ? "الفرص المهنية بعد دبلومة إدارة المستشفيات"
        : "Career Opportunities After a Hospital Management Diploma",
    },
    relatedSlugs: [
      "healthcare-quality-management-diploma",
      "healthcare-strategic-management-diploma",
      "healthcare-hr-management-diploma",
    ],
    finalCta: {
      heading: ar
        ? "مستعد لقيادة تشغيل المستشفى؟"
        : "Ready to Lead Hospital Operations?",
      body: ar
        ? "ابنِ مهارات القيادة واستعد لأدوار إدارية في المنشآت الصحية."
        : "Build leadership skills and prepare for management roles in hospitals.",
    },
    audience: null,
    about: {
      summary: ar
        ? "دبلومة إدارة المستشفيات تؤهّلك لقيادة تشغيل المنشآت الصحية: الفرق، والجودة، والتمويل، والسلامة. منهج بمعايير دولية قابلة للتطبيق فورًا — لمن يسعى للترقية أو الانتقال إلى الإدارة."
        : "The Hospital Management Diploma prepares you to lead healthcare operations — teams, quality, finance, and safety. You learn international practices you can apply on the job. Built for professionals seeking promotion or a move into management.",
      more: ar
        ? [
            "إدارة المستشفى اليوم تتطلّب أكثر من الخبرة الإكلينيكية. المؤسسات الصحية تحتاج إلى مهنيين يفهمون التشغيل، والتمويل، وتحسين الجودة، والقيادة، وسلامة المرضى، واللوائح، والتخطيط الاستراتيجي.",
            "تمنحك هذه الدبلومة إطارًا عمليًا لقيادة الفرق الصحية بثقة، وتحسين الأداء التشغيلي، وبناء خدمات عالية الجودة وفق أفضل الممارسات الدولية المستخدمة في المستشفيات حول العالم.",
            "سواء كنت تسعى للترقية داخل قسمك أو تنتقل إلى مسار إداري، ستخرج بمعرفة قابلة للتطبيق فورًا في بيئة العمل — وليس بنظريات عامة بعيدة عن الواقع.",
          ]
        : [
            "Managing a hospital today requires more than clinical expertise. Healthcare organizations need professionals who understand operations, finance, quality improvement, leadership, patient safety, regulations, and strategic planning.",
            "This diploma gives you a practical framework to lead healthcare teams with confidence, improve operational performance, and build high-quality services using international best practices used in hospitals worldwide.",
            "Whether you're seeking a promotion in your department or moving into a management track, you finish with knowledge you can apply on the job immediately — not generic theory.",
          ],
    },
    faqs: [
      {
        title: ar ? "قبل التسجيل" : "Before Enrollment",
        items: [
          {
            q: ar ? "لمن هذه الدورة؟" : "Who is this course for?",
            a: ar
              ? "للأطباء والممرضين والإداريين الصحيين الراغبين في الترقية أو الانتقال إلى أدوار تنسيق أو إشراف أو إدارة أقسام وعمليات."
              : "Doctors, nurses, and healthcare administrators seeking promotion or a move into coordinator, supervisor, department, or operations roles.",
          },
          {
            q: ar ? "هل الخبرة مطلوبة؟" : "Is experience required?",
            a: ar
              ? "لا — يبدأ البرنامج من الأساسيات ويتدرّج مع دعم المرشدين. الخبرة الإكلينيكية أو الإدارية مفيدة لكنها ليست شرطًا."
              : "No — the program starts from the fundamentals with mentor support. Clinical or admin experience helps, but it is not required.",
          },
          {
            q: ar ? "هل يمكن الدفع بالتقسيط؟" : "Can I pay in installments?",
            a: ar
              ? "نعم. معظم البرامج تدعم خطط تقسيط مرنة. تواصل مع القبول لتأكيد الخطة المتاحة."
              : "Yes. Most programs support flexible installment plans. Speak with admissions to confirm the plan for this diploma.",
          },
          {
            q: ar
              ? "كم يستغرق إنهاء البرنامج؟"
              : "How long does it take to finish?",
            a: ar
              ? "معظم الدفعات تمتد عدة أشهر مع جلسات أسبوعية مباشرة. المدة الدقيقة تظهر حسب الدفعة على الصفحة."
              : "Most cohorts run for several months with weekly live sessions. Exact duration is shown per intake on the program page.",
          },
          {
            q: ar ? "كيف أسجّل؟" : "How do I enroll?",
            a: ar
              ? "اضغط قدّم الآن، واملأ النموذج القصير، وسيتواصل معك مستشار لتأكيد مقعدك."
              : "Tap Apply Now, fill the short form, and an advisor will contact you to confirm your seat.",
          },
        ],
      },
      {
        title: ar ? "أثناء التعلّم" : "During Learning",
        items: [
          {
            q: ar ? "هل توجد جلسات مباشرة؟" : "Are there live sessions?",
            a: ar
              ? "نعم — جلسات مباشرة تفاعلية عبر الإنترنت، بالإضافة إلى مواد يمكنك مراجعتها بوتيرتك."
              : "Yes — interactive live online sessions, plus materials you can revisit at your own pace.",
          },
          {
            q: ar ? "هل سأحصل على تسجيلات؟" : "Will I receive recordings?",
            a: ar
              ? "نعم — تُسجَّل كل جلسة وتُضاف إلى حسابك لإعادة المشاهدة في أي وقت."
              : "Yes — every live session is recorded and added to your account so you can rewatch anytime.",
          },
          {
            q: ar ? "هل توجد منصة تعلّم (LMS)؟" : "Is there an LMS?",
            a: ar
              ? "نعم. تصل إلى المواد والتسجيلات والواجبات عبر بوابتك الطلابية طوال البرنامج وبعده للمراجعة."
              : "Yes. You access materials, recordings, and assignments through your student portal throughout the program — and afterward for review.",
          },
          {
            q: ar
              ? "هل يمكنني الدراسة وأنا أعمل بدوام كامل؟"
              : "Can I study while working full-time?",
            a: ar
              ? "نعم. الجلسات تناسب المهنيين العاملين، والتسجيلات متاحة متى فاتك شيء."
              : "Yes. Sessions are scheduled for working professionals, and recordings cover anything you miss.",
          },
          {
            q: ar ? "هل يوجد تدريب عملي؟" : "Is there practical training?",
            a: ar
              ? "نعم — حالات مستشفيات واقعية وواجبات تطبيقية ومناقشات تشغيلية، لا نظريات عامة فقط."
              : "Yes — real hospital case studies, applied assignments, and operations discussions, not theory alone.",
          },
        ],
      },
      {
        title: ar ? "الشهادة والاعتماد" : "Certification",
        items: [
          {
            q: ar ? "هل سأحصل على شهادة؟" : "Will I receive a certificate?",
            a: ar
              ? "نعم — شهادة إتمام موثّقة تضيفها لسيرتك الذاتية وLinkedIn بعد اجتياز المتطلبات."
              : "Yes — a verifiable certificate of completion for your CV and LinkedIn after you meet the requirements.",
          },
          {
            q: ar
              ? "هل يعترف أصحاب العمل بهذه الدبلومة؟"
              : "Do employers recognize this diploma?",
            a: ar
              ? "نعم. المنهج مبني على أطر مستشفيات عالمية، والشهادة موثّقة ويقدّرها أصحاب العمل في القطاع الصحي."
              : "Yes. The curriculum follows international hospital frameworks, and employers value this verifiable management credential.",
          },
          {
            q: ar ? "كيف يتم التقييم؟" : "How is assessment done?",
            a: ar
              ? "عبر واجبات تطبيقية وتقييم نهائي — للتأكد أنك تستطيع تطبيق ما تعلّمته في سياق تشغيلي حقيقي."
              : "Through applied assignments and a final assessment — so you prove you can apply what you learned in a real operational context.",
          },
          {
            q: ar
              ? "هل سيساعدني هذا في الترقية؟"
              : "Will this help me get promoted?",
            a: ar
              ? "نعم. تبني مهارات القيادة والتشغيل والجودة التي تبحث عنها لجان التوظيف للأدوار الإشرافية والإدارية."
              : "Yes. It builds the leadership, operations, and quality skills hiring managers look for in supervisor and management roles.",
          },
        ],
      },
    ],
    outcomes: ar
      ? [
          "قيادة أقسام المستشفى بفعالية",
          "تحسين الكفاءة التشغيلية وتقليل الهدر",
          "بناء وقراءة مؤشرات الأداء الصحية (KPIs)",
          "إدارة وتطوير فرق الرعاية الصحية",
          "فهم متطلبات اعتماد المستشفيات",
          "تطبيق التخطيط الاستراتيجي في القطاع الصحي",
        ]
      : [
          "Lead hospital departments effectively",
          "Improve operational efficiency and cut waste",
          "Build and interpret healthcare KPIs",
          "Manage and develop healthcare teams",
          "Understand hospital accreditation requirements",
          "Apply strategic planning in a healthcare setting",
        ],
    demandLine: ar
      ? "المستشفيات ومجموعات الرعاية الصحية في الخليج تواصل التوسّع، وتحتاج إلى مديرين يفهمون التشغيل والجودة معًا."
      : "Hospitals and healthcare groups across the GCC keep expanding, and they need managers who understand operations and quality together.",
    whyChoose: whyChooseReasons(locale),
    whyThisDiploma: whyThisDiplomaCards(locale),
    careerRoles: [
      { title: ar ? "منسّق / إداري قسم" : "Department Coordinator" },
      { title: ar ? "مشرف وحدة" : "Unit Supervisor" },
      { title: ar ? "مدير قسم" : "Department Manager" },
      { title: ar ? "مدير عمليات المستشفى" : "Hospital Operations Manager" },
      {
        title: ar
          ? "مدير / استشاري رعاية صحية"
          : "Healthcare Director / Consultant",
      },
    ],
    careerOpportunities: [
      {
        title: ar ? "مدير عمليات المستشفى" : "Hospital Operations Manager",
        description: ar
          ? "قد أقسام المستشفى وحسّن الكفاءة التشغيلية يومًا بيوم."
          : "Lead hospital departments and improve operational efficiency.",
        level: ar ? "مستوى متوسط–أولى" : "Mid–Senior Level",
        emoji: "🏥",
      },
      {
        title: ar ? "مدير رعاية صحية" : "Healthcare Manager",
        description: ar
          ? "أشرف على الفرق والخدمات والنتائج عبر وحدات الرعاية."
          : "Oversee teams, services, and outcomes across care units.",
        level: ar ? "مستوى متوسط–أولى" : "Mid–Senior Level",
        emoji: "👨‍⚕️",
      },
      {
        title: ar ? "مدير عمليات" : "Operations Manager",
        description: ar
          ? "نظّم سير العمل والموارد والجودة في العمليات اليومية."
          : "Coordinate workflows, resources, and quality in day-to-day operations.",
        level: ar ? "مستوى متوسط–أولى" : "Mid–Senior Level",
        emoji: "⚙️",
      },
      {
        title: ar ? "مدير عيادة" : "Clinic Manager",
        description: ar
          ? "أدِر العيادة: الخدمة، الفريق، تجربة المرضى، والأداء."
          : "Run the clinic — service, staff, patient experience, and performance.",
        level: ar ? "مستوى متوسط" : "Mid Level",
        emoji: "🏥",
      },
      {
        title: ar ? "استشاري رعاية صحية" : "Healthcare Consultant",
        description: ar
          ? "قدّم حلولًا للمنشآت في التشغيل والجودة والتخطيط."
          : "Advise organizations on operations, quality, and strategic improvement.",
        level: ar ? "مستوى أولى" : "Senior Level",
        emoji: "💼",
      },
    ],
    // SEO intent is covered by FAQ + About — avoid stacking more essay blocks.
    seoSections: [],
    pageSeo: {
      metaTitleEn: "Hospital Management Diploma Online | IMETS",
      metaTitleAr: "دبلومة إدارة المستشفيات أونلاين | IMETS",
      metaDescriptionEn:
        "Advance your healthcare career with IMETS Hospital Management Diploma. Learn leadership, hospital operations, quality management, finance, HR, and patient safety through live online learning.",
      metaDescriptionAr:
        "طوّر مسيرتك في الرعاية الصحية مع دبلومة إدارة المستشفيات من IMETS. تعلّم القيادة وتشغيل المستشفيات وإدارة الجودة والتمويل والموارد البشرية وسلامة المرضى عبر التعلّم المباشر أونلاين.",
    },
  };
}
/* ---- Hospital Management Diploma ---- */
function hospitalMgmtKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  return DIPLOMA_GROUPS(ar, "🏥", "skills", "Management Skills", "مهارات الإدارة", "📊");
}
function hospitalMgmtKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar
        ? "ما هي دبلومة إدارة المستشفيات؟"
        : "What is the Hospital Management Diploma?",
      group: "overview",
      a: ar
        ? "دبلومة إدارة المستشفيات هي برنامج منظّم من IMETS يبني مهارات القيادة والتشغيل والأعمال اللازمة لإدارة المنشآت الصحية بفعالية. تمنح الإكلينيكيين والإداريين أساسًا عمليًا في إدارة المستشفيات — كيف تُنظَّم المستشفيات وتُموَّل وتُقاد — لتنتقل من تقديم الرعاية إلى إدارة الأنظمة التي تقدّمها.\n\nعبر الدبلومة تدرس الوظائف الأساسية لإدارة الرعاية الصحية: التشغيل وسير العمل، والتمويل والموازنات، والموارد البشرية، والجودة وسلامة المرضى، ومهارات القيادة التي تربطها معًا. وتركّز دبلومة إدارة المستشفيات على كيفية عمل هذه الوظائف في المستشفيات والعيادات الحقيقية لا على النظرية وحدها.\n\nتناسب الدبلومة الإكلينيكيين المنتقلين إلى القيادة والإداريين الراغبين في مؤهل رسمي متكامل في إدارة المستشفيات. وعند الإتمام تنال شهادة إتمام موثّقة من IMETS Medical School توثّق كفاءات الإدارة التي بنيتها."
        : "The Hospital Management Diploma is a structured IMETS program that builds the leadership, operational, and business skills needed to run healthcare facilities effectively. It gives clinicians and administrators a practical foundation in hospital management — how hospitals are organized, financed, and led — so you can move from delivering care to managing the systems that deliver it.\n\nAcross the diploma you study the core functions of healthcare administration: operations and workflow, healthcare finance and budgeting, human resources, quality and patient safety, and the leadership skills that hold them together. The Hospital Management Diploma focuses on how these functions work in real hospitals and clinics, not on theory alone.\n\nIt suits both clinical professionals stepping into leadership and administrators who want a formal, well-rounded qualification in hospital management. On completion you earn a verifiable certificate of completion from IMETS Medical School, documenting the management competencies you have built.",
    },
    {
      q: ar
        ? "ماذا تغطّي دبلومة إدارة المستشفيات؟"
        : "What does the Hospital Management Diploma cover?",
      group: "curriculum",
      a: ar
        ? "تغطّي دبلومة إدارة المستشفيات المهارات اللازمة لقيادة منشأة صحية حديثة. تبدأ بكيفية هيكلة المستشفيات وحوكمتها، ثم تنتقل عبر وظائف الإدارة الأساسية التي تُبقيها تعمل.\n\nتشمل المجالات الأساسية تشغيل المستشفى وتدفّق المرضى، والتمويل الصحي والموازنات، وإدارة الإيرادات والتكاليف، والموارد البشرية وتخطيط القوى العاملة، وإدارة الموارد والإمداد. كما تغطّي الدبلومة إدارة الجودة وسلامة المرضى والجاهزية للاعتماد (CBAHI وGAHAR وJCI)، إلى جانب نظم المعلومات الصحية وقياس الأداء عبر مؤشرات الأداء الرئيسية (KPIs).\n\nوطوال البرنامج تركّز دبلومة إدارة المستشفيات على القيادة وإدارة التغيير — كيف تقود الفرق وتحسّن العمليات وتتّخذ قرارات مبنية على البيانات. وبنهايتها تفهم لا كل قسم على حدة، بل كيف يتكامل التشغيل والتمويل والأفراد والجودة لتشغيل مستشفى آمن وفعّال."
        : "The Hospital Management Diploma covers the full range of skills required to lead a modern healthcare facility. You start with how hospitals are structured and governed, then move through the core management functions that keep them running.\n\nCore areas include hospital operations and patient flow, healthcare finance and budgeting, revenue and cost management, human resources and workforce planning, and supply and resource management. The diploma also covers quality management, patient safety, and accreditation readiness (CBAHI, GAHAR, JCI), along with health information systems and performance measurement using KPIs.\n\nThroughout, the Hospital Management Diploma emphasizes leadership and change management — how to lead teams, improve processes, and make data-informed decisions. By the end you understand not just each department in isolation but how operations, finance, people, and quality fit together to run a safe, efficient hospital.",
    },
    {
      q: ar ? "لمن دبلومة إدارة المستشفيات؟" : "Who should enroll in the Hospital Management Diploma?",
      group: "audience",
      a: ar
        ? "دبلومة إدارة المستشفيات مصمّمة لكل من ينتقل إلى — أو يعمل بالفعل في — دور قيادي في الرعاية الصحية. فالأطباء والممرضون والصيادلة وغيرهم من الإكلينيكيين الذين يقودون أقسامًا أو خطوطًا خدمية يكتسبون لغة الإدارة وأدواتها لتحويل الخبرة الإكلينيكية إلى أثر إداري.\n\nيستفيد إداريو المستشفيات ومديرو الأقسام والمنسّقون وقادة الفرق من أساس متكامل ومنظّم في إدارة الرعاية الصحية. كما تناسب الدبلومة العاملين في التمويل أو الموارد البشرية أو الجودة أو التشغيل الراغبين في فهم كيف تتكامل وظيفتهم مع المستشفى الأوسع، وأصحاب العيادات المسؤولين عن إدارة منشآتهم.\n\nلا تتطلّب الدبلومة خلفية إدارية سابقة — فهي تبني من الأساسيات إلى القيادة التطبيقية، لذا نرحّب بالإكلينيكيين الطموحين وحديثي التخرج الذين يستهدفون مسارًا في إدارة الرعاية الصحية. فإذا أردت قيادة الأفراد والعمليات والموارد في بيئة صحية، فهذه الدبلومة لك."
        : "The Hospital Management Diploma is designed for anyone moving toward — or already in — a leadership role in healthcare. Physicians, nurses, pharmacists, and other clinicians who lead departments or service lines gain the management language and tools to turn clinical experience into administrative impact.\n\nHospital administrators, department managers, coordinators, and team leaders benefit from a structured, well-rounded grounding in healthcare administration. The diploma also suits professionals in finance, HR, quality, or operations who want to understand how their function fits into the wider hospital, and clinic owners responsible for running their own facility.\n\nNo prior management background is required — the Hospital Management Diploma builds from fundamentals to applied leadership, so ambitious clinicians and fresh graduates aiming for a healthcare management career are welcome. If you want to lead people, processes, and resources in a healthcare setting, this diploma is for you.",
    },
    {
      q: ar
        ? "ما الفرص المهنية بعد دبلومة إدارة المستشفيات؟"
        : "What career opportunities follow the Hospital Management Diploma?",
      group: "career",
      a: ar
        ? "الرعاية الصحية من أكبر القطاعات وأسرعها نموًا في الخليج ومصر، والطلب على المديرين المهرة دائم. ودبلومة إدارة المستشفيات تساعدك على تهيئة نفسك للأدوار الإدارية والقيادية مع توسّع المنشآت وارتفاع معايير الاعتماد.\n\nمع الدبلومة تكون مؤهّلًا لأدوار مثل إداري مستشفى، أو منسّق تشغيل، أو مدير قسم، أو قائد وحدة/خط خدمي. ويمكن لأصحاب الخبرة التقدّم نحو مدير التشغيل، أو مدير الجودة، أو مناصب على مستوى المدير، بينما ينتقل الإكلينيكيون من أدوار الرعاية المباشرة إلى مسارات الإدارة.\n\nكما تعزّز دبلومة إدارة المستشفيات مسارات مجاورة في التمويل الصحي والموارد البشرية والجودة والاستشارات. ويبقى التوظيف والترقّي معتمدين على خبرتك وسوقك المحلي — الدبلومة تُعِدّك وتوثّق تعلّمك، ولا تَعِد بوظيفة بعينها. وما تمنحه هو الأساس الإداري العملي الذي تُبنى عليه الأدوار القيادية."
        : "Healthcare is one of the largest and fastest-growing employers in the Gulf and Egypt, and skilled managers are in constant demand. The Hospital Management Diploma helps you position yourself for administrative and leadership roles as facilities expand and accreditation standards rise.\n\nWith the diploma you are prepared for roles such as hospital administrator, operations coordinator, department manager, or unit/service-line lead. Experienced professionals can move toward operations manager, quality manager, or director-level positions, while clinicians can transition from bedside roles into management tracks.\n\nThe Hospital Management Diploma also strengthens adjacent paths in healthcare finance, HR, quality, and consulting. Hiring and advancement always depend on your experience and local market — the diploma prepares and certifies your learning; it does not promise a specific job. What it gives you is the practical management foundation that leadership roles are built on.",
    },
    {
      q: ar ? "ما الشهادة التي ستحصل عليها؟" : "What certificate will you receive?",
      group: "certificate",
      a: ar
        ? "عند إتمام دبلومة إدارة المستشفيات تحصل على شهادة إتمام موثّقة يمكن التحقّق منها من IMETS Medical School. توثّق أنك درست وأظهرت الكفاءات الأساسية لإدارة المستشفيات وإدارة الرعاية الصحية، ويمكنك إضافتها إلى سيرتك الذاتية وحسابك على LinkedIn لإثبات تدريبك.\n\nشهادة IMETS اعتراف بمهارات القيادة والتشغيل والأعمال التي بنيتها عبر الدبلومة. تصدرها IMETS بوصفها جهة تدريب مستقلة — علامة على تدريب مهني منظّم ومكتمل لا رخصة خارجية.\n\nوبالنسبة لكثير من المتخصصين، تمثّل دبلومة إدارة المستشفيات خطوة حاسمة من العمل الإكلينيكي أو الإداري إلى القيادة الرسمية. ومع خبرتك، تساعدك الشهادة على تقديم حجة واضحة وموثوقة للأدوار الإدارية عبر المستشفيات والعيادات والمجموعات الصحية."
        : "On completing the Hospital Management Diploma you receive a verifiable certificate of completion from IMETS Medical School. It documents that you have studied and demonstrated the core competencies of hospital management and healthcare administration, and you can add it to your CV and LinkedIn to evidence your training.\n\nThe IMETS certificate recognizes the leadership, operational, and business skills you have built through the diploma. It is issued by IMETS as an independent training provider — a mark of completed, structured professional training rather than an external license.\n\nFor many professionals, the Hospital Management Diploma is a decisive step from clinical or administrative work into formal leadership. Combined with your experience, the certificate helps you present a clear, credible case for management roles across hospitals, clinics, and healthcare groups.",
    },
    {
      q: ar ? "لماذا تُعدّ إدارة المستشفيات مهمة؟" : "Why is hospital management important?",
      group: "skills",
      a: ar
        ? "إدارة المستشفيات هي ما يحوّل التميّز الإكلينيكي إلى مؤسسة فاعلة ومستدامة. فحتى أفضل الأطباء والممرضين لا يستطيعون تقديم رعاية آمنة ومتّسقة دون إدارة فعّالة للتشغيل والتمويل والأفراد والجودة — ولهذا فإن إدارة الرعاية الصحية الماهرة بهذه القيمة.\n\nوإدارة المستشفيات الجيدة تُبقي تدفّق المرضى سلسًا، والموارد مستخدمة بحكمة، والطاقم مدعومًا، بينما تؤدّي الإدارة الضعيفة إلى التأخير والهدر والإرهاق ومخاطر السلامة. والقادة الأقوياء يوائمون الأقسام حول أهداف مشتركة، ويقيسون الأداء بمؤشرات KPIs، ويقودون التحسين المستمر لتعمل المنشأة بكفاءة وأمان.\n\nكما أن إدارة المستشفيات محورية للاعتماد والاستدامة المالية: فبرامج مثل CBAHI وGAHAR وJCI تُقيّم الحوكمة والتشغيل عن كثب، والقرارات المالية والتشغيلية السليمة تُبقي المنشأة قادرة على الاستمرار. وهذه بالضبط القدرات التي صُمّمت دبلومة إدارة المستشفيات لتطويرها."
        : "Hospital management is what turns clinical excellence into a functioning, sustainable organization. Even the best doctors and nurses cannot deliver safe, consistent care without effective management of operations, finance, people, and quality — which is why skilled healthcare administration is so valuable.\n\nGood hospital management keeps patient flow smooth, resources used wisely, and staff supported, while weak management leads to delays, waste, burnout, and safety risks. Strong leaders align departments around shared goals, measure performance with KPIs, and drive continuous improvement so the facility runs efficiently and safely.\n\nHospital management is also central to accreditation and financial sustainability: programs such as CBAHI, GAHAR, and JCI assess governance and operations closely, and sound financial and operational decisions keep a facility viable. These are exactly the capabilities the Hospital Management Diploma is built to develop.",
    },
    {
      q: ar ? "ماذا يفعل إداري المستشفى؟" : "What does a hospital administrator do?",
      group: "skills",
      a: ar
        ? "إداري المستشفى يخطّط وينسّق ويشرف على تشغيل المنشأة الصحية لتقدّم رعاية آمنة وفعّالة. فبدلًا من علاج المرضى مباشرةً، يدير إداري المستشفى الأنظمة والأفراد والموارد التي تجعل العلاج ممكنًا — وهو من أهم الأدوار التي تُعِدّك لها دبلومة إدارة المستشفيات.\n\nيوميًا، يدير إداري المستشفى الموازنات والتمويل، ويشرف على التوظيف وسير العمل، ويضمن حصول الأقسام على ما تحتاجه، ويراقب الأداء مقابل مستهدفات الجودة والسلامة. ويقود تحسين العمليات، ويدعم الجاهزية للاعتماد، ويتّخذ قرارات مبنية على البيانات لموازنة الجودة والتكلفة وإتاحة الخدمة.\n\nكما يتعاون إداري المستشفى عبر المؤسسة كلها — مع القادة الإكلينيكيين والتمويل والموارد البشرية والجودة — لأن الإدارة تمسّ كل قسم. ويحوّل الاستراتيجية إلى تشغيل يومي، ويمثّل المنشأة أمام الجهات التنظيمية وأصحاب المصلحة. وتبني دبلومة إدارة المستشفيات هذه المهارات بالضبط، محوّلةً الخبرة إلى قيادة صحية فعّالة."
        : "A hospital administrator plans, coordinates, and oversees the operations of a healthcare facility so it delivers safe, efficient care. Rather than treating patients directly, the hospital administrator manages the systems, people, and resources that make treatment possible — one of the main roles the Hospital Management Diploma prepares you for.\n\nDay to day, a hospital administrator manages budgets and finances, oversees staffing and workflow, ensures departments have what they need, and monitors performance against quality and safety targets. They lead process improvement, support accreditation readiness, and make data-informed decisions to balance quality, cost, and access.\n\nA hospital administrator also collaborates across the whole organization — with clinical leaders, finance, HR, and quality — because management touches every department. They translate strategy into daily operations and represent the facility to regulators and stakeholders. The Hospital Management Diploma builds exactly these skills, turning experience into effective healthcare leadership.",
    },
  ];
}