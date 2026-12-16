"use client";

import * as React from "react";

import { captureAttribution } from "../lib/attribution";

export function AttributionCapture() {
  React.useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}

/** On phones: the job type and an Apply button, once the first button has scrolled away. */
export function MobileApplyBar({
  watch,
  href,
  type,
  note,
  cta,
}: {
  watch: string;
  href: string;
  type: string;
  note: string;
  cta: string;
}) {
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const target = document.getElementById(watch);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShown(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [watch]);

  if (!shown) return null;
  return (
    <>
      {/* Keeps the end of the page clear of the bar. */}
      <div aria-hidden="true" className="h-[84px] min-[920px]:hidden" />
      <div
        data-testid="job-apply-bar"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-[#E1E8F3] bg-white px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(5,26,74,0.08)] min-[920px]:hidden"
      >
        <p className="m-0 flex min-w-0 flex-wrap items-center gap-x-2 text-[15px] font-bold text-[#051A4A]">
          <span dir="ltr" className="rounded-full bg-[#F4C430] px-3 py-0.5 font-(family-name:--font-jobs-en)">
            {type}
          </span>
          <span>
            <bdi>{note}</bdi>
          </span>
        </p>
        <a
          href={href}
          className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-[#1111D4] px-6 text-[16px] font-bold text-white no-underline"
        >
          {cta}
        </a>
      </div>
    </>
  );
}
