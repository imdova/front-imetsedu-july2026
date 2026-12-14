"use client";

import * as React from "react";
import {
  Check, ChevronDown, ChevronsDownUp, ChevronsUpDown, CircleCheck, CircleHelp, Clock, FileQuestion, Folder, FolderPlus,
  GripVertical, Layers, Loader2, MoreVertical, Pencil, PlayCircle, Plus, Trash2,
} from "lucide-react";

import * as recorded from "@/lib/dal/recorded";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SortableList } from "@/components/shared/sortable/sortable-list";
import { useResetOnChange } from "@/hooks/use-reset-on-change";
import { duration } from "../lib/text";
import { LessonPanel } from "./lesson-panel";
import { NativeSelect, useAction } from "./shared";
import { CARD, count, SectionCard, StatTile } from "./ui";

type ModuleRow = recorded.AdminModule & { id: string };
const toRows = (modules: recorded.AdminModule[]): ModuleRow[] => modules.map((m) => ({ ...m, id: m._id }));

export function missing(lesson: recorded.AdminLesson): string | null {
  if (lesson.type === "quiz") return lesson.quizId ? null : "no quiz";
  if (lesson.isFree) return lesson.freeVideoFile ? null : "no video";
  return lesson.vdocipherVideoId ? null : "no video";
}

const seconds = (lessons: recorded.AdminLesson[]) => lessons.reduce((sum, l) => sum + (l.type === "video" ? l.durationSec : 0), 0);

function ModuleRename({ module, onDone }: { module: recorded.AdminModule; onDone: () => void }) {
  const { busy, run } = useAction();
  const [titleEn, setTitleEn] = React.useState(module.titleEn);
  const [titleAr, setTitleAr] = React.useState(module.titleAr ?? "");
  return (
    <form
      className="flex flex-1 flex-wrap items-center gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await run(() => recorded.adminUpdateModule(module._id, { titleEn: titleEn.trim(), titleAr: titleAr.trim() }), "Module renamed")) onDone();
      }}
      onKeyDown={(e) => { if (e.key === "Escape") onDone(); }}
    >
      <Input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} required autoFocus aria-label="Module title (English)" className="min-w-40 flex-1 bg-background" />
      <Input value={titleAr} onChange={(e) => setTitleAr(e.target.value)} dir="rtl" placeholder="العنوان بالعربية" aria-label="Module title (Arabic)" className="min-w-40 flex-1 bg-background" />
      <Button type="submit" size="icon" disabled={busy} aria-label="Save the module title">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
      </Button>
    </form>
  );
}

