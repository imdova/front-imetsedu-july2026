import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Users } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import { getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { staticPageMeta } from "@/lib/seo";

/** Faculty directory. Cleared early by the cache tags on its data. */
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Marketing" });
  const meta = await staticPageMeta({
    title: t("instructorsHeroTitle"),
    description: t("instructorsHeroSubtitle"),
    path: "/instructors",
    locale,
  });

  /*
   * Indexable regardless of how many faculty records exist. It used to
   * de-index itself while the roster was empty — a defensible call for a thin
   * page, reversed deliberately so the page can rank for the school's faculty
   * while the profiles are filled in.
   */
  return meta;
}

export default async function InstructorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Marketing");

  const res = await dal.lookups.fetchInstructors();
  const instructors = res.ok ? res.data : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight">
          {t("instructorsHeroTitle")}
        </h1>
        <p className="text-muted-foreground">{t("instructorsHeroSubtitle")}</p>
      </div>

      {instructors.length === 0 && (
        <EmptyState
          icon={<Users />}
          title={t("instructorsEmpty")}
          action={
            <Button asChild variant="outline">
              <Link href="/courses">{t("browseCourses")}</Link>
            </Button>
          }
        />
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/*
          Nothing on this card is derived from the row's position in the list.
          It used to show `4.5 + (i % 5) * 0.1` as a star rating and `6 + i` as
          years of experience — invented numbers about named people, assigned by
          array index, which is the same defect as the site-wide 4.9 rating and
          harder to spot. There are no instructor ratings stored anywhere, so
          there is no rating here; experience shows only when it is on record.
        */}
        {instructors.map((ins) => (
          <Link
            key={ins.id}
            href={`/instructors/${ins.slug || ins.id}`}
            className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <Avatar className="size-16 border">
              {ins.avatarUrl && <AvatarImage src={ins.avatarUrl} alt={ins.label} className="object-cover" />}
              <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                {getInitials(ins.label)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="font-medium">{ins.label}</p>
              {(ins.title || ins.specialty) && (
                <p className="truncate text-sm text-muted-foreground">{ins.title || ins.specialty}</p>
              )}
              {typeof ins.yearsOfExperience === "number" && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {t("yearsExperience", { count: ins.yearsOfExperience })}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
