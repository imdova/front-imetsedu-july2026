import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { CheckoutResult, type CheckoutOutcome } from "@/features/recorded-courses/components/checkout-result";

export const metadata: Metadata = { robots: { index: false, follow: false } };

const OUTCOMES: CheckoutOutcome[] = ["success", "pending", "failed"];

export default async function RecordedCheckoutResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; result: string }>;
  searchParams: Promise<{ order?: string }>;
}) {
  const [{ locale, result }, { order }] = await Promise.all([params, searchParams]);
  setRequestLocale(locale);
  if (!OUTCOMES.includes(result as CheckoutOutcome)) notFound();
  return <CheckoutResult outcome={result as CheckoutOutcome} orderId={typeof order === "string" ? order : ""} />;
}
