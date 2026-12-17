/** CIC preparation course: page content and its Knowledge Center. */

import type { CourseContent, FaqItem, KnowledgeGroup } from "./types.ts";
import { isAr, whyChooseReasons, whyThisDiplomaCards } from "./shared.ts";

/**
 * Bespoke CIC content.
 *
 * Every CBIC figure here is quoted from cbic.org and dated. CBIC revises the
 * exam — a new content outline is already published for 2027 — so treat these as
 * perishable: re-check the source before trusting them, and prefer moving them
 * into the course form (Structure → FAQ) where a human owns the update.
 *
 * Sources, fetched 2026-07-16:
 *   - Exam format, timing, scoring:
 *     https://www.cbic.org/CBIC/CIC-Certification/About-the-Examination.htm
 *   - Eligibility:
 *     https://www.cbic.org/CBIC/Candidate-Handbook/Eligibility-Guidelines.htm
 *   - Content outline (current + 2027):
 *     https://www.cbic.org/OffNav/Content-Outline1.htm
 *
 * Deliberately absent: any salary figure. There is no sourced number for
 * CIC-holder pay in this region, and a made-up one on a page selling exam prep
 * is a false earnings claim. Add it only with a citation.
 */
/**
 * CIC "Knowledge Center" — long-form, keyword-rich educational answers shown as
 * a collapsed accordion so the full copy lives in the page HTML (topical
 * authority + natural keyword coverage) while the UI stays short and scannable.
 * English is the SEO payload; Arabic mirrors it for the /ar page. CIC/CBIC facts
 * match `cicContent` above (IMETS is an independent trainer, not CBIC).
 */
function cicKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  return [
    { key: "certification", en: "Certification", ar: "الشهادة", emoji: "🔖" },
    { key: "eligibility", en: "Eligibility", ar: "الأهلية", emoji: "✅" },
    { key: "exam", en: "The Exam", ar: "الامتحان", emoji: "📝" },
    { key: "career", en: "Career", ar: "المسار المهني", emoji: "💼" },
    { key: "preparation", en: "Preparation", ar: "التحضير", emoji: "📘" },
    {
      key: "infection-prevention",
      en: "Infection Prevention",
      ar: "الوقاية من العدوى",
      emoji: "🛡️",
    },
  ];
}

function cicKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar ? "ما هي شهادة CIC؟" : "What is the CIC Certification?",
      group: "certification",
      a: ar
        ? "شهادة CIC (شهادة الوقاية من العدوى ومكافحتها) هي المؤهل المعترف به دوليًا للمتخصصين الذين يقودون الوقاية من العدوى. تصدرها CBIC — مجلس اعتماد مكافحة العدوى وعلم الأوبئة — وهي الجهة المستقلة التي تضع شهادة CIC وتديرها. الحصول على شهادة CIC يؤكد لأصحاب العمل والزملاء والمرضى أنك تفهم علم وممارسة الوقاية من العدوى على مستوى متقدم.\n\nصمّمت CBIC شهادة CIC لتكون قائمة على الممارسة، فهي تعكس المسؤوليات الحقيقية لأخصائي الوقاية من العدوى: الترصّد والتحرّي الوبائي، والتنظيف والتطهير والتعقيم، ومنع انتقال العدوى، والصحة المهنية، والإدارة. ولأن شهادة CIC تغطي نطاق الوقاية من العدوى كاملًا، أصبحت المؤهل المرجعي في هذا المجال.\n\nوفي الخليج ومصر والشرق الأوسط، تُدرج المستشفيات شهادة CIC بشكل متزايد كمؤهل مطلوب أو مفضّل لأدوار الوقاية من العدوى، خاصة مع رفع برامج الاعتماد لسقف توقعاتها. والحصول على شهادة CIC من CBIC قد يفتح أبواب المناصب المتقدمة، وزيادة الدخل، وتأثيرًا أكبر على سلامة المرضى. باختصار، شهادة CIC — التي تحكمها CBIC — تُثبت قدرتك على حماية المرضى والطاقم عبر وقاية فعّالة من العدوى."
        : "The CIC Certification (Certification in Infection Prevention and Control) is the internationally recognized credential for professionals who lead infection prevention. It is awarded by CBIC — the Certification Board of Infection Control and Epidemiology — the independent body that develops and administers the CIC Certification. Earning the CIC Certification tells employers, colleagues, and patients that you understand the science and practice of infection prevention at an advanced level.\n\nCBIC designed the CIC Certification to be practice-based, so it reflects the real responsibilities of an infection prevention professional: surveillance and epidemiologic investigation; cleaning, disinfection and sterilization; preventing transmission; occupational health; and management. Because the CIC Certification covers the full scope of infection prevention, it has become the benchmark credential in the field.\n\nAcross the Gulf, Egypt, and the wider Middle East, hospitals increasingly list the CIC Certification as a required or preferred qualification for infection prevention roles, especially as accreditation programs raise their expectations. Holding the CIC Certification from CBIC can open doors to senior infection prevention positions, higher earning potential, and greater influence over patient safety. In short, the CIC Certification — governed by CBIC — validates your ability to protect patients and staff through effective infection prevention. The CIC Certification is also maintained over time through CBIC recertification, so an active CIC Certification always reflects current, up-to-date infection prevention knowledge.",
    },
    {
      q: ar ? "ما هي دورة التحضير لشهادة CIC؟" : "What is the CIC Preparation Course?",
      group: "preparation",
      a: ar
        ? "دورة التحضير لشهادة CIC هي برنامج تدريبي منظّم يُجهّزك لاجتياز امتحان CIC بثقة. فبدلًا من أن تذاكر بمفردك، تنظّم دورة التحضير لشهادة CIC محتوى CBIC كاملًا في مسار واضح أسبوعًا بأسبوع، بحيث يُغطّى كل مجال من مجالات امتحان CIC بشكل منهجي.\n\nالدورة مصمّمة لأخصائي الوقاية من العدوى العامل الذي يحتاج إلى تحضير مركّز وفعّال إلى جانب عمله بدوام كامل. من خلال دورة التحضير لشهادة CIC تُراجع المفاهيم الأساسية، وتتدرّب على أسئلة بأسلوب الامتحان، وتتعلّم كيف يصيغ امتحان CIC سيناريوهاته — فتتحوّل المعرفة إلى مهارة جاهزة للامتحان. والدورة الجيدة لا تحفظ الحقائق فحسب، بل تُنمّي التفكير الذي يستخدمه أخصائي الوقاية من العدوى يوميًا.\n\nصمّمت IMETS دورة التحضير لشهادة CIC خصيصًا لمتخصصي الخليج ومصر، مع جلسات مباشرة يقودها خبراء، وتسجيلات، وامتحان تجريبي واقعي لـ امتحان CIC. وبنهاية دورة التحضير لشهادة CIC يكون أخصائي الوقاية من العدوى جاهزًا لدخول امتحان CIC وأكثر كفاءةً في أداء دوره. باختصار، دورة التحضير لشهادة CIC هي الجسر بين خبرتك كأخصائي وقاية من العدوى ونجاحك في امتحان CIC."
        : "The CIC Preparation Course is a structured training program that gets you ready to pass the CIC Exam with confidence. Rather than leaving you to study alone, the CIC Preparation Course organizes the entire CBIC content outline into a clear, week-by-week path, so every domain of the CIC Exam is covered systematically.\n\nThe course is built for the working Infection Prevention Specialist who needs efficient, focused preparation alongside a full-time job. Through the CIC Preparation Course you review core concepts, work through exam-style practice questions, and learn how the CIC Exam frames scenarios — turning knowledge into exam-ready skill. A good CIC Preparation Course develops the reasoning an Infection Prevention Specialist uses daily, not just recall of facts.\n\nIMETS designed its CIC Preparation Course specifically for professionals in the Gulf and Egypt, with live expert-led sessions, recordings, and a realistic mock CIC Exam. By the end of the CIC Preparation Course, the Infection Prevention Specialist is ready to sit the CIC Exam and better equipped to perform in the role. In short, the CIC Preparation Course is the bridge between your experience as an Infection Prevention Specialist and success on the CIC Exam.",
    },
    {
      q: ar ? "من الذي ينبغي أن يدخل امتحان CIC؟" : "Who Should Take the CIC Exam?",
      group: "eligibility",
      a: ar
        ? "امتحان CIC مُصمّم لأخصائي مكافحة العدوى (Infection Control Professional) المستعد لإثبات خبرته بمؤهل معترف به. فإذا كنت تعمل أخصائي وقاية من العدوى (Infection Prevention Specialist) — سواء في مستشفى أو عيادة أو مرفق رعاية طويلة الأمد أو الصحة العامة — فإن امتحان CIC هو الخطوة التالية الطبيعية في مسارك.\n\nيدخل امتحان CIC ممرضون وأطباء وأخصائيو ميكروبيولوجيا وعلماء مختبرات وممارسو صحة عامة انتقلوا إلى أدوار مكافحة العدوى في المستشفى (Hospital Infection Control). والقاسم المشترك هو المسؤولية المباشرة عن أنشطة الوقاية من العدوى ومكافحتها: فكل من يقود أو يدعم برنامج مكافحة العدوى في المستشفى يستفيد من امتحان CIC.\n\nعادةً ما يمتلك أخصائي مكافحة العدوى المتقدّم لامتحان CIC خبرة عملية في الترصّد واحتياطات العزل والتحقيق في الفاشيات وتثقيف الطاقم. كما أن امتحان CIC مثالي لـ أخصائي الوقاية من العدوى الذي يرغب في الانتقال إلى منصب أعلى في مكافحة العدوى بالمستشفى أو قيادة برنامج كامل. فإذا كان عملك اليومي يمسّ مكافحة العدوى في المستشفى وتريد اعترافًا رسميًا كـ أخصائي مكافحة عدوى، فإن امتحان CIC لك."
        : "The CIC Exam is designed for the Infection Control Professional who is ready to prove their expertise with a recognized credential. If you work as an Infection Prevention Specialist — whether in a hospital, clinic, long-term care facility, or public health setting — the CIC Exam is the natural next step in your career.\n\nNurses, physicians, microbiologists, laboratory scientists, and public health practitioners who have moved into Hospital Infection Control roles all sit the CIC Exam. The common thread is direct responsibility for infection prevention and control activities: anyone leading or supporting a Hospital Infection Control program benefits from the CIC Exam.\n\nAn Infection Control Professional preparing for the CIC Exam typically has hands-on experience in surveillance, isolation precautions, outbreak investigation, and staff education. The CIC Exam is also ideal for the Infection Prevention Specialist who wants to move into a senior Hospital Infection Control position or lead an entire program. If your daily work touches Hospital Infection Control, and you want formal recognition as an Infection Control Professional, the CIC Exam is for you.",
    },
    {
      q: ar ? "ماذا يفعل أخصائي الوقاية من العدوى؟" : "What Does an Infection Prevention Specialist Do?",
      group: "career",
      a: ar
        ? "يحمي أخصائي الوقاية من العدوى (Infection Prevention Specialist) المرضى والطاقم والزوّار عبر تصميم وتشغيل برنامج فعّال للوقاية من العدوى (Infection Prevention Program). ومهمته الأساسية هي خفض العدوى المرتبطة بالرعاية الصحية (Healthcare Associated Infections – HAIs) — أي العدوى التي يكتسبها المرضى أثناء تلقّي الرعاية.\n\nلتحقيق ذلك، يُجري أخصائي الوقاية من العدوى ترصّدًا لاكتشاف العدوى المرتبطة بالرعاية الصحية (HAIs) مبكرًا، ويحقّق في التجمّعات والفاشيات، ويتتبّع الاتجاهات التي تكشف أين يحتاج برنامج الوقاية من العدوى إلى تحسين. ويطوّر يوميًا سياسات لنظافة اليدين واحتياطات العزل والعناية بالأجهزة والتنظيف البيئي، ثم يثقّف الفرق الإكلينيكية لالتزامها.\n\nويعتمد أي برنامج وقاية من العدوى قوي على أخصائي الوقاية من العدوى في مراقبة الالتزام وتدقيق الممارسة ورفع البيانات للإدارة وجهات الاعتماد. وعندما ترتفع العدوى المرتبطة بالرعاية الصحية (HAIs)، يقود أخصائي الوقاية من العدوى الاستجابة: تحديد المصدر، وتطبيق الضوابط، والتحقّق من نجاحها. وهو يتعاون عبر المؤسسة كلها لأن كل قسم يؤثّر في برنامج الوقاية من العدوى. باختصار، يحوّل أخصائي الوقاية من العدوى الأدلّة إلى إجراءات تُبقي العدوى المرتبطة بالرعاية الصحية (HAIs) في أدنى مستوى ممكن."
        : "An Infection Prevention Specialist protects patients, staff, and visitors by designing and running an effective Infection Prevention Program. The core mission of the Infection Prevention Specialist is to reduce Healthcare Associated Infections (HAIs) — infections that patients acquire while receiving care.\n\nTo do this, the Infection Prevention Specialist conducts surveillance to detect Healthcare Associated Infections (HAIs) early, investigates clusters and outbreaks, and tracks trends that reveal where the Infection Prevention Program needs to improve. Day to day, the Infection Prevention Specialist develops policies for hand hygiene, isolation precautions, device care, and environmental cleaning, then educates clinical teams to follow them.\n\nA strong Infection Prevention Program also relies on the Infection Prevention Specialist to monitor compliance, audit practice, and report data to leadership and accreditation bodies. When Healthcare Associated Infections (HAIs) rise, the Infection Prevention Specialist leads the response — identifying the source, implementing controls, and verifying that they work. Because every department affects the Infection Prevention Program, the Infection Prevention Specialist collaborates across the whole organization, turning evidence into action and keeping Healthcare Associated Infections (HAIs) as low as possible. In many hospitals, the Infection Prevention Specialist also supports antimicrobial stewardship and staff safety, extending the reach of the Infection Prevention Program well beyond preventing Healthcare Associated Infections (HAIs) alone.",
    },
    {
      q: ar ? "لماذا تُعدّ مكافحة العدوى مهمة في المستشفيات؟" : "Why is Infection Control Important in Hospitals?",
      group: "infection-prevention",
      a: ar
        ? "مكافحة العدوى (Infection Control) من أهم ضمانات الرعاية الصحية الحديثة، لأن المستشفيات تجمع في مكان واحد مرضى أكثر هشاشة، وإجراءات باضعة، وكائنات مقاومة للأدوية. ومكافحة العدوى الفعّالة في المستشفى (Hospital Infection Control) تمنع العدوى المرتبطة بالرعاية الصحية (Healthcare Associated Infections) التي قد تُطيل الإقامة وترفع التكاليف وتُودي بالأرواح.\n\nوالوقاية من العدوى (Infection Prevention) القوية تحمي المرضى والطاقم المعرّض يوميًا للمُمْرِضات. فبدون مكافحة عدوى محكمة، قد يتحوّل خطأ واحد إلى فاشية تنتشر عبر الأجنحة والعناية المركزة وغرف العمليات. وتخفض مكافحة العدوى في المستشفى العدوى المرتبطة بالرعاية الصحية عبر ممارسات قائمة على الأدلّة: نظافة اليدين، والتقنية المعقّمة، واحتياطات العزل، والحقن الآمن، والتنظيف البيئي — وكلها مصمّمة لكسر سلسلة انتقال العدوى.\n\nوإلى جانب سلامة المرضى، تُعدّ مكافحة العدوى في المستشفى محورية للاعتماد: فبرامج مثل CBAHI وGAHAR وJCI تُقيّم أداء الوقاية من العدوى ومكافحة العدوى عن كثب، والنتائج الضعيفة قد تُهدّد الاعتماد. كما أن العدوى المرتبطة بالرعاية الصحية محرّك رئيسي لمقاومة مضادات الميكروبات، فتدعم مكافحة العدوى الفعّالة ترشيد المضادات الحيوية. وعندما تكون مكافحة العدوى في المستشفى قوية، يتعافى المرضى أسرع، ويبقى الطاقم أكثر أمانًا، وتكسب المؤسسة الثقة. لهذا تُعدّ مكافحة العدوى ضرورةً لا خيارًا."
        : "Infection Control is one of the most important safeguards in modern healthcare, because hospitals concentrate vulnerable patients, invasive procedures, and multidrug-resistant organisms in one place. Effective Hospital Infection Control prevents Healthcare Associated Infections — infections patients acquire during care — which can prolong stays, increase costs, and cost lives.\n\nStrong Infection Prevention protects not only patients but also staff, who face daily exposure to pathogens. Without robust Infection Control, a single lapse can turn into an outbreak that spreads through wards, intensive care units, and operating theatres. Hospital Infection Control reduces Healthcare Associated Infections through evidence-based practices: hand hygiene, sterile technique, isolation precautions, safe injection practices, and environmental cleaning. Every element of Infection Prevention is designed to break the chain of transmission before an infection can take hold.\n\nBeyond patient safety, Hospital Infection Control is central to accreditation: programs such as CBAHI, GAHAR, and JCI evaluate a hospital's Infection Prevention and Infection Control performance closely, and weak results can jeopardize accreditation. Healthcare Associated Infections are also a major driver of antimicrobial resistance, so effective Infection Control supports antibiotic stewardship. When Hospital Infection Control is strong, patients recover faster, staff stay safer, and the institution earns trust — which is why Infection Control is not optional but essential to safe, high-quality care. Strong Hospital Infection Control also shortens hospital stays and reduces antibiotic use, so investing in Infection Prevention and reducing Healthcare Associated Infections protects budgets as well as patients.",
    },
    {
      q: ar ? "كيف تجتاز امتحان CIC؟" : "How to Pass the CIC Exam?",
      group: "exam",
      a: ar
        ? "اجتياز امتحان CIC يعتمد على تحضير منظّم لا على الحظ. فامتحان CIC واسع يغطّي كل مجالات الوقاية من العدوى، ولذلك فإن أضمن طريق إلى شهادة CIC هو دورة تحضير لشهادة CIC مركّزة مع تدرّب مستمر. ابدأ بمراجعة محتوى CBIC، ثم استخدم دورة التحضير لشهادة CIC لتنظيم دراستك حوله حتى لا يبقى أي جزء من امتحان CIC دون تغطية.\n\nولأن امتحان CIC يختبر الحكم التطبيقي لا الحفظ، تدرّب على عدد كبير من الأسئلة بأسلوب الامتحان؛ فالدورة الجيدة تشرح سبب صحة كل إجابة، فتبني التفكير الذي يكافئه امتحان CIC. وامنح نفسك جدولًا واقعيًا — يستعدّ معظم المتقدّمين لـ امتحان CIC خلال عدة أسابيع من الدراسة المنتظمة إلى جانب العمل. وأدِّ امتحانًا تجريبيًا كاملًا واحدًا على الأقل بظروف موقوتة حتى يألف عقلك امتحان CIC الحقيقي؛ وأفضل دورة تحضير لشهادة CIC تتضمّن امتحانًا تجريبيًا شاملًا.\n\nيوم الامتحان، اقرأ كل سؤال في امتحان CIC بعناية، واستبعد الخيارات الخاطئة بوضوح، وثِق بتحضيرك. وتذكّر أن شهادة CIC مصمّمة لتعكس الممارسة الحقيقية، فاربط كل سؤال بما تفعله فعلًا في الوقاية من العدوى. وبعد أن تنجح وتحصل على شهادة CIC، حافظ عليها عبر التعليم المستمر. مع دورة تحضير لشهادة CIC قوية وتدرّب مقصود وثقة بخبرتك، يصبح امتحان CIC قابلًا للاجتياز و شهادة CIC في متناولك."
        : "Passing the CIC Exam takes structured preparation, not luck. The CIC Exam is broad, covering every domain of infection prevention, so the most reliable route to the CIC Certification is a focused CIC Preparation Course combined with consistent practice. Start by reviewing the CBIC content outline, then use a CIC Preparation Course to organize your study around it, so no area of the CIC Exam is left uncovered.\n\nBecause the CIC Exam tests applied judgment rather than memorization, work through plenty of exam-style questions; a good CIC Preparation Course explains why each answer is correct, building the reasoning the CIC Exam rewards. Give yourself a realistic timeline — most candidates prepare for the CIC Exam over several weeks of steady study alongside work. Take at least one full mock exam under timed conditions so the real CIC Exam feels familiar; the best CIC Preparation Course includes a comprehensive mock.\n\nOn exam day, read each CIC Exam question carefully, eliminate clearly wrong options, and trust your preparation. Remember that the CIC Certification is designed to reflect real practice, so connect each CIC Exam question to what you actually do in infection prevention. After you pass and earn the CIC Certification, maintain it through continuing education. With a strong CIC Preparation Course, deliberate practice, and confidence in your experience, the CIC Exam is very passable — and the CIC Certification is well within reach.",
    },
    {
      q: ar ? "ما هو شكل امتحان CIC؟" : "What is the CIC Exam format?",
      group: "exam",
      a: ar
        ? "وفق CBIC (يوليو 2026)، امتحان CIC اختيار من متعدد ويتكوّن من 150 سؤالًا، يُحتسب منها 135 سؤالًا في درجتك بينما 15 سؤالًا تجريبية لا تُحتسب ويجري اختبارها لامتحانات لاحقة. ومعرفة ذلك مفيدة: فبعض الأسئلة التي تبدو غريبة قد تكون مجرد أسئلة تجريبية لا تؤثّر في نتيجتك.\n\nيُقسَّم امتحان CIC إلى قسمين مدة كل منهما 90 دقيقة. تسبقهما مقدمة وشرح مدتهما 10 دقائق، ويفصل بينهما استراحة 16 دقيقة، ويليهما استبيان 5 دقائق. والنجاح يتطلّب درجة موزونة لا تقل عن 700 على مقياس من 300 إلى 900 — وليست نسبة مئوية من الأسئلة الصحيحة — أي أن الدرجات تُعادَل بين نسخ الامتحان بدل عدّ الإجابات الصحيحة مباشرةً. وتتوزّع الأسئلة الـ135 المحتسَبة على مجالات محتوى شهادة CIC الثمانية، ولهذا فإن التحضير المتوازن عبر كل المجالات أجدى من التركيز المفرط على مجال واحد.\n\nتفاصيل الامتحان يحدّدها CBIC وقد تتغيّر: فقد نشر CBIC بالفعل مخطط محتوى مُحدّثًا لعام 2027. لذا تحقّق دائمًا من الشكل والرسوم وشروط الأهلية الحالية مباشرةً على cbic.org قبل الحجز — فـ IMETS جهة تدريب مستقلة ولا تضع امتحان CIC ولا تديره."
        : "Per CBIC (July 2026), the CIC Exam is multiple choice and consists of 150 questions, of which 135 count toward your score and 15 are unscored pretest items being trialled for future exams. Knowing this matters: a handful of questions that strike you as unusual may simply be pretest items that do not affect your result.\n\nThe CIC Exam runs as two 90-minute sections. A 10-minute introduction and tutorial comes first, the two sections are separated by a 16-minute break, and a 5-minute survey follows at the end. Passing requires a scaled score of at least 700 on a 300–900 scale — not a percentage of questions answered correctly — so scores are equated across exam forms rather than counted raw. The 135 scored questions are distributed across the eight CIC content domains, which is why balanced preparation across every domain beats over-studying a single one.\n\nExam details are set by CBIC and do change: CBIC has already published a revised content outline for 2027. Always confirm the current format, fees, and eligibility directly at cbic.org before you book — IMETS is an independent training provider and neither sets nor administers the CIC Exam.",
    },
    {
      q: ar ? "ما هي CBIC؟" : "What is CBIC?",
      group: "certification",
      a: ar
        ? "CBIC — مجلس اعتماد مكافحة العدوى وعلم الأوبئة — هي المنظمة المستقلة غير الربحية التي تملك شهادة CIC وتديرها. تضع CBIC المعايير والمحتوى والامتحان الذي يُعرّف شهادة CIC، بما يضمن أن يعكس المؤهل ممارسة حديثة قائمة على الأدلّة في الوقاية من العدوى.\n\nوبوصفها الجهة المانحة، تتحمّل CBIC مسؤولية الحفاظ على نزاهة شهادة CIC وقيمتها عالميًا. فهي تضع شروط الأهلية لـ شهادة CIC، وتُدير الامتحان، وتحكم إعادة الاعتماد حتى يُبقي الحاصلون معرفتهم محدّثة. ولأن CBIC معترف بها دوليًا، تحمل شهادة CIC التي تصدرها ثقلًا عبر الدول، بما فيها الخليج ومصر.\n\nوعندما يطلب أصحاب العمل شهادة CIC، فهم يعتمدون على عملية CBIC الصارمة لتأكيد كفاءة المتخصص. باختصار، CBIC هي الجهة صاحبة السلطة خلف شهادة CIC — وهي السبب في أن يُوثَق بهذا المؤهل كمرجع عالمي في الوقاية من العدوى. (ملاحظة: IMETS جهة تدريب مستقلة وليست تابعة لـ CBIC.)"
        : "CBIC — the Certification Board of Infection Control and Epidemiology — is the independent, non-profit organization that owns and administers the CIC Certification. CBIC develops the standards, content outline, and examination that define the CIC Certification, ensuring the credential reflects current, evidence-based infection prevention practice.\n\nAs the certifying body, CBIC is responsible for maintaining the integrity and value of the CIC Certification worldwide. CBIC sets the eligibility requirements for the CIC Certification, delivers the exam, and governs recertification, so holders keep their knowledge current. Because CBIC is recognized internationally, the CIC Certification it awards carries weight across countries, including throughout the Gulf and Egypt.\n\nWhen employers ask for the CIC Certification, they are relying on CBIC's rigorous process to confirm a professional's competence. In short, CBIC is the authority behind the CIC Certification — the reason the credential is trusted as the global benchmark in infection prevention. (Note: IMETS is an independent training provider and is not affiliated with CBIC.)",
    },
    {
      q: ar ? "شرح برنامج الوقاية من العدوى" : "Infection Prevention Program Explained",
      group: "infection-prevention",
      a: ar
        ? "برنامج الوقاية من العدوى (Infection Prevention Program) هو المنظومة المنظّمة على مستوى المستشفى التي تُبقي المرضى والطاقم بأمان من العدوى. وهو ليس سياسة واحدة، بل إطار منسّق من الترصّد والبروتوكولات والتثقيف والمراقبة يقود مكافحة العدوى في المستشفى (Hospital Infection Control).\n\nفي أساسه، يُحدّد برنامج الوقاية من العدوى كيف تمارس المؤسسة الوقاية من العدوى (Infection Prevention): معايير نظافة اليدين، واحتياطات العزل، وحزم العناية بالأجهزة، والتنظيف والتطهير، والتعامل الآمن مع المستلزمات المعقّمة. والبرنامج الناضج يقيس الأداء باستمرار — يتتبّع معدلات العدوى، ويدقّق الالتزام، ويعيد النتائج للفرق الإكلينيكية حتى تتحسّن مكافحة العدوى في المستشفى بمرور الوقت.\n\nكما يُهيّئ برنامج الوقاية من العدوى المستشفى للفاشيات، بخطوات تصعيد وخطط استجابة واضحة. ولا ينجح دون دعم القيادة والكوادر الكافية وأنظمة البيانات، لأن مكافحة العدوى في المستشفى تحتاج موارد ومساءلة. وتفحص جهات الاعتماد برنامج الوقاية من العدوى عن قرب، فتؤثّر وثائقه ونتائجه مباشرةً في مكانة المستشفى. وكل قسم يُسهم فيه، ولذلك يمتدّ برنامج الوقاية من العدوى عبر المنشأة كلها. وحين يُدار جيدًا، يُرسّخ البرنامج الوقاية من العدوى في الممارسة اليومية ويجعل مكافحة العدوى القوية في المستشفى هي القاعدة."
        : "An Infection Prevention Program is the organized, hospital-wide system that keeps patients and staff safe from infection. Rather than a single policy, the Infection Prevention Program is a coordinated framework of surveillance, protocols, education, and monitoring that drives Hospital Infection Control.\n\nAt its foundation, the Infection Prevention Program defines how the organization practices Infection Prevention: hand hygiene standards, isolation precautions, device-care bundles, cleaning and disinfection, and safe handling of sterile supplies. A mature Infection Prevention Program continuously measures performance — tracking infection rates, auditing compliance, and feeding results back to clinical teams so Hospital Infection Control improves over time.\n\nThe Infection Prevention Program also prepares the hospital for outbreaks, with clear escalation steps and response plans. Leadership support, adequate staffing, and data systems are essential, because Hospital Infection Control cannot succeed without resources and accountability. Accreditation bodies examine the Infection Prevention Program closely, so its documentation and outcomes directly affect a hospital's standing. Every department contributes, which is why the Infection Prevention Program spans the entire facility. Done well, the Infection Prevention Program embeds Infection Prevention into daily practice and makes strong Hospital Infection Control the norm.",
    },
  ];
}

