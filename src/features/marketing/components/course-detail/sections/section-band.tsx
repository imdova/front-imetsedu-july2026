import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Alternating page bands — white / muted / emphasis for visual rhythm. */
export function CourseSectionBand({
  tone = "white",
  spacing = "md",
  children,
  className,
}: {
  tone?: "white" | "muted" | "emphasis";
  spacing?: "sm" | "md" | "lg" | "xl";
  children: ReactNode;
  className?: string;
}) {
  const toneClass =
    tone === "muted"
      ? "bg-slate-50/90 dark:bg-muted/30"
      : tone === "emphasis"
        ? "bg-primary/[0.045] dark:bg-primary/10"
        : "bg-background";
  const spaceClass =
    spacing === "sm"
      ? "py-10 sm:py-12"
      : spacing === "lg"
        ? "py-16 sm:py-20"
        : spacing === "xl"
          ? "py-20 sm:py-24"
          : "py-12 sm:py-16";
  return (
    <div
      className={cn(
        "-mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-3xl lg:px-8",
        toneClass,
        spaceClass,
        className,
      )}
    >
      {children}
    </div>
  );
}
