/** Pieces several courses reuse: the locale check and the shared "why choose" cards. */

export const isAr = (locale: string) => locale === "ar";

/** Six cards: Why Choose + Benefits + Why Study — no duplicate "what is" essay. */
export function whyThisDiplomaCards(
  locale: string,
): { title: string; body: string }[] {
  const ar = isAr(locale);
  return [
    {
      title: ar
        ? "دبلومة معترف بها دوليًا"
        : "Internationally Recognized Diploma",
      body: ar
        ? "منهج مبني على أطر وممارسات المستشفيات العالمية — شهادة موثّقة يقدّرها أصحاب العمل."
        : "Curriculum built on global hospital frameworks — a verifiable credential employers recognize.",
    },
    {
      title: ar ? "تتعلّم من قادة رعاية صحية" : "Learn from Healthcare Leaders",
      body: ar
        ? "مدربون مارسوا الإدارة فعليًا داخل المستشفيات ويشرحون ما ينجح على أرض الواقع."
        : "Instructors who have managed real hospital operations and teach what actually works on the floor.",
    },
    {
      title: ar
        ? "مهارات تشغيل وتمويل وجودة"
        : "Operations, Finance & Quality Skills",
      body: ar
        ? "تخطيط تشغيلي، موازنات، مؤشرات أداء، وتحسين جودة — أدوات تستخدمها فورًا في عملك."
        : "Operations planning, budgets, KPIs, and quality improvement — tools you can apply at work immediately.",
    },
    {
      title: ar ? "حالات مستشفيات حقيقية" : "Real Hospital Case Studies",
      body: ar
        ? "تطبّق ما تتعلّمه على سيناريوهات تشغيلية واقعية، لا على نظريات عامة."
        : "Practice on real operational scenarios — not generic business theory.",
    },
    {
      title: ar ? "ادرس وأنت تعمل" : "Study While You Work",
      body: ar
        ? "جلسات مباشرة أونلاين مع تسجيلات — تناسب الورديات والدوام الكامل."
        : "Live online sessions plus recordings — built for full-time roles and shift work.",
    },
    {
      title: ar ? "مسار نحو أدوار إدارية" : "A Path Toward Management Roles",
      body: ar
        ? "تهيّئك للترقية والتنسيق والإشراف وإدارة الأقسام داخل المنشآت الصحية."
        : "Prepares you for promotion into coordinator, supervisor, and department management roles.",
    },
  ];
}

/** The five reasons professionals pick IMETS — shared fallback for non-flagship. */
export function whyChooseReasons(locale: string): { title: string; body: string }[] {
  return whyThisDiplomaCards(locale).slice(0, 5);
}
