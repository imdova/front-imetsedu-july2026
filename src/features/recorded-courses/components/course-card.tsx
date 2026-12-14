import { Clock, PlayCircle } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { SmartImage } from "@/components/shared/smart-image";
import type { RecordedCourseCard as CardData } from "@integration/services/recorded/types";
import { coursePath, duration, field, tr } from "../lib/text";
import { PriceTag } from "./price-tag";

export function RecordedCourseCard({ course, locale }: { course: CardData; locale: string }) {
  const title = field(course, "title", locale);
  return (
    <Link
      href={coursePath(course.slug)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-video bg-muted">
        {course.thumbnailUrl && (
          <SmartImage src={course.thumbnailUrl} alt={title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h2 className="font-heading text-lg font-bold leading-snug group-hover:text-primary">{title}</h2>
        <p className="line-clamp-2 text-sm text-muted-foreground">{field(course, "shortDescription", locale)}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><PlayCircle className="size-3.5" /> {course.lessonCount} {tr(locale, "lessons", "دروس")}</span>
          {course.totalDurationSec > 0 && (
            <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {duration(course.totalDurationSec, locale)}</span>
          )}
          {course.freeLessonCount > 0 && (
            <span className="font-semibold text-emerald-600">{course.freeLessonCount} {tr(locale, "free", "مجانًا")}</span>
          )}
        </div>
        <PriceTag slug={course.slug} className="mt-auto pt-1" />
      </div>
    </Link>
  );
}
