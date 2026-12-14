import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import * as recorded from "@/lib/dal/recorded";
import { LearnView } from "@/features/recorded-courses/components/learn-view";
import { field } from "@/features/recorded-courses/lib/text";

type Params = Promise<{ locale: string; slug: string; lessonId?: string[] }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const res = await recorded.getCourse(slug);
  return {
    ...(res.ok ? { title: field(res.data, "title", locale) } : {}),
    // Per-person and locked behind the API: nothing here is for search engines.
    robots: { index: false, follow: false },
  };
}

export default async function RecordedLearnPage({ params }: { params: Params }) {
  const { locale, slug, lessonId } = await params;
  setRequestLocale(locale);
  return <LearnView slug={slug} lessonId={lessonId?.[0]} />;
}
