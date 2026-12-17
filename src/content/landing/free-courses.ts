/** Text of /lp/free-courses in both languages. */

export type Copy = {
  badge: string; h1a: string; h1b: string; sub: string; ctaApply: string; ctaBrowse: string;
  facts: string[]; formEyebrow: string;
  stats: { value: string; label: string }[];
  coursesTitle: string; coursesSub: string; courses: { title: string; tag: string; desc: string }[];
  howTitle: string; steps: { title: string; body: string }[];
  whyTitle: string; why: { title: string; body: string }[];
  testimonialsTitle: string; testimonials: { quote: string; name: string; role: string }[];
  faqTitle: string; faqs: { q: string; a: string }[];
  applyTitle: string; applySub: string; applyBullets: string[]; sticky: string;
};

export const EN: Copy = {
  badge: "For nurses, doctors, pharmacists & allied health",
  h1a: "Start learning for free —", h1b: "no payment, real certificates.",
  sub: "Get instant access to free healthcare courses: exam foundations, medical English, CV & interview skills and more. Finish a course, earn a certificate, and see where a full program could take you.",
  ctaApply: "Get free access", ctaBrowse: "Browse the courses",
  facts: ["100% free", "Certificate of completion", "Self-paced", "Mentor Q&A"],
  formEyebrow: "Create your free account",
  stats: [
    { value: "12,000+", label: "Learners enrolled" }, { value: "20+", label: "Free courses" },
    { value: "Free", label: "Certificate included" }, { value: "4.9/5", label: "Average rating" },
  ],
  coursesTitle: "Free courses you can start today",
  coursesSub: "Short, practical and built for working healthcare professionals.",
  courses: [
    { title: "Gulf Licensing Exams 101", tag: "2 hrs", desc: "How SCFHS, DHA, DOH, MOH & QCHP work and how to prepare." },
    { title: "Medical English for the Gulf", tag: "3 hrs", desc: "The clinical English you need for exams, interviews and the ward." },
    { title: "Build a Healthcare CV", tag: "1.5 hrs", desc: "A recruiter-ready CV template plus before/after examples." },
    { title: "Ace the Interview", tag: "2 hrs", desc: "Clinical scenarios, common questions and OSCE-style practice." },
    { title: "Infection Control Basics", tag: "1 hr", desc: "Core IPC principles every Gulf hospital expects you to know." },
    { title: "Patient Safety Essentials", tag: "1 hr", desc: "Foundations of safe, quality care — with a completion certificate." },
  ],
  howTitle: "How it works",
  steps: [
    { title: "Create a free account", body: "Sign up in 60 seconds — no card, no commitment." },
    { title: "Learn at your pace", body: "Watch lessons, take quizzes and ask mentors questions." },
    { title: "Earn your certificate", body: "Finish a course and download a shareable certificate." },
  ],
  whyTitle: "Why learners start here",
  why: [
    { title: "Truly free", body: "Full courses with no hidden fees — start and finish at no cost." },
    { title: "Built for the Gulf", body: "Content by clinicians who passed these exams and work in KSA, UAE & Qatar." },
    { title: "Real certificates", body: "Earn a certificate of completion you can add to your CV and LinkedIn." },
    { title: "A clear next step", body: "Ready for more? Roll your progress into a full licensing & placement program." },
  ],
  testimonialsTitle: "Loved by healthcare professionals",
  testimonials: [
    { quote: "I started with the free licensing course just to test it — it was so good I enrolled in the full program a week later.", name: "Mariam A.", role: "Staff Nurse" },
    { quote: "The medical English course alone made my interviews so much easier. And it cost me nothing.", name: "Dr. Omar K.", role: "GP" },
    { quote: "Finally a free CV course that's actually for healthcare. Recruiters started replying.", name: "Hala S.", role: "Pharmacist" },
  ],
  faqTitle: "Questions, answered",
  faqs: [
    { q: "Are the courses really free?", a: "Yes — these courses are completely free to start and finish, including the certificate of completion. No card required." },
    { q: "Do I get a certificate?", a: "Yes. Complete a course and you can download a shareable certificate of completion for your CV and LinkedIn." },
    { q: "Who are the courses for?", a: "Nurses, doctors, pharmacists, dentists and allied health professionals — especially those planning to work in the Gulf." },
    { q: "What happens after the free courses?", a: "If you want full exam prep, DataFlow help and job placement, an advisor can roll your progress into our complete licensing program — entirely your choice." },
  ],
  applyTitle: "Create your free account",
  applySub: "Sign up in 60 seconds and get instant access to the free courses. An advisor can also recommend the best track for your goals — free, no obligation.",
  applyBullets: ["Instant access to 20+ free courses", "Certificate of completion included", "Optional advisor call — no pressure"],
  sticky: "Get free access",
};

