import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Page-layout primitives for the public site. They encode the three container
 * widths and the horizontal gutters that were being re-typed on every section
 * (`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8` appears 80+ times).
 */

const CONTAINER_WIDTH = {
  /** Reading column: FAQs, forms, long copy. */
  narrow: "max-w-3xl",
  /** Default content width. */
  default: "max-w-6xl",
  /** Card grids and wide layouts. */
  wide: "max-w-7xl",
} as const;

export type ContainerWidth = keyof typeof CONTAINER_WIDTH;

export function Container({
  width = "default",
  className,
  ...props
}: React.ComponentProps<"div"> & { width?: ContainerWidth }) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", CONTAINER_WIDTH[width], className)}
      {...props}
    />
  );
}

const SECTION_TONE = {
  default: "",
  muted: "bg-muted/40",
  /** Navy marketing panel; text inside defaults to light. */
  brand: "marketing-dark-section",
} as const;

export function Section({
  tone = "default",
  width = "default",
  className,
  containerClassName,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "width"> & {
  tone?: keyof typeof SECTION_TONE;
  width?: ContainerWidth;
  containerClassName?: string;
}) {
  return (
    <section
      data-slot="section"
      className={cn("py-12 sm:py-14 lg:py-16", SECTION_TONE[tone], className)}
      {...props}
    >
      <Container width={width} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

/** Centered section title + optional subtitle. One h2 per section. */
export function SectionHeading({
  title,
  subtitle,
  align = "center",
  onDark = false,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "start";
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div
      data-slot="section-heading"
      className={cn(
        "mb-8 max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-start",
        className,
      )}
    >
      <h2
        className={cn(
          "text-balance font-heading text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2rem]",
          onDark ? "text-white" : "text-brand-navy",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-3 text-pretty leading-relaxed",
            onDark ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
