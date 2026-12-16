import Image from "next/image";
import { CheckCircle2, Flame, PlayCircle, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CourseApplyDialog } from "@/features/marketing/components/course-apply-dialog";
import { CoursePrice } from "@/features/marketing/components/course-price";
import { YouTubePlayer } from "@/features/marketing/components/youtube-player";
import type { CourseDetailProps } from "./types";

/** Preview, price, apply and facts: inline on phones, sticky rail on large screens. */
export function CourseEnrollCard({ course, view, locale, t }: CourseDetailProps) {
  const {
    previewVideoId,
    imageAlt,
    startsOn,
    tr,
    hasRealReviews,
    rating,
    reviews,
    passRate,
    passRateBasis,
    applyWebhook,
    brochureHref,
    meta,
    includes,
  } = view;
  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-[0_12px_48px_rgba(15,23,42,0.14)] ring-1 ring-border/60">
      {previewVideoId ? (
        <YouTubePlayer videoId={previewVideoId} autoPlay={false} priority />
      ) : (
        <div className="relative aspect-video bg-muted">
          {/* LCP element on mobile (the enroll card renders inline near the top
              there, and in the sticky rail on lg+). Eager + high fetch priority
              opts out of the default lazy-load (the `priority` prop is
              deprecated in Next 16); `sizes` must describe BOTH layouts or the
              browser picks a 360px source for a full-width phone card. */}
          <Image
            src={course.thumbnailUrl}
            // Admin-authored alt text wins; the title is only a fallback (it
            // duplicates the H1, which is poor alt text but better than none).
            alt={imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 360px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 grid place-items-center bg-black/20">
            <PlayCircle className="size-14 text-white/90" />
          </span>
        </div>
      )}
      <div className="space-y-4 p-5">
        {/* Urgency — only from a REAL cohort date. Was `today + 14 days`, i.e. a
            deadline that reset every day and never actually arrived. */}
        {(startsOn || course.seatsLeft) && (
          <div className="flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 ring-1 ring-rose-100 dark:bg-rose-950/30 dark:text-rose-300 dark:ring-rose-900/40">
            <Flame className="size-4 shrink-0" />
            <span>
              {/* Both facts come from the course record. `seatsLeft` was set on
                  the model and mapped into CourseRow but never rendered — the
                  earlier "18 seats left" was a literal, so this stays silent
                  unless a real number is set. */}
              {startsOn ? tr(`Next cohort starts ${startsOn}`, `الدفعة القادمة تبدأ ${startsOn}`) : ""}
              {startsOn && course.seatsLeft ? " · " : ""}
              {course.seatsLeft ? tr(`${course.seatsLeft} seats left`, `${course.seatsLeft} مقعد متبقٍ`) : ""}
            </span>
          </div>
        )}

        {/* Social proof — every claim here comes from the course record. The
            stars/rating line only appears with consented reviews behind it, the
            pass rate only when one is stored WITH its basis, and the student
            count only when it is set. Nothing is asserted by default. */}
        {(hasRealReviews || course.students > 0 || passRate) && (
          <div className="space-y-2.5 rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
            {hasRealReviews && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn("size-4", i < Math.round(rating) ? "fill-current" : "opacity-30")}
                    />
                  ))}
                </span>
                <span className="font-heading text-base font-bold text-foreground tabular-nums">
                  {rating.toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {tr(
                    `Based on ${reviews.toLocaleString()} ${reviews === 1 ? "review" : "reviews"}`,
                    `بناءً على ${reviews.toLocaleString()} تقييم`,
                  )}
                </span>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {course.students > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-xs font-semibold text-brand-blue ring-1 ring-blue-100 dark:ring-blue-900/40">
                  👨‍⚕️ {course.students.toLocaleString()} {tr("Healthcare Professionals", "متخصص رعاية صحية")}
                </span>
              )}
              {passRate && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100 dark:text-emerald-300 dark:ring-emerald-900/40"
                  title={passRateBasis || undefined}
                >
                  🎓{" "}
                  {tr(`${passRate.value}% First-Attempt Pass Rate`, `${passRate.value}٪ نجاح من أول محاولة`)}
                  {passRate.verifiedOn && (
                    <span className="font-normal opacity-80">
                      · {tr(`verified ${passRate.verifiedOn}`, `مُحقّق ${passRate.verifiedOn}`)}
                    </span>
                  )}
                </span>
              )}
            </div>
            {passRate && passRateBasis && (
              <p className="text-[11px] leading-relaxed text-muted-foreground">{passRateBasis}</p>
            )}
          </div>
        )}

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {tr("Program Investment", "الاستثمار في البرنامج")}
        </p>
        {/* Currency follows the visitor's country (EG→EGP, SA→SAR, else→USD),
            resolved client-side; EGP is the SSR default. */}
        <CoursePrice
          locale={locale}
          variant="hero"
          egp={{ price: course.priceEGP, sale: course.salePriceEGP }}
          sar={{ price: course.priceSAR ?? 0, sale: course.salePriceSAR ?? 0 }}
          usd={{ price: course.priceUSD ?? 0, sale: course.salePriceUSD ?? 0 }}
        />
        <CourseApplyDialog
          courseId={course.id}
          courseTitle={course.titleEn}
          webhookUrl={applyWebhook}
          trigger={
            <Button size="lg" className="w-full">
              {t("applyNow")}
            </Button>
          }
        />
        <Button
          asChild
          variant="outline"
          className="w-full gap-2 border-primary/30 text-primary hover:bg-primary/5"
        >
          <a
            href={brochureHref || "#overview"}
            {...(brochureHref ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {tr("Download Brochure", "تحميل البروشور")}
          </a>
        </Button>

        <ul className="space-y-2 pt-1 text-sm">
          {meta.map((m) => (
            <li key={m.label} className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <m.icon className="size-4" />
                {m.label}
              </span>
              <span className="font-medium">{m.value}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-border/60 pt-4">
          <p className="text-sm font-semibold">{tr("Included", "المتضمَّن")}</p>
          <ul className="mt-2.5 space-y-2 text-sm text-foreground/80">
            {includes.map((label) => (
              <li key={label} className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