export const AR: Copy = {
  badge: "للممرضين والأطباء والصيادلة والمهن الصحية",
  h1a: "ابدأ التعلّم مجانًا —", h1b: "دون دفع، وبشهادات حقيقية.",
  sub: "احصل على وصول فوري لدورات صحية مجانية: أساسيات الامتحانات، الإنجليزية الطبية، مهارات السيرة الذاتية والمقابلات وأكثر. أكمل دورة، واحصل على شهادة، واكتشف إلى أين يمكن أن يأخذك البرنامج الكامل.",
  ctaApply: "احصل على وصول مجاني", ctaBrowse: "تصفّح الدورات",
  facts: ["مجاني 100%", "شهادة إتمام", "بوتيرتك الخاصة", "أسئلة وأجوبة مع مرشد"],
  formEyebrow: "أنشئ حسابك المجاني",
  stats: [
    { value: "+12,000", label: "متعلّم مسجّل" }, { value: "+20", label: "دورة مجانية" },
    { value: "مجانًا", label: "شهادة مضمّنة" }, { value: "4.9/5", label: "متوسط التقييم" },
  ],
  coursesTitle: "دورات مجانية يمكنك بدؤها اليوم",
  coursesSub: "قصيرة وعملية ومصمّمة للمهنيين الصحيين العاملين.",
  courses: [
    { title: "امتحانات الترخيص الخليجية 101", tag: "ساعتان", desc: "كيف تعمل امتحانات SCFHS وDHA وDOH وMOH وQCHP وكيف تستعد لها." },
    { title: "الإنجليزية الطبية للخليج", tag: "3 ساعات", desc: "الإنجليزية السريرية التي تحتاجها للامتحانات والمقابلات والعمل." },
    { title: "بناء سيرة ذاتية صحية", tag: "1.5 ساعة", desc: "قالب سيرة ذاتية جاهز للتوظيف مع أمثلة قبل/بعد." },
    { title: "تألّق في المقابلة", tag: "ساعتان", desc: "سيناريوهات سريرية وأسئلة شائعة وتدريب بأسلوب OSCE." },
    { title: "أساسيات مكافحة العدوى", tag: "ساعة", desc: "مبادئ IPC الأساسية التي تتوقعها كل مستشفيات الخليج." },
    { title: "أساسيات سلامة المرضى", tag: "ساعة", desc: "أسس الرعاية الآمنة عالية الجودة — مع شهادة إتمام." },
  ],
  howTitle: "كيف تعمل",
  steps: [
    { title: "أنشئ حسابًا مجانيًا", body: "سجّل في 60 ثانية — دون بطاقة ودون التزام." },
    { title: "تعلّم بوتيرتك", body: "شاهد الدروس وحلّ الاختبارات واسأل المرشدين." },
    { title: "احصل على شهادتك", body: "أكمل الدورة ونزّل شهادة قابلة للمشاركة." },
  ],
  whyTitle: "لماذا يبدأ المتعلّمون من هنا",
  why: [
    { title: "مجاني فعلاً", body: "دورات كاملة دون رسوم خفية — ابدأ وأكمل دون تكلفة." },
    { title: "مصمَّم للخليج", body: "محتوى من أطباء اجتازوا هذه الامتحانات ويعملون في السعودية والإمارات وقطر." },
    { title: "شهادات حقيقية", body: "احصل على شهادة إتمام تضيفها لسيرتك الذاتية وLinkedIn." },
    { title: "خطوة تالية واضحة", body: "جاهز للمزيد؟ حوّل تقدّمك إلى برنامج ترخيص وتوظيف كامل." },
  ],
  testimonialsTitle: "محبوب من المتخصصين الصحيين",
  testimonials: [
    { quote: "بدأت بالدورة المجانية للترخيص لمجرد التجربة — كانت رائعة فالتحقت بالبرنامج الكامل بعد أسبوع.", name: "مريم أ.", role: "ممرضة" },
    { quote: "دورة الإنجليزية الطبية وحدها سهّلت مقابلاتي كثيرًا. ولم تكلّفني شيئًا.", name: "د. عمر ك.", role: "طبيب عام" },
    { quote: "أخيرًا دورة سيرة ذاتية مجانية مخصّصة للقطاع الصحي. بدأ المسؤولون بالرد.", name: "هالة س.", role: "صيدلانية" },
  ],
  faqTitle: "إجابات لكل ما تسأل",
  faqs: [
    { q: "هل الدورات مجانية فعلاً؟", a: "نعم — هذه الدورات مجانية تمامًا للبدء والإكمال، بما في ذلك شهادة الإتمام. دون بطاقة." },
    { q: "هل أحصل على شهادة؟", a: "نعم. أكمل الدورة وبإمكانك تنزيل شهادة إتمام قابلة للمشاركة لسيرتك الذاتية وLinkedIn." },
    { q: "لمن هذه الدورات؟", a: "للممرضين والأطباء والصيادلة وأطباء الأسنان والمهن الصحية — خاصة من يخطط للعمل في الخليج." },
    { q: "ماذا بعد الدورات المجانية؟", a: "إن أردت التحضير الكامل للامتحان ومساعدة DataFlow والتوظيف، يمكن للمستشار تحويل تقدّمك إلى برنامج الترخيص الكامل — بمحض اختيارك." },
  ],
  applyTitle: "أنشئ حسابك المجاني",
  applySub: "سجّل في 60 ثانية واحصل على وصول فوري للدورات المجانية. يمكن للمستشار أيضًا أن يوصي بأفضل مسار لأهدافك — مجانًا ودون التزام.",
  applyBullets: ["وصول فوري لأكثر من 20 دورة مجانية", "شهادة إتمام مضمّنة", "مكالمة استشارية اختيارية — دون ضغط"],
  sticky: "احصل على وصول مجاني",
};
