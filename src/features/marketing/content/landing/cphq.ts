/** Text of /lp/cphq in both languages. */

export type Copy = {
  badge: string; h1a: string; h1b: string; sub: string; ctaApply: string; ctaLearn: string;
  facts: string[]; formEyebrow: string; authLabel: string; auth: string[];
  featuresTitle: string; featuresSub: string; features: { title: string; body: string }[];
  stats: { value: string; label: string }[];
  curriculumTitle: string; curriculumNote: string; modules: string[];
  instructor: { eyebrow: string; name: string; role: string; bio: string; points: string[] };
  stepsTitle: string; steps: { title: string; body: string }[];
  pricingTitle: string; pricingSub: string; plans: { name: string; price: string; tagline: string; features: string[]; cta: string; highlight: boolean }[];
  paymentsTitle: string; payments: string[];
  testimonialsTitle: string; testimonials: { quote: string; name: string; role: string }[];
  faqTitle: string; faqs: { q: string; a: string }[];
  applyTitle: string; applySub: string; applyBullets: string[]; sticky: string; popular: string;
};

export const EN: Copy = {
  badge: "Certified Professional in Healthcare Quality",
  h1a: "Pass the CPHQ exam —", h1b: "on your first attempt.",
  sub: "A focused Arabic + English program built on the official CPHQ Exam Content Outline: question banks, full mock exams, weekly live review and 1:1 mentoring — until you pass.",
  ctaApply: "Reserve my seat", ctaLearn: "See the curriculum",
  facts: ["100% online", "10 weeks", "Pass guarantee", "Bilingual (AR + EN)"],
  formEyebrow: "Free assessment & study plan",
  authLabel: "Aligned with",
  auth: ["NAHQ CPHQ", "SCFHS", "DHA", "DOH", "QCHP"],
  featuresTitle: "Everything the diploma gives you",
  featuresSub: "Built end-to-end to get you certified — nothing left to chance.",
  features: [
    { title: "Built on the CPHQ outline", body: "Every lesson maps to the official Exam Content Outline domains." },
    { title: "1,000+ practice questions", body: "Updated question bank with detailed rationales for each answer." },
    { title: "Full timed mock exams", body: "Sit realistic, full-length mocks that mirror the real test." },
    { title: "Weekly live review", body: "Join live sessions to work through the hardest topics with a coach." },
    { title: "Bilingual explanations", body: "Study in Arabic and English — whichever makes the concept click." },
    { title: "1:1 expert mentoring", body: "A dedicated CPHQ-certified mentor guides you to exam day." },
    { title: "Pass guarantee", body: "Didn't pass first time? Keep your access free until you do." },
  ],
  stats: [
    { value: "92%", label: "First-attempt pass rate" }, { value: "3,200+", label: "Professionals certified" },
    { value: "10 wks", label: "To exam-ready" }, { value: "4.9/5", label: "Average rating" },
  ],
  curriculumTitle: "What you'll study",
  curriculumNote: "10 weeks · 8 units built on the CPHQ Exam Content Outline",
  modules: [
    "Organizational leadership in healthcare quality",
    "Health data analytics & measurement",
    "Performance & process improvement",
    "Patient safety & risk management",
    "Quality review, accountability & external reporting",
    "Regulatory, accreditation & standards",
    "Population health & care transitions",
    "Exam strategy + full-length timed mock exams",
  ],
  instructor: {
    eyebrow: "Learn from a real expert", name: "Dr. Mohamed Ahmed",
    role: "Healthcare Quality Consultant · CPHQ · 15+ years",
    bio: "Mohamed has helped thousands of professionals pass the CPHQ and lead quality programs across Egypt and the Gulf. Every lesson reflects what the exam actually tests today.",
    points: ["CPHQ-certified and an active quality consultant", "Coached 3,200+ professionals to certification", "Knows the Exam Content Outline inside out"],
  },
  stepsTitle: "4 steps to get certified",
  steps: [
    { title: "Reserve free", body: "Tell us your background — we confirm CPHQ eligibility." },
    { title: "Get your plan", body: "A mentor builds your 10-week study roadmap." },
    { title: "Study & mock", body: "Question banks, live review and full mock exams." },
    { title: "Pass & certify", body: "Sit the exam with confidence and earn your CPHQ." },
  ],
  pricingTitle: "Choose the plan that fits you",
  pricingSub: "Start free — upgrade when you're ready to certify.",
  plans: [
    { name: "Free plan", price: "Free", tagline: "Try before you commit", cta: "Start free", highlight: false,
      features: ["Free eligibility & readiness check", "Sample question bank", "1 demo live session"] },
    { name: "Full program", price: "EGP 450", tagline: "Everything to pass the CPHQ", cta: "Reserve my seat", highlight: true,
      features: ["1,000+ questions + timed mock exams", "Weekly live review sessions", "1:1 CPHQ mentor", "Bilingual content (AR + EN)", "Pass guarantee"] },
  ],
  paymentsTitle: "Available payment methods",
  payments: ["Visa", "Mastercard", "Meeza", "Fawry", "Vodafone Cash", "InstaPay", "Bank transfer"],
  testimonialsTitle: "From people who actually passed",
  testimonials: [
    { quote: "The mock exams were almost identical to the real CPHQ. I passed on my first attempt.", name: "Mariam A.", role: "Quality Specialist · Riyadh" },
    { quote: "Studying in Arabic and English made the analytics domain finally click. Worth every pound.", name: "Dr. Omar K.", role: "Quality Manager · Cairo" },
    { quote: "My mentor kept me on track for 10 weeks straight. Certified — and promoted soon after.", name: "Hala S.", role: "Patient Safety Officer · Doha" },
  ],
  faqTitle: "Comfortable answers to everything you ask",
  faqs: [
    { q: "Am I eligible for the CPHQ?", a: "CPHQ has no strict prerequisite, but healthcare quality experience helps. We review your background for free and advise you before you book." },
    { q: "Is the program in Arabic or English?", a: "Both. Lessons, question banks and live sessions are delivered bilingually so you can study in whichever language is clearer for you." },
    { q: "Where do I sit the exam?", a: "The CPHQ is delivered by NAHQ via Prometric — online or at a test center. We help you register and schedule." },
    { q: "How long does it take?", a: "Most learners are exam-ready in about 10 weeks studying part-time. The program is self-paced with weekly live support." },
    { q: "What does it cost?", a: "Reviewing your profile and the demo session are free. The full program is EGP 450; an advisor explains everything before you decide." },
  ],
  applyTitle: "Reserve your seat in the next cohort",
  applySub: "Apply in 60 seconds. A mentor will confirm your CPHQ eligibility and send a personalized study plan within 24 hours — free, no obligation.",
  applyBullets: ["Free eligibility & readiness check", "Personalized 10-week study plan", "Clear cost and exam timeline"],
  sticky: "Reserve my seat",
  popular: "Most popular",
};

