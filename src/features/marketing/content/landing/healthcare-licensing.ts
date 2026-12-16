/** Text of /lp/healthcare-licensing in both languages. */

export type Copy = {
  badge: string; h1a: string; h1b: string; sub: string; ctaApply: string; ctaLearn: string;
  facts: string[]; formEyebrow: string; authLabel: string; auth: string[];
  stats: { value: string; label: string }[];
  outcomesTitle: string; outcomesSub: string; outcomes: { title: string; body: string }[];
  curriculumTitle: string; modules: string[];
  audienceTitle: string; audience: string[]; finishTitle: string; finishBody: string;
  stepsTitle: string; steps: { title: string; body: string }[];
  instructor: { eyebrow: string; name: string; role: string; bio: string; points: string[] };
  whyTitle: string; why: { title: string; body: string }[];
  pricingTitle: string; pricingSub: string; plans: { name: string; price: string; tagline: string; features: string[]; cta: string; highlight: boolean }[];
  testimonialsTitle: string; testimonials: { quote: string; name: string; role: string }[];
  faqTitle: string; faqs: { q: string; a: string }[];
  applyTitle: string; applySub: string; applyBullets: string[]; sticky: string;
};

export const EN: Copy = {
  badge: "For nurses, doctors, pharmacists & allied health",
  h1a: "Get licensed to work in the Gulf —", h1b: "and land the job.",
  sub: "One program takes you from exam prep to a signed offer: SCFHS / DHA / DOH / MOH / QCHP preparation, DataFlow and portal help, a recruiter-ready CV, and direct introductions to hiring hospitals.",
  ctaApply: "Apply now — free", ctaLearn: "See what you'll learn",
  facts: ["100% online", "8–12 weeks", "Pass guarantee", "1:1 mentor"],
  formEyebrow: "Free profile review & licensing roadmap",
  authLabel: "Exam preparation accepted by",
  auth: ["SCFHS", "DHA", "DOH / HAAD", "MOH", "QCHP", "Prometric"],
  stats: [
    { value: "12,000+", label: "Professionals trained" }, { value: "92%", label: "First-attempt pass rate" },
    { value: "30+", label: "Hiring hospital partners" }, { value: "4.9/5", label: "Average learner rating" },
  ],
  outcomesTitle: "Everything you need to make the move",
  outcomesSub: "From the first practice question to your first day on the ward.",
  outcomes: [
    { title: "Pass your licensing exam", body: "Targeted prep for SCFHS, DHA, DOH, MOH & QCHP — built around the real Prometric blueprint." },
    { title: "Clear DataFlow & registration", body: "Step-by-step help with DataFlow verification, Mumaris+ and Sheryan portal applications." },
    { title: "Be exam-ready fast", body: "Question banks, timed mock exams and weekly mentor sessions get you confident in weeks." },
    { title: "Land the job", body: "A Gulf-ready CV, interview coaching and direct introductions to our hiring hospital partners." },
  ],
  curriculumTitle: "What's inside the program",
  modules: [
    "Exam blueprint & study plan tailored to your profession and target authority",
    "1,500+ practice questions with detailed rationales + full-length timed mock exams",
    "DataFlow primary-source verification — documents, timelines and common rejections",
    "Mumaris+ (SCFHS), Sheryan (DHA) and DOH portal walkthroughs, step by step",
    "Gulf-ready CV rebuild + LinkedIn optimization for healthcare recruiters",
    "Interview preparation: clinical scenarios, OSCE tips and English fluency drills",
    "Job placement support: curated openings and warm introductions to partner hospitals",
  ],
  audienceTitle: "Who it's for",
  audience: ["Nurses", "Doctors & physicians", "Pharmacists", "Dentists", "Lab technologists", "Radiographers", "Physiotherapists", "Allied health"],
  finishTitle: "You'll finish with",
  finishBody: "A passed (or exam-ready) license, a verified DataFlow file, a recruiter-ready CV — and a shortlist of hospitals that want to interview you.",
  stepsTitle: "4 steps to start your journey",
  steps: [
    { title: "Apply free", body: "Tell us your profession and target country." },
    { title: "Get your roadmap", body: "An advisor builds your personalized licensing plan." },
    { title: "Study & pass", body: "Question banks, mocks and mentor sessions until you're ready." },
    { title: "Get hired", body: "We polish your CV and introduce you to hiring hospitals." },
  ],
  instructor: {
    eyebrow: "Learn from a real expert", name: "Dr. Mohamed Ahmed",
    role: "Consultant & licensing mentor · 15+ years",
    bio: "Mohamed has guided thousands of nurses, pharmacists and physicians through the SCFHS, DHA and QCHP exams — and into jobs across the Gulf. Every lesson reflects what the real exams test today.",
    points: ["Passed and now coaches all 5 Gulf authority exams", "Mentored 12,000+ healthcare professionals", "Direct line to 30+ hiring hospitals"],
  },
  whyTitle: "Why healthcare professionals choose IMETS",
  why: [
    { title: "Built for the Gulf", body: "Content maintained by clinicians who passed these exams and now hire in KSA, UAE & Qatar." },
    { title: "Learn around your shifts", body: "100% online, self-paced lessons plus live evening clinics for working professionals." },
    { title: "Pass guarantee", body: "Didn't pass on your first attempt? Keep your access free until you do." },
    { title: "1:1 mentor support", body: "A dedicated advisor guides you from application to job offer — on WhatsApp." },
  ],
  pricingTitle: "Choose the plan that fits you",
  pricingSub: "Start free — upgrade when you're ready to get licensed.",
  plans: [
    { name: "Free plan", price: "Free", tagline: "Test the waters", cta: "Start free", highlight: false,
      features: ["Free profile & exam-readiness check", "Sample question bank", "Licensing roadmap PDF"] },
    { name: "Full program", price: "Get a quote", tagline: "Everything to get licensed & hired", cta: "Apply now", highlight: true,
      features: ["1,500+ questions + timed mock exams", "DataFlow & portal guidance", "CV rebuild + interview coaching", "Job placement introductions", "Pass guarantee"] },
  ],
  testimonialsTitle: "Professionals already working in the Gulf",
  testimonials: [
    { quote: "I passed my SCFHS exam on the first try and had two hospital interviews within a month. The mock exams were almost identical to the real thing.", name: "Mariam A.", role: "Staff Nurse · now in Riyadh" },
    { quote: "DataFlow was the part I dreaded most. My advisor walked me through every document — approved with zero rejections.", name: "Dr. Omar K.", role: "GP · now in Dubai" },
    { quote: "The CV rebuild alone was worth it. Recruiters finally started replying. Landed a pharmacist role in Doha.", name: "Hala S.", role: "Pharmacist · now in Qatar" },
  ],
  faqTitle: "Questions, answered",
  faqs: [
    { q: "Which licensing exams does the program cover?", a: "All major Gulf authorities: SCFHS (Saudi Arabia), DHA (Dubai), DOH/HAAD (Abu Dhabi), MOH (UAE) and QCHP (Qatar). Your study plan is tailored to the one you choose." },
    { q: "How long does it take?", a: "Most professionals are exam-ready in 8–12 weeks studying part-time. The program is self-paced." },
    { q: "Do you help with DataFlow and the portals?", a: "Yes — DataFlow primary-source verification and the Mumaris+, Sheryan and DOH portal applications, including the documents that most often cause delays." },
    { q: "Is there really job placement?", a: "We partner with 30+ hospitals across the Gulf. Once you're licensed (or close to it), we share curated openings and make warm introductions." },
    { q: "What does it cost to apply?", a: "Applying is completely free. An advisor reviews your profile, recommends the right track and explains fees — with no obligation." },
  ],
  applyTitle: "Start your Gulf career today",
  applySub: "Apply in 60 seconds. An admissions advisor will review your profile and send a personalized licensing roadmap within 24 hours — free, no obligation.",
  applyBullets: ["Free profile & exam-readiness check", "Personalized SCFHS/DHA/DOH/MOH/QCHP plan", "Clear fees and timeline — no surprises"],
  sticky: "Apply now — free",
};

