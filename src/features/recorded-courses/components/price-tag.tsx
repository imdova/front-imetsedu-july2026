"use client";

import { useLocale } from "next-intl";

import { cn } from "@/lib/utils";
import { usePrices } from "../hooks/use-prices";
import { money } from "../lib/text";

/** The visitor's own currency only. Priced in the browser, never at build time. */
export function PriceTag({ slug, size = "sm", className }: { slug: string; size?: "sm" | "lg"; className?: string }) {
  const locale = useLocale();
  const prices = usePrices();
  const quote = prices?.items[slug];

  if (prices === undefined) {
    return <span className={cn("block h-6 w-24 animate-pulse rounded bg-muted", size === "lg" && "h-9 w-36", className)} />;
  }
  if (!quote) return null;
  const reduced = quote.amount < quote.price;

  return (
    <span className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span className={cn("font-heading font-bold tabular-nums", size === "lg" ? "text-3xl" : "text-lg")}>
        {money(quote.amount, quote.currency, locale)}
      </span>
      {reduced && (
        <span className="text-sm text-muted-foreground line-through tabular-nums">
          {money(quote.price, quote.currency, locale)}
        </span>
      )}
    </span>
  );
}
