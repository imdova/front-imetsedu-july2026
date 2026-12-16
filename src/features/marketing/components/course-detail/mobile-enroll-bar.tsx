import { Button } from "@/components/ui/button";
import { CourseApplyDialog } from "@/features/marketing/components/course-apply-dialog";
import { CoursePrice } from "@/features/marketing/components/course-price";
import type { CourseDetailProps } from "./types";

/** Sticky price + apply bar on phones and tablets. */
export function CourseMobileEnrollBar({ course, view, locale, t }: CourseDetailProps) {
  const { courseTitle, applyWebhook } = view;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 px-4 py-3 shadow-[0_-4px_20px_rgba(15,23,42,0.12)] backdrop-blur lg:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] leading-tight text-muted-foreground">{courseTitle}</p>
          <CoursePrice
            locale={locale}
            variant="compact"
            egp={{ price: course.priceEGP, sale: course.salePriceEGP }}
            sar={{ price: course.priceSAR ?? 0, sale: course.salePriceSAR ?? 0 }}
            usd={{ price: course.priceUSD ?? 0, sale: course.salePriceUSD ?? 0 }}
          />
        </div>
        <CourseApplyDialog
          courseId={course.id}
          courseTitle={course.titleEn}
          webhookUrl={applyWebhook}
          trigger={
            <Button size="lg" className="h-12 shrink-0 px-7 text-base font-semibold">
              {t("applyNow")}
            </Button>
          }
        />
      </div>
    </div>
  );
}
