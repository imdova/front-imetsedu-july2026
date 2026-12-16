import {
  ArrowRight,
  Briefcase,
  FlaskConical,
  GraduationCap,
  Handshake,
  Landmark,
  Quote,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BLUE_GRAD, Heading } from "./parts";

export async function AboutCorporate() {
  const t = await getTranslations("About");

  return (
    <section className="mx-auto w-full max-w-[100rem] px-4 py-10 sm:px-6 lg:px-8">
      <div
        className={cn(
          "mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white sm:px-10 sm:py-14 lg:px-14",
          BLUE_GRAD,
        )}
      >
        <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">{t("corporateTitle")}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75">{t("corporateText")}</p>
        <Button
          asChild
          size="lg"
          className="mt-8 gap-1.5 bg-brand-gold text-brand-navy-deep hover:bg-[#e0b020]"
        >
          <Link href="/contact">
            {t("corporateCta")}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export async function AboutFuture() {
  const t = await getTranslations("About");
  const future: { icon: LucideIcon; key: string }[] = [
    { icon: FlaskConical, key: "futResearch" },
    { icon: Landmark, key: "futConferences" },
    { icon: Briefcase, key: "futCareer" },
    { icon: Users, key: "futCommunity" },
    { icon: Sparkles, key: "futDigital" },
    { icon: Handshake, key: "futPartnerships" },
    { icon: GraduationCap, key: "futScholarships" },
    { icon: Trophy, key: "futLeadership" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading center title={t("futureTitle")} subtitle={t("futureSubtitle")} />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {future.map((f) => (
          <div
            key={f.key}
            className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue">
              <f.icon className="size-5" />
            </span>
            <span className="font-heading text-sm font-bold text-brand-navy">{t(f.key)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function AboutFounderLetter() {
  const t = await getTranslations("About");

  return (
    <section className="border-y border-blue-100 bg-blue-50/50">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[220px_1fr] lg:px-8">
        <div className="mx-auto text-center">
          <span className="mx-auto grid size-28 place-items-center rounded-2xl bg-brand-blue/10 text-brand-blue ring-1 ring-brand-blue/15">
            <Users className="size-12" />
          </span>
          <p className="mt-3 font-heading text-sm font-bold text-brand-navy">{t("founderName")}</p>
          <p className="text-xs font-semibold text-brand-blue">{t("founderRole")}</p>
        </div>
        <div>
          <Quote className="size-8 text-brand-blue/25" />
          <h2 className="mt-2 font-heading text-xl font-bold text-brand-navy">{t("founderTitle")}</h2>
          <p className="mt-3 text-lg italic leading-relaxed text-slate-600">“{t("founderQuote")}”</p>
        </div>
      </div>
    </section>
  );
}

export async function AboutImpact() {
  const t = await getTranslations("About");

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <span className="inline-grid size-12 place-items-center rounded-2xl bg-brand-gold/20 text-brand-gold-dark">
        <Sparkles className="size-6" />
      </span>
      <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
        {t("impactTitle")}
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">{t("impactText")}</p>
    </section>
  );
}

export async function AboutFinalCta() {
  const t = await getTranslations("About");

  return (
    <section className="mx-auto w-full max-w-[100rem] px-4 pb-16 pt-2 sm:px-6 lg:px-8">
      <div
        className={cn(
          "mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-14 text-center text-white sm:px-10 sm:py-16 lg:px-14",
          BLUE_GRAD,
        )}
      >
        <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
          {t("finalTitle")}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75">{t("finalText")}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-1.5 bg-brand-gold text-brand-navy-deep hover:bg-[#e0b020]">
            <Link href="/courses">
              {t("ctaPrograms")}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/40 bg-white/5 text-white hover:bg-white/15"
          >
            <Link href="/contact">{t("ctaAdvisor")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
