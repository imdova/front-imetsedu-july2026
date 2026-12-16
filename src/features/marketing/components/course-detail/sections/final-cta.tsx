import type { ReactNode } from "react";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* Final CTA — Apple-style: headline, one line, two actions            */
/* ------------------------------------------------------------------ */
export function CourseFinalCta({
  locale,
  heading,
  body,
  children,
}: {
  locale: string;
  /** Course-specific closing line. Falls back to the generic healthcare one.
   *  The default body used to read "prepare for management roles in hospitals"
   *  on every course — hospital-management copy closing an infection-control
   *  page. Pass this per course. */
  heading?: string;
  body?: string;
  /** Apply + Download Brochure (or other secondary). Keep both for choice. */
  children?: ReactNode;
}) {
  return (
    <section className="marketing-gradient-bg overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-2xl shadow-blue-950/30 ring-1 ring-inset ring-white/10 sm:px-12 sm:py-16 lg:py-[4.5rem]">
      <p className="mx-auto max-w-3xl font-heading text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
        {heading ??
          tr(
            locale,
            "Ready to Take the Next Step in Your Healthcare Career?",
            "هل أنت مستعد لاتخاذ خطوتك التالية في مسيرتك الصحية؟",
          )}
      </p>
      <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
        {body ??
          tr(
            locale,
            "Join a cohort of healthcare professionals and build the skills your next role asks for.",
            "انضم إلى دفعة من متخصصي الرعاية الصحية وابنِ المهارات التي يتطلبها دورك القادم.",
          )}
      </p>
      {children && (
        <div className="mx-auto mt-9 flex w-full max-w-lg flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          {children}
        </div>
      )}
    </section>
  );
}
