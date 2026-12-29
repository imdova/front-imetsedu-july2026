import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

const PARTNERS = ["NAHQ", "SCFHS", "DHA", "DOH", "QCHP", "Prometric", "PMI", "JCI"] as const;

export async function PartnersSection() {
  const t = await getTranslations("Marketing");

  return (
    <section className="border-y border-blue-100 bg-gradient-to-b from-blue-50/90 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0b3fa8]">
            {t("partnersLabel")}
          </p>
          <h2 className="mt-3 text-balance font-heading text-2xl font-bold tracking-tight text-[#0a2f7a] sm:text-3xl">
            {t("partnersTitle")}
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">{t("partnersSubtitle")}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {PARTNERS.map((p) => (
            <span
              key={p}
              className="inline-flex items-center rounded-xl border border-blue-100 bg-white px-5 py-3 font-heading text-base font-bold tracking-tight text-[#0a2f7a] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0b3fa8]/40 hover:shadow-md"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function CareerCtaSection() {
  const t = await getTranslations("Marketing");

  return (
    <section className="mx-auto w-full max-w-[100rem] px-4 pb-16 pt-2 sm:px-6 lg:px-8">
      <div className="marketing-dark-section mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] px-6 py-12 text-center sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-14">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t("careerCtaTitle")}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/65">
          {t("careerCtaSubtitle")}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/courses"
            className="group inline-flex min-w-[14rem] items-center justify-center gap-2 rounded-full bg-[#f4c430] px-8 py-3.5 text-sm font-bold text-[#051a4a] shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#e0b020]"
          >
            {t("careerCtaPrimary")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-w-[14rem] items-center justify-center gap-2 rounded-full border-2 border-white/40 bg-white/5 px-8 py-3.5 text-sm font-bold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/15"
          >
            {t("careerCtaSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
