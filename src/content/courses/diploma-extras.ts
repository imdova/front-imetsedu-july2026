/** Knowledge Centers for the other diplomas, plus the per-course overrides the generic content uses. */

import type { CourseContent, FaqItem, KnowledgeGroup } from "./types.ts";
import { DIPLOMA_GROUPS, diplomaSalesFaq } from "./diploma-shared.ts";

/* ---- Healthcare Quality Management Diploma ---- */
function healthcareQualityKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  return DIPLOMA_GROUPS(ar, "🩺", "quality", "Quality & Safety", "الجودة والسلامة", "📊");
}
function healthcareQualityKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar
        ? "ما هي دبلومة إدارة جودة الرعاية الصحية؟"
        : "What is the Healthcare Quality Management Diploma?",
      group: "overview",
      a: ar
        ? "دبلومة إدارة جودة الرعاية الصحية هي برنامج منظّم من IMETS يبني المعرفة والمهارات اللازمة لقياس جودة الرعاية وإدارتها وتحسينها. تمنح متخصصي الرعاية الصحية أساسًا عمليًا في جودة الرعاية الصحية — من أنظمة الجودة وسلامة المرضى إلى الاعتماد والبيانات — لتساعد مؤسستك على تقديم رعاية أكثر أمانًا وموثوقية.\n\nعبر الدبلومة تدرس ركائز إدارة جودة الرعاية الصحية: مفاهيم الجودة وأطرها، وتحسين الأداء والعمليات، وسلامة المرضى، والبيانات الصحية ومؤشرات الجودة، والجاهزية للاعتماد (CBAHI وGAHAR وJCI). ويركّز البرنامج على كيفية عمل الجودة في المستشفيات والعيادات الحقيقية لا على النظرية وحدها.\n\nتناسب الدبلومة القادمين الجدد للجودة والعاملين بها بالفعل الراغبين في مؤهل رسمي متكامل، وتبني أساسًا قويًا لمن يخطط لاحقًا لشهادة CPHQ الدولية. وعند الإتمام تنال شهادة إتمام موثّقة من IMETS Medical School. (الدبلومة تدريب من IMETS؛ أما مؤهل CPHQ فتمنحه لجنة HQCC/NAHQ بشكل منفصل.)"
        : "The Healthcare Quality Management Diploma is a structured IMETS program that builds the knowledge and skills needed to measure, manage, and improve the quality of care. It gives healthcare professionals a practical foundation in healthcare quality — from quality systems and patient safety to accreditation and data — so you can help your organization deliver safer, more reliable care.\n\nAcross the diploma you study the core pillars of healthcare quality management: quality concepts and frameworks, performance and process improvement, patient safety, health data and quality indicators, and accreditation readiness (CBAHI, GAHAR, JCI). The program focuses on how quality works in real hospitals and clinics, not on theory alone.\n\nIt suits both professionals new to quality and those already in the field who want a formal, well-rounded qualification, and it builds a strong foundation for anyone later pursuing the international CPHQ certification. On completion you earn a verifiable certificate of completion from IMETS Medical School. (The diploma is IMETS training; the CPHQ credential is awarded separately by HQCC/NAHQ.)",
    },
    {
      q: ar
        ? "ماذا تغطّي دبلومة جودة الرعاية الصحية؟"
        : "What does the Healthcare Quality Management Diploma cover?",
      group: "curriculum",
      a: ar
        ? "تغطّي دبلومة إدارة جودة الرعاية الصحية نطاق جودة الرعاية الصحية كما تُمارَس في المنشآت الحديثة. تبدأ بمفاهيم الجودة وأطرها، ثم تنتقل إلى الأنظمة والأساليب التي تجعل الرعاية الجيدة موثوقة.\n\nتشمل المجالات الأساسية أنظمة إدارة الجودة، وتحسين الأداء والعمليات (بأساليب مثل PDSA وLean وSix Sigma)، وسلامة المرضى وإدارة المخاطر، وتحليل البيانات الصحية — كيفية بناء مؤشرات الجودة وقياسات الأداء (KPIs) وتفسيرها. كما تغطّي الدبلومة معايير الاعتماد والجاهزية للتقييم لبرامج مثل CBAHI وGAHAR وJCI، إلى جانب السياسات والتدقيق وإشراك الطاقم.\n\nوطوال البرنامج تركّز دبلومة جودة الرعاية الصحية على تحويل القياس إلى إجراء: تحديد المشكلات، واختبار التغييرات، وإدامة التحسين. وبنهايتها تفهم لا الأدوات الفردية فحسب، بل كيف يتكامل نظام إدارة الجودة المنسّق عبر المؤسسة كلها."
        : "The Healthcare Quality Management Diploma covers the full scope of healthcare quality as it is practiced in modern facilities. You begin with quality concepts and frameworks, then move into the systems and methods that make good care reliable.\n\nCore areas include quality management systems, performance and process improvement (using methods such as PDSA, Lean, and Six Sigma), patient safety and risk management, and health data analytics — how to build and interpret quality indicators and KPIs. The diploma also covers accreditation standards and survey readiness for programs such as CBAHI, GAHAR, and JCI, along with policy, audit, and staff engagement.\n\nThroughout, the Healthcare Quality Management Diploma emphasizes turning measurement into action: identifying problems, testing changes, and sustaining improvement. By the end you understand not just individual tools but how a coordinated quality management system fits together across a whole organization.",
    },
    {
      q: ar
        ? "لمن دبلومة جودة الرعاية الصحية؟"
        : "Who should enroll in the Healthcare Quality Management Diploma?",
      group: "audience",
      a: ar
        ? "دبلومة إدارة جودة الرعاية الصحية مصمّمة للمتخصصين الراغبين في تحسين الرعاية وسلامة المرضى — سواء كنت تدخل مجال الجودة أو تقوّي خبرة قائمة. الممرضون والأطباء والصيادلة والمهن الصحية المساندة المنتقلون إلى أدوار الجودة أو سلامة المرضى أو الاعتماد هم من أكثر المستفيدين.\n\nيكتسب منسّقو الجودة ومسؤولو سلامة المرضى وكوادر الاعتماد أساسًا متكاملًا ومنظّمًا، بينما يتعلّم إداريو المستشفيات ومديرو الأقسام كيف تدعم الجودة التشغيل والنتائج. كما يجد محللو البيانات وكوادر المخاطر الذين يعملون مع مؤشرات الجودة قيمة في الدبلومة.\n\nلا تتطلّب الدبلومة خلفية متقدّمة للبدء — فهي تبني من الأساسيات إلى الممارسة التطبيقية، لذا نرحّب بالقادمين الجدد وحديثي التخرج الذين يستهدفون مسارًا في الجودة. فإذا كان عملك يمسّ الجودة أو سلامة المرضى أو الاعتماد وتريد أساسًا معترفًا به، فهذه الدبلومة لك."
        : "The Healthcare Quality Management Diploma is designed for professionals who want to improve care and patient safety — whether you are entering quality or strengthening existing experience. Nurses, physicians, pharmacists, and allied health professionals moving into quality, patient-safety, or accreditation roles are among those who benefit most.\n\nQuality coordinators, patient-safety officers, and accreditation staff gain a structured, well-rounded grounding, while hospital administrators and department managers learn how quality supports operations and outcomes. Data analysts and risk professionals who work with quality indicators also find the diploma valuable.\n\nNo advanced background is required to start — the Healthcare Quality Management Diploma builds from fundamentals to applied practice, so motivated newcomers and fresh graduates aiming for a quality career are welcome. If your work touches quality, patient safety, or accreditation and you want a recognized foundation, this diploma is for you.",
    },
    {
      q: ar
        ? "ما الفرص المهنية بعد دبلومة جودة الرعاية الصحية؟"
        : "What career opportunities follow the Healthcare Quality Management Diploma?",
      group: "career",
      a: ar
        ? "جودة الرعاية الصحية أولوية متنامية في الخليج ومصر، والطلب على الكوادر المدرّبة يزداد مع رفع برامج الاعتماد لتوقعاتها. ودبلومة إدارة جودة الرعاية الصحية تساعدك على تهيئة نفسك لأدوار الجودة وسلامة المرضى.\n\nمع الدبلومة تكون مؤهّلًا لأدوار مثل منسّق الجودة، أو مسؤول سلامة المرضى، أو مسؤول الاعتماد، أو أخصائي الجودة. ويمكن لأصحاب الخبرة التقدّم نحو مدير الجودة أو مدير إدارة الجودة، لدعم أو قيادة نظام إدارة الجودة في المنشأة. كما تعزّز المهارات مسارات مجاورة في المخاطر والتشغيل والاعتماد.\n\nوتبني دبلومة جودة الرعاية الصحية الأساس الذي يستخدمه كثيرون قبل السعي لشهادة CPHQ الدولية، التي قد توسّع الفرص المتقدّمة أكثر. ويبقى التوظيف والترقّي معتمدين على خبرتك وسوقك المحلي — الدبلومة تُعِدّك وتوثّق تعلّمك، ولا تَعِد بوظيفة بعينها."
        : "Healthcare quality is a growing priority across the Gulf and Egypt, and trained professionals are in demand as accreditation programs raise expectations. The Healthcare Quality Management Diploma helps you position yourself for quality and patient-safety roles.\n\nWith the diploma you are prepared for roles such as quality coordinator, patient-safety officer, accreditation officer, or quality specialist. Experienced professionals can move toward quality manager or director-of-quality positions, supporting or leading a facility's quality management system. The skills also strengthen adjacent careers in risk, operations, and accreditation.\n\nThe Healthcare Quality Management Diploma also builds the foundation many professionals use before pursuing the international CPHQ certification, which can further expand senior opportunities. Hiring and advancement always depend on your experience and local market — the diploma prepares and certifies your learning; it does not promise a specific job.",
    },
    {
      q: ar ? "ما الشهادة التي ستحصل عليها؟" : "What certificate will you receive?",
      group: "certificate",
      a: ar
        ? "عند إتمام دبلومة إدارة جودة الرعاية الصحية تحصل على شهادة إتمام موثّقة يمكن التحقّق منها من IMETS Medical School. توثّق أنك درست وأظهرت الكفاءات الأساسية لإدارة جودة الرعاية الصحية، ويمكنك إضافتها إلى سيرتك الذاتية وحسابك على LinkedIn لإثبات تدريبك.\n\nشهادة IMETS اعتراف بمهارات الجودة والسلامة والبيانات التي بنيتها عبر الدبلومة. تصدرها IMETS بوصفها جهة تدريب مستقلة، وهي منفصلة عن أي شهادة مهنية خارجية. وتحديدًا، دبلومة جودة الرعاية الصحية ليست هي مؤهل CPHQ، الذي تمنحه لجنة HQCC (التابعة لـ NAHQ) بعد اجتياز امتحانه.\n\nويتعامل كثير من المتخصصين مع الدبلومة كأساس قوي ومنظّم، ثم يسعون لاحقًا لشهادة CPHQ للحصول على مؤهل معترف به دوليًا. وسواء توقّفت عند الدبلومة أو واصلت نحو CPHQ، يمنحك التدريب مهارات جودة رعاية صحية تطبيقية ومحدّثة تقدّرها المستشفيات."
        : "On completing the Healthcare Quality Management Diploma you receive a verifiable certificate of completion from IMETS Medical School. It documents that you have studied and demonstrated the core competencies of healthcare quality management, and you can add it to your CV and LinkedIn to evidence your training.\n\nThe IMETS certificate recognizes the quality, safety, and data skills you have built through the diploma. It is issued by IMETS as an independent training provider and is separate from any external professional certification. In particular, the Healthcare Quality Management Diploma is not the same as the CPHQ credential, which is awarded by HQCC (part of NAHQ) after passing its own examination.\n\nMany professionals treat the diploma as a strong, structured foundation and later pursue the CPHQ certification to gain an internationally recognized credential. Whether you stop at the diploma or continue toward CPHQ, the training gives you applied, up-to-date healthcare quality skills that hospitals value.",
    },
    {
      q: ar
        ? "لماذا تُعدّ جودة الرعاية الصحية مهمة في المستشفيات؟"
        : "Why is healthcare quality important in hospitals?",
      group: "quality",
      a: ar
        ? "جودة الرعاية الصحية من أهم أسس الرعاية الحديثة، لأنها تُحدّد ما إذا كان المريض يتلقّى علاجًا آمنًا وفعّالًا ومتّسقًا. وجودة الرعاية الصحية القوية تمنع الأخطاء الطبية، وتقلّل الأذى الممكن تجنّبه، وتُقصّر مدة الإقامة، وتحسّن النتائج — بينما الجودة الضعيفة تُكلّف مالًا وثقةً وأرواحًا.\n\nوتعتمد جودة الرعاية الصحية الفعّالة على القياس: تتتبّع المستشفيات مؤشرات الجودة، وتراقب حوادث سلامة المرضى، وتحلّل البيانات الصحية لمعرفة أين يمكن تحسين الرعاية. ثم تحوّل إدارة الجودة تلك الرؤى إلى إجراءات عبر تحسين الأداء والعمليات، والسياسات الموحّدة، وتثقيف الطاقم، فتجعل الرعاية الجيدة موثوقة لا عرضية.\n\nوجودة الرعاية الصحية محورية للاعتماد أيضًا: فبرامج مثل CBAHI وGAHAR وJCI تُقيّم أداء الجودة وسلامة المرضى عن كثب، والنتائج الضعيفة قد تُهدّد الاعتماد. وهذا بالضبط هو العمل التطبيقي الذي تُعِدّك دبلومة إدارة جودة الرعاية الصحية لقيادته."
        : "Healthcare quality is one of the most important foundations of modern care, because it determines whether patients receive safe, effective, and consistent treatment. Strong healthcare quality prevents medical errors, reduces avoidable harm, shortens length of stay, and improves outcomes — while weak quality costs money, trust, and lives.\n\nEffective healthcare quality relies on measurement: hospitals track quality indicators, monitor patient-safety events, and analyze health data to see where care can improve. Quality management then turns those insights into action through performance and process improvement, standardized policies, and staff education, making good care reliable rather than accidental.\n\nHealthcare quality is also central to accreditation: programs such as CBAHI, GAHAR, and JCI evaluate quality and patient-safety performance closely, and weak results can jeopardize accreditation. This is exactly the practical work the Healthcare Quality Management Diploma prepares you to lead.",
    },
    {
      q: ar
        ? "ما تحسين الجودة وسلامة المرضى؟"
        : "What are quality improvement and patient safety?",
      group: "quality",
      a: ar
        ? "تحسين الجودة هو الجهد المنضبط والمستمر لجعل الرعاية أفضل، وسلامة المرضى هي هدفه الأهم. وهو ليس مشروعًا واحدًا، بل دورة متصلة: قياس الأداء الحالي، وتحديد مشكلة، واختبار تغيير، والتحقّق مما إذا نجح — غالبًا بنماذج مثل PDSA وLean وSix Sigma.\n\nوتركّز سلامة المرضى تحديدًا على منع الأذى — أخطاء الدواء، والعدوى المرتبطة بالرعاية الصحية، والسقوط، وغيرها من الأحداث الضائرة. والبرنامج الناضج للجودة يدرس هذه الأحداث دون إلقاء لوم، ويُجري تحليلًا للأسباب الجذرية، ويبني ضمانات في النظام حتى يقلّ احتمال تكرار الخطأ نفسه. وتقود البيانات الصحية هذا الجهد كلّه، مبيّنةً أين يتركّز الخطر وهل صمدت التحسينات.\n\nومعًا، يشكّل تحسين الجودة وسلامة المرضى جوهر إدارة جودة الرعاية الصحية وقلب دبلومة إدارة جودة الرعاية الصحية. وتتوقّع جهات الاعتماد من المستشفيات إثبات كليهما، ولهذا فإن هذه المهارات في طلب متزايد عبر الخليج ومصر."
        : "Quality improvement is the disciplined, ongoing effort to make care better, and patient safety is its most important goal. Rather than a single project, quality improvement is a continuous cycle: measure current performance, identify a problem, test a change, and check whether it worked — often using models such as PDSA, Lean, or Six Sigma.\n\nPatient safety focuses specifically on preventing harm — medication errors, healthcare-associated infections, falls, and other adverse events. A mature quality program studies these events without blame, performs root-cause analysis, and builds safeguards into the system so the same error is less likely to happen again. Health data guides the whole effort, showing where risk concentrates and whether improvements hold.\n\nTogether, quality improvement and patient safety form the core of healthcare quality management and the heart of the Healthcare Quality Management Diploma. Accreditation bodies expect hospitals to demonstrate both, which is why these skills are in growing demand across the Gulf and Egypt.",
    },
  ];
}

