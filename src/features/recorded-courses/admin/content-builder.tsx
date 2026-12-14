"use client";

import * as React from "react";
import { ClipboardList, GripVertical, Pencil, PlayCircle, Plus, Trash2 } from "lucide-react";

import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { SortableList } from "@/components/shared/sortable/sortable-list";
import { useResetOnChange } from "@/hooks/use-reset-on-change";
import { LessonDialog } from "./lesson-dialog";
import { Field, NativeSelect, Panel, useAction } from "./shared";

type ModuleRow = recorded.AdminModule & { id: string };
const toRows = (modules: recorded.AdminModule[]): ModuleRow[] => modules.map((m) => ({ ...m, id: m._id }));

function missing(lesson: recorded.AdminLesson): string | null {
  if (lesson.type === "quiz") return lesson.quizId ? null : "no quiz";
  if (lesson.isFree) return lesson.freeVideoFile ? null : "no video";
  return lesson.vdocipherVideoId ? null : "no video ID";
}

function AddForm({ placeholder, onAdd, children }: { placeholder: string; onAdd: (title: string) => Promise<unknown>; children?: React.ReactNode }) {
  const [title, setTitle] = React.useState("");
  return (
    <form
      className="flex flex-wrap gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        if (await onAdd(title.trim())) setTitle("");
      }}
    >
      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={placeholder} className="min-w-40 flex-1" />
      {children}
      <Button type="submit" variant="outline"><Plus className="size-4" /> Add</Button>
    </form>
  );
}

function ModuleTitle({ module }: { module: recorded.AdminModule }) {
  const { run } = useAction();
  const save = (key: "titleEn" | "titleAr", value: string) => {
    if (value.trim() === (module[key] ?? "")) return;
    if (key === "titleEn" && !value.trim()) return;
    void run(() => recorded.adminUpdateModule(module._id, { [key]: value.trim() }), "Module renamed");
  };
  return (
    <div className="grid flex-1 gap-2 sm:grid-cols-2">
      <Input defaultValue={module.titleEn} onBlur={(e) => save("titleEn", e.target.value)} aria-label="Module title (English)" className="font-semibold" />
      <Input defaultValue={module.titleAr} onBlur={(e) => save("titleAr", e.target.value)} aria-label="Module title (Arabic)" dir="rtl" placeholder="العنوان بالعربية" />
    </div>
  );
}

export function ContentBuilder({ course }: { course: recorded.AdminCourse }) {
  const { busy, run } = useAction();
  const [modules, setModules] = React.useState<ModuleRow[]>(() => toRows(course.modules));
  const [editing, setEditing] = React.useState<string | null>(null);
  const [doomed, setDoomed] = React.useState<{ kind: "module" | "lesson"; id: string; title: string } | null>(null);
  const [newType, setNewType] = React.useState<"video" | "quiz">("video");

  // Server data wins whenever it changes; a drag shows at once in the meantime.
  useResetOnChange([course], () => setModules(toRows(course.modules)));

  const persist = (next: ModuleRow[]) => {
    setModules(next);
    void run(() => recorded.adminReorder(course._id, next.map((m) => ({ id: m._id, lessonIds: m.lessons.map((l) => l._id) }))));
  };
  const lesson = course.modules.flatMap((m) => m.lessons).find((l) => l._id === editing);

  return (
    <div className="space-y-4">
      <SortableList
        items={modules}
        onReorder={persist}
        className="space-y-4"
        renderItem={(module, handle) => (
          <Panel>
            <div className="flex items-start gap-2">
              <button type="button" {...handle.attributes} {...handle.listeners} className="mt-2 cursor-grab text-muted-foreground" aria-label="Drag module">
                <GripVertical className="size-4" />
              </button>
              <ModuleTitle key={module._id} module={module} />
              <Button variant="ghost" size="icon" aria-label="Delete module" onClick={() => setDoomed({ kind: "module", id: module._id, title: module.titleEn })}>
                <Trash2 className="size-4 text-destructive" />
              </Button>
            </div>
            <SortableList
              items={module.lessons.map((l) => ({ ...l, id: l._id }))}
              onReorder={(lessons) => persist(modules.map((m) => (m._id === module._id ? { ...m, lessons } : m)))}
              className="space-y-2"
              renderItem={(l, h) => (
                <div className="flex items-center gap-2 rounded-lg border border-border/70 bg-background px-3 py-2">
                  <button type="button" {...h.attributes} {...h.listeners} className="cursor-grab text-muted-foreground" aria-label="Drag lesson">
                    <GripVertical className="size-4" />
                  </button>
                  {l.type === "quiz" ? <ClipboardList className="size-4 text-primary" /> : <PlayCircle className="size-4 text-primary" />}
                  <button type="button" className="flex-1 truncate text-start text-sm hover:underline" onClick={() => setEditing(l._id)}>{l.titleEn}</button>
                  {l.isFree && <Badge variant="secondary">free</Badge>}
                  {missing(l) && <Badge variant="destructive">{missing(l)}</Badge>}
                  <Button variant="ghost" size="icon" aria-label={`Edit ${l.titleEn}`} onClick={() => setEditing(l._id)}><Pencil className="size-4" /></Button>
                  <Button variant="ghost" size="icon" aria-label={`Delete ${l.titleEn}`} onClick={() => setDoomed({ kind: "lesson", id: l._id, title: l.titleEn })}>
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              )}
            />
            <AddForm placeholder="New lesson title" onAdd={(titleEn) => run(() => recorded.adminCreateLesson(module._id, { titleEn, type: newType }), "Lesson added")}>
              <NativeSelect value={newType} onChange={(e) => setNewType(e.target.value as "video" | "quiz")} className="w-auto" aria-label="Lesson type">
                <option value="video">Video</option>
                <option value="quiz">Quiz</option>
              </NativeSelect>
            </AddForm>
          </Panel>
        )}
      />

      <Panel title="Add a module">
        <AddForm placeholder="Module title (English)" onAdd={(titleEn) => run(() => recorded.adminCreateModule(course._id, { titleEn }), "Module added")} />
      </Panel>

      <Panel title="Final exam">
        <Field label="Quiz used as the final exam" hint="Optional. It must be passed before a certificate is issued.">
          <NativeSelect
            value={course.finalExamQuizId ?? ""}
            disabled={busy}
            onChange={(e) => void run(() => recorded.adminUpdateCourse(course._id, { finalExamQuizId: e.target.value || null }), "Final exam updated")}
          >
            <option value="">No final exam</option>
            {course.quizzes.map((q) => <option key={q._id} value={q._id}>{q.titleEn}</option>)}
          </NativeSelect>
        </Field>
      </Panel>

      {lesson && <LessonDialog key={lesson._id} course={course} lesson={lesson} onClose={() => setEditing(null)} />}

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
          }
          setDoomed(null);
        }}
      />
    </div>
  );
}
