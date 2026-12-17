/** Curriculum-roadmap text (outcomes and topic tags) for the Hospital Management Diploma. */

import { isAr } from "./shared.ts";

/**
 * Module-level “by the end you’ll be able to” outcomes for the curriculum accordion.
 * Matched by module title keywords so CMS title wording can vary slightly.
 */
export function resolveModuleOutcomes(
  slug: string,
  moduleTitle: string,
  locale: string,
): string[] {
  if (slug !== "hospital-management-diploma") return [];
  const ar = isAr(locale);
  const t = moduleTitle.toLowerCase();
  const has = (...keys: string[]) =>
    keys.some((k) => t.includes(k.toLowerCase()));

  // Course-specific matches FIRST. Several course names share the words
  // "hospital" / "management" / "healthcare", so the generic branches further
  // down would otherwise swallow them (e.g. "Advanced Hospital & Strategic
  // Management" would resolve as Operations).
  if (has("fundamental", "أساسيات")) {
    return ar
      ? [
          "قراءة هيكل المستشفى وحوكمته وخطوط التبعية",
          "حساب مؤشرات التشغيل الأساسية (الإشغال، متوسط الإقامة، دوران الأسرّة)",
          "الإلمام بالخدمات المساندة والتأهّب للطوارئ",
        ]
      : [
          "Read a hospital's structure, governance and reporting lines",
          "Calculate core operational metrics (occupancy, ALOS, bed turnover)",
          "Map support services and emergency preparedness",
        ];
  }
  if (has("strategic", "strategy", "استراتيج")) {
    return ar
      ? [
          "بناء خطة استراتيجية متوائمة مع الرؤية والرسالة",
          "تحليل البيئة الداخلية والخارجية (SWOT وPESTLE)",
          "متابعة التنفيذ بمؤشرات الأداء وبطاقة الأداء المتوازن",
        ]
      : [
          "Build a strategic plan aligned to vision and mission",
          "Analyze the internal and external environment (SWOT, PESTLE)",
          "Track execution with KPIs and a Balanced Scorecard",
        ];
  }
  if (has("supply chain", "سلسلة الإمداد", "إمداد")) {
    return ar
      ? [
          "تخطيط المشتريات واختيار المورّدين",
          "ضبط المخزون ومستوياته وتواريخ الصلاحية",
          "ضمان تدفّق المستلزمات إلى نقاط الرعاية",
        ]
      : [
          "Plan procurement and supplier selection",
          "Control inventory levels, stock and expiry",
          "Keep supplies flowing to points of care",
        ];
  }

  if (has("quality", "accreditation", "جودة", "اعتماد")) {
    return ar
      ? [
          "تصميم مبادرات تحسين الجودة داخل المنشأة",
          "تطبيق مبادئ سلامة المرضى في العمل اليومي",
          "قياس أداء الرعاية الصحية ومؤشراته",
        ]
      : [
          "Design quality improvement initiatives",
          "Apply patient safety principles",
          "Measure healthcare performance",
        ];
  }
  if (has("hr", "human resource", "موارد بشرية")) {
    return ar
      ? [
          "تخطيط احتياجات الكوادر الصحية",
          "إدارة أداء الفريق بإنصاف ووضوح",
          "بناء بيئة عمل تدعم الاستبقاء",
        ]
      : [
          "Plan staffing needs for healthcare teams",
          "Manage team performance fairly and clearly",
          "Build a retention-friendly work environment",
        ];
  }
  if (has("financ", "budget", "cost", "تمويل", "موازنة", "تكلف")) {
    return ar
      ? [
          "قراءة وتفسير الميزانيات الصحية",
          "ربط التكلفة بجودة الخدمة",
          "المساهمة في قرارات تمويل القسم",
        ]
      : [
          "Read and interpret healthcare budgets",
          "Link cost decisions to service quality",
          "Contribute to department financial decisions",
        ];
  }
  if (
    has("leadership", "management", "قيادة", "إدارة") &&
    !has("hospital", "operations", "مستشف", "تشغيل")
  ) {
    return ar
      ? [
          "قيادة فرق الرعاية الصحية بثقة",
          "اتخاذ قرارات إدارية مبنية على البيانات",
          "بناء ثقافة مساءلة داخل القسم",
        ]
      : [
          "Lead healthcare teams with confidence",
          "Make data-informed management decisions",
          "Build accountability inside your department",
        ];
  }
  if (has("operation", "hospital", "تشغيل", "مستشف")) {
    return ar
      ? [
          "تنظيم تدفقات العمل والموارد في المستشفى",
          "تحسين كفاءة الأقسام والوحدات",
          "ربط التشغيل بمعايير الجودة والسلامة",
        ]
      : [
          "Organize hospital workflows and resources",
          "Improve unit and department efficiency",
          "Connect operations to quality and safety standards",
        ];
  }
  if (has("finance", "budget", "cost", "تمويل", "موازنة", "تكلف")) {
    return ar
      ? [
          "قراءة وتفسير الميزانيات الصحية",
          "ربط التكلفة بجودة الخدمة",
          "المساهمة في قرارات تمويل القسم",
        ]
      : [
          "Read and interpret healthcare budgets",
          "Link cost decisions to service quality",
          "Contribute to department financial decisions",
        ];
  }
  if (has("hr", "human", "staff", "resource", "موارد", "بشري", "موظفين")) {
    return ar
      ? [
          "تخطيط احتياجات الكوادر الصحية",
          "إدارة أداء الفريق بإنصاف ووضوح",
          "بناء بيئة عمل تدعم الاستبقاء",
        ]
      : [
          "Plan staffing needs for healthcare teams",
          "Manage team performance fairly and clearly",
          "Build a retention-friendly work environment",
        ];
  }
  if (has("safety", "patient", "سلامة", "مرضى")) {
    return ar
      ? [
          "تطبيق أطر سلامة المرضى الدولية",
          "تحليل الحوادث والمخاطر بأسلوب منهجي",
          "قيادة تحسينات تقلّل الضرر على المرضى",
        ]
      : [
          "Apply international patient-safety frameworks",
          "Analyze incidents and risks systematically",
          "Lead improvements that reduce patient harm",
        ];
  }
  if (has("strategy", "planning", "استراتيج", "تخطيط")) {
    return ar
      ? [
          "صياغة أهداف تشغيلية مرتبطة باستراتيجية المنشأة",
          "ترجمة الخطط إلى مؤشرات قابلة للمتابعة",
          "المواءمة بين الأقسام على أولويات مشتركة",
        ]
      : [
          "Set operational goals tied to facility strategy",
          "Translate plans into trackable KPIs",
          "Align departments around shared priorities",
        ];
  }

  // Sensible default for unmatched hospital modules
  return ar
    ? [
        "تطبيق مفاهيم الإدارة الصحية في بيئة عملك",
        "تحسين التنسيق بين الفرق والأقسام",
        "المساهمة في أداء تشغيلي أفضل",
      ]
    : [
        "Apply healthcare management concepts on the job",
        "Improve coordination across teams and departments",
        "Contribute to stronger operational performance",
      ];
}

