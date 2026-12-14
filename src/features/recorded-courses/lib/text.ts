/** Small bilingual helpers for the recorded-course pages. */

export const tr = (locale: string, en: string, ar: string) => (locale === "ar" ? ar : en);

/** `field(course, "title", locale)` → titleAr in Arabic when written, else titleEn. */
export function field<B extends string>(
  source: Partial<Record<`${B}En` | `${B}Ar`, string>>,
  base: B,
  locale: string,
): string {
  const ar = source[`${base}Ar` as const];
  return (locale === "ar" && ar) || source[`${base}En` as const] || ar || "";
}

export function lines(source: { [k: string]: unknown }, base: string, locale: string): string[] {
  const en = (source[`${base}En`] as string[] | undefined) ?? [];
  const ar = (source[`${base}Ar`] as string[] | undefined) ?? [];
  return (locale === "ar" && ar.length ? ar : en).filter(Boolean);
}

export function duration(seconds: number, locale: string): string {
  if (!seconds) return "";
  const minutes = Math.max(1, Math.round(seconds / 60));
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} ${tr(locale, "min", "دقيقة")}`;
  return `${h} ${tr(locale, "h", "ساعة")}${m ? ` ${m} ${tr(locale, "min", "دقيقة")}` : ""}`;
}

export function money(amount: number, currency: string, locale: string): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Admissions WhatsApp, used by every "ask us" button on these pages. */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_ADMISSIONS_WHATSAPP || "201142293143";

export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const coursePath = (slug: string) => `/recorded-courses/${slug}`;
export const learnPath = (slug: string, lessonId?: string) =>
  `/recorded-courses/learn/${slug}${lessonId ? `/${lessonId}` : ""}`;
