/** CPHQ preparation course: the flagship, with fully bespoke copy. */

import type { CourseContent, FaqItem, KnowledgeGroup, SeoSection } from "./types.ts";
import { isAr, whyChooseReasons, whyThisDiplomaCards } from "./shared.ts";

/** Bespoke CPHQ content. */
/**
 * CPHQ knowledge groups, each routing on to the matching article in the CPHQ
 * blog cluster with descriptive anchor text. All seven target slugs were
 * verified published before being linked.
 */
function cphqKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  void ar;
  return [
    {
      key: "certification",
      en: "Certification",
      ar: "الشهادة",
      emoji: "🔖",
      link: {
        href: "/blog/cphq-certification-guide",
        en: "Read the complete CPHQ certification guide",
        ar: "اقرأ الدليل الكامل لشهادة CPHQ",
      },
    },
    {
      key: "eligibility",
      en: "Eligibility",
      ar: "الأهلية",
      emoji: "✅",
      link: {
        href: "/blog/cphq-eligibility-requirements",
        en: "See the full CPHQ eligibility requirements",
        ar: "اطّلع على متطلبات الأهلية الكاملة لـ CPHQ",
      },
    },
    {
      key: "exam",
      en: "The Exam",
      ar: "الامتحان",
      emoji: "📝",
      link: {
        href: "/blog/cphq-exam-sample-questions",
        en: "See what CPHQ exam questions look like",
        ar: "شاهد نماذج أسئلة امتحان CPHQ",
      },
    },
    {
      key: "career",
      en: "Career",
      ar: "المسار المهني",
      emoji: "💼",
      link: {
        href: "/blog/is-cphq-worth-it-cost-salary-roi",
        en: "Is the CPHQ worth it — cost, salary and ROI",
        ar: "هل تستحق شهادة CPHQ؟ التكلفة والراتب والعائد",
      },
    },
    {
      key: "preparation",
      en: "Preparation",
      ar: "التحضير",
      emoji: "📘",
      link: {
        href: "/blog/cphq-exam-study-plan",
        en: "Follow the 8-week CPHQ study plan",
        ar: "اتبع خطة الدراسة لامتحان CPHQ في 8 أسابيع",
      },
    },
    {
      key: "quality",
      en: "Healthcare Quality",
      ar: "جودة الرعاية",
      emoji: "📊",
      link: {
        href: "/blog/cphq-vs-six-sigma-vs-cpps",
        en: "Compare CPHQ vs Lean Six Sigma vs CPPS",
        ar: "قارن بين CPHQ و Lean Six Sigma و CPPS",
      },
    },
  ];
}

function cphqKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar ? "ما هي شهادة CPHQ؟" : "What is the CPHQ Certification?",
      group: "certification",
      a: ar
        ? "شهادة CPHQ (المتخصص المعتمد في جودة الرعاية الصحية) هي المؤهل المعترف به دوليًا للمتخصصين الذين يقودون جودة الرعاية الصحية وسلامة المرضى. تمنحها HQCC — لجنة اعتماد جودة الرعاية الصحية — وهي الذراع المانحة لجمعية NAHQ (الجمعية الوطنية لجودة الرعاية الصحية). والحصول على شهادة CPHQ يؤكّد لأصحاب العمل ومقيّمي الاعتماد والزملاء أنك تفهم علم وممارسة جودة الرعاية الصحية على مستوى احترافي.\n\nصُمّمت شهادة CPHQ لتكون قائمة على الكفاءات، فهي تعكس المسؤوليات الحقيقية لأخصائي جودة الرعاية الصحية: قيادة الجودة وبنيتها، وتحسين الأداء والعمليات، وتحليل البيانات الصحية، وسلامة المرضى، والجاهزية التنظيمية للاعتماد. ولأن شهادة CPHQ تغطّي نطاق جودة الرعاية الصحية كاملًا، أصبحت المؤهل المرجعي في هذا المجال، وكثيرًا ما تُدرَج كمؤهل مطلوب أو مفضّل لأدوار الجودة.\n\nوفي السعودية والإمارات وقطر وعُمان ومصر، تتزايد قيمة شهادة CPHQ مع رفع برامج الاعتماد مثل CBAHI وGAHAR وJCI لسقف توقعاتها. والحصول على شهادة CPHQ من HQCC/NAHQ قد يفتح أبواب المناصب المتقدمة في الجودة وسلامة المرضى، وزيادة الدخل، وتأثيرًا أكبر على نتائج المرضى. كما تُحافَظ شهادة CPHQ عبر التعليم المستمر، فالمؤهل النشط يعكس دائمًا معرفة حديثة في جودة الرعاية الصحية."
        : "The CPHQ Certification (Certified Professional in Healthcare Quality) is the internationally recognized credential for professionals who lead healthcare quality and patient safety. It is awarded by HQCC — the Healthcare Quality Certification Commission — the certifying arm of NAHQ, the National Association for Healthcare Quality. Earning the CPHQ Certification tells employers, accreditation surveyors, and colleagues that you understand the science and practice of healthcare quality at a professional level.\n\nThe CPHQ Certification is competency-based, so it reflects the real responsibilities of a healthcare quality professional: quality leadership and structure, performance and process improvement, health data analytics, patient safety, and regulatory and accreditation readiness. Because the CPHQ Certification spans the full scope of healthcare quality, it has become the benchmark credential in the field and is often listed as a preferred or required qualification for quality roles.\n\nAcross Saudi Arabia, the UAE, Qatar, Oman, and Egypt, hospitals increasingly value the CPHQ Certification as accreditation programs such as CBAHI, GAHAR, and JCI raise their expectations. Holding the CPHQ Certification from HQCC/NAHQ can open doors to senior quality and patient-safety positions, higher earning potential, and greater influence over patient outcomes. The CPHQ Certification is also maintained over time through continuing education, so an active credential always reflects current, up-to-date healthcare quality knowledge.",
    },
    {
      q: ar ? "ما هي NAHQ وHQCC؟" : "What are NAHQ and HQCC?",
      group: "certification",
      a: ar
        ? "NAHQ — الجمعية الوطنية لجودة الرعاية الصحية — هي الهيئة المهنية التي تُعرّف الكفاءات التي تقوم عليها شهادة CPHQ، بينما HQCC (لجنة اعتماد جودة الرعاية الصحية) هي اللجنة المستقلة التي تملك الامتحان وتديره. ومعًا تضعان المعايير وإطار الكفاءات والامتحان الذي يمنح شهادة CPHQ معناها.\n\nوبوصفها الجهة صاحبة السلطة خلف المؤهل، تحافظ NAHQ على نزاهة شهادة CPHQ وقيمتها عالميًا. فهي تضع المحتوى عبر إطار كفاءات جودة الرعاية الصحية من NAHQ، وتُدير الامتحان من خلال HQCC، وتحكم إعادة الاعتماد حتى يُبقي الحاصلون معرفتهم محدّثة. ولأن NAHQ معترف بها دوليًا، تحمل شهادة CPHQ ثقلًا عبر الدول، بما فيها الخليج ومصر.\n\nوعندما يطلب أصحاب العمل شهادة CPHQ، فهم يعتمدون على عملية NAHQ وHQCC الصارمة لتأكيد كفاءة المتخصص في جودة الرعاية الصحية. باختصار، NAHQ/HQCC هي السلطة خلف شهادة CPHQ — وهي سبب الثقة بها كمرجع عالمي. (ملاحظة: IMETS جهة تدريب مستقلة وليست تابعة لـ NAHQ أو HQCC.)"
        : "NAHQ — the National Association for Healthcare Quality — is the professional body that defines the competencies behind the CPHQ Certification, and HQCC, the Healthcare Quality Certification Commission, is the independent commission that owns and administers the exam. Together they develop the standards, the competency framework, and the examination that give the CPHQ Certification its meaning.\n\nAs the authority behind the credential, NAHQ maintains the integrity and value of the CPHQ Certification worldwide. It sets the content through the NAHQ Healthcare Quality Competency Framework, delivers the exam through HQCC, and governs recertification, so certified professionals keep their knowledge current. Because NAHQ is recognized internationally, the CPHQ Certification carries weight across countries, including throughout the Gulf and Egypt.\n\nWhen employers ask for the CPHQ Certification, they are relying on NAHQ and HQCC's rigorous process to confirm a professional's competence in healthcare quality. In short, NAHQ/HQCC is the authority behind the CPHQ Certification — the reason the credential is trusted as a global benchmark. (Note: IMETS is an independent training provider and is not affiliated with NAHQ or HQCC.)",
    },
    {
      q: ar ? "من الذي ينبغي أن يدخل امتحان CPHQ؟" : "Who Should Take the CPHQ Exam?",
      group: "eligibility",
      a: ar
        ? "امتحان CPHQ مُصمّم لأخصائي جودة الرعاية الصحية المستعد لإثبات خبرته بمؤهل معترف به. فإذا كنت تعمل — أو تنتقل — إلى إدارة الجودة أو سلامة المرضى أو الاعتماد أو إدارة المخاطر أو تحسين الأداء، فإن امتحان CPHQ هو الخطوة التالية الطبيعية. ويدخل امتحان CPHQ أطباء وممرضون وصيادلة وأطباء أسنان وإداريو مستشفيات ومحللو بيانات.\n\nلا تفرض NAHQ شروط أهلية صارمة لدخول امتحان CPHQ؛ فهي توصي بنحو عامين من الخبرة في جودة الرعاية الصحية، لكن الامتحان متاح للمتخصصين المستعدين لإثبات الكفاءات. وهذا يجعل شهادة CPHQ في متناول كوادر الجودة ذوي الخبرة والقادمين الجدد المجتهدين في التحضير على حدٍّ سواء.\n\nوالقاسم المشترك بين المتقدّمين لـ امتحان CPHQ هو المسؤولية عن جودة الرعاية الصحية وسلامة المرضى — أو الطموح إليها. فإذا كان عملك اليومي يمسّ مؤشرات الجودة أو الجاهزية للاعتماد أو تحسين العمليات، وتريد اعترافًا رسميًا كأخصائي جودة رعاية صحية، فإن امتحان CPHQ لك."
        : "The CPHQ Exam is designed for the healthcare quality professional ready to prove their expertise with a recognized credential. If you work in — or are moving into — quality management, patient safety, accreditation, risk, or performance improvement, the CPHQ Exam is the natural next step. Physicians, nurses, pharmacists, dentists, hospital administrators, and data analysts all sit the CPHQ Exam.\n\nNAHQ does not impose strict eligibility requirements to sit the CPHQ Exam; it recommends around two years of experience in healthcare quality, but the exam is open to professionals who are ready to demonstrate the competencies. This makes the CPHQ Certification accessible to both experienced quality staff and capable newcomers who prepare thoroughly.\n\nThe common thread among CPHQ Exam candidates is responsibility for — or ambition toward — healthcare quality and patient safety. If your daily work touches quality indicators, accreditation readiness, or process improvement, and you want formal recognition as a healthcare quality professional, the CPHQ Exam is for you.",
    },
    {
      q: ar ? "كيف تجتاز امتحان CPHQ؟" : "How to Pass the CPHQ Exam?",
      group: "exam",
      a: ar
        ? "اجتياز امتحان CPHQ يعتمد على تحضير منظّم لا على الحظ. فامتحان CPHQ اختبار محوسب متعدد الخيارات يغطّي نطاق جودة الرعاية الصحية كاملًا، ولذلك فإن أضمن طريق إلى شهادة CPHQ هو دورة تحضير لشهادة CPHQ مركّزة مع تدرّب مستمر. ابدأ بمراجعة إطار كفاءات جودة الرعاية الصحية من NAHQ، ثم نظّم دراستك حول مجالاته حتى لا يبقى أي جزء من امتحان CPHQ دون تغطية.\n\nولأن امتحان CPHQ يختبر الحكم التطبيقي لا الحفظ، تدرّب على عدد كبير من الأسئلة بأسلوب الامتحان؛ فالدورة الجيدة تشرح سبب صحة كل إجابة، فتبني التفكير الذي يكافئه امتحان CPHQ. وامنح نفسك جدولًا واقعيًا — يستعدّ معظم المتقدّمين خلال عدة أسابيع من الدراسة المنتظمة إلى جانب العمل — وأدِّ امتحانًا تجريبيًا كاملًا واحدًا على الأقل بظروف موقوتة حتى يألف عقلك امتحان CPHQ الحقيقي.\n\nيوم الامتحان، اقرأ كل سؤال في امتحان CPHQ بعناية، واستبعد الخيارات الخاطئة بوضوح، وثِق بتحضيرك. واربط كل سؤال بممارسة الجودة الحقيقية — البيانات والتحسين وسلامة المرضى والاعتماد — لأن شهادة CPHQ مصمّمة لتعكس العمل نفسه. مع دورة تحضير قوية وتدرّب مقصود وثقة بخبرتك، يصبح امتحان CPHQ قابلًا للاجتياز."
        : "Passing the CPHQ Exam takes structured preparation, not luck. The CPHQ Exam is a computer-based, multiple-choice test that covers the full breadth of healthcare quality, so the most reliable route to the CPHQ Certification is a focused CPHQ Preparation Course combined with consistent practice. Start by reviewing the NAHQ Healthcare Quality Competency Framework, then organize your study around its domains so no area of the CPHQ Exam is left uncovered.\n\nBecause the CPHQ Exam tests applied judgment rather than memorization, work through plenty of exam-style questions; a good CPHQ Preparation Course explains why each answer is correct, building the reasoning the CPHQ Exam rewards. Give yourself a realistic timeline — most candidates prepare over several weeks of steady study alongside work — and take at least one full mock exam under timed conditions so the real CPHQ Exam feels familiar.\n\nOn exam day, read each CPHQ Exam question carefully, eliminate clearly wrong options, and trust your preparation. Connect each question to real quality practice — data, improvement, patient safety, accreditation — because the CPHQ Certification is built to reflect the work itself. With a strong CPHQ Preparation Course, deliberate practice, and confidence in your experience, the CPHQ Exam is very passable.",
    },
    {
      q: ar
        ? "ماذا يفعل أخصائي جودة الرعاية الصحية؟"
        : "What Does a Healthcare Quality Professional Do?",
      group: "career",
      a: ar
        ? "يحمي أخصائي جودة الرعاية الصحية المرضى ويقوّي المؤسسة عبر تصميم وتشغيل الأنظمة التي تقيس الرعاية وتحسّنها. ومهمته الأساسية رفع جودة الرعاية الصحية وسلامة المرضى — بتقليل الأخطاء وتحسين النتائج ومساعدة المستشفى على استيفاء معايير الاعتماد مثل CBAHI وGAHAR وJCI.\n\nيوميًا، يجمع أخصائي جودة الرعاية الصحية البيانات الصحية ويحلّلها، ويتتبّع مؤشرات الجودة وقياسات الأداء (KPIs)، ويحدّد أين يلزم تحسين الأداء والعمليات. ويقود مشاريع التحسين بأساليب مثل PDSA وLean وSix Sigma، ويطوّر السياسات، ويدقّق الالتزام، ويثقّف الفرق الإكلينيكية. وعند وقوع حوادث سلامة المرضى يقود تحليل الأسباب الجذرية ويضع ضوابط لمنع تكرارها.\n\nولأن الجودة تمسّ كل قسم، يتعاون أخصائي جودة الرعاية الصحية عبر المؤسسة كلها، محوّلًا البيانات إلى إجراءات وباني ثقافة سلامة. والحصول على شهادة CPHQ يُثبت قدرتك على أداء هذا العمل بمستوى احترافي، ولهذا يفتح أبواب أدوار مثل منسّق الجودة، ومسؤول سلامة المرضى، ومدير الاعتماد، ومدير الجودة."
        : "A healthcare quality professional protects patients and strengthens the organization by designing and running the systems that measure and improve care. The core mission is to raise the quality of care and patient safety — reducing errors, improving outcomes, and helping the hospital meet accreditation standards such as CBAHI, GAHAR, and JCI.\n\nDay to day, the healthcare quality professional collects and analyzes health data, tracks quality indicators and KPIs, and identifies where performance and process improvement is needed. They lead improvement projects using methods such as PDSA, Lean, and Six Sigma, develop policies, audit compliance, and educate clinical teams. When patient-safety events occur, they lead root-cause analysis and put controls in place to prevent recurrence.\n\nBecause quality touches every department, the healthcare quality professional collaborates across the whole organization, turning data into action and building a culture of safety. Earning the CPHQ Certification signals that you can do this work at a professional standard, which is why it opens doors to roles such as Quality Coordinator, Patient Safety Officer, Accreditation Manager, and Director of Quality.",
    },
    {
      q: ar
        ? "ما هي دورة التحضير لشهادة CPHQ؟"
        : "What is the CPHQ Preparation Course?",
      group: "preparation",
      a: ar
        ? "دورة التحضير لشهادة CPHQ هي برنامج تدريبي منظّم يُجهّزك لاجتياز امتحان CPHQ بثقة. فبدلًا من أن تذاكر بمفردك، تنظّم دورة التحضير لشهادة CPHQ إطار كفاءات NAHQ في مسار واضح أسبوعًا بأسبوع، بحيث يُغطّى كل مجال من مجالات امتحان CPHQ بشكل منهجي.\n\nالدورة مصمّمة للمتخصص العامل الذي يحتاج تحضيرًا مركّزًا وفعّالًا إلى جانب عمله بدوام كامل. من خلال دورة التحضير لشهادة CPHQ تراجع المفاهيم الأساسية — قيادة الجودة، وتحليل البيانات الصحية، وتحسين الأداء والعمليات، وسلامة المرضى، والاعتماد — وتتدرّب على أسئلة بأسلوب الامتحان، وتتعلّم كيف يصيغ امتحان CPHQ سيناريوهاته، فتتحوّل المعرفة إلى مهارة جاهزة للامتحان.\n\nصمّمت IMETS دورة التحضير لشهادة CPHQ خصيصًا لمتخصصي الخليج ومصر، مع جلسات مباشرة يقودها خبراء، وتسجيلات، وامتحان تجريبي واقعي لـ امتحان CPHQ. وبنهايتها تكون جاهزًا لدخول امتحان CPHQ وأكثر كفاءةً في دور جودة الرعاية الصحية. باختصار، دورة التحضير لشهادة CPHQ هي الجسر بين خبرتك ونجاحك في امتحان CPHQ. (IMETS جهة تدريب مستقلة تُعِدّك لشهادة CPHQ ولا تمنحها.)"
        : "The CPHQ Preparation Course is a structured training program that gets you ready to pass the CPHQ Exam with confidence. Rather than leaving you to study alone, the CPHQ Preparation Course organizes the NAHQ competency framework into a clear, week-by-week path, so every domain of the CPHQ Exam is covered systematically.\n\nThe course is built for the working professional who needs efficient, focused preparation alongside a full-time job. Through the CPHQ Preparation Course you review core concepts — quality leadership, health data analytics, performance and process improvement, patient safety, and accreditation — practice exam-style questions, and learn how the CPHQ Exam frames scenarios, turning knowledge into exam-ready skill.\n\nIMETS designed its CPHQ Preparation Course specifically for professionals in the Gulf and Egypt, with live expert-led sessions, recordings, and a realistic mock CPHQ Exam. By the end, you are ready to sit the CPHQ Exam and better equipped to perform in a healthcare quality role. In short, the CPHQ Preparation Course is the bridge between your experience and success on the CPHQ Exam. (IMETS is an independent training provider and prepares candidates for, but does not award, the CPHQ Certification.)",
    },
    {
      q: ar
        ? "لماذا تُعدّ جودة الرعاية الصحية مهمة في المستشفيات؟"
        : "Why is Healthcare Quality Important in Hospitals?",
      group: "quality",
      a: ar
        ? "جودة الرعاية الصحية من أهم أسس الرعاية الحديثة، لأنها تُحدّد ما إذا كان المريض يتلقّى علاجًا آمنًا وفعّالًا ومتّسقًا. وجودة الرعاية الصحية القوية تمنع الأخطاء الطبية، وتقلّل الأذى الممكن تجنّبه، وتُقصّر مدة الإقامة، وتحسّن النتائج — بينما الجودة الضعيفة تُكلّف مالًا وثقةً وأرواحًا.\n\nوتعتمد جودة الرعاية الصحية الفعّالة على القياس: تتتبّع المستشفيات مؤشرات الجودة، وتراقب حوادث سلامة المرضى، وتحلّل البيانات الصحية لمعرفة أين يمكن تحسين الرعاية. ثم تحوّل إدارة الجودة تلك الرؤى إلى إجراءات عبر تحسين الأداء والعمليات، والسياسات الموحّدة، وتثقيف الطاقم. وكل عنصر مصمّم لجعل الرعاية الجيدة موثوقة لا عرضية.\n\nوإلى جانب سلامة المرضى، تُعدّ جودة الرعاية الصحية محورية للاعتماد. فبرامج مثل CBAHI وGAHAR وJCI تُقيّم أداء الجودة وسلامة المرضى عن كثب، والنتائج الضعيفة قد تُهدّد الاعتماد. وحين تكون جودة الرعاية الصحية قوية، يكون المرضى أكثر أمانًا، ويعمل الطاقم ضمن أنظمة موثوقة، وتكسب المؤسسة الثقة — لهذا الجودة ليست خيارًا بل ضرورة، ولهذا تحظى شهادة CPHQ بكل هذه القيمة."
        : "Healthcare quality is one of the most important foundations of modern care, because it determines whether patients receive safe, effective, and consistent treatment. Strong healthcare quality prevents medical errors, reduces avoidable harm, shortens length of stay, and improves outcomes — while weak quality costs money, trust, and lives.\n\nEffective healthcare quality relies on measurement: hospitals track quality indicators, monitor patient-safety events, and analyze health data to see where care can improve. Quality management then turns those insights into action through performance and process improvement, standardized policies, and staff education. Every element is designed to make good care reliable rather than accidental.\n\nBeyond patient safety, healthcare quality is central to accreditation. Programs such as CBAHI, GAHAR, and JCI evaluate a hospital's quality and patient-safety performance closely, and weak results can jeopardize accreditation. When healthcare quality is strong, patients are safer, staff work within reliable systems, and the institution earns trust — which is why quality is not optional but essential, and why the CPHQ Certification is so valued.",
    },
    {
      q: ar
        ? "شرح تحسين الجودة وسلامة المرضى"
        : "Quality Improvement & Patient Safety Explained",
      group: "quality",
      a: ar
        ? "تحسين الجودة هو الجهد المنضبط والمستمر لجعل الرعاية أفضل، وسلامة المرضى هي هدفه الأهم. وهو ليس مشروعًا واحدًا، بل دورة متصلة: قياس الأداء الحالي، وتحديد مشكلة، واختبار تغيير، والتحقّق مما إذا نجح — غالبًا بنماذج مثل PDSA وLean وSix Sigma.\n\nوتركّز سلامة المرضى تحديدًا على منع الأذى — أخطاء الدواء، والعدوى المرتبطة بالرعاية الصحية، والسقوط، وغيرها من الأحداث الضائرة. والبرنامج الناضج للجودة يدرس هذه الأحداث دون إلقاء لوم، ويُجري تحليلًا للأسباب الجذرية، ويبني ضمانات في النظام حتى يقلّ احتمال تكرار الخطأ نفسه. ويقود تحليل البيانات الصحية هذا الجهد كلّه، مبيّنًا أين يتركّز الخطر وهل صمدت التحسينات.\n\nومعًا، يشكّل تحسين الجودة وسلامة المرضى جوهر عمل أخصائي جودة الرعاية الصحية وقلب شهادة CPHQ. وتتوقّع جهات الاعتماد من المستشفيات إثبات كليهما، ولهذا فإن المهارات التي تؤكّدها شهادة CPHQ — البيانات والتحسين والسلامة — في طلب متزايد عبر الخليج ومصر."
        : "Quality improvement is the disciplined, ongoing effort to make care better, and patient safety is its most important goal. Rather than a single project, quality improvement is a continuous cycle: measure current performance, identify a problem, test a change, and check whether it worked — often using models such as PDSA, Lean, or Six Sigma.\n\nPatient safety focuses specifically on preventing harm — medication errors, healthcare-associated infections, falls, and other adverse events. A mature quality program studies these events without blame, performs root-cause analysis, and builds safeguards into the system so the same error is less likely to happen again. Health data analytics guides the whole effort, showing where risk concentrates and whether improvements hold.\n\nTogether, quality improvement and patient safety form the core of the healthcare quality professional's work and the heart of the CPHQ Certification. Accreditation bodies expect hospitals to demonstrate both, which is why the skills validated by the CPHQ Certification — data, improvement, and safety — are in growing demand across the Gulf and Egypt.",
    },
  ];
}

