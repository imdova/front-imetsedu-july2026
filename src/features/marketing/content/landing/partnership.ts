/** Text of /lp/partnership in both languages. */

export type Copy = {
  badge: string;
  h1a: string;
  h1b: string;
  sub: string;
  ctaPartner: string;
  ctaModels: string;
  facts: string[];
  formEyebrow: string;
  whyTitle: string;
  whySub: string;
  why: { title: string; body: string }[];
  modelsTitle: string;
  modelsSub: string;
  models: { title: string; body: string }[];
  audienceTitle: string;
  audience: string[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  ctaBandTitle: string;
  ctaBandSub: string;
  applyTitle: string;
  applySub: string;
  applyBullets: string[];
};

export const EN: Copy = {
  badge: "IMETS Global Partnerships",
  h1a: "Partner with IMETS Medical School —",
  h1b: "grow healthcare talent together.",
  sub: "We work with hospitals, universities, training institutes, ministries and employers across the world to deliver accredited healthcare training, co-branded programs, and workforce development at scale.",
  ctaPartner: "Start a partnership",
  ctaModels: "See partnership models",
  facts: ["Worldwide", "Hospitals & universities", "Accredited training", "Bilingual (AR + EN)"],
  formEyebrow: "Tell us about your organization",
  whyTitle: "Why organizations partner with IMETS",
  whySub: "A proven healthcare-education partner built for scale and quality.",
  why: [
    { title: "Global reach, local delivery", body: "Programs delivered online and on-site across the Gulf, Egypt, Africa and beyond — in Arabic and English." },
    { title: "Quality you can stand behind", body: "Curricula built on international healthcare standards and taught by practicing clinicians and consultants." },
    { title: "Flexible partnership models", body: "From co-branded diplomas to licensing our content — we shape the model around your goals." },
    { title: "Real workforce outcomes", body: "Training tied to career progression, accreditation readiness and measurable skill gains for your people." },
  ],
  modelsTitle: "Ways we can partner",
  modelsSub: "Pick one, or combine several — every partnership is designed around your needs.",
  models: [
    { title: "Accredited training delivery", body: "Bring IMETS diplomas and certification prep to your staff or students, delivered live online or on-site." },
    { title: "Co-branded programs", body: "Design and launch jointly branded programs that carry both institutions' names." },
    { title: "Student placement & internships", body: "Connect your learners to clinical placements, internships and career pathways." },
    { title: "Faculty & instructor exchange", body: "Share expert instructors and guest faculty across institutions." },
    { title: "Corporate & staff upskilling", body: "Upskill an entire department or workforce with tailored cohorts and reporting." },
    { title: "Content licensing & research", body: "License IMETS course content, or collaborate on healthcare-education research." },
  ],
  audienceTitle: "Who we partner with",
  audience: [
    "Hospitals & health systems",
    "Universities & colleges",
    "Training institutes & academies",
    "Ministries & regulators",
    "Clinics & medical groups",
    "Employers & corporates",
  ],
  stepsTitle: "How a partnership starts",
  steps: [
    { title: "Share your goals", body: "Send us a short partnership request with your organization and objectives." },
    { title: "Discovery call", body: "A partnerships advisor explores fit and the right model with you." },
    { title: "Proposal & agreement", body: "We shape a tailored proposal, scope and agreement together." },
    { title: "Launch & scale", body: "We deliver, measure outcomes, and grow the partnership over time." },
  ],
  ctaBandTitle: "Building healthcare talent — together",
  ctaBandSub: "Join the hospitals and institutions already partnering with IMETS Medical School.",
  applyTitle: "Start a partnership",
  applySub: "Send us your details and a partnerships advisor will reach out within two business days to explore how we can work together — no obligation.",
  applyBullets: [
    "A partnership model shaped around your goals",
    "Accredited, bilingual healthcare training",
    "A dedicated partnerships advisor",
  ],
};

export const AR: Copy = {
  badge: "شراكات IMETS العالمية",
  h1a: "اشترك مع مدرسة IMETS الطبية —",
  h1b: "لنطوّر كوادر الرعاية الصحية معًا.",
  sub: "نعمل مع المستشفيات والجامعات ومعاهد التدريب والوزارات وجهات التوظيف حول العالم لتقديم تدريب صحي معتمد، وبرامج مشتركة العلامة، وتطوير للكوادر على نطاق واسع.",
  ctaPartner: "ابدأ شراكة",
  ctaModels: "شاهد نماذج الشراكة",
  facts: ["حول العالم", "مستشفيات وجامعات", "تدريب معتمد", "عربي + إنجليزي"],
  formEyebrow: "أخبرنا عن مؤسستك",
  whyTitle: "لماذا تختار المؤسسات الشراكة مع IMETS",
  whySub: "شريك موثوق في التعليم الصحي، مبني للاتساع والجودة.",
  why: [
    { title: "انتشار عالمي وتقديم محلي", body: "برامج تُقدَّم أونلاين وحضوريًا عبر الخليج ومصر وإفريقيا وغيرها — بالعربية والإنجليزية." },
    { title: "جودة تثق بها", body: "مناهج مبنية على معايير الرعاية الصحية الدولية ويقدّمها إكلينيكيون واستشاريون ممارسون." },
    { title: "نماذج شراكة مرنة", body: "من الدبلومات مشتركة العلامة إلى ترخيص المحتوى — نصمّم النموذج حول أهدافك." },
    { title: "نتائج حقيقية للكوادر", body: "تدريب مرتبط بالتطور المهني والجاهزية للاعتماد ومكاسب مهارية قابلة للقياس." },
  ],
  modelsTitle: "طرق الشراكة معنا",
  modelsSub: "اختر واحدة أو اجمع بينها — كل شراكة مصمّمة حول احتياجك.",
  models: [
    { title: "تقديم تدريب معتمد", body: "قدّم دبلومات IMETS والتحضير للشهادات لكوادرك أو طلابك، مباشرةً أونلاين أو حضوريًا." },
    { title: "برامج مشتركة العلامة", body: "صمّم وأطلق برامج تحمل اسم المؤسستين معًا." },
    { title: "تنسيب الطلاب والتدريب العملي", body: "اربط متعلّميك بالتدريب العملي والتنسيب والمسارات المهنية." },
    { title: "تبادل هيئة التدريس والمدرّبين", body: "تبادل المدرّبين الخبراء وأعضاء هيئة التدريس الزائرين بين المؤسسات." },
    { title: "تأهيل الكوادر والشركات", body: "طوّر قسمًا كاملًا أو قوة عاملة بدفعات مخصّصة وتقارير أداء." },
    { title: "ترخيص المحتوى والبحث", body: "رخّص محتوى دورات IMETS أو تعاون في أبحاث التعليم الصحي." },
  ],
  audienceTitle: "من نشارك",
  audience: [
    "المستشفيات والأنظمة الصحية",
    "الجامعات والكليات",
    "معاهد وأكاديميات التدريب",
    "الوزارات والجهات التنظيمية",
    "العيادات والمجموعات الطبية",
    "جهات التوظيف والشركات",
  ],
  stepsTitle: "كيف تبدأ الشراكة",
  steps: [
    { title: "شاركنا أهدافك", body: "أرسل طلب شراكة موجزًا يتضمّن مؤسستك وأهدافك." },
    { title: "مكالمة تعارف", body: "يستكشف مستشار الشراكات التوافق والنموذج المناسب معك." },
    { title: "مقترح واتفاق", body: "نصوغ معًا مقترحًا ونطاقًا واتفاقًا مخصّصًا." },
    { title: "الإطلاق والتوسّع", body: "نقدّم البرامج ونقيس النتائج وننمّي الشراكة بمرور الوقت." },
  ],
  ctaBandTitle: "نبني كوادر الرعاية الصحية — معًا",
  ctaBandSub: "انضم إلى المستشفيات والمؤسسات التي تشارك بالفعل مدرسة IMETS الطبية.",
  applyTitle: "ابدأ شراكة",
  applySub: "أرسل بياناتك وسيتواصل معك مستشار الشراكات خلال يومَي عمل لاستكشاف كيف نعمل معًا — دون التزام.",
  applyBullets: [
    "نموذج شراكة مصمّم حول أهدافك",
    "تدريب صحي معتمد بالعربية والإنجليزية",
    "مستشار شراكات مخصّص",
  ],
};
