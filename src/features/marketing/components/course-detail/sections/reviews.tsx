import { Star } from "lucide-react";

import { getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { CourseReview } from "@/features/marketing/lib/course-content";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* Reviews — rating + distribution + review wall                       */
/* ------------------------------------------------------------------ */
export function CourseReviews({
  locale,
  rating,
  reviewCount,
  distribution,
  reviews,
}: {
  locale: string;
  rating: number;
  reviewCount: number;
  distribution: { star: number; pct: number }[];
  reviews: CourseReview[];
}) {
  return (
    <section id="reviews" className="scroll-mt-32">
      <h2 className="font-heading text-2xl font-bold tracking-tight">
        {tr(locale, "Success Stories", "قصص نجاح")}
      </h2>

      <div className="mt-4 grid gap-6 rounded-2xl border border-border/70 bg-card p-6 sm:grid-cols-[auto_1fr] sm:gap-8">
        {/* Score */}
        <div className="flex flex-col items-center justify-center text-center sm:border-e sm:border-border/60 sm:pe-8 rtl:sm:border-e-0 rtl:sm:border-s rtl:sm:pe-0 rtl:sm:ps-8">
          <span className="font-heading text-5xl font-bold text-foreground tabular-nums">
            {rating.toFixed(1)}
          </span>
          <span className="mt-1 flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </span>
          <span className="mt-1 text-xs text-muted-foreground">
            {tr(locale, `${reviewCount.toLocaleString()} reviews`, `${reviewCount.toLocaleString()} تقييم`)}
          </span>
        </div>
        {/* Distribution */}
        <div className="space-y-2">
          {distribution.map((d) => (
            <div key={d.star} className="flex items-center gap-3 text-xs">
              <span className="inline-flex w-8 items-center gap-0.5 text-muted-foreground tabular-nums">
                {d.star} <Star className="size-3 fill-amber-400 text-amber-400" />
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <span className="block h-full rounded-full bg-amber-400" style={{ width: `${d.pct}%` }} />
              </span>
              <span className="w-9 text-end text-muted-foreground tabular-nums">{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review wall */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {reviews.map((r) => (
          <figure key={r.name} className="rounded-xl border border-border/70 bg-card p-5">
            <div className="flex items-center gap-3">
              <Avatar className="size-10 border">
                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                  {getInitials(r.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <figcaption className="truncate font-medium text-foreground">{r.name}</figcaption>
                <p className="truncate text-xs text-muted-foreground">
                  {r.role} · {r.country}
                </p>
              </div>
              <span className="ms-auto flex text-amber-400">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </span>
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed text-muted-foreground">“{r.text}”</blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
}
