import { ArrowRight, CalendarClock, Rocket, Target } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BLUE_GRAD } from "./parts";

export async function AboutHero() {
  const t = await getTranslations("About");

  return (
    <section className={cn("relative overflow-hidden text-white", BLUE_GRAD)}>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">{t("heroLabel")}</p>
        <h1 className="mt-3 text-balance font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
          {t("heroSubtitle")}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
            className="gap-1.5 border-white/40 bg-white/5 text-white hover:bg-white/15"
          >
            <Link href="/instructors">{t("ctaFaculty")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export async function AboutStory() {
  const t = await getTranslations("About");

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h2 className="text-balance font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
        {t("storyTitle")}
      </h2>
      <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-600">
        <p>{t("storyP1")}</p>
        <p className="font-semibold text-brand-navy">{t("storyP2")}</p>
        <p>
          <span className="font-semibold text-brand-navy">{t("storyMissionLead")} </span>
          {t("storyMission")}
        </p>
        <p>{t("storyP3")}</p>
      </div>
    </section>
  );
}

export async function AboutMissionVision() {
  const t = await getTranslations("About");

  return (
    <section className="border-y border-blue-100 bg-blue-50/50">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        {[
          { label: t("missionLabel"), text: t("mission"), icon: Target },
          { label: t("visionLabel"), text: t("vision"), icon: Rocket },
        ].map((b) => (
          <div key={b.label} className="rounded-2xl border border-blue-100 bg-white p-8 shadow-sm">
            <span className="grid size-12 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue">
              <b.icon className="size-6" />
            </span>
            <h2 className="mt-4 font-heading text-xl font-bold text-brand-navy">{b.label}</h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function AboutJourney() {
  const t = await getTranslations("About");
  const timeline = [
    { year: "2018", key: "tl2018" },
    { year: "2020", key: "tl2020" },
    { year: "2022", key: "tl2022" },
    { year: "2024", key: "tl2024" },
    { year: "2026", key: "tl2026" },
    { year: "2030", key: "tl2030" },
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
          {t("journeyTitle")}
        </h2>
        <p className="mt-3 text-muted-foreground">{t("journeySubtitle")}</p>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {timeline.map((m) => (
          <li key={m.year} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-brand-blue">
              <CalendarClock className="size-4" />
              <span className="font-heading text-xl font-extrabold tabular-nums">{m.year}</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-600">{t(m.key)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