export const AR: Copy = {
  badge: "أخصائي معتمد في جودة الرعاية الصحية (CPHQ)",
  h1a: "اجتَز امتحان CPHQ —", h1b: "من أول مرة.",
  sub: "برنامج مركّز بالعربية والإنجليزية مبني على محتوى امتحان CPHQ الرسمي: بنوك أسئلة، اختبارات محاكية كاملة، مراجعة مباشرة أسبوعية، وإرشاد فردي — حتى تنجح.",
  ctaApply: "احجز مقعدي", ctaLearn: "شاهد المنهج",
  facts: ["أونلاين 100%", "10 أسابيع", "ضمان النجاح", "بالعربية والإنجليزية"],
  formEyebrow: "تقييم مجاني وخطة دراسية",
  authLabel: "متوافق مع",
  auth: ["NAHQ CPHQ", "SCFHS", "DHA", "DOH", "QCHP"],
  featuresTitle: "كل ما تمنحك إياه الدبلومة",
  featuresSub: "مبنية من البداية للنهاية لتجعلك معتمدًا — دون ترك شيء للصدفة.",
  features: [
    { title: "مبنية على مخطط CPHQ", body: "كل درس مرتبط بمجالات محتوى الامتحان الرسمي (Exam Content Outline)." },
    { title: "+1,000 سؤال تدريبي", body: "بنك أسئلة محدّث مع شرح مفصّل لكل إجابة." },
    { title: "اختبارات محاكية كاملة", body: "اختبارات واقعية بوقت محدد تحاكي الامتحان الحقيقي." },
    { title: "مراجعة مباشرة أسبوعية", body: "جلسات مباشرة لمعالجة أصعب المواضيع مع مدرّب." },
    { title: "شرح بالعربية والإنجليزية", body: "ادرس باللغة التي توضّح لك المفهوم أكثر." },
    { title: "إرشاد فردي مع خبير", body: "مرشد معتمد CPHQ يرافقك حتى يوم الامتحان." },
    { title: "ضمان النجاح", body: "لم تنجح من أول مرة؟ يبقى وصولك مجانيًا حتى تنجح." },
  ],
  stats: [
    { value: "92%", label: "نجاح من أول محاولة" }, { value: "+3,200", label: "متخصص حصل على الاعتماد" },
    { value: "10 أسابيع", label: "حتى الجاهزية للامتحان" }, { value: "4.9/5", label: "متوسط التقييم" },
  ],
  curriculumTitle: "ماذا ستدرس",
  curriculumNote: "10 أسابيع · 8 وحدات مبنية على محتوى امتحان CPHQ",
  modules: [
    "القيادة التنظيمية في جودة الرعاية الصحية",
    "تحليل البيانات الصحية والقياس",
    "تحسين الأداء والعمليات",
    "سلامة المرضى وإدارة المخاطر",
    "مراجعة الجودة والمساءلة والتقارير الخارجية",
    "الاعتماد والمتطلبات التنظيمية والمعايير",
    "صحة السكان وانتقالات الرعاية",
    "استراتيجية الامتحان + اختبارات محاكية كاملة بوقت محدد",
  ],
  instructor: {
    eyebrow: "تعلّم مع خبير حقيقي", name: "د. محمد أحمد",
    role: "استشاري جودة رعاية صحية · CPHQ · خبرة +15 سنة",
    bio: "ساعد محمد آلاف المتخصصين على اجتياز CPHQ وقيادة برامج الجودة في مصر والخليج. كل درس يعكس ما يختبره الامتحان فعليًا اليوم.",
    points: ["معتمد CPHQ واستشاري جودة نشط", "درّب +3,200 متخصص حتى الاعتماد", "يعرف محتوى الامتحان عن ظهر قلب"],
  },
  stepsTitle: "4 خطوات للحصول على الاعتماد",
  steps: [
    { title: "احجز مجانًا", body: "أخبرنا بخلفيتك ونؤكّد أهليتك لامتحان CPHQ." },
    { title: "احصل على خطتك", body: "يضع لك المرشد خطة دراسية مدتها 10 أسابيع." },
    { title: "ادرس وتدرّب", body: "بنوك أسئلة ومراجعة مباشرة واختبارات محاكية كاملة." },
    { title: "انجح واعتمد", body: "ادخل الامتحان بثقة واحصل على شهادة CPHQ." },
  ],
  pricingTitle: "اختر الباقة المناسبة لك",
  pricingSub: "ابدأ مجانًا — وترقَّ عندما تكون جاهزًا للاعتماد.",
  plans: [
    { name: "الباقة المجانية", price: "مجانًا", tagline: "جرّب قبل أن تلتزم", cta: "ابدأ مجانًا", highlight: false,
      features: ["فحص مجاني للأهلية والجاهزية", "نموذج من بنك الأسئلة", "جلسة مباشرة تجريبية واحدة"] },
    { name: "الباقة الأساسية", price: "450 ج.م", tagline: "كل ما يلزم لاجتياز CPHQ", cta: "احجز مقعدي", highlight: true,
      features: ["+1,000 سؤال + اختبارات محاكية بوقت محدد", "جلسات مراجعة مباشرة أسبوعية", "مرشد CPHQ فردي", "محتوى بالعربية والإنجليزية", "ضمان النجاح"] },
  ],
  paymentsTitle: "طرق الدفع المتاحة",
  payments: ["Visa", "Mastercard", "Meeza", "فوري", "فودافون كاش", "InstaPay", "تحويل بنكي"],
  testimonialsTitle: "ممن اجتازوا الامتحان فعلاً",
  testimonials: [
    { quote: "الاختبارات المحاكية كانت شبه مطابقة لامتحان CPHQ الحقيقي. نجحت من أول محاولة.", name: "مريم أ.", role: "أخصائية جودة · الرياض" },
    { quote: "الدراسة بالعربية والإنجليزية جعلت مجال التحليلات يتّضح أخيرًا. يستحق كل قرش.", name: "د. عمر ك.", role: "مدير جودة · القاهرة" },
    { quote: "أبقاني مرشدي على المسار 10 أسابيع كاملة. حصلت على الاعتماد — ثم تمت ترقيتي بعدها.", name: "هالة س.", role: "مسؤولة سلامة المرضى · الدوحة" },
  ],
  faqTitle: "إجابات مريحة لكل ما تسأل",
  faqs: [
    { q: "هل أنا مؤهّل لامتحان CPHQ؟", a: "لا يوجد شرط صارم لـ CPHQ، لكن الخبرة في جودة الرعاية تساعد. نراجع خلفيتك مجانًا وننصحك قبل الحجز." },
    { q: "هل البرنامج بالعربية أم الإنجليزية؟", a: "كلاهما. الدروس وبنوك الأسئلة والجلسات المباشرة تُقدَّم بلغتين لتدرس باللغة الأوضح لك." },
    { q: "أين أؤدّي الامتحان؟", a: "يُقدَّم CPHQ من NAHQ عبر Prometric — أونلاين أو في مركز اختبار. نساعدك في التسجيل وتحديد الموعد." },
    { q: "كم يستغرق البرنامج؟", a: "معظم المتعلّمين يصبحون جاهزين خلال 10 أسابيع بالدراسة الجزئية. البرنامج بوتيرتك مع دعم مباشر أسبوعي." },
    { q: "كم التكلفة؟", a: "مراجعة ملفّك والجلسة التجريبية مجانية. البرنامج الكامل بـ 450 ج.م، ويشرح لك المستشار كل شيء قبل أن تقرّر." },
  ],
  applyTitle: "احجز مقعدك في الدفعة القادمة",
  applySub: "قدّم في 60 ثانية. سيؤكّد المرشد أهليتك لامتحان CPHQ ويرسل خطة دراسية مخصّصة خلال 24 ساعة — مجانًا ودون التزام.",
  applyBullets: ["فحص مجاني للأهلية والجاهزية", "خطة دراسية مخصّصة لـ 10 أسابيع", "تكلفة وجدول امتحان واضحان"],
  sticky: "احجز مقعدي",
  popular: "الأكثر اختيارًا",
};