export const AR: Copy = {
  badge: "للممرضين والأطباء والصيادلة والمهن الصحية",
  h1a: "اجتَز امتحان الترخيص من أول مرة —", h1b: "واعمل في الخليج.",
  sub: "برنامج واحد ينقلك من التحضير للامتحان إلى عقد عمل: تحضير امتحانات SCFHS / DHA / DOH / MOH / QCHP، ومساعدة في DataFlow والبوابات، وسيرة ذاتية جاهزة للتوظيف، وترشيحات مباشرة لمستشفيات توظّف الآن.",
  ctaApply: "قدّم الآن — مجانًا", ctaLearn: "تعرّف على المنهج",
  facts: ["أونلاين 100%", "8–12 أسبوعًا", "ضمان النجاح", "مرشد شخصي"],
  formEyebrow: "مراجعة مجانية لملفك وخريطة طريق للترخيص",
  authLabel: "تحضير معتمد لامتحانات",
  auth: ["SCFHS", "DHA", "DOH / HAAD", "MOH", "QCHP", "Prometric"],
  stats: [
    { value: "+12,000", label: "متخصص تم تدريبه" }, { value: "92%", label: "نجاح من أول محاولة" },
    { value: "+30", label: "مستشفى شريك للتوظيف" }, { value: "4.9/5", label: "تقييم المتدربين" },
  ],
  outcomesTitle: "كل ما تحتاجه لإتمام الانتقال",
  outcomesSub: "من أول سؤال تدريبي حتى أول يوم لك في المستشفى.",
  outcomes: [
    { title: "اجتَز امتحان الترخيص", body: "تحضير مركّز لامتحانات SCFHS وDHA وDOH وMOH وQCHP مبني على مخطط Prometric الفعلي." },
    { title: "أنهِ DataFlow والتسجيل", body: "مساعدة خطوة بخطوة في توثيق DataFlow وتقديمات بوابتَي Mumaris+ وSheryan." },
    { title: "كن جاهزًا للامتحان سريعًا", body: "بنوك أسئلة واختبارات محاكية بوقت محدد وجلسات إرشاد أسبوعية تمنحك الثقة خلال أسابيع." },
    { title: "احصل على الوظيفة", body: "سيرة ذاتية جاهزة للخليج، وتدريب على المقابلات، وترشيحات مباشرة لمستشفياتنا الشريكة." },
  ],
  curriculumTitle: "ماذا يتضمّن البرنامج",
  modules: [
    "مخطط الامتحان وخطة دراسية مخصّصة حسب تخصصك والجهة المستهدفة",
    "+1,500 سؤال تدريبي مع شروح مفصّلة + اختبارات محاكية كاملة بوقت محدد",
    "توثيق DataFlow من المصدر — المستندات والجداول الزمنية وأسباب الرفض الشائعة",
    "شرح بوابات Mumaris+ (SCFHS) وSheryan (DHA) وDOH خطوة بخطوة",
    "إعادة بناء السيرة الذاتية وتحسين LinkedIn لمسؤولي التوظيف الصحي",
    "التحضير للمقابلات: سيناريوهات سريرية ونصائح OSCE وتدريب على الطلاقة بالإنجليزية",
    "دعم التوظيف: وظائف مختارة وترشيحات مباشرة للمستشفيات الشريكة",
  ],
  audienceTitle: "لمن هذا البرنامج",
  audience: ["الممرضون", "الأطباء", "الصيادلة", "أطباء الأسنان", "أخصائيو المختبرات", "أخصائيو الأشعة", "أخصائيو العلاج الطبيعي", "المهن الصحية"],
  finishTitle: "ستنتهي ومعك",
  finishBody: "ترخيص مُجتاز (أو جاهز للامتحان)، وملف DataFlow موثّق، وسيرة ذاتية جاهزة للتوظيف — وقائمة مستشفيات ترغب في مقابلتك.",
  stepsTitle: "4 خطوات لتبدأ رحلتك",
  steps: [
    { title: "قدّم مجانًا", body: "أخبرنا بتخصصك والدولة المستهدفة." },
    { title: "احصل على خريطتك", body: "يضع لك المستشار خطة ترخيص مخصّصة." },
    { title: "ادرس وانجح", body: "بنوك أسئلة واختبارات محاكية وجلسات إرشاد حتى الجاهزية." },
    { title: "احصل على وظيفة", body: "نحسّن سيرتك الذاتية ونرشّحك لمستشفيات توظّف الآن." },
  ],
  instructor: {
    eyebrow: "تعلّم مع خبير حقيقي", name: "د. محمد أحمد",
    role: "استشاري ومرشد ترخيص · خبرة +15 سنة",
    bio: "أرشد محمد آلاف الممرضين والصيادلة والأطباء لاجتياز امتحانات SCFHS وDHA وQCHP — والحصول على وظائف في الخليج. كل درس يعكس ما تختبره الامتحانات فعليًا اليوم.",
    points: ["اجتاز ويُدرّب على امتحانات الجهات الخليجية الخمس", "أرشد +12,000 متخصص صحي", "تواصل مباشر مع +30 مستشفى توظّف"],
  },
  whyTitle: "لماذا يختار المتخصصون الصحيون IMETS",
  why: [
    { title: "مصمَّم للخليج", body: "محتوى يحدّثه أطباء اجتازوا هذه الامتحانات ويوظّفون الآن في السعودية والإمارات وقطر." },
    { title: "تعلّم حول مواعيد عملك", body: "أونلاين 100% بوتيرتك الخاصة مع جلسات مسائية مباشرة للمهنيين العاملين." },
    { title: "ضمان النجاح", body: "لم تنجح من أول محاولة؟ يبقى وصولك مجانيًا حتى تنجح." },
    { title: "دعم مرشد شخصي", body: "مستشار مخصّص يرافقك من التقديم حتى عرض العمل — عبر واتساب." },
  ],
  pricingTitle: "اختر الباقة المناسبة لك",
  pricingSub: "ابدأ مجانًا — وترقَّ عندما تكون جاهزًا للترخيص.",
  plans: [
    { name: "الباقة المجانية", price: "مجانًا", tagline: "جرّب قبل أن تلتزم", cta: "ابدأ مجانًا", highlight: false,
      features: ["مراجعة مجانية لملفك وجاهزيتك للامتحان", "نموذج من بنك الأسئلة", "خريطة طريق الترخيص PDF"] },
    { name: "البرنامج الكامل", price: "اطلب عرض السعر", tagline: "كل ما يلزم للترخيص والتوظيف", cta: "قدّم الآن", highlight: true,
      features: ["+1,500 سؤال + اختبارات محاكية بوقت محدد", "إرشاد DataFlow والبوابات", "إعادة بناء السيرة + تدريب المقابلات", "ترشيحات توظيف", "ضمان النجاح"] },
  ],
  testimonialsTitle: "متخصصون يعملون بالفعل في الخليج",
  testimonials: [
    { quote: "اجتزت امتحان SCFHS من أول محاولة وحصلت على مقابلتين خلال شهر. الاختبارات المحاكية كانت شبه مطابقة للحقيقي.", name: "مريم أ.", role: "ممرضة · الآن في الرياض" },
    { quote: "كان DataFlow أكثر ما أخشاه. أرشدني المستشار في كل مستند — اعتُمد دون أي رفض.", name: "د. عمر ك.", role: "طبيب عام · الآن في دبي" },
    { quote: "إعادة بناء السيرة الذاتية وحدها كانت تستحق. بدأ مسؤولو التوظيف بالرد. حصلت على وظيفة صيدلي في الدوحة.", name: "هالة س.", role: "صيدلانية · الآن في قطر" },
  ],
  faqTitle: "إجابات مريحة لكل ما تسأل",
  faqs: [
    { q: "ما الامتحانات التي يغطّيها البرنامج؟", a: "كل الجهات الخليجية الكبرى: SCFHS (السعودية)، DHA (دبي)، DOH/HAAD (أبوظبي)، MOH (الإمارات)، QCHP (قطر). خطتك مخصّصة للجهة التي تختارها." },
    { q: "كم يستغرق البرنامج؟", a: "معظم المتخصصين يصبحون جاهزين للامتحان خلال 8–12 أسبوعًا بالدراسة الجزئية. البرنامج بوتيرتك الخاصة." },
    { q: "هل تساعدون في DataFlow والبوابات؟", a: "نعم — توثيق DataFlow من المصدر وتقديمات بوابات Mumaris+ وSheryan وDOH، بما في ذلك المستندات التي تسبّب التأخير غالبًا." },
    { q: "هل هناك توظيف فعلي؟", a: "نتعاون مع +30 مستشفى في الخليج. بمجرد ترخيصك (أو اقترابك منه) نشارك وظائف مختارة ونرشّحك مباشرة." },
    { q: "كم تكلفة التقديم؟", a: "التقديم مجاني تمامًا. يراجع المستشار ملفك ويقترح المسار المناسب ويشرح الرسوم — دون أي التزام." },
  ],
  applyTitle: "ابدأ مسيرتك في الخليج اليوم",
  applySub: "قدّم في 60 ثانية. سيراجع مستشار القبول ملفك ويرسل خريطة طريق ترخيص مخصّصة خلال 24 ساعة — مجانًا ودون التزام.",
  applyBullets: ["مراجعة مجانية لملفك وجاهزيتك للامتحان", "خطة مخصّصة SCFHS/DHA/DOH/MOH/QCHP", "رسوم وجدول زمني واضحان — دون مفاجآت"],
  sticky: "قدّم الآن — مجانًا",
};
