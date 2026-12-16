import {
  Award,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  FlaskConical,
  Globe2,
  GraduationCap,
  Lightbulb,
  MonitorPlay,
  ShieldCheck,
  Stethoscope,
  Target,
  TrendingUp,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { cn } from "@/lib/utils";
import { CountUp } from "@/features/marketing/components/count-up";
import { BLUE_GRAD, Card, Heading } from "./parts";

export async function AboutValues() {
  const t = await getTranslations("About");
  const values: { icon: LucideIcon; key: string }[] = [
    { icon: Award, key: "valExcellence" },
    { icon: ShieldCheck, key: "valIntegrity" },
    { icon: Lightbulb, key: "valInnovation" },
    { icon: Target, key: "valImpact" },
    { icon: GraduationCap, key: "valLifelong" },
    { icon: Users, key: "valCommunity" },
  ];
  return (
    <section className="border-y border-blue-100 bg-blue-50/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Heading center title={t("valuesTitle")} subtitle={t("valuesSubtitle")} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <Card key={v.key} icon={v.icon} title={t(`${v.key}Title`)} text={t(`${v.key}Text`)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export async function AboutWhy() {
  const t = await getTranslations("About");
  const why: { icon: LucideIcon; key: string }[] = [
    { icon: Stethoscope, key: "whyExperts" },
    { icon: Globe2, key: "whyStandards" },
    { icon: Briefcase, key: "whyCareer" },
    { icon: MonitorPlay, key: "whyFlexible" },
    { icon: ClipboardCheck, key: "whyPractical" },
    { icon: UsersRound, key: "whyCommunity" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading center title={t("whyTitle")} />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {why.map((w) => (
          <Card key={w.key} icon={w.icon} title={t(`${w.key}Title`)} text={t(`${w.key}Text`)} />
        ))}
      </div>
    </section>
  );
}

export async function AboutNumbers() {
  const t = await getTranslations("About");
  const numbers = [
    { value: "18,000+", key: "numPros" },
    { value: "64+", key: "numPrograms" },
    { value: "38+", key: "numFaculty" },
    { value: "15+", key: "numCountries" },
    { value: "250+", key: "numSessions" },
    { value: "4.9★", key: "numSatisfaction" },
  ];
  return (
    <section className={cn("text-white", BLUE_GRAD)}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          {t("numbersTitle")}
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {numbers.map((n) => (
            <div key={n.key} className="text-center">
              <p className="font-heading text-3xl font-extrabold tabular-nums text-brand-gold sm:text-4xl">
                <CountUp value={n.value} />
              </p>
              <p className="mt-1 text-sm text-white/70">{t(n.key)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function AboutApproach() {
  const t = await getTranslations("About");
  const approach: { icon: LucideIcon; key: string }[] = [
    { icon: BookOpen, key: "appLearn" },
    { icon: FlaskConical, key: "appPractice" },
    { icon: Users, key: "appLead" },
    { icon: TrendingUp, key: "appTransform" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading center title={t("approachTitle")} subtitle={t("approachSubtitle")} />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {approach.map((a, i) => (
          <div
            key={a.key}
            className="relative flex flex-col rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-blue text-white">
                <a.icon className="size-5" />
              </span>
              <span className="font-heading text-2xl font-extrabold text-brand-blue/25">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">{t(`${a.key}Title`)}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t(`${a.key}Text`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
