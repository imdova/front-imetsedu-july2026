import { CheckCircle2, ChevronDown, Circle, ClipboardList, Folder, Lock, PlayCircle, Trophy } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Curriculum } from "@integration/services/recorded/types";
import { duration, field, learnPath, tr } from "../lib/text";

/**
 * The outline, used on the course page and as the player's sidebar. Without
 * `progress` it shows what is free; with it, ticks and what is open.
 */
export function CurriculumList({
  slug,
  curriculum,
  locale,
  activeId,
  progress,
  compact,
}: {
  slug: string;
  curriculum: Curriculum;
  locale: string;
  activeId?: string;
  progress?: { completedLessonIds: string[]; passedQuizIds: string[]; unlockedAll: boolean };
  /** The course page: closed rows inside one card, each with its length. */
  compact?: boolean;
}) {
  const done = new Set(progress?.completedLessonIds ?? []);

  return (
    <div className={compact ? "divide-y divide-border/70" : "space-y-3"}>
      {curriculum.modules.map((module, index) => (
        <details
          key={module._id}
          open={!compact && (index === 0 || module.lessons.some((l) => l._id === activeId) || !!progress)}
          className={cn("group overflow-hidden", !compact && "rounded-xl border border-border/70 bg-card")}
        >
          <summary className={cn(
            "flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-sm font-semibold",
            compact && "list-none [&::-webkit-details-marker]:hidden",
          )}>
            <span className="flex min-w-0 flex-1 items-center gap-3">
              {compact && <Folder className="size-4 shrink-0 text-amber-500" />}
              {field(module, "title", locale)}
            </span>
            <span className="shrink-0 text-xs font-normal text-muted-foreground">
              {module.lessons.length} {tr(locale, "lessons", "دروس")}
              {compact && ` • ${duration(module.lessons.reduce((sum, l) => sum + l.durationSec, 0), locale)}`}
            </span>
            {compact && <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" />}
          </summary>
          <ul className="border-t border-border/70">
            {module.lessons.map((lesson) => {
              const locked = !lesson.isFree && !progress?.unlockedAll;
              const Icon = done.has(lesson._id)
                ? CheckCircle2
                : locked ? Lock : lesson.type === "quiz" ? ClipboardList : progress ? Circle : PlayCircle;
              return (
                <li key={lesson._id}>
                  <Link
                    href={learnPath(slug, lesson._id)}
                    // The learning page is per-person and uncached: nothing to prefetch.
                    prefetch={false}
                    aria-current={lesson._id === activeId ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-muted/60",
                      lesson._id === activeId && "bg-primary/10 font-medium",
                    )}
                  >
                    <Icon className={cn("size-4 shrink-0", done.has(lesson._id) ? "text-emerald-600" : locked ? "text-muted-foreground" : "text-primary")} />
                    <span className="flex-1">{field(lesson, "title", locale)}</span>
                    {lesson.isFree && !progress?.unlockedAll && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                        {tr(locale, "Free", "مجاني")}
                      </span>
                    )}
                    {lesson.durationSec > 0 && (
                      <span className="shrink-0 text-xs text-muted-foreground">{duration(lesson.durationSec, locale)}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </details>
      ))}

      {curriculum.finalExam && (
        <Link
          href={learnPath(slug, "final-exam")}
          prefetch={false}
          aria-current={activeId === "final-exam" ? "page" : undefined}
          className={cn(
            "flex items-center gap-3 px-4 py-3 text-sm font-semibold hover:bg-muted/60",
            !compact && "rounded-xl border border-border/70 bg-card",
            activeId === "final-exam" && "bg-primary/10",
          )}
        >
          {progress?.passedQuizIds.includes(curriculum.finalExam._id)
            ? <CheckCircle2 className="size-4 text-emerald-600" />
            : progress?.unlockedAll ? <Trophy className="size-4 text-primary" /> : <Lock className="size-4 text-muted-foreground" />}
          <span>{field(curriculum.finalExam, "title", locale)}</span>
        </Link>
      )}
    </div>
  );
}
