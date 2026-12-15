import { ChevronDown } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { cn } from "@/lib/utils";

export interface FaqItem {
  q: string;
  a: string;
}

/** schema.org FAQPage for a list of plain-text Q&As. */
export function faqPageLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Accordion of questions and answers, no client JS (native <details>).
 *
 * The visible list and the FAQPage structured data are generated from the same
 * `items`, so they cannot drift apart. Google requires the markup to match what
 * is on the page; pass `structuredData={false}` when the page already emits its
 * own FAQPage (a page must not declare two).
 */
export function FaqList({
  items,
  structuredData = true,
  className,
}: {
  items: FaqItem[];
  structuredData?: boolean;
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <div data-slot="faq-list" className={cn("space-y-3", className)}>
      {structuredData ? <JsonLd data={faqPageLd(items)} /> : null}
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-xl border border-blue-100 bg-white px-5 py-4 shadow-sm"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-semibold text-brand-navy outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            {f.q}
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
