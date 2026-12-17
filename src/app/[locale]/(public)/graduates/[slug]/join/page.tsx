import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";

import { dal } from "@/lib/dal";
import { GraduateJoinForm } from "@/features/public/components/graduate-join-form";
import { montserrat } from "@/features/public/components/graduate-join-fonts";
import { JOIN_LABEL_KEYS, type JoinLabels } from "@/features/public/components/graduate-join-labels";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Join the graduation gallery | IMETS", robots: { index: false } };

/** Public self-submission form: students add their photo + details to a cohort's gallery. */
export default async function GraduateJoinPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const res = await dal.graduates.fetchJoinInfo(slug);
  if (!res.ok) notFound();

  const messages = (await getMessages()) as { GraduateJoin?: Record<string, string> };
  const ns = messages.GraduateJoin ?? {};
  const labels = Object.fromEntries(JOIN_LABEL_KEYS.map((k) => [k, ns[k] ?? k])) as JoinLabels;

  return (
    <div className={`${montserrat.variable} bg-white text-[#0B0A3D]`}>
      <div className="mx-auto max-w-[1200px] px-6 py-[clamp(36px,5vw,64px)]">
        <GraduateJoinForm slug={slug} cohort={res.data} labels={labels} locale={locale} />
      </div>
    </div>
  );
}