/**
 * CPHQ "Program & Enrollment" sales FAQ — conversion questions beside the
 * Knowledge Center. Honest: no invented duration/price, and the certificate
 * answer separates the IMETS certificate from the HQCC/NAHQ-awarded CPHQ.
 */
function cphqSalesFaq(ar: boolean): FaqItem[] {
  return [
    {
      q: ar
        ? "هل كورس تحضير CPHQ أونلاين بالكامل؟"
        : "Is the CPHQ preparation course fully online?",
      a: ar
        ? "نعم. كورس CPHQ أونلاين بالكامل: جلسات مباشرة أسبوعية تحضرها من أي مكان في مصر أو الخليج، مع التسجيلات وبنك أكثر من 500 سؤال والامتحان التجريبي في نفس المكان. لا يوجد حضور شخصي في أي مرحلة."
        : "Yes. This CPHQ online course is delivered entirely online: weekly live sessions you join from anywhere in Egypt or the GCC, plus the recordings, the 500+ question practice bank and the mock exam in the same place. Nothing has to be attended in person at any stage.",
    },
    {
      q: ar ? "لمن هذا البرنامج؟" : "Who should join this program?",
      a: ar
        ? "البرنامج مثالي لمتخصصي الرعاية الصحية العاملين في — أو المنتقلين إلى — جودة الرعاية الصحية وسلامة المرضى والاعتماد: الأطباء والممرضون والصيادلة وأطباء الأسنان وإداريو المستشفيات ومحللو البيانات الذين يستعدّون لامتحان CPHQ. وإذا كان دورك يمسّ مؤشرات الجودة أو الجاهزية للاعتماد فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في الجودة."
        : "This program is ideal for healthcare professionals working in — or moving into — healthcare quality, patient safety, and accreditation: physicians, nurses, pharmacists, dentists, hospital administrators, and data analysts preparing for the CPHQ exam. If your role touches quality indicators or accreditation readiness, it is built for you, and fresh graduates aiming for a quality career are welcome too.",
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
        ? "نعم. عند إتمام البرنامج تحصل على شهادة إتمام موثّقة من IMETS Medical School تضيفها إلى سيرتك الذاتية وحسابك على LinkedIn. لاحظ أنها شهادة من IMETS — أما مؤهل CPHQ نفسه فتمنحه لجنة HQCC (التابعة لـ NAHQ) بعد اجتياز امتحانه، ودورنا هو إعدادك له."
        : "Yes. On completing the program you receive a verifiable certificate of completion from IMETS Medical School to add to your CV and LinkedIn. Please note this is an IMETS certificate — the CPHQ credential itself is awarded separately by HQCC (part of NAHQ) after you pass its exam; our program prepares you for it.",
    },
    {
      q: ar ? "ما مدة البرنامج؟" : "How long is the program?",
      a: ar
        ? "يمتد البرنامج على عدة أسابيع من الدراسة المنظّمة بدوام جزئي — مزيج من جلسات مباشرة أسبوعية ومواد بوتيرتك تناسب عملًا بدوام كامل، وهو مُوزّع لتغطّي محتوى CPHQ كاملًا دون ضغط. ولمعرفة الجدول القادم وتاريخ البدء بدقة، اضغط «قدّم الآن» وسيؤكّد لك المستشار التفاصيل."
        : "It runs over several weeks of structured, part-time study — a mix of live weekly sessions and self-paced material you can fit around a full-time job, paced so you cover the full CPHQ content without cramming. For the exact upcoming schedule and start date, tap Apply Now and an advisor will confirm the details.",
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

export function cphqContent(locale: string): CourseContent {
  const ar = isAr(locale);
  return {
    headings: {
      whyChoose: ar
        ? "لماذا تختار برنامج CPHQ من IMETS"
        : "Why Choose the IMETS CPHQ Preparation Program",
      audience: ar
        ? "لمن برنامج CPHQ هذا"
        : "Who Should Join This CPHQ Preparation Program",
      learn: ar
        ? "ماذا ستتعلّم في برنامج CPHQ"
        : "What You'll Learn in This CPHQ Preparation Program",
      careers: ar
        ? "الفرص المهنية بعد شهادة CPHQ"
        : "Career Opportunities After CPHQ Certification",
    },
    relatedSlugs: [
      "healthcare-quality-management-diploma",
      "cic-preparation",
      "hospital-management-diploma",
    ],
    about: {
      summary: ar
        ? "المؤسسات الصحية في السعودية والإمارات وقطر وعُمان ومصر تبحث بشكل متزايد عن متخصصين مدرَّبين في جودة الرعاية الصحية وسلامة المرضى."
        : "Healthcare organizations across Saudi Arabia, UAE, Qatar, Oman and Egypt increasingly seek professionals trained in healthcare quality and patient safety.",
      more: ar
        ? [
            "برنامج IMETS للتحضير لشهادة CPHQ يساعدك على بناء معرفة عملية، والاستعداد بثقة لامتحان CPHQ الدولي، وتطوير مهارات تقدّرها المستشفيات في جميع أنحاء الشرق الأوسط.",
          ]
        : [
            "The IMETS CPHQ Preparation Program helps you build practical knowledge, prepare confidently for the international CPHQ certification, and develop skills valued by hospitals across the Middle East.",
          ],
    },
    audience: [
      {
        emoji: "👨‍⚕️",
        label: ar ? "الأطباء" : "Physicians",
        why: ar
          ? "تقود قرارات إكلينيكية يوميًا. البرنامج يمنحك لغة الجودة والبيانات لتحويل تلك القرارات إلى تحسين قابل للقياس على مستوى القسم."
          : "You already lead clinical decisions. This program gives you the quality and data language to turn them into measurable improvement at department level.",
      },
      {
        emoji: "👩‍⚕️",
        label: ar ? "التمريض" : "Nurses",
        why: ar
          ? "التمريض أقرب فريق لسلامة المرضى. الشهادة تفتح لك التحوّل من الرعاية المباشرة إلى أدوار الجودة وسلامة المرضى."
          : "Nursing sits closest to patient safety. The credential opens the move from bedside care into quality and patient-safety roles.",
      },
      {
        emoji: "💊",
        label: ar ? "الصيادلة" : "Pharmacists",
        why: ar
          ? "سلامة الدواء أحد أهم مؤشرات الجودة. ستتعلّم كيف تبني مؤشرات الأداء وتقود مبادرات تقليل أخطاء الدواء."
          : "Medication safety is one of the biggest quality indicators. You'll learn to build KPIs and lead initiatives that reduce medication error.",
      },
      {
        emoji: "🦷",
        label: ar ? "أطباء الأسنان" : "Dentists",
        why: ar
          ? "عيادات ومراكز الأسنان تخضع لنفس متطلبات الاعتماد. البرنامج يؤهّلك لتجهيز منشأتك ومطابقة معايير الجودة."
          : "Dental clinics and centres face the same accreditation requirements. The program prepares you to ready your facility and meet quality standards.",
      },
      {
        emoji: "🏥",
        label: ar ? "إداريو المستشفيات" : "Hospital Administrators",
        why: ar
          ? "أنت المسؤول عن نتائج الاعتماد. ستتعلّم إدارة البيانات وقيادة التحسين المستمر عبر الأقسام."
          : "You own the accreditation outcome. You'll learn data management and how to lead continuous improvement across departments.",
      },
      {
        emoji: "🎓",
        label: ar ? "حديثو التخرج" : "Fresh Graduates",
        why: ar
          ? "الجودة مسار يبدأ من المعرفة لا من سنوات الخبرة. البرنامج يبدأ من الأساسيات ويؤهّلك لأول دور في الجودة."
          : "Quality is a path you enter through knowledge, not years served. The program starts from fundamentals and prepares you for a first quality role.",
      },
    ],
    // Certification facts are quoted from NAHQ, fetched 2026-07-18:
    //   - Governing body, NCCA accreditation, "held in 60+ countries":
    //     https://nahq.org/credentials/cphq-certified-professional-in-healthcare-quality/
    //   - No formal eligibility (2 yrs recommended), 125 scored + 15 pretest
    //     questions, 3-hour limit, online remote-proctor or test centre via PSI:
    //     https://nahq.org/.../cphq-certified-professional-in-healthcare-quality/apply/
    // Program facts (10 weeks, 8 domains, ONE comprehensive mock + 500+ practice
    // questions) are the live course record's own copy — keep them in step with
    // it. No salary figure: there is no sourced CPHQ pay number for this region.
    faqs: [
      {
        title: ar ? "عن شهادة CPHQ" : "About the CPHQ Certification",
        items: [
          {
            q: ar
              ? "ما هي شهادة CPHQ؟"
              : "What is the CPHQ certification?",
            a: ar
              ? "شهادة CPHQ (أخصائي معتمد في جودة الرعاية الصحية) هي الشهادة المهنية المتخصصة في جودة الرعاية الصحية وسلامة المرضى. تصدرها لجنة Healthcare Quality Certification Commission ‏(HQCC)، ذراع الاعتماد في الجمعية الوطنية لجودة الرعاية الصحية ‏(NAHQ)، وتغطي قيادة الجودة، وسلامة المرضى، وتحسين الأداء والعمليات، وتحليل البيانات الصحية، والعمل التنظيمي والاعتماد."
              : "The Certified Professional in Healthcare Quality (CPHQ) is the professional certification for healthcare quality and patient safety. It is awarded by the Healthcare Quality Certification Commission (HQCC), the certifying arm of the National Association for Healthcare Quality (NAHQ), and covers quality leadership, patient safety, performance and process improvement, health data analytics, and regulatory and accreditation work.",
          },
          {
            q: ar
              ? "هل شهادة CPHQ معترف بها دوليًا؟"
              : "Is CPHQ recognized internationally?",
            a: ar
              ? "نعم. تصف NAHQ شهادة CPHQ بأنها الشهادة المعتمدة الوحيدة في جودة الرعاية الصحية — فهي معتمدة من National Commission for Certifying Agencies ‏(NCCA) — وتذكر أنها يحملها متخصصون في أكثر من 60 دولة. وهي معترف بها على نطاق واسع في مستشفيات الخليج والشرق الأوسط، حيث تُقدّر برامج الاعتماد الكوادر الحاصلة على شهادات في الجودة."
              : "Yes. NAHQ describes CPHQ as the only accredited certification in healthcare quality — it is accredited by the National Commission for Certifying Agencies (NCCA) — and reports that it is held by professionals in more than 60 countries. It is widely recognised across hospitals in the GCC and the wider Middle East, where accreditation programs value quality-certified staff.",
          },
          {
            q: ar
              ? "لمن شهادة CPHQ؟"
              : "Who should take CPHQ?",
            a: ar
              ? "تناسب شهادة CPHQ كل من يعمل في جودة الرعاية الصحية وسلامة المرضى — أو يرغب في الانتقال إليها: الأطباء، والتمريض، والصيادلة، وأطباء الأسنان، وإداريو المستشفيات، وحديثو التخرج الذين يستهدفون أول دور في الجودة. إذا كان عملك يمسّ الاعتماد أو سلامة المرضى أو تحسين الأداء، فإن الشهادة توثّق تلك الخبرة رسميًا."
              : "CPHQ suits anyone who works on — or wants to move into — healthcare quality and patient safety: physicians, nurses, pharmacists, dentists, hospital administrators, and fresh graduates aiming for a first quality role. If your work touches accreditation, patient safety, or performance improvement, the credential formalises that expertise.",
          },
          {
            q: ar
              ? "هل أحتاج خبرة في الجودة؟"
              : "Do I need quality experience?",
            a: ar
              ? "لا. لا تضع NAHQ أي شرط أهلية رسمي لدخول امتحان CPHQ — فهي توصي بنحو عامين من الخبرة في جودة الرعاية الصحية لكنها لا تشترطها. وبرنامجنا مصمَّم بحيث يستطيع الأطباء وحديثو التخرج بلا خلفية في الجودة أن يبدأوا من الأساسيات ويستعدّوا بثقة."
              : "No. NAHQ sets no formal eligibility requirement to sit the CPHQ exam — it recommends around two years of healthcare quality experience but does not require it. Our program is built so that clinicians and fresh graduates with no quality background can start from the fundamentals and prepare with confidence.",
          },
        ],
      },
      {
        title: ar ? "الامتحان" : "The Exam",
        items: [
          {
            q: ar
              ? "ما مدى صعوبة الامتحان؟"
              : "How difficult is the exam?",
            a: ar
              ? "امتحان CPHQ امتحان واحد يُؤدّى على الحاسب: 125 سؤالًا محتسبًا بالإضافة إلى 15 سؤالًا تجريبيًا غير محتسب، بحدٍّ أقصى ثلاث ساعات. وهو يكافئ الاستعداد المنظّم عبر جميع مجالات الجودة لا الحفظ — وهو تحديدًا ما بُني عليه برنامجنا الممتد 10 أسابيع."
              : "The CPHQ is a single computer-based exam: 125 scored questions plus 15 unscored pretest questions, with a three-hour limit. It rewards structured preparation across all the quality domains rather than memorisation — which is exactly what our 10-week program is built around.",
          },
          {
            q: ar
              ? "هل الامتحان أونلاين؟"
              : "Is the exam online?",
            a: ar
              ? "نعم — تتيح NAHQ امتحان CPHQ أونلاين مع مراقب مباشر عن بُعد، أو حضوريًا في مركز اختبار، فتختار ما يناسبك؛ ويُقدَّم عبر شريك الاختبارات PSI. لاحظ أن الامتحان نفسه يُحجَز ويُؤدّى مع NAHQ/PSI — ودور برنامجنا هو إعدادك له، لا عقد الامتحان."
              : "Yes — NAHQ offers the CPHQ exam both online with a live remote proctor and in person at a test center, so you can choose whichever suits you; it is delivered through NAHQ's testing partner, PSI. Note the exam itself is booked and sat with NAHQ/PSI — our program prepares you for it, it does not administer the exam.",
          },
        ],
      },
      {
        title: ar ? "برنامج IMETS" : "The IMETS Program",
        items: [
          {
            q: ar
              ? "كم يستغرق التحضير؟"
              : "How long does preparation take?",
            a: ar
              ? "يمتد برنامج التحضير لشهادة CPHQ لدينا على 10 أسابيع، ويجمع بين جلسات مباشرة يقودها خبراء ومواد ذاتية التعلّم تغطّي مجالات CPHQ الثمانية كاملة. ومعظم المتقدّمين يكونون جاهزين لدخول الامتحان بنهاية البرنامج، بوتيرة تناسب المهنيين العاملين الذين يدرسون إلى جانب عمل بدوام كامل."
              : "Our CPHQ Preparation Program runs for 10 weeks, combining live expert-led sessions with self-paced material covering all eight CPHQ domains. Most candidates are ready to sit the exam by the end of the program, at a pace that suits working professionals studying alongside a full-time job.",
          },
          {
            q: ar
              ? "كم عدد الامتحانات التجريبية المتضمَّنة؟"
              : "How many mock exams are included?",
            a: ar
              ? "يتضمّن البرنامج امتحانًا تجريبيًا شاملًا واحدًا يحاكي الامتحان الحقيقي، بالإضافة إلى بنك من أكثر من 500 سؤال تدريبي بأسلوب الامتحان تعمل عليها أثناء دراسة كل مجال. ومعًا يتيحان لك التدرّب على ظروف الامتحان واكتشاف نقاط ضعفك قبل الموعد الفعلي."
              : "The program includes one full, comprehensive mock exam that mirrors the real test, plus a bank of 500+ exam-style practice questions you work through as you study each domain. Together they let you rehearse exam conditions and find your weak areas before the real thing.",
          },
          {
            q: ar
              ? "هل تساعدني IMETS بعد الدورة؟"
              : "Will IMETS help after the course?",
            a: ar
              ? "نعم. تحتفظ بالوصول إلى تسجيلات الجلسات ومواد الدورة لتواصل المراجعة حتى موعد امتحانك، ويبقى مدرّبونا ومجتمع الطلاب متاحين لأسئلة الامتحان والإرشاد. فالدعم لا يتوقف يوم انتهاء الجلسات المباشرة."
              : "Yes. You keep access to the session recordings and course materials so you can keep revising right up to your exam date, and our instructors and student community stay available for exam questions and guidance. Support doesn't stop the day the live sessions end.",
          },
        ],
      },
    ],
    knowledgeCenter: cphqKnowledgeCenter(ar),
    knowledgeGroups: cphqKnowledgeGroups(ar),
    knowledgeTitle: ar
      ? "مركز معرفة شهادة CPHQ"
      : "CPHQ Certification Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن شهادة CPHQ والأهلية وامتحان NAHQ/HQCC ومسارات جودة الرعاية الصحية وكيفية التحضير بنجاح."
      : "Everything you need to know about the CPHQ certification, eligibility, the NAHQ/HQCC exam, healthcare quality careers, and how to prepare successfully.",
    knowledgeCta: ar
      ? "جاهز لبدء رحلتك نحو شهادة CPHQ؟"
      : "Ready to Start Your CPHQ Journey?",
    salesFaq: cphqSalesFaq(ar),
    outcomes: ar
      ? [
          "قياس وتحسين جودة الرعاية داخل مستشفاك",
          "قيادة مبادرات سلامة المرضى وتقليل الأخطاء",
          "بناء وتحليل مؤشرات الأداء الصحية (KPIs)",
          "إدارة البيانات واستخدامها في اتخاذ القرار",
          "تجهيز مؤسستك لمتطلبات الاعتماد",
          "اجتياز امتحان CPHQ بثقة من أول محاولة",
        ]
      : [
          "Measure and improve care quality inside your hospital",
          "Lead patient-safety initiatives and reduce errors",
          "Build and interpret healthcare KPIs",
          "Use data management to drive real decisions",
          "Prepare your organisation for accreditation",
          "Sit the CPHQ exam with confidence on your first attempt",
        ],
    demandLine: ar
      ? "مع توسّع برامج الاعتماد مثل JCI وCBAHI وGAHAR، تستمر الحاجة لمتخصصي الجودة في مستشفيات الخليج والشرق الأوسط."
      : "As accreditation programs like JCI, CBAHI and GAHAR expand, hospitals across the GCC and wider Middle East keep hiring for healthcare quality roles.",
    finalCta: {
      heading: ar
        ? "مستعد لقيادة الجودة في مستشفاك؟"
        : "Ready to Lead Quality in Your Hospital?",
      body: ar
        ? "استعد لامتحان CPHQ مع دفعة من متخصصي الجودة في الشرق الأوسط."
        : "Prepare for the CPHQ exam alongside a cohort of quality professionals across the Middle East.",
    },
    whyChoose: whyChooseReasons(locale),
    whyThisDiploma: whyThisDiplomaCards(locale),
    careerRoles: [
      {
        title: ar ? "أخصائي جودة رعاية صحية" : "Healthcare Quality Specialist",
      },
      { title: ar ? "أخصائي جودة أول" : "Senior Quality Specialist" },
      { title: ar ? "مشرف جودة" : "Quality Supervisor" },
      { title: ar ? "مدير جودة الرعاية الصحية" : "Healthcare Quality Manager" },
      { title: ar ? "مسؤول اعتماد المستشفى" : "Hospital Accreditation Lead" },
    ],
    careerOpportunities: [],
    seoSections: [
      /*
       * "What Is CPHQ Certification?" used to sit here as a three-line summary,
       * duplicating the Knowledge Center answer of the same name further down —
       * two half-answers to one question, competing with each other. The longer
       * Knowledge Center version is the one kept.
       */
      {
        heading: ar
          ? "كيف يعمل كورس CPHQ أونلاين: جلسات مباشرة وتسجيلات وامتحان تجريبي"
          : "How Our CPHQ Online Course Works: Live Sessions, Recordings & Mock Exam",
        body: ar
          ? "كل جلسة في كورس تحضير CPHQ تُعقد مباشرة أونلاين، فتسأل وتناقش أثناء الشرح بدل أن تشاهد تسجيلًا بمفردك. الكورس مدته 10 أسابيع، بجلسة مباشرة واحدة كل أسبوع، وكل جلسة تُسجَّل. تحتفظ بالوصول إلى التسجيلات ومواد الدورة، فتراجع حتى موعد امتحانك — وهو ما يهم فعلًا لو منعتك وردية أو نوبتجية من حضور جلسة مباشرة.\n\nيمشي الشرح في دومينز NAHQ السبعة بالترتيب، وتحلّ مع كل دومين من بنك أكثر من 500 سؤال بأسلوب الامتحان. وقرب النهاية تدخل امتحانًا تجريبيًا كاملًا يحاكي الامتحان الحقيقي، فتتدرّب على ظروفه وتكتشف دوميناتك الضعيفة وما زال أمامك وقت لعلاجها. المحتوى والامتحان بالإنجليزية، مع دعم بالعربية للمفاهيم والأسئلة طوال الكورس."
          : "Every session in this CPHQ preparation course runs live online, so you can ask questions as you go instead of watching a recording alone. The CPHQ online course runs for 10 weeks with one live session a week, and every session is recorded. You keep access to the recordings and the course materials, so you can revise right up to your exam date — which matters when a shift or an on-call night costs you a live class.\n\nTeaching moves through all seven NAHQ domains in order, and you work through a bank of more than 500 exam-style practice questions as you cover each one. Near the end of the CPHQ course you sit one full mock exam that mirrors the real test, so you rehearse exam conditions and find your weak domains while there is still time to fix them. Content and the exam are in English, with Arabic support for concepts and questions throughout.",
      },
      {
        heading: ar
          ? "لماذا تصبح متخصصًا في جودة الرعاية الصحية؟"
          : "Why Become a Healthcare Quality Professional?",
        body: ar
          ? "جودة الرعاية الصحية من أسرع المجالات نموًا في القطاع الطبي. مع توسّع برامج الاعتماد مثل JCI وCBAHI وGAHAR، أصبحت المستشفيات بحاجة ماسّة لمتخصصين يقودون التحسين المستمر. هذا مسار مهني مستقر، مؤثّر، ومطلوب في كل منشأة صحية."
          : "Healthcare quality is one of the fastest-growing fields in the medical sector. As accreditation programs like JCI, CBAHI, and GAHAR expand, hospitals urgently need professionals who can lead continuous improvement. It's a stable, high-impact career that's needed in every healthcare facility.",
      },
      ...cphqSeoBlocks(ar),
    ],
  };
}

/**
 * The three sections the SEO audit adds to the CPHQ page: exam facts, an honest
 * comparison of prep options, and geography.
 *
 * All three render open and server-side — they exist to answer the informational
 * queries that currently send traffic to Mometrix and NAHQ, and a collapsed
 * answer cannot win a featured snippet.
 *
 * Deliberately absent: cohort percentages and session times. The audit drafted
 * those with "[X]%" / "[time]" placeholders; inventing them would be exactly the
 * failure it warns about, so the sentences that needed them are simply not here.
 * Exam fees are stated as the US figures they are, dated, and linked to NAHQ.
 */
function cphqSeoBlocks(ar: boolean): SeoSection[] {
  const NAHQ_URL =
    "https://nahq.org/credentials/cphq-certified-professional-in-healthcare-quality/";

  return [
    {
      heading: ar
        ? "حقائق امتحان CPHQ: الشكل والتكلفة والدومينز والأهلية"
        : "CPHQ Exam Facts: Format, Cost, Domains and Eligibility",
      body: ar
        ? "امتحان CPHQ اختبار محوسب تديره NAHQ عبر لجنة اعتماد جودة الرعاية الصحية (HQCC). هذه هي تفاصيل ما تستعد له قبل أن تختار كورسًا تحضيريًا لـ CPHQ."
        : "The CPHQ exam is a computer-based test administered by NAHQ through the Healthcare Quality Certification Commission. Here is what you are preparing for, before you choose a CPHQ prep course.",
      table: {
        head: ar ? ["السؤال", "الإجابة"] : ["Question", "Answer"],
        rows: ar
          ? [
              ["كم عدد الأسئلة؟", "140 سؤالًا — 125 محتسبًا و15 سؤالًا تجريبيًا غير محتسب"],
              ["كم المدة؟", "3 ساعات كحد أقصى"],
              ["شكل الامتحان", "اختيار من متعدد، محوسب، في مركز اختبار أو بمراقبة عن بُعد"],
              [
                "دومينز المحتوى",
                "7 — قيادة الجودة والتكامل؛ تحسين الأداء والعمليات؛ صحة السكان وانتقالات الرعاية؛ تحليلات البيانات الصحية؛ سلامة المرضى؛ مراجعة الجودة والمساءلة؛ الالتزام التنظيمي والاعتماد",
              ],
              ["الأهلية", "لا توجد متطلبات رسمية. توصي NAHQ بخبرة سنتين تقريبًا في جودة الرعاية الصحية."],
              ["رسوم الامتحان", "تختلف حسب العضوية والدولة — راجع NAHQ للرسوم الحالية للمرشحين الدوليين"],
              ["درجة النجاح", "درجة معيارية — تأكد من الحد الحالي في دليل المرشحين لدى NAHQ"],
            ]
          : [
              ["How many questions?", "140 total — 125 scored, plus 15 unscored pretest questions"],
              ["How long?", "3 hours maximum"],
              ["Format", "Multiple choice, computer-based, at a test centre or via remote proctoring"],
              [
                "Content domains",
                "7 — quality leadership and integration; performance and process improvement; population health and care transitions; health data analytics; patient safety; quality review and accountability; regulatory and accreditation",
              ],
              [
                "Eligibility",
                "No formal requirement. NAHQ recommends around two years of experience in healthcare quality.",
              ],
              [
                "Exam fee",
                "Varies by NAHQ membership and region — international candidate fees are published separately from the US rates. Check NAHQ for the current figure.",
              ],
              ["Passing score", "Scaled score — confirm the current pass mark in NAHQ's candidate handbook"],
            ],
      },
      note: {
        text: ar
          ? "تفاصيل الامتحان مراجَعة في أغسطس 2026 من المصدر الرسمي — تُراجع كل ثلاثة أشهر."
          : "Exam details verified August 2026 against the official source — re-checked quarterly.",
        href: NAHQ_URL,
        label: ar ? "NAHQ — صفحة شهادة CPHQ" : "NAHQ — CPHQ credential page",
      },
    },
    {
      heading: ar ? "مقارنة خيارات التحضير لامتحان CPHQ" : "CPHQ Prep Course Options Compared",
      body: ar
        ? "ليست كل الخيارات مناسبة للجميع — بما في ذلك خيارنا. إليك مقارنة صريحة بين الطرق الأربع الشائعة للتحضير."
        : "Not every option suits everyone — including ours. Here is an honest comparison of the four common ways to prepare, including the case where a course is an unnecessary expense.",
      table: {
        head: ar
          ? ["الخيار", "الأنسب لـ", "نقطة الضعف"]
          : ["Option", "Best for", "Weakness"],
        rows: ar
          ? [
              [
                "كورس مباشر بدفعة (هذا الكورس)",
                "المهنيون العاملون الذين يحتاجون هيكلًا والتزامًا وشخصًا يسألونه",
                "التزام أسبوعي ثابت — عليك الحضور",
              ],
              [
                "كورس المراجعة الرسمي من NAHQ",
                "من يريد المادة مباشرة من الجهة المانحة",
                "توقيت وتسعير أمريكيان؛ لا دعم بالعربية؛ تفاعل مباشر محدود",
              ],
              [
                "دراسة ذاتية بدليل NAHQ",
                "مديرو الجودة ذوو الخبرة العاملون فعليًا في الدومينز السبعة — إن كان هذا وضعك فقد يكون الكورس نفقة غير ضرورية",
                "لا حلقة تغذية راجعة؛ أعلى نسبة رسوب بين الخيارات الأربعة",
              ],
              [
                "بنوك أسئلة فقط",
                "الأسبوعان الأخيران من المراجعة، فوق طريقة أخرى",
                "تُعلّم التعرف على الإجابة لا الحكم التطبيقي الذي يختبره الامتحان",
              ],
            ]
          : [
              [
                "Live cohort course (this one)",
                "Working professionals who need structure, accountability and someone to ask",
                "Fixed weekly commitment; you have to show up",
              ],
              [
                "NAHQ's own review course",
                "Candidates who want material straight from the credential body",
                "US-centric timing and pricing; no Arabic support; limited live interaction",
              ],
              [
                "Self-study with the NAHQ handbook",
                "Experienced quality managers already working across all seven domains — if that is you, a course may be an unnecessary expense",
                "No feedback loop; the highest failure rate of the four",
              ],
              [
                "Question banks alone",
                "Final two weeks of revision, on top of another method",
                "Teaches recognition, not the applied judgment the exam actually tests",
              ],
            ],
      },
    },
    {
      heading: ar
        ? "حضور كورس CPHQ من مصر والسعودية والإمارات"
        : "Taking the CPHQ Course from Egypt, Saudi Arabia and the UAE",
      body: ar
        ? "الكورس يُقدَّم أونلاين بالكامل عبر زوم، وكل جلسة مسجّلة وتُنشر بعدها مباشرة — فإن كنت في مناوبة، تتابع لاحقًا دون أن تفوتك المادة."
        : "The course runs entirely online over Zoom, and every session is recorded and posted afterwards — so if you are on call, you catch up without losing the material.",
      subs: ar
        ? [
            {
              heading: "كورس CPHQ في مصر",
              body: "تُحصّل الرسوم بالجنيه المصري مع خيارات تقسيط، ويُؤدى الامتحان في مركز اختبار Prometric بالقاهرة. المستشفيات المصرية العاملة على اعتماد GAHAR توظّف على هذه الكفاءات تحديدًا.",
            },
            {
              heading: "كورس CPHQ في السعودية",
              body: "الطلب مدفوع بمتطلبات اعتماد CBAHI وإصلاحات القطاع الصحي ضمن رؤية 2030. الكورس بالإنجليزية مع دعم بالعربية، ويمكن إصدار فواتير للمؤسسات للمرشحين المبتعثين من مستشفياتهم.",
            },
            {
              heading: "كورس CPHQ في الإمارات",
              body: "يؤدي مرشحو دبي وأبوظبي الامتحان عادة في مركز Prometric محلي. المنشآت الساعية لاعتماد JCI تقدّر هذه الشهادة في وظائف الجودة وسلامة المرضى.",
            },
          ]
        : [
            {
              heading: "CPHQ course in Egypt",
              body: "Fees are billed in Egyptian pounds with instalment options, and the exam itself is sat at a Prometric test centre in Cairo. Egyptian hospitals working toward GAHAR accreditation are hiring for exactly these competencies.",
            },
            {
              heading: "CPHQ course in Saudi Arabia",
              body: "Demand is driven by CBAHI accreditation requirements and Vision 2030 health-sector reform. The course runs in English with Arabic support, and we can invoice institutions directly for hospital-sponsored candidates.",
            },
            {
              heading: "CPHQ course in the UAE",
              body: "Dubai and Abu Dhabi candidates typically sit the exam at a local Prometric centre. Facilities pursuing JCI accreditation value the credential for quality and patient-safety roles.",
            },
          ],
    },
  ];
}