/** Short topic tags shown under each module title on the live curriculum roadmap. */
export function resolveModuleTopics(
  slug: string,
  moduleTitle: string,
  locale: string,
): string[] {
  if (slug !== "hospital-management-diploma") return [];
  const ar = isAr(locale);
  const t = moduleTitle.toLowerCase();
  const has = (...keys: string[]) =>
    keys.some((k) => t.includes(k.toLowerCase()));

  // Course-specific matches FIRST — see the note in resolveModuleOutcomes.
  if (has("fundamental", "أساسيات")) {
    return ar
      ? ["أنظمة صحية", "الهيكل والحوكمة", "التشغيل"]
      : ["Health Systems", "Governance", "Operations"];
  }
  if (has("strategic", "strategy", "استراتيج")) {
    return ar
      ? ["الاستراتيجية", "التحليل", "بطاقة الأداء المتوازن"]
      : ["Strategy", "Analysis", "Balanced Scorecard"];
  }
  if (has("supply chain", "سلسلة الإمداد", "إمداد")) {
    return ar
      ? ["المشتريات", "المخزون", "اللوجستيات"]
      : ["Procurement", "Inventory", "Logistics"];
  }

  if (has("quality", "accreditation", "جودة", "اعتماد")) {
    return ar
      ? ["تحسين الجودة", "سلامة المرضى", "مؤشرات الأداء"]
      : ["Quality Improvement", "Patient Safety", "Performance"];
  }
  if (has("hr", "human resource", "موارد بشرية")) {
    return ar
      ? ["الموارد البشرية", "الكوادر", "الأداء"]
      : ["HR", "Staffing", "Performance"];
  }
  if (has("financ", "budget", "cost", "تمويل", "موازنة", "تكلف")) {
    return ar
      ? ["التمويل", "الميزانية", "التكلفة"]
      : ["Finance", "Budget", "Cost"];
  }
  if (
    has("leadership", "management", "قيادة", "إدارة") &&
    !has("hospital", "operations", "مستشف", "تشغيل")
  ) {
    return ar
      ? ["القيادة", "الفرق", "الثقافة المؤسسية"]
      : ["Leadership", "Teams", "Culture"];
  }
  if (has("operation", "hospital", "تشغيل", "مستشف")) {
    return ar
      ? ["التشغيل", "سير العمل", "الكفاءة"]
      : ["Operations", "Workflow", "Efficiency"];
  }
  if (has("finance", "budget", "cost", "تمويل", "موازنة", "تكلف")) {
    return ar
      ? ["التمويل", "الميزانية", "التكلفة"]
      : ["Finance", "Budget", "Cost"];
  }
  if (has("hr", "human", "staff", "resource", "موارد", "بشري", "موظفين")) {
    return ar
      ? ["الموارد البشرية", "الكوادر", "الأداء"]
      : ["HR", "Staffing", "Performance"];
  }
  if (has("safety", "patient", "سلامة", "مرضى")) {
    return ar
      ? ["سلامة المرضى", "المخاطر", "التحسين"]
      : ["Patient Safety", "Risk", "Improvement"];
  }
  if (has("strategy", "planning", "استراتيج", "تخطيط")) {
    return ar
      ? ["الاستراتيجية", "التخطيط", "مؤشرات"]
      : ["Strategy", "Planning", "KPIs"];
  }

  return ar
    ? ["الإدارة الصحية", "التشغيل", "الجودة"]
    : ["Leadership", "Operations", "Healthcare System"];
}