/* ---- Healthcare Marketing Diploma ---- */
function healthcareMarketingKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  return DIPLOMA_GROUPS(ar, "📣", "skills", "Marketing in Healthcare", "التسويق في القطاع الصحي", "📊");
}
function healthcareMarketingKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar ? "ما هي دبلومة التسويق الصحي؟" : "What is the Healthcare Marketing Diploma?",
      group: "overview",
      a: ar
        ? "دبلومة التسويق الصحي هي برنامج منظّم من IMETS يعلّمك كيف تسوّق الخدمات والعلامات والمنشآت الصحية بفعالية وأخلاقية. تمنحك أساسًا عمليًا في التسويق الصحي — من بناء العلامة واستقطاب المرضى إلى التسويق الرقمي — مصمّمًا لقواعد وحساسيات القطاع الطبي الفريدة.\n\nعبر الدبلومة تدرس مجالات التسويق الصحي الأساسية: بناء العلامة، واستقطاب المرضى والاحتفاظ بهم، واستراتيجية التسويق، والمحتوى والقنوات الرقمية، وكيفية قياس النتائج — كلّها ضمن الحدود التنظيمية والأخلاقية التي يفرضها القطاع الصحي. وتركّز دبلومة التسويق الصحي على العيادات والمستشفيات والعلامات الطبية الحقيقية لا على نظرية التسويق العامة.\n\nتناسب الدبلومة القادمين الجدد للتسويق وأصحاب الخبرة الراغبين في مؤهل خاص بالقطاع الصحي. وعند الإتمام تنال شهادة إتمام موثّقة من IMETS Medical School توثّق مهارات التسويق التي بنيتها."
        : "The Healthcare Marketing Diploma is a structured IMETS program that teaches you how to market healthcare services, brands, and facilities effectively and ethically. It gives professionals a practical foundation in healthcare marketing — from branding and patient acquisition to digital marketing — tailored to the unique rules and sensitivities of the medical sector.\n\nAcross the diploma you study the core areas of healthcare marketing: brand building, patient acquisition and retention, marketing strategy, content and digital channels, and how to measure results — all within the regulatory and ethical boundaries healthcare demands. The Healthcare Marketing Diploma focuses on real clinics, hospitals, and medical brands, not generic marketing theory.\n\nIt suits both people new to marketing and those with experience who want a healthcare-specific qualification. On completion you earn a verifiable certificate of completion from IMETS Medical School, documenting the marketing skills you have built.",
    },
    {
      q: ar ? "ماذا تغطّي دبلومة التسويق الصحي؟" : "What does the Healthcare Marketing Diploma cover?",
      group: "curriculum",
      a: ar
        ? "تغطّي دبلومة التسويق الصحي الرحلة الكاملة من الاستراتيجية إلى التنفيذ في القطاع الطبي. تبدأ بما يجعل التسويق الصحي مختلفًا — الثقة والتنظيم وحساسية المريض — ثم تنتقل إلى بناء الحملات الفعّالة وتشغيلها.\n\nتشمل المجالات الأساسية بناء العلامة وتموضعها، واستقطاب المرضى والاحتفاظ بهم، واستراتيجية التسويق وتخطيطه، والتسويق الرقمي — القنوات والمحتوى ووسائل التواصل والحملات المدفوعة والتحليلات. كما تغطّي الدبلومة تجربة المريض، وإدارة السمعة، وكيفية قياس أداء التسويق بمؤشرات واضحة، كلّه ضمن القواعد الإعلانية وخصوصية بيانات المرضى.\n\nوطوال البرنامج تركّز دبلومة التسويق الصحي على تسويق أخلاقي وملتزم يبني الثقة لا الضجيج. وبنهايتها تستطيع تخطيط وتنفيذ استراتيجية تسويق صحي تصل إلى المرضى المناسبين وتنمّي العلامة الطبية بمسؤولية."
        : "The Healthcare Marketing Diploma covers the full journey from strategy to execution in the medical sector. You start with what makes healthcare marketing different — trust, regulation, and patient sensitivity — then move into building and running effective campaigns.\n\nCore areas include brand building and positioning, patient acquisition and retention, marketing strategy and planning, and digital marketing — channels, content, social media, paid campaigns, and analytics. The diploma also covers patient experience, reputation management, and how to measure marketing performance with clear metrics, all within advertising rules and patient-data privacy.\n\nThroughout, the Healthcare Marketing Diploma emphasizes ethical, compliant marketing that builds trust rather than hype. By the end you can plan and execute a healthcare marketing strategy that reaches the right patients and grows a medical brand responsibly.",
    },
    {
      q: ar ? "لمن دبلومة التسويق الصحي؟" : "Who should enroll in the Healthcare Marketing Diploma?",
      group: "audience",
      a: ar
        ? "دبلومة التسويق الصحي مصمّمة لكل من يروّج للخدمات الصحية أو ينمّيها. يستفيد أصحاب العيادات والأطباء الذين يديرون ممارساتهم مباشرةً، إذ يتعلّمون كيف يستقطبون المرضى المناسبين ويبنون الثقة دون الإضرار بالعلاقة الإكلينيكية.\n\nيكتسب كوادر التسويق والتواصل في المستشفيات والمجموعات الطبية والعيادات والصيدليات وشركات التقنية الصحية إطارًا خاصًا بالقطاع الصحي، بينما يتعلّم الإداريون المسؤولون عن نمو الخطوط الخدمية كيف يدعم التسويق العمل. كما تناسب الدبلومة حديثي التخرج من خلفية تسويقية أو صحية الراغبين في دخول القطاع الصحي.\n\nلا تُشترط خبرة تسويقية سابقة — فالدبلومة تبني من الأساسيات إلى الاستراتيجية والتسويق الرقمي، ومصمّمة لمن يأتي من خلفية صحية لا تسويقية. فإذا أردت تنمية علامة صحية أو الانتقال إلى التسويق الصحي، فهذه الدبلومة لك."
        : "The Healthcare Marketing Diploma is designed for anyone who promotes or grows healthcare services. Clinic owners and doctors who run their own practice benefit directly, learning how to attract the right patients and build trust without harming the clinical relationship.\n\nMarketing and communications staff in hospitals, medical groups, clinics, pharmacies, and health-tech companies gain a healthcare-specific framework, while administrators responsible for service-line growth learn how marketing supports the business. Fresh graduates from a marketing or health background who want to enter the healthcare sector are also well suited.\n\nNo prior marketing experience is required — the diploma builds from fundamentals to strategy and digital marketing, designed for people arriving from a healthcare background rather than a marketing one. If you want to grow a healthcare brand or move into healthcare marketing, this diploma is for you.",
    },
    {
      q: ar
        ? "ما الفرص المهنية بعد دبلومة التسويق الصحي؟"
        : "What career opportunities follow the Healthcare Marketing Diploma?",
      group: "career",
      a: ar
        ? "الرعاية الصحية تتوسّع بسرعة في الخليج ومصر، وتتنافس المؤسسات بشكل متزايد على المرضى — ما يجعل مسوّقي القطاع الصحي المهرة ذوي قيمة. ودبلومة التسويق الصحي تساعدك على تهيئة نفسك لأدوار التسويق والنمو في القطاع.\n\nمع الدبلومة تكون مؤهّلًا لأدوار مثل منسّق أو أخصائي تسويق صحي، أو أخصائي تسويق رقمي، أو أدوار المحتوى ووسائل التواصل داخل علامة طبية. ويمكن لأصحاب الخبرة التقدّم نحو مدير التسويق الصحي أو مدير إدارة التسويق، وأصحاب العيادات تسويق ممارساتهم بفعالية أكبر.\n\nكما تعزّز دبلومة التسويق الصحي مسارات مجاورة في تطوير الأعمال وتجربة المريض والتواصل. ويبقى التوظيف والترقّي معتمدين على خبرتك وسوقك المحلي — الدبلومة تُعِدّك وتوثّق تعلّمك، ولا تَعِد بوظيفة بعينها. وما تمنحه هو أساس تسويقي خاص بالقطاع الصحي تُبنى عليه هذه الأدوار."
        : "Healthcare is expanding fast across the Gulf and Egypt, and organizations increasingly compete for patients — making skilled healthcare marketers valuable. The Healthcare Marketing Diploma helps you position yourself for marketing and growth roles in the sector.\n\nWith the diploma you are prepared for roles such as healthcare marketing coordinator or specialist, digital marketing specialist, or content and social-media roles within a medical brand. Experienced professionals can move toward healthcare marketing manager or marketing director positions, and clinic owners can market their own practice more effectively.\n\nThe Healthcare Marketing Diploma also strengthens adjacent paths in business development, patient experience, and communications. Hiring and advancement always depend on your experience and local market — the diploma prepares and certifies your learning; it does not promise a specific job. What it gives you is a healthcare-specific marketing foundation that these roles are built on.",
    },
    {
      q: ar ? "ما الشهادة التي ستحصل عليها؟" : "What certificate will you receive?",
      group: "certificate",
      a: ar
        ? "عند إتمام دبلومة التسويق الصحي تحصل على شهادة إتمام موثّقة يمكن التحقّق منها من IMETS Medical School. توثّق أنك درست وأظهرت الكفاءات الأساسية للتسويق الصحي، ويمكنك إضافتها إلى سيرتك الذاتية وحسابك على LinkedIn لإثبات تدريبك.\n\nشهادة IMETS اعتراف بمهارات بناء العلامة واستقطاب المرضى والتسويق الرقمي التي بنيتها عبر الدبلومة. تصدرها IMETS بوصفها جهة تدريب مستقلة — علامة على تدريب مهني منظّم ومكتمل.\n\nوبالنسبة لكثيرين، تمثّل دبلومة التسويق الصحي خطوة واضحة إلى مجال التسويق الصحي أو وسيلة لتسويق ممارستهم بثقة. ومع خبرتك وأعمالك، تساعدك الشهادة على تقديم حجة موثوقة لأدوار التسويق عبر القطاع الصحي."
        : "On completing the Healthcare Marketing Diploma you receive a verifiable certificate of completion from IMETS Medical School. It documents that you have studied and demonstrated the core competencies of healthcare marketing, and you can add it to your CV and LinkedIn to evidence your training.\n\nThe IMETS certificate recognizes the branding, patient-acquisition, and digital marketing skills you have built through the diploma. It is issued by IMETS as an independent training provider — a mark of completed, structured professional training.\n\nFor many professionals, the Healthcare Marketing Diploma is a clear step into the healthcare marketing field or a way to market their own practice with confidence. Combined with your experience and a portfolio of your work, the certificate helps you present a credible case for marketing roles across the healthcare sector.",
    },
    {
      q: ar
        ? "بماذا يختلف التسويق الصحي ولماذا يهمّ؟"
        : "How is healthcare marketing different, and why does it matter?",
      group: "skills",
      a: ar
        ? "التسويق الصحي مختلف عن التسويق العادي، وفهم هذا الفرق هو جوهر الدبلومة. أنت تسوّق لقرار صحي لا لسلعة: القيود الإعلانية أشدّ، وخصوصية بيانات المرضى ملزِمة، والادعاءات الطبية مقيّدة، والثقة تُبنى ببطء وتُفقد بسرعة.\n\nويهمّ التسويق الصحي لأن جودة الرعاية وحدها لا تملأ عيادة ولا تنمّي خطًا خدميًا — فالمرضى يحتاجون أولًا أن يجدوا مقدّم الخدمة ويفهموه ويثقوا به. والتسويق الصحي الفعّال والأخلاقي يربط المرضى المناسبين بالرعاية المناسبة، ويحسّن تجربة المريض، ويساعد المنشآت على النمو بمسؤولية، بينما يهدر التسويق الضعيف الميزانية أو يضرّ بالسمعة.\n\nوالأدوات نفسها كالتسويق العام — الرسالة والمسار والمحتوى والقياس — لكن حدودها فريدة في القطاع الصحي. وتعلّم العمل ضمن هذه الحدود هو بالضبط ما صُمّمت دبلومة التسويق الصحي لتعليمه."
        : "Healthcare marketing is different from ordinary marketing, and understanding that difference is the heart of the diploma. You are marketing a health decision, not a product: advertising rules are stricter, patient-data privacy is binding, medical claims are constrained, and trust is slow to build and quick to lose.\n\nHealthcare marketing matters because good care alone does not fill a clinic or grow a service line — patients need to find, understand, and trust a provider first. Effective, ethical healthcare marketing connects the right patients to the right care, improves patient experience, and helps facilities grow responsibly, while poor marketing wastes budget or damages reputation.\n\nThe same tools as general marketing apply — message, funnel, content, and measurement — but their boundaries are unique to healthcare. Learning to work within those boundaries is exactly what the Healthcare Marketing Diploma is built to teach.",
    },
    {
      q: ar
        ? "ماذا يفعل مدير التسويق الصحي؟"
        : "What does a healthcare marketing manager do?",
      group: "skills",
      a: ar
        ? "مدير التسويق الصحي يخطّط ويقود كيف تستقطب عيادة أو مستشفى أو علامة طبية المرضى وتحتفظ بهم. فبدلًا من تقديم الرعاية، يبني الاستراتيجية والحملات والقنوات التي تربط المرضى المناسبين بالخدمات المناسبة — وهو من أهم الأدوار التي تُعِدّك لها دبلومة التسويق الصحي.\n\nيوميًا، يطوّر مدير التسويق الصحي الاستراتيجية والميزانية، ويشرف على العلامة والمحتوى، ويدير الحملات الرقمية ووسائل التواصل، ويدير استقطاب المرضى والسمعة. ويتتبّع الأداء بمؤشرات واضحة ويعدّل الحملات لتحسين النتائج، دائمًا ضمن القواعد الإعلانية وخصوصية بيانات المرضى.\n\nكما يتعاون مدير التسويق الصحي عبر المؤسسة — مع القادة الإكلينيكيين والإدارة والخطوط الخدمية — لأن التسويق يجب أن يعكس القدرات والمعايير الحقيقية. ويحوّل أهداف العمل إلى نمو في المرضى بمسؤولية. وتبني دبلومة التسويق الصحي هذه المهارات بالضبط، محوّلةً الاهتمام بالتسويق إلى مسار خاص بالقطاع الصحي."
        : "A healthcare marketing manager plans and leads how a clinic, hospital, or medical brand attracts and retains patients. Rather than delivering care, they build the strategy, campaigns, and channels that connect the right patients to the right services — one of the main roles the Healthcare Marketing Diploma prepares you for.\n\nDay to day, a healthcare marketing manager develops the marketing strategy and budget, oversees branding and content, runs digital and social campaigns, and manages patient acquisition and reputation. They track performance with clear metrics and adjust campaigns to improve results, always within advertising rules and patient-data privacy.\n\nA healthcare marketing manager also collaborates across the organization — with clinical leaders, administration, and service lines — because marketing must reflect real capabilities and standards. They turn business goals into patient growth responsibly. The Healthcare Marketing Diploma builds exactly these skills, turning marketing interest into a healthcare-specific career.",
    },
  ];
}

