import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  GraduationCap,
  MapPin,
  Users,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Card, Heading } from "./parts";

export async function AboutLeadership() {
  const t = await getTranslations("About");
  const leadership = ["leadCeo", "leadAcademic", "leadMedical", "leadEducation", "leadSuccess"];
  return (
    <section className="border-y border-blue-100 bg-blue-50/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Heading center title={t("leadershipTitle")} subtitle={t("leadershipSubtitle")} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {leadership.map((key) => (
            <div key={key} className="rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-sm">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-blue/10 text-brand-blue">
                <Users className="size-7" />
              </span>
              <p className="mt-3 font-heading text-sm font-bold text-brand-navy">{t(`${key}Name`)}</p>
              <p className="text-xs font-semibold text-brand-blue">{t(`${key}Role`)}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">{t("leadershipNote")}</p>
      </div>
    </section>
  );
}

export async function AboutPartners() {
  const t = await getTranslations("About");
  const partners: { icon: LucideIcon; key: string }[] = [
    { icon: Building2, key: "partHospitals" },
    { icon: GraduationCap, key: "partUniversities" },
    { icon: BadgeCheck, key: "partOrgs" },
    { icon: Briefcase, key: "partCompanies" },
    { icon: Award, key: "partAccreditation" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading center title={t("partnersTitle")} subtitle={t("partnersSubtitle")} />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {partners.map((p) => (
          <Card key={p.key} icon={p.icon} title={t(`${p.key}Title`)} text={t(`${p.key}Text`)} />
        ))}
      </div>
    </section>
  );
}

export async function AboutCountries() {
  const t = await getTranslations("About");
  const countries = [
    "Egypt",
    "Saudi Arabia",
    "UAE",
    "Qatar",
    "Kuwait",
    "Oman",
    "Jordan",
    "Iraq",
    "Libya",
    "Sudan",
  ];
  return (
    <section className="border-y border-blue-100 bg-blue-50/50">
      <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <Heading center title={t("reachTitle")} subtitle={t("reachSubtitle")} />
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {countries.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-brand-navy shadow-sm"
            >
              <MapPin className="size-4 text-brand-blue" /> {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
