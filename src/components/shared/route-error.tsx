"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { AlertTriangle, RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

/** Props Next gives an `error.tsx` boundary. */
export interface RouteErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

const COPY = {
  en: {
    title: "Something went wrong",
    body: "This page could not be shown. Try again, or go back and start from there.",
    retry: "Try again",
    home: "Go to the home page",
    code: "Error code",
  },
  ar: {
    title: "حدث خطأ",
    body: "تعذّر عرض هذه الصفحة. حاول مرة أخرى، أو ارجع وابدأ من هناك.",
    retry: "حاول مرة أخرى",
    home: "العودة للرئيسية",
    code: "رمز الخطأ",
  },
};

/**
 * What every `error.tsx` shows. The error message is never printed: it can carry
 * internals. `digest` matches the entry in the server log.
 */
export function RouteError({ error, unstable_retry, home = "/" }: RouteErrorProps & { home?: string }) {
  const locale = useLocale();
  const c = locale === "ar" ? COPY.ar : COPY.en;
  const prefix = locale === "ar" ? "/ar" : "";

  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <EmptyState
        role="alert"
        icon={<AlertTriangle />}
        title={c.title}
        description={
          <>
            {c.body}
            {error.digest && (
              <span className="mt-2 block text-xs">
                {c.code}: <span dir="ltr">{error.digest}</span>
              </span>
            )}
          </>
        }
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button className="gap-1.5" onClick={() => unstable_retry()}>
              <RotateCw className="size-4" /> {c.retry}
            </Button>
            {/* A full load on purpose: it also picks up a new release after a deploy. */}
            <Button asChild variant="outline">
              <a href={`${prefix}${home}`}>{c.home}</a>
            </Button>
          </div>
        }
      />
    </div>
  );
}
