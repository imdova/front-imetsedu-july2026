"use client";

import * as React from "react";
import { Clock, Flame, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Lang = "ar" | "en";

/** Last moment of the current 50% offer, Cairo time. The banner is not shown after it. */
const OFFER_ENDS_AT = "2027-01-15T23:59:59+02:00";

const toArabicDigits = (s: string) => s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

/** Zero-padded countdown number in the requested language's digits. */
const fmt = (n: number, lang: Lang) => {
  const padded = String(Math.max(0, n)).padStart(2, "0");
  return lang === "ar" ? toArabicDigits(padded) : padded;
};

const COPY = {
  ar: {
    badge: "عرض لفترة محدودة",
    headPre: "خصم ",
    headPercent: "٥٠٪",
    headPost: " على رسوم الكورس",
    desc: "احجز مقعدك قبل انتهاء العدّاد واحصل على الدبلومة كاملة بنصف السعر — العرض ينتهي قريبًا.",
    save: "وفّر ٥٠٪",
    saveLong: "وفّر ٥٠٪ على رسوم الكورس",
    endsOn: "ينتهي العرض يوم",
    units: ["يوم", "ساعة", "دقيقة", "ثانية"],
    cta: "احجز الآن بخصم ٥٠٪",
    footnote: "السعر يشمل المنهج كاملًا وبنك الأسئلة والامتحان المحاكي.",
  },
  en: {
    badge: "Limited-time offer",
    headPre: "Get ",
    headPercent: "50%",
    headPost: " off the course fee",
    desc: "Book your seat before the timer runs out and get the full program at half price — the offer ends soon.",
    save: "Save 50%",
    saveLong: "Save 50% on the course fee",
    endsOn: "Offer ends",
    units: ["Days", "Hours", "Minutes", "Seconds"],
    cta: "Book now — 50% off",
    footnote: "Includes the full curriculum, question bank and mock exam.",
  },
} satisfies Record<Lang, unknown>;

interface DiscountCountdownProps {
  /** UI language for the banner (labels + digits). */
  lang?: Lang;
  /** When the offer ends, as an ISO date with its UTC offset. */
  endsAt?: string;
  /** Original price (struck through), pre-formatted. */
  priceWas?: string;
  /** Discounted price, pre-formatted. */
  priceNow?: string;
  currency?: string;
  /** Show the price row (was/now/save). Set false to advertise the offer without prices. */
  showPrice?: boolean;
  ctaHref?: string;
  /** Classes of the outer band; it disappears together with the banner. */
  className?: string;
}

/**
 * Limited-time discount banner counting down to one fixed date, the same for
 * every visitor. Once the date has passed it renders nothing.
 */
export function DiscountCountdown({
  lang = "ar",
  endsAt = OFFER_ENDS_AT,
  priceWas = "٩٬٠٠٠",
  priceNow = "٤٬٥٠٠",
  currency = "جنيه",
  showPrice = true,
  ctaHref = "#apply",
  className,
}: DiscountCountdownProps) {
  const t = COPY[lang];
  const isRtl = lang === "ar";
  const Chevron = isRtl ? ChevronLeft : ChevronRight;
  const end = Date.parse(endsAt);
  const endDate = new Intl.DateTimeFormat(isRtl ? "ar-EG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Cairo",
  }).format(end);
  // null on the server and the first client render, so both produce the same
  // markup; the real remaining time is computed in the effect.
  const [remaining, setRemaining] = React.useState<number | null>(null);

  React.useEffect(() => {
    const tick = () => setRemaining(Math.max(0, end - Date.now()));

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [end]);

  if (remaining === 0) return null;

  const left =
    remaining === null
      ? null
      : [
          Math.floor(remaining / 86_400_000),
          Math.floor((remaining % 86_400_000) / 3_600_000),
          Math.floor((remaining % 3_600_000) / 60_000),
          Math.floor((remaining % 60_000) / 1000),
        ];

  return (
    <div className={className}>
    <section dir={isRtl ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_120%_90%_at_50%_-10%,#1e6ef0_0%,#0b3fa8_42%,#051a4a_100%)] p-6 text-white shadow-xl ring-1 ring-white/10 sm:p-10">
        {/* ambient gold glow */}
        <div className="pointer-events-none absolute -left-16 -top-20 size-56 rounded-full bg-[#f4c430]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 size-56 rounded-full bg-[#1e6ef0]/20 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* offer copy + price */}
          <div className={cn("space-y-4 text-center", isRtl ? "lg:text-right" : "lg:text-left")}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f4c430] px-3 py-1 text-xs font-bold text-[#051a4a] shadow">
              <Flame className="size-3.5" /> {t.badge}
            </span>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {t.headPre}<span className="text-[#f4c430]">{t.headPercent}</span>{t.headPost}
            </h2>
            <p className="mx-auto max-w-md text-white/80 lg:mx-0">
              {t.desc}
            </p>
            {showPrice ? (
              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <span className="text-lg text-white/50 line-through">{priceWas} {currency}</span>
                <span className="text-3xl font-extrabold text-[#f4c430]">{priceNow} {currency}</span>
                <span className="rounded-lg bg-[#f4c430]/15 px-2 py-1 text-sm font-bold text-[#f4c430]">{t.save}</span>
              </div>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#f4c430]/15 px-3 py-1.5 text-base font-bold text-[#f4c430]">
                {t.saveLong}
              </span>
            )}
          </div>

          {/* countdown + CTA */}
          <div className="space-y-4">
            <p className="flex items-center justify-center gap-2 text-sm font-semibold text-white/80">
              <Clock className="size-4" /> {t.endsOn} {endDate}
            </p>
            <div className="mx-auto grid max-w-sm grid-cols-4 gap-2 sm:gap-3" dir="ltr">
              {t.units.map((label, i) => (
                <div
                  key={label}
                  className="rounded-2xl bg-white/10 px-0.5 py-3 text-center ring-1 ring-white/15 backdrop-blur sm:px-2"
                >
                  <span className="block font-mono text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {left ? fmt(left[i], lang) : "--"}
                  </span>
                  <span className="mt-1 block text-xs text-white/60">{label}</span>
                </div>
              ))}
            </div>
            <a
              href={ctaHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f4c430] px-6 py-3.5 text-base font-bold text-[#051a4a] shadow-lg transition hover:bg-[#e0b020]"
            >
              {t.cta} <Chevron className="size-5" />
            </a>
            <p className="text-center text-xs text-white/55">{t.footnote}</p>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
