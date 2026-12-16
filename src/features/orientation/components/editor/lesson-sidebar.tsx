"use client";

import {
  ArrowDown,
  ArrowUp,
  ClipboardList,
  FileText,
  Film,
  Plus,
  Trash2,
  Undo2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type ModuleId } from "@/features/orientation/lib/course-map";
import { type OrientationLesson } from "@/features/orientation/lib/sales-orientation";
import { newLesson } from "@/features/orientation/components/editor/new-lesson";

/** The lessons in journey order, with move, remove, add and restore. */
export function LessonSidebar({
  lessons,
  ordered,
  lesson,
  ar,
  moduleTitle,
  setActiveId,
  moveLesson,
  removeLesson,
  insertLesson,
  removedBuiltIns,
  restoreBuiltIn,
}: {
  lessons: OrientationLesson[];
  ordered: OrientationLesson[];
  lesson: OrientationLesson | undefined;
  ar: boolean;
  moduleTitle: (id: ModuleId) => string;
  setActiveId: (id: string) => void;
  moveLesson: (i: number, dir: -1 | 1) => void;
  removeLesson: (target: OrientationLesson) => Promise<void>;
  insertLesson: (created: OrientationLesson) => void;
  removedBuiltIns: OrientationLesson[];
  restoreBuiltIn: (id: string) => void;
}) {
  return (
  <nav className="rounded-2xl border border-border/70 bg-card p-2 lg:sticky lg:top-36">
    <p className="px-2 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
      Lessons ({lessons.length})
    </p>
    <ol className="space-y-0.5">
      {ordered.map((l, i) => {
        const active = l.id === lesson?.id;
        const showModule = i === 0 || ordered[i - 1].moduleId !== l.moduleId;
        return (
          <li key={l.id} className="group">
            {showModule && (
              <p className="px-2 pb-0.5 pt-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground/80">
                Module {moduleTitle(l.moduleId)}
              </p>
            )}
            <div className={cn("flex items-center gap-1 rounded-lg pe-1 transition-colors", active ? "bg-primary/10" : "hover:bg-muted")}>
              <button
                type="button"
                onClick={() => setActiveId(l.id)}
                className={cn("flex min-w-0 flex-1 items-center gap-2 px-2 py-2 text-start text-sm", active && "font-medium text-primary")}
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-md text-[10px] font-bold",
                    active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  {i + 1}
                </span>
                <span dir="auto" className="min-w-0 flex-1 truncate">
                  {ar ? l.titleAr : l.titleEn}
                </span>
                {l.kind === "custom" && <FileText className="size-3 shrink-0 text-muted-foreground" aria-label="Custom lesson" />}
                {l.kind === "task" && <ClipboardList className="size-3 shrink-0 text-muted-foreground" aria-label="Task" />}
                {l.videos.length > 0 && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] text-muted-foreground">
                    <Film className="size-3" />
                    {l.videos.length}
                  </span>
                )}
              </button>
              <span className={cn("flex shrink-0 items-center", !active && "opacity-0 focus-within:opacity-100 group-hover:opacity-100")}>
                <Button type="button" size="icon" variant="ghost" className="size-6" disabled={i === 0} onClick={() => moveLesson(i, -1)} title="Move up">
                  <ArrowUp className="size-3" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-6"
                  disabled={i === lessons.length - 1}
                  onClick={() => moveLesson(i, 1)}
                  title="Move down"
                >
                  <ArrowDown className="size-3" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-6 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  disabled={lessons.length <= 1}
                  onClick={() => removeLesson(l)}
                  title="Remove lesson"
                >
                  <Trash2 className="size-3" />
                </Button>
              </span>
            </div>
          </li>
        );
      })}
    </ol>

    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="outline" size="sm" className="mt-2 w-full gap-1.5">
          <Plus className="size-3.5" /> Add lesson
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuItem onClick={() => insertLesson(newLesson("custom", lesson?.moduleId ?? "m1"))} className="gap-2">
          <FileText className="size-4" />
          <span>
            <span className="block text-sm">New lesson</span>
            <span className="block text-[11px] text-muted-foreground">Your own text + YouTube videos</span>
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => insertLesson(newLesson("task", lesson?.moduleId ?? "m5", "competitors"))} className="gap-2">
          <ClipboardList className="size-4" />
          <span>
            <span className="block text-sm">Task: competitor analysis</span>
            <span className="block text-[11px] text-muted-foreground">CPHQ, CIC, Quality &amp; IC diplomas — ready fields</span>
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => insertLesson(newLesson("task", lesson?.moduleId ?? "m5", "blank"))} className="gap-2">
          <ClipboardList className="size-4" />
          <span>
            <span className="block text-sm">New task</span>
            <span className="block text-[11px] text-muted-foreground">Your own form, filled per programme</span>
          </span>
        </DropdownMenuItem>
        {removedBuiltIns.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-[11px] text-muted-foreground">Restore a removed lesson</DropdownMenuLabel>
            {removedBuiltIns.map((d) => (
              <DropdownMenuItem key={d.id} onClick={() => restoreBuiltIn(d.id)} className="gap-2">
                <Undo2 className="size-4" />
                <span className="truncate">{d.titleEn}</span>
              </DropdownMenuItem>
            ))}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  </nav>
  );
}
