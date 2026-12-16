"use client";

import { useLocale } from "next-intl";

import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

const label = (locale: string) => (locale === "ar" ? "جارٍ التحميل" : "Loading");

/** Placeholder for a signed-in page: heading, figures, then a table or panel. */
export function WorkspaceLoading() {
  const locale = useLocale();
  return (
    <div role="status" aria-busy="true" className="mx-auto max-w-[1400px] space-y-6">
      <span className="sr-only">{label(locale)}</span>
      <div className="space-y-2">
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-96 rounded-xl" />
    </div>
  );
}

/** Placeholder for a public page whose content is one short panel (checkout, payment). */
export function PanelLoading() {
  const locale = useLocale();
  return (
    <div className="grid min-h-[60vh] place-items-center px-4">
      <Spinner className="size-8 text-primary" label={label(locale)} />
    </div>
  );
}
