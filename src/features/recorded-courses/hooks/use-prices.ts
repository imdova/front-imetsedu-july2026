"use client";

import * as React from "react";

import * as recorded from "@/lib/dal/recorded";

/** One request per page view, shared by every price on the page. */
let pending: Promise<recorded.RecordedPrices | null> | null = null;

function load() {
  pending ??= recorded.getPrices().then((r) => {
    if (r.ok) return r.data;
    pending = null;
    return null;
  });
  return pending;
}

/** `undefined` while loading, `null` if the prices could not be read. */
export function usePrices(): recorded.RecordedPrices | null | undefined {
  const [prices, setPrices] = React.useState<recorded.RecordedPrices | null | undefined>(undefined);
  React.useEffect(() => {
    let cancelled = false;
    void load().then((p) => { if (!cancelled) setPrices(p); });
    return () => { cancelled = true; };
  }, []);
  return prices;
}