/* ---- Healthcare HR Management Diploma ---- */
function healthcareHrKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  return DIPLOMA_GROUPS(ar, "👥", "skills", "HR in Healthcare", "الموارد البشرية في القطاع الصحي", "📊");
}
function healthcareHrKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar
        ? "ما هي دبلومة إدارة الموارد البشرية الصحية؟"
        : "What is the Healthcare HR Management Diploma?",
      group: "overview",
      a: ar
        ? "دبلومة إدارة الموارد البشرية الصحية هي برنامج منظّم من IMETS يبني المهارات اللازمة لإدارة الأفراد بفعالية في المؤسسات الصحية. تمنح المتخصصين أساسًا عمليًا في الموارد البشرية الصحية — التوظيف، وتخطيط القوى العاملة، وعلاقات الموظفين، والأداء — مصمّمًا لمتطلبات المستشفيات والعيادات.\n\nعبر الدبلومة تدرس وظائف الموارد البشرية الأساسية في بيئة صحية: استقطاب الكفاءات، وتخطيط القوى العاملة، والتدريب والتطوير، وإدارة الأداء، والتعويضات، وعلاقات العمل، إلى جانب التحديات الخاصة بتوظيف الفرق الإكلينيكية وغير الإكلينيكية. وتركّز دبلومة الموارد البشرية الصحية على بيئات المستشفيات والعيادات الحقيقية لا على نظرية الموارد البشرية العامة.\n\nتناسب الدبلومة القادمين الجدد للموارد البشرية وأصحاب الخبرة الراغبين في مؤهل خاص بالقطاع الصحي. وعند الإتمام تنال شهادة إتمام موثّقة من IMETS Medical School توثّق كفاءات الموارد البشرية التي بنيتها."
        : "The Healthcare HR Management Diploma is a structured IMETS program that builds the skills needed to manage people effectively in healthcare organizations. It gives professionals a practical foundation in healthcare human resources — recruitment, workforce planning, employee relations, and performance — tailored to the demands of hospitals and clinics.\n\nAcross the diploma you study the core HR functions in a healthcare setting: talent acquisition, workforce planning, training and development, performance management, compensation, and labor relations, along with the healthcare-specific challenges of staffing clinical and non-clinical teams. The Healthcare HR Management Diploma focuses on real hospital and clinic environments, not generic HR theory.\n\nIt suits both people new to HR and those with experience who want a healthcare-specific qualification. On completion you earn a verifiable certificate of completion from IMETS Medical School, documenting the HR competencies you have built.",
    },
    {
      q: ar
        ? "ماذا تغطّي دبلومة الموارد البشرية الصحية؟"
        : "What does the Healthcare HR Management Diploma cover?",
      group: "curriculum",
      a: ar
        ? "تغطّي دبلومة إدارة الموارد البشرية الصحية دورة الموارد البشرية الكاملة كما تنطبق على المؤسسات الصحية. تبدأ بالدور الاستراتيجي للموارد البشرية في المستشفى، ثم تنتقل عبر الوظائف التي تستقطب القوى العاملة الصحية وتطوّرها وتحتفظ بها.\n\nتشمل المجالات الأساسية استقطاب الكفاءات والتوظيف، وتخطيط القوى العاملة، والتهيئة والتدريب، وإدارة الأداء، والتعويضات والمزايا، وعلاقات الموظفين وإشراكهم. كما تغطّي الدبلومة أساسيات قانون العمل، وسياسات الموارد البشرية، والتحدي الخاص بجدولة الكوادر الإكلينيكية مثل الممرضين والأطباء والاحتفاظ بهم، حيث يشيع النقص والإرهاق.\n\nوطوال البرنامج تركّز دبلومة الموارد البشرية الصحية على بناء قوى عاملة مستقرة ومتحفّزة تدعم رعاية آمنة للمرضى. وبنهايتها تفهم لا كل وظيفة على حدة، بل كيف تتكامل معًا لإبقاء المؤسسة الصحية مزوّدة بالكوادر ومنخرطة."
        : "The Healthcare HR Management Diploma covers the full HR lifecycle as it applies to healthcare organizations. You start with the strategic role of HR in a hospital, then move through the functions that recruit, develop, and retain a healthcare workforce.\n\nCore areas include talent acquisition and recruitment, workforce and staffing planning, onboarding and training, performance management, compensation and benefits, and employee relations and engagement. The diploma also covers labor law fundamentals, HR policies, and the specific challenge of scheduling and retaining clinical staff such as nurses and physicians, where shortages and burnout are common.\n\nThroughout, the Healthcare HR Management Diploma emphasizes building a stable, motivated workforce that supports safe patient care. By the end you understand not just each HR function but how they combine to keep a healthcare organization properly staffed and engaged.",
    },
    {
      q: ar
        ? "لمن دبلومة الموارد البشرية الصحية؟"
        : "Who should enroll in the Healthcare HR Management Diploma?",
      group: "audience",
      a: ar
        ? "دبلومة إدارة الموارد البشرية الصحية مصمّمة لكل من يدير — أو يريد أن يدير — الأفراد في بيئة صحية. يكتسب كوادر الموارد البشرية في المستشفيات والعيادات والمجموعات الطبية إطارًا خاصًا بالقطاع، بينما يتعلّم الإداريون ومديرو الأقسام كيفية إدارة التوظيف والأداء والإشراك في فرقهم.\n\nيستفيد قادة الفرق الإكلينيكية — مثل رؤساء التمريض أو رؤساء الأقسام — الذين يشرفون على الكوادر، وكذلك المتخصصون من خلفية موارد بشرية عامة الراغبون في الانتقال إلى القطاع الصحي. ويكتسب أصحاب العيادات المسؤولون عن توظيف فرقهم وإدارتها منهجًا منظّمًا لقرارات القوى العاملة.\n\nلا تُشترط خلفية متقدّمة في الموارد البشرية — فالدبلومة تبني من الأساسيات إلى الممارسة التطبيقية، لذا نرحّب بالقادمين الجدد وحديثي التخرج الذين يستهدفون مسارًا في الموارد البشرية الصحية. فإذا كان دورك يشمل استقطاب الأفراد أو تطويرهم أو قيادتهم في القطاع الصحي، فهذه الدبلومة لك."
        : "The Healthcare HR Management Diploma is designed for anyone who manages — or wants to manage — people in a healthcare setting. HR staff in hospitals, clinics, and medical groups gain a sector-specific framework, while administrators and department managers learn to handle staffing, performance, and engagement in their teams.\n\nClinical team leaders — such as head nurses or department heads — who supervise staff also benefit, as do professionals from a general HR background who want to move into healthcare. Clinic owners responsible for hiring and managing their own teams gain a structured approach to workforce decisions.\n\nNo advanced HR background is required — the diploma builds from fundamentals to applied practice, so newcomers and fresh graduates aiming for a healthcare HR career are welcome. If your role involves recruiting, developing, or leading people in healthcare, this diploma is for you.",
    },
    {
      q: ar
        ? "ما الفرص المهنية بعد دبلومة الموارد البشرية الصحية؟"
        : "What career opportunities follow the Healthcare HR Management Diploma?",
      group: "career",
      a: ar
        ? "القطاع الصحي كثيف الاعتماد على الأفراد ويواجه ضغوطًا حقيقية في القوى العاملة، لذا فإن الطلب على كوادر الموارد البشرية المهرة مستمر في الخليج ومصر. ودبلومة إدارة الموارد البشرية الصحية تساعدك على تهيئة نفسك لأدوار الموارد البشرية وإدارة الأفراد في القطاع.\n\nمع الدبلومة تكون مؤهّلًا لأدوار مثل منسّق موارد بشرية، أو أخصائي توظيف، أو مسؤول موارد بشرية في مستشفى أو عيادة. ويمكن لأصحاب الخبرة التقدّم نحو مدير موارد بشرية أو شريك أعمال الموارد البشرية، ويمكن للقادة الإكلينيكيين تقوية جانب إدارة الأفراد في أدوارهم. كما تدعم المهارات مسارات في التدريب وتخطيط القوى العاملة والتشغيل.\n\nوتعزّز دبلومة الموارد البشرية الصحية مسارات مجاورة في الإدارة والتطوير المؤسسي. ويبقى التوظيف والترقّي معتمدين على خبرتك وسوقك المحلي — الدبلومة تُعِدّك وتوثّق تعلّمك، ولا تَعِد بوظيفة بعينها. وما تمنحه هو أساس موارد بشرية خاص بالقطاع الصحي تُبنى عليه هذه الأدوار."
        : "Healthcare is a people-intensive sector facing real workforce pressures, so skilled HR professionals are in steady demand across the Gulf and Egypt. The Healthcare HR Management Diploma helps you position yourself for HR and people-management roles in the sector.\n\nWith the diploma you are prepared for roles such as HR coordinator, recruitment specialist, or HR officer in a hospital or clinic. Experienced professionals can move toward HR manager or HR business partner positions, and clinical leaders can strengthen the people-management side of their role. The skills also support careers in training, workforce planning, and operations.\n\nThe Healthcare HR Management Diploma also strengthens adjacent paths in administration and organizational development. Hiring and advancement always depend on your experience and local market — the diploma prepares and certifies your learning; it does not promise a specific job. What it gives you is a healthcare-specific HR foundation that these roles are built on.",
    },
    {
      q: ar ? "ما الشهادة التي ستحصل عليها؟" : "What certificate will you receive?",
      group: "certificate",
      a: ar
        ? "عند إتمام دبلومة إدارة الموارد البشرية الصحية تحصل على شهادة إتمام موثّقة يمكن التحقّق منها من IMETS Medical School. توثّق أنك درست وأظهرت الكفاءات الأساسية لإدارة الموارد البشرية الصحية، ويمكنك إضافتها إلى سيرتك الذاتية وحسابك على LinkedIn لإثبات تدريبك.\n\nشهادة IMETS اعتراف بمهارات التوظيف وتخطيط القوى العاملة وإدارة الأفراد التي بنيتها عبر الدبلومة. تصدرها IMETS بوصفها جهة تدريب مستقلة — علامة على تدريب مهني منظّم ومكتمل.\n\nوبالنسبة لكثيرين، تمثّل دبلومة الموارد البشرية الصحية خطوة واضحة إلى الموارد البشرية الصحية أو وسيلة لإدارة الفرق بفعالية أكبر. ومع خبرتك، تساعدك الشهادة على تقديم حجة موثوقة لأدوار الموارد البشرية وإدارة الأفراد عبر القطاع الصحي."
        : "On completing the Healthcare HR Management Diploma you receive a verifiable certificate of completion from IMETS Medical School. It documents that you have studied and demonstrated the core competencies of healthcare human resources management, and you can add it to your CV and LinkedIn to evidence your training.\n\nThe IMETS certificate recognizes the recruitment, workforce-planning, and people-management skills you have built through the diploma. It is issued by IMETS as an independent training provider — a mark of completed, structured professional training.\n\nFor many professionals, the Healthcare HR Management Diploma is a clear step into healthcare HR or a way to manage teams more effectively. Combined with your experience, the certificate helps you present a credible case for HR and people-management roles across the healthcare sector.",
    },
    {
      q: ar
        ? "لماذا تُعدّ الموارد البشرية مهمة في القطاع الصحي؟"
        : "Why is HR important in healthcare?",
      group: "skills",
      a: ar
        ? "الموارد البشرية حاسمة في القطاع الصحي لأن الأفراد هم من يقدّمون الرعاية — والمستشفى بقوة الفرق التي تديره. وإدارة الموارد البشرية الفعّالة تضمن تزويد المنشآت بالكوادر، واستقطاب الكفاءات الإكلينيكية والمساندة والاحتفاظ بها، وتدريب الفرق ودعمها وإشراكها.\n\nويواجه القطاع الصحي تحديات خاصة بالقوى العاملة: نقص الممرضين والاختصاصيين، والإرهاق المرتفع، والجداول المرهِقة، ومتطلبات الكفاءة والترخيص الصارمة. والإدارة الجيدة للموارد البشرية تعالج ذلك مباشرةً عبر تخطيط القوى العاملة، واستراتيجيات الاحتفاظ، وإدارة الأداء العادلة، وبيئة عمل صحية — بينما تؤدّي الموارد البشرية الضعيفة إلى دوران الموظفين، وفجوات التغطية، ومخاطر على سلامة المرضى.\n\nوترتبط الموارد البشرية بالجودة والامتثال أيضًا: فالاعتماد الصحيح للكوادر، وسجلات التدريب، ومستويات التوظيف تدعم الاعتماد والرعاية الآمنة. وهذه بالضبط القدرات التي صُمّمت دبلومة الموارد البشرية الصحية لتطويرها."
        : "Human resources is critical in healthcare because people deliver care — and a hospital is only as strong as the teams that run it. Effective HR management ensures facilities are properly staffed, that talented clinicians and support staff are recruited and retained, and that teams are trained, supported, and engaged.\n\nHealthcare faces particular workforce challenges: shortages of nurses and specialists, high burnout, demanding schedules, and strict competency and licensing requirements. Good HR management addresses these directly through workforce planning, retention strategies, fair performance management, and a healthy work environment — while weak HR leads to turnover, gaps in coverage, and risks to patient safety.\n\nHR is also tied to quality and compliance: proper credentialing, training records, and staffing levels support accreditation and safe care. These are exactly the capabilities the Healthcare HR Management Diploma is built to develop.",
    },
    {
      q: ar
        ? "ماذا يفعل مدير الموارد البشرية الصحية؟"
        : "What does a healthcare HR manager do?",
      group: "skills",
      a: ar
        ? "مدير الموارد البشرية الصحية يقود كيف يوظّف المستشفى أو العيادة قواه العاملة ويطوّرها ويحتفظ بها. فبدلًا من تقديم الرعاية، يدير أنظمة الأفراد التي تجعل الرعاية الآمنة ممكنة — وهو من أهم الأدوار التي تُعِدّك لها دبلومة الموارد البشرية الصحية.\n\nيوميًا، يشرف مدير الموارد البشرية الصحية على التوظيف والتزويد بالكوادر، ويدير الأداء والتدريب، ويتعامل مع علاقات الموظفين وإشراكهم، ويدير التعويضات والمزايا. ويخطّط القوى العاملة لتلائم الطلب الإكلينيكي، ويعالج النقص ودوران الموظفين، ويضمن استيفاء سجلات الكوادر واعتمادها وسياساتها للمتطلبات.\n\nكما يتعاون مدير الموارد البشرية الصحية عبر المؤسسة — مع القادة الإكلينيكيين والإدارة ومديري الأقسام — لأن التوظيف والأداء يمسّان كل فريق. ويوازن بين احتياجات الموظفين واحتياجات المنشأة. وتبني دبلومة الموارد البشرية الصحية هذه المهارات بالضبط، محوّلةً الاهتمام بالموارد البشرية إلى مسار خاص بالقطاع الصحي."
        : "A healthcare HR manager leads how a hospital or clinic recruits, develops, and retains its workforce. Rather than delivering care, they manage the people systems that make safe care possible — one of the main roles the Healthcare HR Management Diploma prepares you for.\n\nDay to day, a healthcare HR manager oversees recruitment and staffing, manages performance and training, handles employee relations and engagement, and administers compensation and benefits. They plan the workforce to match clinical demand, address shortages and turnover, and ensure staff records, credentialing, and policies meet requirements.\n\nA healthcare HR manager also collaborates across the organization — with clinical leaders, administration, and department managers — because staffing and performance touch every team. They balance the needs of employees with the needs of the facility. The Healthcare HR Management Diploma builds exactly these skills, turning HR interest into a healthcare-specific career.",
    },
  ];
}

