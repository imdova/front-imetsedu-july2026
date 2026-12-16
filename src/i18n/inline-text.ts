/** For copy written inline in a component: `const tr = inlineText(locale); tr("Home", "الرئيسية")`. */
export const inlineText = (locale: string) => (en: string, ar: string) => (locale === "ar" ? ar : en);