/**
 * CIC "Program & Enrollment" sales FAQ — the conversion questions shown beside
 * the Knowledge Center. Kept short and honest: no invented duration/price, and
 * the certificate answer separates the IMETS certificate from the CBIC-awarded
 * CIC credential.
 */
function cicSalesFaq(ar: boolean): FaqItem[] {
  return [
    {
      q: ar ? "لمن هذا البرنامج؟" : "Who should join this program?",
      a: ar
        ? "البرنامج مثالي لمتخصصي الرعاية الصحية العاملين في الوقاية من العدوى ومكافحتها أو المنتقلين إليها: ممرضو مكافحة العدوى، وكوادر الجودة وسلامة المرضى، والإكلينيكيون الذين يستعدّون لامتحان CIC. وإذا كان دورك يمسّ الوقاية من العدوى في مستشفى أو عيادة فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في مكافحة العدوى."
        : "This program is ideal for healthcare professionals working in — or moving into — infection prevention and control: infection control nurses, quality and patient-safety staff, and clinicians preparing for the CIC exam. If your role touches infection prevention in a hospital or clinic, it is built for you, and fresh graduates aiming for an infection-control career are welcome too.",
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
        ? "نعم. عند إتمام البرنامج تحصل على شهادة إتمام موثّقة من IMETS Medical School تضيفها إلى سيرتك الذاتية وحسابك على LinkedIn. لاحظ أنها شهادة من IMETS — أما مؤهل CIC نفسه فيمنحه مجلس CBIC بعد اجتياز امتحانه، ودورنا هو إعدادك له."
        : "Yes. On completing the program you receive a verifiable certificate of completion from IMETS Medical School to add to your CV and LinkedIn. Please note this is an IMETS certificate — the CIC credential itself is awarded separately by CBIC after you pass its exam; our program prepares you for it.",
    },
    {
      q: ar ? "ما مدة البرنامج؟" : "How long is the program?",
      a: ar
        ? "يمتد البرنامج على عدة أسابيع من الدراسة المنظّمة بدوام جزئي — مزيج من جلسات مباشرة أسبوعية ومواد بوتيرتك تناسب عملًا بدوام كامل، وهو مُوزّع لتغطّي محتوى CIC كاملًا دون ضغط. ولمعرفة الجدول القادم وتاريخ البدء بدقة، اضغط «قدّم الآن» وسيؤكّد لك المستشار التفاصيل."
        : "It runs over several weeks of structured, part-time study — a mix of live weekly sessions and self-paced material you can fit around a full-time job, paced so you cover the full CIC content without cramming. For the exact upcoming schedule and start date, tap Apply Now and an advisor will confirm the details.",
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

export function cicContent(locale: string): CourseContent {
  const ar = isAr(locale);
  return {
    headings: {
      whyChoose: ar
        ? "لماذا تختار برنامج CIC من IMETS"
        : "Why Choose the IMETS CIC Preparation Program",
      audience: ar
        ? "لمن برنامج CIC هذا"
        : "Who Should Join This CIC Preparation Program",
      learn: ar
        ? "ماذا ستتعلّم في برنامج CIC"
        : "What You'll Learn in This CIC Preparation Program",
      careers: ar
        ? "الفرص المهنية بعد شهادة CIC"
        : "Career Opportunities After CIC Certification",
    },
    relatedSlugs: [
      "infection-control-diploma",
      "cphq-preparation",
      "healthcare-quality-management-diploma",
    ],
    about: {
      summary: ar
        ? "المستشفيات في الشرق الأوسط تُقيّم برامج مكافحة العدوى لديها وفق معايير اعتماد دولية، وتبحث عن متخصصين يستطيعون قيادة هذا العمل وإثبات كفاءتهم بشهادة معترف بها."
        : "Hospitals across the Middle East are assessed against international accreditation standards for infection prevention, and are looking for professionals who can lead that work and prove it with a recognised credential.",
      more: ar
        ? [
            "برنامج IMETS للتحضير لشهادة CIC يساعدك على بناء معرفة عملية في الوقاية من العدوى ومكافحتها، والاستعداد بثقة لامتحان CIC الذي يصدره مجلس CBIC.",
          ]
        : [
            "The IMETS CIC Preparation Program helps you build practical infection prevention and control knowledge, and prepare with confidence for the CIC examination awarded by CBIC.",
          ],
      // Infection prevention sits inside the wider quality remit, so the
      // quality certification is the question CIC candidates ask next.
      links: [
        {
          label: ar ? "كورس CPHQ أونلاين" : "CPHQ online course",
          href: "/courses/cphq-preparation",
        },
      ],
    },
    audience: null,
    faqs: [
      {
        title: ar ? "القبول" : "Admissions",
        items: [
          {
            q: ar
              ? "هل شهادة CIC معترف بها دوليًا؟"
              : "Is CIC recognized internationally?",
            a: ar
              ? "شهادة CIC يصدرها مجلس Certification Board of Infection Control and Epidemiology ‏(CBIC)، وهو المجلس المستقل المسؤول عن اعتماد متخصصي الوقاية من العدوى ومكافحتها. لا يضع CBIC أي قيد على جنسية المتقدّم أو بلده في شروط الأهلية المنشورة، والشهادة تُعرف على نطاق واسع في برامج اعتماد المستشفيات."
              : "CIC is awarded by the Certification Board of Infection Control and Epidemiology (CBIC), the independent board that certifies infection prevention and control professionals. CBIC's published eligibility requirements set no nationality or country restriction, and the credential is widely referenced in hospital accreditation programs.",
          },
          {
            q: ar
              ? "من المؤهل لدخول امتحان CIC؟"
              : "Who is eligible for the CIC exam?",
            a: ar
              ? "يشترط CBIC ثلاثة شروط معًا: أن تكون مسؤولًا مباشرة عن أنشطة الوقاية من العدوى ومكافحتها في وظيفتك الحالية؛ وأن تكون أنهيت تعليمًا جامعيًا في مجال صحي (طب، تمريض، مختبرات، صحة عامة، أحياء … وغيرها)؛ وأن تمتلك خبرة عمل: سنة واحدة بدوام كامل، أو سنتين بدوام جزئي، أو 3000 ساعة خلال السنوات الثلاث السابقة. الأهلية يحددها CBIC وحده — وليس IMETS. راجع cbic.org قبل التقديم."
              : "CBIC requires all three: you are directly responsible for infection prevention and control activities in your current role; you have completed post-secondary education in a health-related field (medicine, nursing, laboratory technology, public health, biology, and others); and you have work experience of at least one year full-time, or two years part-time, or 3,000 hours earned during the previous three years. Eligibility is decided by CBIC, not by IMETS — check cbic.org before you apply.",
          },
          {
            q: ar
              ? "هل أحتاج خبرة في مكافحة العدوى؟"
              : "Do I need infection control experience?",
            a: ar
              ? "للالتحاق ببرنامج IMETS: لا — يبدأ البرنامج من الأساسيات. لكن لدخول امتحان CIC نفسه: نعم — يشترط CBIC خبرة عملية (سنة بدوام كامل، أو سنتان بدوام جزئي، أو 3000 ساعة خلال ثلاث سنوات). البرنامج يجهّزك للامتحان، لكنه لا يمنحك الأهلية لدخوله."
              : "To join the IMETS program: no — it starts from the fundamentals. To sit the CIC exam itself: yes — CBIC requires practical experience (one year full-time, two years part-time, or 3,000 hours across three years). The program prepares you for the exam; it does not make you eligible for it.",
          },
          {
            q: ar
              ? "هل يمكنني الحضور من السعودية؟"
              : "Can I attend from Saudi Arabia?",
            a: ar
              ? "نعم. البرنامج أونلاين بالكامل، وطلابنا ينضمّون من السعودية والخليج والشرق الأوسط. كل ما تحتاجه هو اتصال بالإنترنت."
              : "Yes. The program is fully online and our students join from Saudi Arabia, the GCC and the wider Middle East. All you need is an internet connection.",
          },
        ],
      },
      {
        title: ar ? "الدراسة والامتحان" : "Studying & the exam",
        items: [
          {
            q: ar
              ? "كيف تُقدَّم الجلسات المباشرة؟"
              : "How are live classes delivered?",
            a: ar
              ? "جلسات مباشرة أسبوعية عبر الإنترنت مع المدرّب، بالإضافة إلى مواد يمكنك مراجعتها بوتيرتك. تُسجَّل كل جلسة وتُضاف إلى حسابك، فإن فاتتك واحدة تجدها خلال ساعات."
              : "Live weekly online sessions with the instructor, plus material you can revisit at your own pace. Every session is recorded and added to your account, so a missed class is available within hours.",
          },
          {
            q: ar
              ? "هل يساعدني هذا البرنامج على الاستعداد لامتحان CIC؟"
              : "Will this program help me prepare for the CIC exam?",
            a: ar
              ? "نعم — هذا هو الغرض منه. يغطي البرنامج مجالات محتوى امتحان CIC ويدرّبك على أسلوب الأسئلة. لكن كن واضحًا: IMETS جهة تدريب مستقلة وليست تابعة لـ CBIC، ولا نُصدر الشهادة ولا نضمن النجاح — الامتحان يُدار بالكامل من CBIC."
              : "Yes — that is what it is built for. The program covers the CIC exam's content domains and drills the question style. To be clear though: IMETS is an independent training provider, not affiliated with CBIC. We do not award the credential and cannot guarantee a pass — the examination is administered entirely by CBIC.",
          },
        ],
      },
    ],
    knowledgeCenter: cicKnowledgeCenter(ar),
    knowledgeGroups: cicKnowledgeGroups(ar),
    knowledgeTitle: ar ? "مركز معرفة شهادة CIC" : "CIC Certification Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن شهادة CIC والأهلية وامتحان CBIC ومسارات الوقاية من العدوى وكيفية التحضير بنجاح."
      : "Everything you need to know about the CIC certification, eligibility, the CBIC exam, infection prevention careers, and how to prepare successfully.",
    knowledgeCta: ar
      ? "جاهز لبدء رحلتك نحو شهادة CIC؟"
      : "Ready to Start Your CIC Journey?",
    salesFaq: cicSalesFaq(ar),
    outcomes: ar
      ? [
          "بناء برنامج وقاية من العدوى ومكافحتها داخل منشأتك",
          "تصميم المراقبة الوبائية وتفسير بياناتها",
          "قيادة تحقيقات الفاشيات والاستجابة لها",
          "تطبيق سياسات التنظيف والتطهير والتعقيم",
          "إدارة صحة العاملين والتعرّض المهني",
          "الاستعداد لمجالات محتوى امتحان CIC بثقة",
        ]
      : [
          "Build an infection prevention and control program inside your facility",
          "Design surveillance and interpret its data",
          "Lead outbreak investigation and response",
          "Apply cleaning, disinfection and sterilisation policy",
          "Manage occupational health and exposure",
          "Prepare for the CIC exam's content domains with confidence",
        ],
    demandLine: ar
      ? "مع توسّع برامج الاعتماد مثل JCI وCBAHI وGAHAR، تستمر الحاجة لمتخصصي الوقاية من العدوى في مستشفيات الخليج والشرق الأوسط."
      : "As accreditation programs like JCI, CBAHI and GAHAR expand, hospitals across the GCC and wider Middle East keep hiring for infection prevention roles.",
    finalCta: {
      heading: ar ? "مستعد للتقدّم لامتحان CIC؟" : "Ready to Sit the CIC Exam?",
      body: ar
        ? "تحضير مبني على مجالات محتوى امتحان CIC كما ينشرها CBIC."
        : "Preparation built around the CIC exam's content domains, as CBIC publishes them.",
    },
    whyChoose: whyChooseReasons(locale),
    whyThisDiploma: whyThisDiplomaCards(locale),
    careerRoles: [
      { title: ar ? "ممرض مكافحة عدوى" : "Infection Control Nurse" },
      {
        title: ar
          ? "أخصائي وقاية من العدوى أول"
          : "Senior Infection Preventionist",
      },
      { title: ar ? "منسّق مكافحة العدوى" : "IPC Coordinator" },
      { title: ar ? "مدير مكافحة العدوى" : "Infection Control Manager" },
      {
        title: ar
          ? "استشاري إقليمي للوقاية من العدوى"
          : "Regional Infection Prevention Consultant",
      },
    ],
    careerOpportunities: [],
    // Removed 2026-07-20 (user request): the long-form SEO band ("What Is CIC
    // Certification?" / "Why Become CIC Certified?" / "CIC Exam Overview" /
    // "Why Choose IMETS…") duplicated the Knowledge Center, which now covers the
    // same ground in more depth. Empty ⇒ the page skips the section entirely.
    seoSections: [],
  };
}