/* ---- Healthcare Supply Chain Diploma ---- */
function healthcareSupplyChainKnowledgeGroups(ar: boolean): KnowledgeGroup[] {
  return DIPLOMA_GROUPS(ar, "📦", "skills", "Supply Chain in Healthcare", "سلسلة الإمداد في القطاع الصحي", "📊");
}
function healthcareSupplyChainKnowledgeCenter(ar: boolean): FaqItem[] {
  return [
    {
      q: ar
        ? "ما هي دبلومة سلسلة الإمداد الصحية؟"
        : "What is the Healthcare Supply Chain Diploma?",
      group: "overview",
      a: ar
        ? "دبلومة سلسلة الإمداد الصحية هي برنامج منظّم من IMETS يبني المهارات اللازمة لإدارة تدفّق المستلزمات والأجهزة والأدوية عبر المؤسسة الصحية. تمنح المتخصصين أساسًا عمليًا في إدارة سلسلة الإمداد الصحية — المشتريات، والمخزون، والخدمات اللوجستية، والتوزيع — مصمّمًا لمتطلبات المستشفيات والعيادات.\n\nعبر الدبلومة تدرس المجالات الأساسية لسلسلة الإمداد الصحية: المشتريات والتوريد، وإدارة المخزون، والتخزين، والخدمات اللوجستية والتوزيع، والمناولة الخاصة التي تتطلّبها السلع الطبية، بما فيها سلسلة التبريد والتحكّم في الصلاحية. وتركّز دبلومة سلسلة الإمداد الصحية على تشغيل المستشفيات والعيادات الحقيقي لا على نظرية اللوجستيات العامة.\n\nتناسب الدبلومة القادمين الجدد لسلسلة الإمداد وأصحاب الخبرة الراغبين في مؤهل خاص بالقطاع الصحي. وعند الإتمام تنال شهادة إتمام موثّقة من IMETS Medical School توثّق كفاءات سلسلة الإمداد التي بنيتها."
        : "The Healthcare Supply Chain Diploma is a structured IMETS program that builds the skills needed to manage the flow of medical supplies, equipment, and medicines through a healthcare organization. It gives professionals a practical foundation in healthcare supply chain management — procurement, inventory, logistics, and distribution — tailored to the demands of hospitals and clinics.\n\nAcross the diploma you study the core areas of the healthcare supply chain: procurement and sourcing, inventory and stock management, warehousing, logistics and distribution, and the special handling that medical goods require, including cold-chain and expiry control. The Healthcare Supply Chain Diploma focuses on real hospital and clinic operations, not generic logistics theory.\n\nIt suits both people new to supply chain and those with experience who want a healthcare-specific qualification. On completion you earn a verifiable certificate of completion from IMETS Medical School, documenting the supply-chain competencies you have built.",
    },
    {
      q: ar
        ? "ماذا تغطّي دبلومة سلسلة الإمداد الصحية؟"
        : "What does the Healthcare Supply Chain Diploma cover?",
      group: "curriculum",
      a: ar
        ? "تغطّي دبلومة سلسلة الإمداد الصحية التدفّق الكامل للسلع من المورّد إلى نقطة الرعاية في بيئة صحية. تبدأ بكيفية هيكلة سلسلة الإمداد الصحية، ثم تنتقل عبر الوظائف التي تُبقي المنشآت مزوّدة وتعمل.\n\nتشمل المجالات الأساسية المشتريات وإدارة المورّدين، وضبط المخزون، وتخطيط الطلب والتنبؤ، والتخزين، والخدمات اللوجستية والتوزيع. كما تغطّي الدبلومة المتطلبات الطبية الخاصة بالسلسلة — إدارة سلسلة التبريد، والتحكّم في الصلاحية والتشغيلات، والأجهزة والمستهلكات الطبية، والموازنة بين تجنّب النفاد وضبط التكلفة — إلى جانب البيانات ومؤشرات الأداء والامتثال.\n\nوطوال البرنامج تركّز دبلومة سلسلة الإمداد الصحية على الموثوقية وضبط التكلفة: ضمان توفّر المستلزمات المناسبة في الوقت المناسب دون هدر. وبنهايتها تفهم لا الوظائف الفردية فحسب، بل كيف تتكامل المشتريات والمخزون واللوجستيات لدعم رعاية آمنة وغير منقطعة."
        : "The Healthcare Supply Chain Diploma covers the full flow of goods from supplier to point of care in a healthcare setting. You start with how the healthcare supply chain is structured, then move through the functions that keep facilities stocked and running.\n\nCore areas include procurement and supplier management, inventory and stock control, demand planning and forecasting, warehousing, and logistics and distribution. The diploma also covers the medical-specific requirements of the supply chain — cold-chain management, expiry and lot control, medical equipment and consumables, and the balance between avoiding stockouts and controlling cost — along with data, KPIs, and compliance.\n\nThroughout, the Healthcare Supply Chain Diploma emphasizes reliability and cost control: making sure the right supplies are available at the right time without waste. By the end you understand not just individual functions but how procurement, inventory, and logistics fit together to support safe, uninterrupted care.",
    },
    {
      q: ar
        ? "لمن دبلومة سلسلة الإمداد الصحية؟"
        : "Who should enroll in the Healthcare Supply Chain Diploma?",
      group: "audience",
      a: ar
        ? "دبلومة سلسلة الإمداد الصحية مصمّمة لكل من يدير — أو يريد أن يدير — المستلزمات واللوجستيات في بيئة صحية. يكتسب كوادر المشتريات والمخازن واللوجستيات في المستشفيات والعيادات والصيدليات إطارًا خاصًا بالقطاع، بينما يتعلّم الإداريون المسؤولون عن الموارد كيف تدعم سلسلة الإمداد التشغيل والموازنات.\n\nيستفيد المتخصصون من خلفية سلسلة إمداد أو لوجستيات عامة الراغبون في الانتقال إلى القطاع الصحي، وكذلك كوادر الصيدلة والهندسة الطبية المشاركون في الطلب والمخزون. ويكتسب أصحاب العيادات ومديرو المنشآت المسؤولون عن المشتريات منهجًا منظّمًا للتوريد والمخزون.\n\nلا تُشترط خلفية متقدّمة — فالدبلومة تبني من الأساسيات إلى الممارسة التطبيقية، لذا نرحّب بالقادمين الجدد وحديثي التخرج الذين يستهدفون مسارًا في سلسلة الإمداد الصحية. فإذا كان دورك يمسّ المشتريات أو المخزون أو اللوجستيات في القطاع الصحي، فهذه الدبلومة لك."
        : "The Healthcare Supply Chain Diploma is designed for anyone who manages — or wants to manage — supplies and logistics in a healthcare setting. Procurement, stores, and logistics staff in hospitals, clinics, and pharmacies gain a sector-specific framework, while administrators responsible for resources learn how the supply chain supports operations and budgets.\n\nProfessionals from a general supply-chain or logistics background who want to move into healthcare also benefit, as do pharmacy and biomedical staff involved in ordering and stock. Clinic owners and facility managers responsible for procurement gain a structured approach to sourcing and inventory.\n\nNo advanced background is required — the diploma builds from fundamentals to applied practice, so newcomers and fresh graduates aiming for a healthcare supply-chain career are welcome. If your role touches procurement, inventory, or logistics in healthcare, this diploma is for you.",
    },
    {
      q: ar
        ? "ما الفرص المهنية بعد دبلومة سلسلة الإمداد الصحية؟"
        : "What career opportunities follow the Healthcare Supply Chain Diploma?",
      group: "career",
      a: ar
        ? "تعتمد الرعاية الصحية على تدفّق موثوق للمستلزمات، والطلب على كوادر سلسلة الإمداد المهرة مستمر في الخليج ومصر مع توسّع المنشآت وتزايد ضغوط التكلفة. ودبلومة سلسلة الإمداد الصحية تساعدك على تهيئة نفسك لأدوار المشتريات واللوجستيات في القطاع.\n\nمع الدبلومة تكون مؤهّلًا لأدوار مثل مسؤول مشتريات، أو أخصائي مخزون/مخازن، أو منسّق لوجستيات في مستشفى أو عيادة. ويمكن لأصحاب الخبرة التقدّم نحو مدير سلسلة الإمداد أو مدير المشتريات، لدعم أو قيادة عمليات الإمداد في المنشأة. كما تدعم المهارات مسارات في التشغيل وإدارة المواد.\n\nوتعزّز دبلومة سلسلة الإمداد الصحية مسارات مجاورة في الإدارة والتشغيل. ويبقى التوظيف والترقّي معتمدين على خبرتك وسوقك المحلي — الدبلومة تُعِدّك وتوثّق تعلّمك، ولا تَعِد بوظيفة بعينها. وما تمنحه هو أساس سلسلة إمداد خاص بالقطاع الصحي تُبنى عليه هذه الأدوار."
        : "Healthcare depends on a reliable flow of supplies, and skilled supply-chain professionals are in steady demand across the Gulf and Egypt as facilities expand and cost pressures grow. The Healthcare Supply Chain Diploma helps you position yourself for procurement and logistics roles in the sector.\n\nWith the diploma you are prepared for roles such as procurement officer, inventory or stores specialist, or logistics coordinator in a hospital or clinic. Experienced professionals can move toward supply-chain manager or procurement manager positions, supporting or leading a facility's supply operations. The skills also support careers in operations and materials management.\n\nThe Healthcare Supply Chain Diploma also strengthens adjacent paths in administration and operations. Hiring and advancement always depend on your experience and local market — the diploma prepares and certifies your learning; it does not promise a specific job. What it gives you is a healthcare-specific supply-chain foundation that these roles are built on.",
    },
    {
      q: ar ? "ما الشهادة التي ستحصل عليها؟" : "What certificate will you receive?",
      group: "certificate",
      a: ar
        ? "عند إتمام دبلومة سلسلة الإمداد الصحية تحصل على شهادة إتمام موثّقة يمكن التحقّق منها من IMETS Medical School. توثّق أنك درست وأظهرت الكفاءات الأساسية لإدارة سلسلة الإمداد الصحية، ويمكنك إضافتها إلى سيرتك الذاتية وحسابك على LinkedIn لإثبات تدريبك.\n\nشهادة IMETS اعتراف بمهارات المشتريات والمخزون واللوجستيات التي بنيتها عبر الدبلومة. تصدرها IMETS بوصفها جهة تدريب مستقلة — علامة على تدريب مهني منظّم ومكتمل.\n\nوبالنسبة لكثيرين، تمثّل دبلومة سلسلة الإمداد الصحية خطوة واضحة إلى عمل سلسلة الإمداد الصحية أو وسيلة لإدارة المشتريات والمخزون بفعالية أكبر. ومع خبرتك، تساعدك الشهادة على تقديم حجة موثوقة لأدوار سلسلة الإمداد والمشتريات عبر القطاع الصحي."
        : "On completing the Healthcare Supply Chain Diploma you receive a verifiable certificate of completion from IMETS Medical School. It documents that you have studied and demonstrated the core competencies of healthcare supply chain management, and you can add it to your CV and LinkedIn to evidence your training.\n\nThe IMETS certificate recognizes the procurement, inventory, and logistics skills you have built through the diploma. It is issued by IMETS as an independent training provider — a mark of completed, structured professional training.\n\nFor many professionals, the Healthcare Supply Chain Diploma is a clear step into healthcare supply-chain work or a way to manage procurement and inventory more effectively. Combined with your experience, the certificate helps you present a credible case for supply-chain and procurement roles across the healthcare sector.",
    },
    {
      q: ar
        ? "لماذا تُعدّ سلسلة الإمداد مهمة في القطاع الصحي؟"
        : "Why is supply chain important in healthcare?",
      group: "skills",
      a: ar
        ? "سلسلة الإمداد حاسمة في القطاع الصحي لأن الرعاية لا يمكن تقديمها دون توفّر الأدوية والأجهزة والمستهلكات المناسبة في المكان والوقت المناسبين. وسلسلة الإمداد الصحية الفعّالة تُبقي المنشآت مزوّدة بموثوقية، وتضبط التكلفة، وتمنع حالات النفاد التي قد تؤخّر العلاج أو تعرّض المرضى للخطر.\n\nوتواجه سلاسل الإمداد الصحية تحديات خاصة: متطلبات سلسلة التبريد للقاحات والأدوية، والتحكّم الصارم في الصلاحية والتشغيلات، والأجهزة عالية التكلفة، والحاجة إلى تجنّب النقص والهدر معًا. والإدارة الجيدة لسلسلة الإمداد توازن بين التوفّر والتكلفة وتقلّل الخسائر الناتجة عن الأصناف منتهية الصلاحية أو الفائضة، بينما تؤدّي الإدارة الضعيفة إلى الانقطاعات والهدر والمخاطر.\n\nوترتبط سلسلة الإمداد بالجودة والامتثال أيضًا: فالتوريد والتخزين والتتبّع السليم تدعم الرعاية الآمنة والاعتماد. وهذه بالضبط القدرات التي صُمّمت دبلومة سلسلة الإمداد الصحية لتطويرها."
        : "The supply chain is critical in healthcare because care cannot be delivered without the right medicines, equipment, and consumables in the right place at the right time. An effective healthcare supply chain keeps facilities reliably stocked, controls cost, and prevents the stockouts that can delay treatment or put patients at risk.\n\nHealthcare supply chains face particular challenges: cold-chain requirements for vaccines and medicines, strict expiry and lot control, high-cost equipment, and the need to avoid both shortages and waste. Good supply-chain management balances availability against cost and reduces the losses that come from expired or overstocked items, while weak management leads to disruptions, waste, and risk.\n\nThe supply chain is also tied to quality and compliance: proper sourcing, storage, and traceability support safe care and accreditation. These are exactly the capabilities the Healthcare Supply Chain Diploma is built to develop.",
    },
    {
      q: ar
        ? "ماذا يفعل مدير سلسلة الإمداد الصحية؟"
        : "What does a healthcare supply chain manager do?",
      group: "skills",
      a: ar
        ? "مدير سلسلة الإمداد الصحية يقود كيف يورّد المستشفى أو العيادة المستلزمات التي يحتاجها ويخزّنها ويوزّعها. فبدلًا من تقديم الرعاية، يدير تدفّق السلع الذي يجعل الرعاية ممكنة — وهو من أهم الأدوار التي تُعِدّك لها دبلومة سلسلة الإمداد الصحية.\n\nيوميًا، يشرف مدير سلسلة الإمداد الصحية على المشتريات وعلاقات المورّدين، ويدير المخزون ومستوياته، ويخطّط الطلب، وينسّق التخزين والتوزيع إلى نقاط الرعاية. ويضبط التكلفة، ويمنع النفاد وخسائر الصلاحية، ويضمن استيفاء المتطلبات الخاصة مثل سلسلة التبريد والتتبّع.\n\nكما يتعاون مدير سلسلة الإمداد الصحية عبر المؤسسة — مع الأقسام الإكلينيكية والصيدلة والتمويل والإدارة — لأن المستلزمات تمسّ كل خدمة. ويُبقي الرعاية غير منقطعة مع إدارة الموازنات بمسؤولية. وتبني دبلومة سلسلة الإمداد الصحية هذه المهارات بالضبط، محوّلةً الاهتمام بسلسلة الإمداد إلى مسار خاص بالقطاع الصحي."
        : "A healthcare supply chain manager leads how a hospital or clinic sources, stores, and distributes the supplies it needs. Rather than delivering care, they manage the flow of goods that makes care possible — one of the main roles the Healthcare Supply Chain Diploma prepares you for.\n\nDay to day, a healthcare supply chain manager oversees procurement and supplier relationships, manages inventory and stock levels, plans demand, and coordinates warehousing and distribution to points of care. They control cost, prevent stockouts and expiry losses, and ensure special requirements such as cold-chain and traceability are met.\n\nA healthcare supply chain manager also collaborates across the organization — with clinical departments, pharmacy, finance, and administration — because supplies touch every service. They keep care uninterrupted while managing budgets responsibly. The Healthcare Supply Chain Diploma builds exactly these skills, turning supply-chain interest into a healthcare-specific career.",
    },
  ];
}

