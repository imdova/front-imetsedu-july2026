import { Quote } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Pull quote — large editorial beat between sections                  */
/* ------------------------------------------------------------------ */
export function CoursePullQuote({ locale, quote }: { locale: string; quote: string }) {
  if (!quote.trim()) return null;
  return (
    <section className="scroll-mt-32 py-4 text-center" dir={locale === "ar" ? "rtl" : "ltr"}>
      <Quote className="mx-auto size-10 text-primary/25" aria-hidden />
      <blockquote className="mx-auto mt-4 max-w-3xl font-heading text-2xl font-semibold leading-snug tracking-tight text-foreground text-balance sm:text-3xl sm:leading-snug">
        “{quote}”
      </blockquote>
    </section>
  );
}