export function ContentBuilder({
  course, selected, onSelect, dirty, onDirty: setDirty,
}: {
  course: recorded.AdminCourse;
  /** The lesson open in the side panel. */
  selected: string | null;
  onSelect: (lessonId: string | null) => void;
  /** The open lesson has unsaved edits. */
  dirty: boolean;
  onDirty: (dirty: boolean) => void;
}) {
  const { busy, run } = useAction();
  const [modules, setModules] = React.useState<ModuleRow[]>(() => toRows(course.modules));
  const [closed, setClosed] = React.useState<string[]>([]);
  const [renaming, setRenaming] = React.useState<string | null>(null);
  const [waiting, setWaiting] = React.useState<{ lesson: string | null } | null>(null);
  const [doomed, setDoomed] = React.useState<{ kind: "module" | "lesson"; id: string; title: string } | null>(null);
  const panel = React.useRef<HTMLDivElement>(null);

  // Server data wins whenever it changes; a drag shows at once in the meantime.
  useResetOnChange([course], () => setModules(toRows(course.modules)));

  const all = course.modules.flatMap((m) => m.lessons);
  const lesson = all.find((l) => l._id === selected);
  const videos = all.filter((l) => l.type === "video");

  // On a narrow screen the panel is below the list.
  React.useEffect(() => {
    if (selected && window.innerWidth < 1024) panel.current?.scrollIntoView({ block: "start" });
  }, [selected]);

  /** Opens another lesson (or closes), asking first if the open one has unsaved edits. */
  const open = (id: string | null) => {
    if (dirty && id !== selected) return setWaiting({ lesson: id });
    onSelect(id);
  };

  const persist = (next: ModuleRow[]) => {
    setModules(next);
    void run(() => recorded.adminReorder(course._id, next.map((m) => ({ id: m._id, lessonIds: m.lessons.map((l) => l._id) }))));
  };

  async function addLesson(moduleId: string, type: "video" | "quiz") {
    const created = await run(
      () => recorded.adminCreateLesson(moduleId, {
        titleEn: type === "quiz" ? "New quiz" : "New lesson",
        type,
        // On a public course nothing becomes free until its video is uploaded.
        ...(course.status === "published" ? { isFree: false } : {}),
      }),
      "Lesson added",
    );
    const id = (created as { _id?: string } | null)?._id;
    if (id) open(id);
  }

  async function addModule() {
    const created = await run(() => recorded.adminCreateModule(course._id, { titleEn: "New module" }), "Module added");
    const id = (created as { _id?: string } | null)?._id;
    if (id) setRenaming(id);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-3 font-heading text-lg font-bold">
          <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Layers className="size-5" /></span>
          Edit Curriculum
        </h2>
        <p className={cn("inline-flex items-center gap-1.5 text-sm", dirty ? "text-amber-600" : "text-muted-foreground")}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <CircleCheck className="size-4" />}
          {busy ? "Saving…" : dirty ? "Unsaved lesson changes" : "All changes saved"}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile icon={Folder} value={course.modules.length} label="Modules" />
        <StatTile icon={PlayCircle} value={videos.length} label="Lessons" />
        <StatTile icon={FileQuestion} value={all.length - videos.length} label="Quizzes" />
        <StatTile icon={Clock} value={duration(seconds(all), "en") || "0 min"} label="Duration" />
      </div>

      <div className={cn("grid items-start gap-4", lesson && "lg:grid-cols-[minmax(0,1fr)_380px]")}>
        <div className="min-w-0 space-y-4">
          <SectionCard
            icon={FileQuestion}
            title="Modules and lessons"
            description="Organize your course into modules and lessons. Drag to reorder."
            actions={
              <div className="flex gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setClosed([])}><ChevronsUpDown className="size-4" /> Expand all</Button>
                <Button type="button" variant="outline" size="sm" onClick={() => setClosed(course.modules.map((m) => m._id))}><ChevronsDownUp className="size-4" /> Collapse all</Button>
              </div>
            }
          />

          <SortableList
            items={modules}
            onReorder={persist}
            className="space-y-3"
            renderItem={(module, handle) => {
              const isOpen = !closed.includes(module._id);
              const index = modules.findIndex((m) => m._id === module._id);
              const length = duration(seconds(module.lessons), "en");
              return (
                <section className={cn(CARD, "overflow-hidden")}>
                  <div className="flex items-center gap-2 bg-muted/40 px-3 py-2.5">
                    <button type="button" {...handle.attributes} {...handle.listeners} className="cursor-grab text-muted-foreground" aria-label="Drag module">
                      <GripVertical className="size-4" />
                    </button>
                    <Folder className="size-5 shrink-0 text-primary" />
                    {renaming === module._id ? (
                      <ModuleRename module={module} onDone={() => setRenaming(null)} />
                    ) : (
                      <>
                        <h3 className="min-w-0 flex-1 truncate font-heading font-bold">Module {index + 1}: {module.titleEn}</h3>
                        <Button type="button" variant="ghost" size="icon" aria-label={`Rename ${module.titleEn}`} onClick={() => setRenaming(module._id)}>
                          <Pencil className="size-4" />
                        </Button>
                      </>
                    )}
                    <span className="hidden whitespace-nowrap text-xs text-muted-foreground sm:inline">
                      {count(module.lessons.length, "lesson")}{length && ` · ${length}`}
                    </span>
                    <Button
                      type="button" variant="ghost" size="icon" aria-expanded={isOpen} aria-label={isOpen ? "Collapse module" : "Expand module"}
                      onClick={() => setClosed((c) => (isOpen ? [...c, module._id] : c.filter((id) => id !== module._id)))}
                    >
                      <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button type="button" variant="ghost" size="icon" aria-label={`More for ${module.titleEn}`}><MoreVertical className="size-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem onSelect={() => setRenaming(module._id)}><Pencil className="size-4" /> Rename</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onSelect={() => setDoomed({ kind: "module", id: module._id, title: module.titleEn })}>
                          <Trash2 className="size-4" /> Delete module
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {isOpen && (
                    <>
                      <SortableList
                        items={module.lessons.map((l) => ({ ...l, id: l._id }))}
                        onReorder={(lessons) => persist(modules.map((m) => (m._id === module._id ? { ...m, lessons } : m)))}
                        className="divide-y divide-border/60"
                        renderItem={(l, h) => (
                          <div className={cn("flex items-center gap-2.5 px-3 py-2.5", selected === l._id && "bg-primary/5")}>
                            <button type="button" {...h.attributes} {...h.listeners} className="cursor-grab text-muted-foreground" aria-label="Drag lesson">
                              <GripVertical className="size-4" />
                            </button>
                            {l.type === "quiz" ? <CircleHelp className="size-4 shrink-0 text-amber-500" /> : <PlayCircle className="size-4 shrink-0 text-primary" />}
                            <button type="button" className="min-w-0 flex-1 truncate text-start text-sm font-medium hover:text-primary" onClick={() => open(l._id)}>
                              {l.titleEn}
                            </button>
                            {l.isFree && <Badge variant="secondary">free</Badge>}
                            {missing(l) && <Badge variant="destructive">{missing(l)}</Badge>}
                            {l.type === "video" && l.durationSec > 0 && (
                              <span className="hidden text-xs tabular-nums text-muted-foreground sm:inline">{duration(l.durationSec, "en")}</span>
                            )}
                          </div>
                        )}
                      />
                      <div className="flex flex-wrap gap-2 border-t border-border/60 p-3">
                        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => void addLesson(module._id, "video")}>
                          <PlayCircle className="size-4 text-primary" /> Lesson
                        </Button>
                        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => void addLesson(module._id, "quiz")}>
                          <CircleHelp className="size-4 text-amber-500" /> Quiz
                        </Button>
                      </div>
                    </>
                  )}
                </section>
              );
            }}
          />

          <div className="flex justify-center">
            <Button type="button" size="lg" disabled={busy} onClick={() => void addModule()}>
              <FolderPlus className="size-4" /> Add module
            </Button>
          </div>

          <SectionCard icon={Plus} title="Final exam" description="Optional. It must be passed before a certificate is issued.">
            <NativeSelect
              aria-label="Quiz used as the final exam"
              value={course.finalExamQuizId ?? ""}
              disabled={busy}
              onChange={(e) => void run(() => recorded.adminUpdateCourse(course._id, { finalExamQuizId: e.target.value || null }), "Final exam updated")}
            >
              <option value="">No final exam</option>
              {course.quizzes.map((q) => <option key={q._id} value={q._id}>{q.titleEn}</option>)}
            </NativeSelect>
          </SectionCard>
        </div>

        {lesson && (
          <div ref={panel} className="scroll-mt-20 lg:sticky lg:top-20 lg:max-h-[calc(100svh-6rem)] lg:overflow-y-auto">
            <LessonPanel
              key={lesson._id}
              course={course}
              lesson={lesson}
              onDirty={setDirty}
              onClose={() => open(null)}
              onSaved={() => { setDirty(false); onSelect(null); }}
              onDelete={() => setDoomed({ kind: "lesson", id: lesson._id, title: lesson.titleEn })}
            />
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={!!waiting}
        onClose={() => setWaiting(null)}
        title="Leave without saving?"
        description="The changes in the open lesson are not saved yet."
        confirmText="Discard changes"
        onConfirm={() => {
          if (waiting) {
            setDirty(false);
            onSelect(waiting.lesson);
          }
          setWaiting(null);
        }}
      />
      <ConfirmModal
        isOpen={!!doomed}
        onClose={() => setDoomed(null)}
        title={`Delete this ${doomed?.kind}?`}
        description={`"${doomed?.title}"${doomed?.kind === "module" ? " and every lesson in it" : ""}, including uploaded files and students' progress on it. This cannot be undone.`}
        confirmText="Delete"
        loading={busy}
        onConfirm={async () => {
          if (doomed) {
            await run(() => (doomed.kind === "module" ? recorded.adminDeleteModule(doomed.id) : recorded.adminDeleteLesson(doomed.id)), "Deleted");
            const gone = doomed.kind === "lesson" ? doomed.id === selected : course.modules.find((m) => m._id === doomed.id)?.lessons.some((l) => l._id === selected);
            if (gone) { setDirty(false); onSelect(null); }
          }
          setDoomed(null);
        }}
      />
    </div>
  );
}