/**
 * Per-course overrides for pages that need something specific but not a whole
 * bespoke content block. Keyed by slug; anything unlisted keeps the generic
 * copy below, which is deliberately vague because it must fit any subject.
 *
 * One map rather than one per field — a `CAREER_LADDERS` here and a
 * `FINAL_CTAS` there would drift, and each new field would add another.
 *
 * Defaults only: anything saved on the course record wins over this (see
 * `careerRoles` on the detail page). This is the stopgap until each course's
 * content is entered in the admin form.
 */
export const COURSE_EXTRAS: Record<
  string,
  (
    ar: boolean,
  ) => Partial<
    Pick<
      CourseContent,
      | "careerRoles"
      | "finalCta"
      | "headings"
      | "faqs"
      | "pageSeo"
      | "relatedSlugs"
      | "knowledgeCenter"
      | "knowledgeGroups"
      | "knowledgeTitle"
      | "knowledgeIntro"
      | "knowledgeCta"
      | "salesFaq"
    >
  >
> = {
  "healthcare-marketing-diploma": (ar) => ({
    knowledgeCenter: healthcareMarketingKnowledgeCenter(ar),
    knowledgeGroups: healthcareMarketingKnowledgeGroups(ar),
    knowledgeTitle: ar
      ? "مركز معرفة التسويق الصحي"
      : "Healthcare Marketing Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن دبلومة التسويق الصحي — محتواها، ولمن هي، والفرص المهنية التي تفتحها، وشهادة IMETS، ولماذا يهمّ التسويق الصحي."
      : "Everything you need to know about the Healthcare Marketing Diploma — what it covers, who it's for, the careers it opens, your IMETS certificate, and why healthcare marketing matters.",
    knowledgeCta: ar
      ? "مستعد لتنمية العلامات الصحية بثقة؟"
      : "Ready to Grow Healthcare Brands With Confidence?",
    salesFaq: diplomaSalesFaq(
      ar,
      "This program is ideal for clinic owners, doctors who run their own practice, and marketing or communications staff in hospitals, clinics, and health-tech — plus anyone moving into healthcare marketing. If your work touches patient acquisition, branding, or growing a medical service, it is built for you, and fresh graduates aiming for a healthcare marketing career are welcome too.",
      "البرنامج مثالي لأصحاب العيادات والأطباء الذين يديرون ممارساتهم، وكوادر التسويق والتواصل في المستشفيات والعيادات وشركات التقنية الصحية — إضافةً إلى كل من ينتقل إلى التسويق الصحي. وإذا كان عملك يمسّ استقطاب المرضى أو بناء العلامة أو تنمية خدمة طبية فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في التسويق الصحي.",
    ),
    careerRoles: [
      {
        title: ar ? "منسّق التسويق الصحي" : "Healthcare Marketing Coordinator",
      },
      {
        title: ar ? "أخصائي التسويق الصحي" : "Healthcare Marketing Specialist",
      },
      { title: ar ? "أخصائي تسويق أول" : "Senior Marketing Specialist" },
      { title: ar ? "مدير التسويق الصحي" : "Healthcare Marketing Manager" },
      { title: ar ? "مدير إدارة التسويق" : "Marketing Director" },
      {
        title: ar
          ? "استشاري أعمال الرعاية الصحية"
          : "Healthcare Business Consultant",
      },
    ],
    finalCta: {
      heading: ar
        ? "مستعد لتنمية العلامات الصحية بثقة؟"
        : "Ready to Grow Healthcare Brands With Confidence?",
      body: ar
        ? "ابنِ مهارات التسويق التي تبحث عنها المؤسسات الصحية — أونلاين مباشرة، بالتوازي مع عملك الحالي."
        : "Build the marketing skills healthcare organisations hire for — live online, alongside your current role.",
    },
    headings: {
      whyChoose: ar
        ? "لماذا تختار دبلومة التسويق الصحي من IMETS"
        : "Why Choose the IMETS Healthcare Marketing Diploma",
      audience: ar
        ? "لمن دبلومة التسويق الصحي هذه"
        : "Who Should Join This Healthcare Marketing Diploma",
      learn: ar
        ? "ماذا ستتعلّم في دبلومة التسويق الصحي"
        : "What You'll Learn in This Healthcare Marketing Diploma",
      careers: ar
        ? "الفرص المهنية في التسويق الصحي"
        : "Healthcare Marketing Career Opportunities",
      about: ar
        ? "لماذا تهمّ مهارات التسويق الصحي اليوم"
        : "Why Healthcare Marketing Skills Matter Today",
    },
    // 58 chars + no doubling (pageSeo renders absolute); the primary keyword
    // leads. "Live Online Healthcare Marketing Program" sits in the description
    // — a 94-char title loses the brand to truncation entirely.
    pageSeo: {
      metaTitleEn: "Healthcare Marketing Diploma Online | IMETS",
      metaTitleAr: "دبلومة التسويق الصحي أونلاين | IMETS",
      metaDescriptionEn:
        "IMETS Healthcare Marketing Diploma: branding, patient acquisition, healthcare marketing strategy and digital marketing — live online classes, certificate.",
      metaDescriptionAr:
        "دبلومة التسويق الصحي من IMETS: بناء العلامة، واستقطاب المرضى، واستراتيجية التسويق الصحي، والتسويق الرقمي — جلسات مباشرة أونلاين وشهادة إتمام.",
    },
    relatedSlugs: [
      "healthcare-strategic-management-diploma",
      "hospital-management-diploma",
      "healthcare-hr-management-diploma",
    ],
    faqs: [
      {
        title: ar ? "من يمكنه الالتحاق" : "Who can join",
        items: [
          {
            q: ar
              ? "هل الدبلومة مناسبة للأطباء؟"
              : "Is this diploma suitable for doctors?",
            a: ar
              ? "نعم. الأطباء الذين يديرون عياداتهم أو يقودون خطوطًا خدمية داخل مستشفى هم من أكثر من يستفيد: تتعلّم كيف تُبنى الثقة وتُستقطب الحالات المناسبة دون الإضرار بالعلاقة الإكلينيكية."
              : "Yes. Doctors who run their own clinic or lead a service line inside a hospital are among those who benefit most: you learn how trust is built and how the right patients are reached, without damaging the clinical relationship.",
          },
          {
            q: ar
              ? "هل يستفيد أصحاب العيادات من هذه الدبلومة؟"
              : "Can clinic owners benefit from this diploma?",
            a: ar
              ? "نعم — وهذا من أوضح استخداماتها. أصحاب العيادات يتعاملون مع استقطاب المرضى وبناء العلامة والميزانية بأنفسهم، والدبلومة تعطيهم إطارًا لهذه القرارات بدل الاجتهاد."
              : "Yes — it is one of the clearest uses. Clinic owners handle patient acquisition, branding and budget themselves, and the diploma gives those decisions a framework instead of guesswork.",
          },
          {
            q: ar
              ? "هل تُشترط خبرة سابقة في التسويق؟"
              : "Is prior marketing experience required?",
            a: ar
              ? "لا. البرنامج يبدأ من الأساسيات ثم ينتقل إلى الاستراتيجية والتسويق الرقمي، وهو مصمّم لمن يأتي من خلفية صحية لا تسويقية."
              : "No. The program starts from the fundamentals and moves into strategy and digital marketing. It is built for people arriving from a healthcare background rather than a marketing one.",
          },
        ],
      },
      {
        title: ar ? "المحتوى والنتيجة" : "Content & outcome",
        items: [
          {
            q: ar
              ? "هل التسويق الصحي مختلف عن التسويق التقليدي؟"
              : "Is healthcare marketing different from traditional marketing?",
            a: ar
              ? "نعم، وهذا جوهر البرنامج. أنت تسوّق لقرار صحي لا لسلعة: القيود التنظيمية والإعلانية أشد، وخصوصية بيانات المرضى ملزِمة، والادعاءات الطبية مقيّدة، والثقة تُبنى ببطء وتُفقد بسرعة. الأدوات نفسها — الرسالة والمسار والقياس — لكن حدودها مختلفة تمامًا."
              : "Yes, and that difference is the point of the program. You are marketing a health decision, not a product: advertising rules are stricter, patient data privacy is binding, medical claims are constrained, and trust is slow to build and quick to lose. The tools are the same — message, funnel, measurement — but the boundaries are not.",
          },
          {
            q: ar
              ? "هل سأتعلّم التسويق الرقمي الصحي؟"
              : "Will I learn digital healthcare marketing?",
            a: ar
              ? "نعم — التسويق الرقمي جزء أساسي: القنوات، والمحتوى، والحملات المدفوعة، والقياس، وكيفية تطبيقها ضمن قيود قطاع الرعاية الصحية."
              : "Yes — digital is a core part: channels, content, paid campaigns and measurement, and how each applies within the constraints healthcare puts on them.",
          },
          {
            q: ar
              ? "هل يمكنني العمل في المستشفيات بعد إتمام الدبلومة؟"
              : "Can I work in hospitals after completing this diploma?",
            a: ar
              ? "المستشفيات والمجموعات الطبية توظّف بالفعل في التسويق وتنمية الخدمات واستقطاب المرضى، والدبلومة تجهّزك لهذه الأدوار وتمنحك شهادة إتمام من IMETS. لكن التوظيف يبقى قرار جهة العمل ويعتمد على خبرتك وسوقك — البرنامج يؤهّلك، ولا يَعِد بوظيفة."
              : "Hospitals and medical groups do hire for marketing, service-line growth and patient acquisition, and the diploma prepares you for those roles and ends in an IMETS certificate of completion. Hiring is still the employer's decision and depends on your experience and market — the program prepares you; it does not promise a job.",
          },
        ],
      },
    ],
  }),
  "healthcare-quality-management-diploma": (ar) => ({
    // The diploma builds the foundation; the certification is the credential
    // people move on to, so the pages point at each other.
    about: {
      // Empty summary ⇒ the About text still comes from the course record; only
      // the link below is added.
      summary: "",
      more: [],
      links: [
        {
          label: ar ? "كورس CPHQ" : "CPHQ course",
          href: "/courses/cphq-preparation",
        },
      ],
    },
    knowledgeCenter: healthcareQualityKnowledgeCenter(ar),
    knowledgeGroups: healthcareQualityKnowledgeGroups(ar),
    knowledgeTitle: ar
      ? "مركز معرفة جودة الرعاية الصحية"
      : "Healthcare Quality Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن دبلومة إدارة جودة الرعاية الصحية — محتواها، ولمن هي، والفرص المهنية التي تفتحها، وشهادة IMETS، ولماذا تهمّ الجودة وسلامة المرضى."
      : "Everything you need to know about the Healthcare Quality Management Diploma — what it covers, who it's for, the careers it opens, your IMETS certificate, and why quality and patient safety matter.",
    knowledgeCta: ar
      ? "جاهز لقيادة جودة الرعاية الصحية؟"
      : "Ready to Lead Healthcare Quality?",
    salesFaq: diplomaSalesFaq(
      ar,
      "This program is ideal for healthcare professionals working in — or moving into — quality, patient safety, and accreditation: nurses, physicians, pharmacists, quality coordinators, and patient-safety staff. If your role touches quality indicators or accreditation readiness it is built for you, and fresh graduates aiming for a quality career are welcome too.",
      "البرنامج مثالي لمتخصصي الرعاية الصحية العاملين في — أو المنتقلين إلى — الجودة وسلامة المرضى والاعتماد: الممرضون والأطباء والصيادلة ومنسّقو الجودة وكوادر سلامة المرضى. وإذا كان دورك يمسّ مؤشرات الجودة أو الجاهزية للاعتماد فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في الجودة.",
    ),
  }),
  "healthcare-hr-management-diploma": (ar) => ({
    knowledgeCenter: healthcareHrKnowledgeCenter(ar),
    knowledgeGroups: healthcareHrKnowledgeGroups(ar),
    knowledgeTitle: ar
      ? "مركز معرفة الموارد البشرية الصحية"
      : "Healthcare HR Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن دبلومة إدارة الموارد البشرية الصحية — محتواها، ولمن هي، والفرص المهنية التي تفتحها، وشهادة IMETS، ولماذا تهمّ الموارد البشرية في القطاع الصحي."
      : "Everything you need to know about the Healthcare HR Management Diploma — what it covers, who it's for, the careers it opens, your IMETS certificate, and why HR matters in healthcare.",
    knowledgeCta: ar
      ? "جاهز لبناء فرق صحية أقوى؟"
      : "Ready to Build Stronger Healthcare Teams?",
    salesFaq: diplomaSalesFaq(
      ar,
      "This program is ideal for HR staff in hospitals and clinics, administrators and clinical team leaders who manage people, and anyone moving into healthcare HR. If your role involves recruiting, developing, or leading healthcare teams, it is built for you, and fresh graduates aiming for a healthcare HR career are welcome too.",
      "البرنامج مثالي لكوادر الموارد البشرية في المستشفيات والعيادات، والإداريين وقادة الفرق الإكلينيكية الذين يديرون الأفراد، وكل من ينتقل إلى الموارد البشرية الصحية. وإذا كان دورك يشمل استقطاب الفرق الصحية أو تطويرها أو قيادتها فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في الموارد البشرية الصحية.",
    ),
  }),
  "healthcare-supply-chain-diploma": (ar) => ({
    knowledgeCenter: healthcareSupplyChainKnowledgeCenter(ar),
    knowledgeGroups: healthcareSupplyChainKnowledgeGroups(ar),
    knowledgeTitle: ar
      ? "مركز معرفة سلسلة الإمداد الصحية"
      : "Healthcare Supply Chain Knowledge Center",
    knowledgeIntro: ar
      ? "كل ما تحتاج معرفته عن دبلومة سلسلة الإمداد الصحية — محتواها، ولمن هي، والفرص المهنية التي تفتحها، وشهادة IMETS، ولماذا تهمّ سلسلة الإمداد في القطاع الصحي."
      : "Everything you need to know about the Healthcare Supply Chain Diploma — what it covers, who it's for, the careers it opens, your IMETS certificate, and why supply chain matters in healthcare.",
    knowledgeCta: ar
      ? "جاهز لإتقان سلسلة الإمداد الصحية؟"
      : "Ready to Master the Healthcare Supply Chain?",
    salesFaq: diplomaSalesFaq(
      ar,
      "This program is ideal for procurement, stores, and logistics staff in hospitals and clinics, administrators responsible for resources, and anyone moving into healthcare supply chain. If your role touches procurement, inventory, or logistics in healthcare, it is built for you, and fresh graduates aiming for a supply-chain career are welcome too.",
      "البرنامج مثالي لكوادر المشتريات والمخازن واللوجستيات في المستشفيات والعيادات، والإداريين المسؤولين عن الموارد، وكل من ينتقل إلى سلسلة الإمداد الصحية. وإذا كان دورك يمسّ المشتريات أو المخزون أو اللوجستيات في القطاع الصحي فالبرنامج مصمّم لك، ونرحّب أيضًا بحديثي التخرج الذين يستهدفون مسارًا في سلسلة الإمداد.",
    ),
  }),
};