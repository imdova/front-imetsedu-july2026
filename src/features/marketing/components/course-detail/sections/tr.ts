/** Inline bilingual copy used by the course-detail sections. */
export const tr =(locale: string, en: string, ar: string) => (locale === "ar" ? ar : en);
