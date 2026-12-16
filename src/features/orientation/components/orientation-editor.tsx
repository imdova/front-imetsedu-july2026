"use client";

import * as React from "react";
import {
  ArrowLeft,
  Eye,
  Languages,
  Loader2,
  RotateCcw,
  Save,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useConfirm } from "@/hooks/use-confirm";
import { FieldsEditor } from "@/features/orientation/components/structured-fields";
import {
  JOURNEY_VERSION,
  LESSON_META,
  LESSON_TYPES,
  newModuleId,
  type LessonType,
  type ModuleId,
  type OrientationModule,
} from "@/features/orientation/lib/course-map";
import {
  lessonContentFields,
  settingsFields,
  taskConfigFields,
  type EditLang,
} from "@/features/orientation/lib/editor-specs";
import {
  DEFAULT_ORIENTATION_LESSONS,
  LESSON_IDS,
  isModuleLesson,
  type LessonTask,
  resolveOrientation,
  sortLessonsByModule,
  youTubeId,
  vdoCipherId,
  type OrientationLesson,
  type ResolvedOrientation,
  type SalesOrientation as SalesOrientationContent,
} from "@/features/orientation/lib/sales-orientation";
import { LessonSidebar } from "@/features/orientation/components/editor/lesson-sidebar";
import { ModulesCard } from "@/features/orientation/components/editor/modules-card";
import { Card, TextField, AreaField, NumberField, SelectField } from "@/features/orientation/components/editor/fields";
import { VideosCard } from "@/features/orientation/components/editor/videos-card";

const fmtDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString("en", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }) : null;

/**
 * Sales Orientation editor.
 *
 * Starts from the training as it is today — nothing is removed unless an admin
 * removes it. Lessons can be edited, reordered, removed and added: built-in
 * lessons keep their interactive exercise (removing one only takes it out of
 * the training; its content stays saved and it can be restored), and custom
 * lessons are text plus YouTube videos.
 *
 * Every text exists in Arabic and English: the language switch picks which copy
 * the fields edit. Journey settings (module, type, minutes) are shared.
 * Everything is saved together.
 */
export function OrientationEditor({
  initial,
  customised,
  updatedAt,
  courses,
}: {
  initial: ResolvedOrientation;
  /** A saved copy exists (otherwise the shipped training is showing). */
  customised: boolean;
  updatedAt: string | null;
  courses: { slug: string; title: string }[];
}) {
  const { confirm, Confirmation } = useConfirm();
  // Module checks are generated from `moduleChecks`, never saved as lessons.
  const [lessons, setLessons] = React.useState<OrientationLesson[]>(() => initial.lessons.filter((l) => l.kind !== "check"));
  const [modules, setModules] = React.useState<OrientationModule[]>(initial.modules);
  const [openCheck, setOpenCheck] = React.useState<string | null>(null);
  const [content, setContent] = React.useState<SalesOrientationContent>(initial.content);
  const [contentEn, setContentEn] = React.useState<SalesOrientationContent>(initial.contentEn);
  const [lang, setLang] = React.useState<EditLang>("ar");
  const [activeId, setActiveId] = React.useState(initial.lessons[0]?.id ?? "");
  const [dirty, setDirty] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [isCustomised, setIsCustomised] = React.useState(customised);
  const [savedAt, setSavedAt] = React.useState(updatedAt);

  // Unsaved edits survive an accidental tab close only if the browser asks first.
  React.useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Lessons always read in journey order: grouped by module, modules in their order.
  const ordered = React.useMemo(() => sortLessonsByModule(lessons, modules), [lessons, modules]);
  const lessonIndex = Math.max(0, ordered.findIndex((l) => l.id === activeId));
  const lesson = ordered[lessonIndex];
  const courseOptions = React.useMemo(() => courses.map((c) => ({ value: c.slug, label: c.title })), [courses]);
  const contentFields = React.useMemo(
    () => (lesson && isModuleLesson(lesson.id) ? lessonContentFields(lesson.id, courseOptions, lang) : []),
    [lesson, courseOptions, lang],
  );
  const removedBuiltIns = DEFAULT_ORIENTATION_LESSONS.filter((d) => !lessons.some((l) => l.id === d.id));
  const taskFields = React.useMemo(() => taskConfigFields(courseOptions), [courseOptions]);
  const editedContent = lang === "ar" ? content : contentEn;
  const ar = lang === "ar";

  const touch = () => setDirty(true);

  const updateLesson = (patch: Partial<OrientationLesson>) => {
    setLessons((all) => all.map((l) => (l.id === lesson.id ? { ...l, ...patch } : l)));
    touch();
  };

  /** Up/down within a module; past the module's edge it joins the neighbouring module. */
  const moveLesson = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= ordered.length) return;
    const next = [...ordered];
    if (next[i].moduleId !== next[j].moduleId) next[i] = { ...next[i], moduleId: next[j].moduleId };
    else [next[i], next[j]] = [next[j], next[i]];
    setLessons(next);
    touch();
  };

  const insertLesson = (created: OrientationLesson) => {
    // Right after the lesson being edited, so it lands where the admin is working.
    setLessons([...ordered.slice(0, lessonIndex + 1), created, ...ordered.slice(lessonIndex + 1)]);
    setActiveId(created.id);
    touch();
  };

  /* modules */
  const addModule = () => {
    setModules((all) => [...all, { id: newModuleId(), title: { en: "New module", ar: "وحدة جديدة" } }]);
    touch();
  };

  const renameModule = (id: string, lang: EditLang, value: string) => {
    setModules((all) => all.map((m) => (m.id === id ? { ...m, title: { ...m.title, [lang]: value } } : m)));
    touch();
  };

  const moveModule = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= modules.length) return;
    const next = [...modules];
    [next[i], next[j]] = [next[j], next[i]];
    setModules(next);
    touch();
  };

  const deleteModule = async (id: string) => {
    if (modules.length <= 1) {
      toast.error("The training needs at least one module.");
      return;
    }
    const i = modules.findIndex((m) => m.id === id);
    const target = modules[i === 0 ? 1 : i - 1];
    const count = lessons.filter((l) => l.moduleId === id).length;
    const ok = await confirm({
      title: `Delete module “${modules[i].title.en}”?`,
      description: count
        ? `Its ${count} lesson${count === 1 ? "" : "s"} move to “${target.title.en}” — no lesson is deleted. Takes effect when you save.`
        : "It has no lessons. Takes effect when you save.",
      confirmText: "Delete module",
      variant: "destructive",
    });
    if (!ok) return;
    setModules((all) => all.filter((m) => m.id !== id));
    setLessons((all) => all.map((l) => (l.moduleId === id ? { ...l, moduleId: target.id } : l)));
    touch();
  };

  const restoreBuiltIn = (id: string) => {
    const found = DEFAULT_ORIENTATION_LESSONS.find((d) => d.id === id);
    if (!found) return;
    const home = LESSON_META[found.slug]?.moduleId;
    // Its default module may have been deleted; then it joins the last one.
    const def = modules.some((m) => m.id === home) ? found : { ...found, moduleId: modules[modules.length - 1].id };
    setLessons((all) => [...all, def]);
    setActiveId(id);
    touch();
    toast.success(`“${def.titleEn}” is back — its content was kept.`);
  };

  const removeLesson = async (target: OrientationLesson) => {
    if (lessons.length <= 1) {
      toast.error("The training needs at least one lesson.");
      return;
    }
    const ok = await confirm({
      title: `Remove “${target.titleEn}”?`,
      description:
        target.kind === "module"
          ? "It will be taken out of the training. Its content is kept, and you can bring it back from Add lesson → Restore."
          : "This lesson's text and videos will be deleted when you save.",
      confirmText: "Remove",
      variant: "destructive",
    });
    if (!ok) return;
    const i = lessons.findIndex((l) => l.id === target.id);
    const next = lessons.filter((l) => l.id !== target.id);
    setLessons(next);
    setActiveId(next[Math.min(i, next.length - 1)]?.id ?? "");
    touch();
  };

  const save = async () => {
    if (lessons.length === 0) {
      toast.error("The training needs at least one lesson.");
      return;
    }
    if (modules.some((m) => !m.title.en.trim() || !m.title.ar.trim())) {
      toast.error("Every module needs a title in English and Arabic.");
      return;
    }
    for (const l of lessons) {
      if (!l.short.trim() || !l.heading.trim() || !l.titleAr.trim() || !l.titleEn.trim()) {
        setActiveId(l.id);
        toast.error("Every lesson needs a title in both languages (and its original menu title and heading).");
        return;
      }
    }
    for (const l of lessons) {
      if (l.kind !== "task" || !l.task) continue;
      const problem =
        l.task.programs.length === 0
          ? "needs at least one programme"
          : l.task.programs.some((p) => !p.slug)
            ? "has a programme without a course"
            : l.task.fields.length === 0
              ? "needs at least one form field"
              : l.task.fields.some((f) => !f.label.trim())
                ? "has a form field without an Arabic label"
                : l.task.fields.some((f) => f.type === "select" && f.options.filter((o) => o.trim()).length === 0)
                  ? "has a dropdown field without choices"
                  : null;
      if (problem) {
        setActiveId(l.id);
        toast.error(`Task “${l.titleEn}” ${problem}.`);
        return;
      }
    }
    const badProgrammeVideo = content.programmes.find((p) => (p.videos ?? []).some((v) => !youTubeId(v?.url ?? "")));
    if (badProgrammeVideo) {
      setActiveId("programs");
      setLang("ar");
      toast.error(`A video for “${badProgrammeVideo.name}” isn't a valid YouTube link — fix it or delete it first.`);
      return;
    }
    const badVideo = lessons.find((l) => l.videos.some((v) => !youTubeId(v.url) && !vdoCipherId(v.url)));
    if (badVideo) {
      setActiveId(badVideo.id);
      toast.error("A video isn't a YouTube link or a VdoCipher id — fix it or delete that video first.");
      return;
    }
    for (const [copy, label] of [
      [content, "Arabic"],
      [contentEn, "English"],
    ] as const) {
      if (lessons.some((l) => l.id === "practice")) {
        const badScenario = copy.scenarios.findIndex((s) => s.options.filter((o) => o.correct).length !== 1);
        if (badScenario >= 0) {
          setActiveId("practice");
          toast.error(`Practice scenario ${badScenario + 1} (${label}) needs exactly one correct reply.`);
          return;
        }
      }
      for (const [moduleId, check] of Object.entries(copy.moduleChecks ?? {})) {
        const n = modules.findIndex((m) => m.id === moduleId) + 1;
        if (n === 0) continue;
        const bad = check.questions.findIndex((q) =>
          q.kind === "safe"
            ? !q.message.trim() || (q.correct !== 0 && q.correct !== 1)
            : !q.prompt.trim() || q.options.filter((o) => o.trim()).length < 2 || q.correct < 0 || q.correct >= q.options.filter((o) => o.trim()).length,
        );
        if (bad >= 0) {
          if (lang !== (label === "Arabic" ? "ar" : "en")) setLang(label === "Arabic" ? "ar" : "en");
          setOpenCheck(moduleId);
          toast.error(`Module ${n} check, question ${bad + 1} (${label}) is incomplete: it needs its question or message, answers, and a correct answer that exists.`);
          return;
        }
      }
      if (lessons.some((l) => l.id === "quiz")) {
        const badQuestion = copy.quiz.questions.findIndex(
          (q) => q.options.length < 2 || !Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.options.length,
        );
        if (badQuestion >= 0) {
          setActiveId("quiz");
          toast.error(`Quiz question ${badQuestion + 1} (${label}) needs at least two options and a correct option that exists.`);
          return;
        }
      }
    }
    setSaving(true);
    const res = await dal.orientation.saveSalesOrientation({
      lessons: ordered,
      // `knownLessons` records which built-in lessons existed at this save, so a
      // lesson added to the app later still appears, while one removed here stays removed.
      content: {
        ...content,
        modules: modules.map((m) => ({ id: m.id, title: { en: m.title.en.trim(), ar: m.title.ar.trim() } })),
        en: contentEn,
        knownLessons: [...LESSON_IDS],
        journeyVersion: JOURNEY_VERSION,
      } as unknown as Record<string, unknown>,
    });
    setSaving(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setDirty(false);
    setIsCustomised(true);
    setSavedAt(res.data.updatedAt ?? new Date().toISOString());
    toast.success("Training saved — the team sees it on their next visit.");
  };

  const reset = async () => {
    const ok = await confirm({
      title: "Undo all edits?",
      description:
        "The training goes back to how it was shipped: your edits, added lessons and videos are discarded. Staff progress is not affected. This can't be undone.",
      confirmText: "Undo all edits",
      variant: "destructive",
    });
    if (!ok) return;
    const res = await dal.orientation.resetSalesOrientation();
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    const def = resolveOrientation(null);
    setLessons(def.lessons.filter((l) => l.kind !== "check"));
    setModules(def.modules);
    setContent(def.content);
    setContentEn(def.contentEn);
    setActiveId(def.lessons[0].id);
    setDirty(false);
    setIsCustomised(false);
    setSavedAt(null);
    toast.success("Back to the original training.");
  };

  const moduleTitle = (id: ModuleId) => {
    const i = modules.findIndex((m) => m.id === id);
    return i >= 0 ? `${i + 1} · ${ar ? modules[i].title.ar : modules[i].title.en}` : id;
  };

  return (
    <div className="space-y-5">
      {Confirmation}

      {/* Toolbar */}
      <div className="sticky top-16 z-20 -mx-1 flex flex-wrap items-center gap-3 rounded-2xl border border-border/70 bg-background/90 px-4 py-3 shadow-sm backdrop-blur">
        <Button asChild variant="ghost" size="sm" className="gap-1.5">
          <Link href="/admin/orientation">
            <ArrowLeft className="size-4 rtl:-scale-x-100" /> Sales Orientation
          </Link>
        </Button>
        <div className="min-w-0">
          <h1 className="font-heading text-lg font-bold leading-tight">Edit Sales Orientation</h1>
          <p className="text-xs text-muted-foreground">
            {dirty
              ? "Unsaved changes"
              : isCustomised
                ? `Saved ${fmtDate(savedAt) ?? ""}`
                : "The current training, ready to edit — nothing changes for the team until you save"}
          </p>
        </div>
        <div className="ms-auto flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-muted p-1" role="group" aria-label="Editing language">
            <Languages className="ms-1.5 size-3.5 text-muted-foreground" />
            {(["ar", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                  lang === l ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l === "ar" ? "Arabic" : "English"}
              </button>
            ))}
          </div>
          {isCustomised && (
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" onClick={reset} disabled={saving}>
              <RotateCcw className="size-3.5" /> Undo all edits
            </Button>
          )}
          {lesson && (
            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <Link href={`/admin/orientation#${lesson.slug}`} locale={lang} target="_blank">
                <Eye className="size-3.5" /> Preview
              </Link>
            </Button>
          )}
          <Button size="sm" className="gap-1.5" onClick={save} disabled={saving || !dirty}>
            {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />} Save
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[19rem_1fr]">
        {/* Lessons */}
        <LessonSidebar
          lessons={lessons}
          ordered={ordered}
          lesson={lesson}
          ar={ar}
          moduleTitle={moduleTitle}
          setActiveId={setActiveId}
          moveLesson={moveLesson}
          removeLesson={removeLesson}
          insertLesson={insertLesson}
          removedBuiltIns={removedBuiltIns}
          restoreBuiltIn={restoreBuiltIn}
        />

        {lesson ? (
          <div className="min-w-0 space-y-5">
            {/* Journey settings — shared by both languages */}
            <Card title={`Lesson ${lessonIndex + 1} · journey`} hint={lesson.kind === "custom" ? "Custom lesson" : lesson.kind === "task" ? "Task" : "Built-in lesson"}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <SelectField
                  label="Module"
                  value={lesson.moduleId}
                  options={modules.map((m, i) => ({ value: m.id, label: `${i + 1} · ${m.title.en}` }))}
                  onChange={(v) => updateLesson({ moduleId: v as ModuleId })}
                />
                <SelectField
                  label="Type"
                  value={lesson.type}
                  options={LESSON_TYPES.map((x) => ({ value: x, label: x[0].toUpperCase() + x.slice(1) }))}
                  onChange={(v) => updateLesson({ type: v as LessonType })}
                />
                <NumberField label="Minutes" value={lesson.minutes} min={1} max={600} onChange={(v) => updateLesson({ minutes: v })} />
                <label className="flex items-center justify-between gap-3 rounded-lg border border-border/70 px-3 py-2">
                  <span className="text-xs font-semibold">“New” badge</span>
                  <Switch checked={lesson.isNew} onCheckedChange={(v) => updateLesson({ isNew: v })} />
                </label>
              </div>
              <label className="flex items-center justify-between gap-3 rounded-lg border border-border/70 px-3 py-2">
                <span>
                  <span className="block text-xs font-semibold">Locked until the earlier modules are done</span>
                  <span className="block text-[11px] text-muted-foreground">Like the knowledge check: opens once every lesson in the modules before it is complete</span>
                </span>
                <Switch checked={lesson.lockedUntilEarlier} onCheckedChange={(v) => updateLesson({ lockedUntilEarlier: v })} />
              </label>
              {lesson.kind === "custom" && (
                <NumberField
                  label="Videos to watch before it completes"
                  hint="0 = reading to the end of the lesson completes it"
                  value={lesson.gateRequired}
                  min={0}
                  max={20}
                  onChange={(v) => updateLesson({ gateRequired: v })}
                />
              )}
              <p className="text-[11px] text-muted-foreground">
                Anchor: <code dir="ltr">#{lesson.slug}</code>
                {lesson.slug !== lesson.id && (
                  <>
                    {" "}
                    (also <code dir="ltr">#{lesson.id}</code>)
                  </>
                )}
              </p>
            </Card>

            {/* Lesson text — the language being edited */}
            <Card title={`Lesson text · ${ar ? "Arabic" : "English"}`} hint="Switch language at the top">
              <TextField
                label="Title"
                value={ar ? lesson.titleAr : lesson.titleEn}
                dir={ar ? "rtl" : "ltr"}
                onChange={(v) => updateLesson(ar ? { titleAr: v } : { titleEn: v })}
              />
              <AreaField
                label="By the end you can…"
                hint="Finishes the sentence, e.g. “quote the fee of any program”"
                rows={2}
                value={ar ? lesson.outcomeAr : lesson.outcomeEn}
                dir={ar ? "rtl" : "ltr"}
                onChange={(v) => updateLesson(ar ? { outcomeAr: v } : { outcomeEn: v })}
              />
              <TextField
                label="To finish (gate)"
                hint="e.g. “open all 4 rules”"
                value={ar ? lesson.gateAr : lesson.gateEn}
                dir={ar ? "rtl" : "ltr"}
                onChange={(v) => updateLesson(ar ? { gateAr: v } : { gateEn: v })}
              />
              <AreaField
                label="Introduction"
                rows={3}
                value={ar ? lesson.intro : lesson.introEn}
                dir={ar ? "rtl" : "ltr"}
                onChange={(v) => updateLesson(ar ? { intro: v } : { introEn: v })}
              />
              {(lesson.kind === "custom" || lesson.kind === "task") && (
                <AreaField
                  label={lesson.kind === "task" ? "Rules / instructions" : "Lesson text"}
                  hint="Blank line = new paragraph · start lines with “- ” for bullets"
                  rows={9}
                  value={ar ? lesson.body : lesson.bodyEn}
                  dir={ar ? "rtl" : "ltr"}
                  onChange={(v) => updateLesson(ar ? { body: v } : { bodyEn: v })}
                />
              )}
              {lesson.kind === "custom" && (
                <AreaField
                  label="“Remember” box"
                  hint="One point per line"
                  rows={3}
                  value={(ar ? lesson.takeawaysAr : lesson.takeawaysEn).join("\n")}
                  dir={ar ? "rtl" : "ltr"}
                  onChange={(v) => {
                    const lines = v.split("\n");
                    updateLesson(ar ? { takeawaysAr: lines } : { takeawaysEn: lines });
                  }}
                  onBlur={(v) => {
                    const lines = v.split("\n").map((s) => s.trim()).filter(Boolean);
                    updateLesson(ar ? { takeawaysAr: lines } : { takeawaysEn: lines });
                  }}
                />
              )}
              <details className="rounded-xl border border-border/70 p-3">
                <summary className="cursor-pointer text-xs font-semibold text-muted-foreground">Original titles (kept from the first version of this lesson)</summary>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <TextField label="Menu title" value={lesson.short} onChange={(v) => updateLesson({ short: v })} />
                  <TextField label="English menu title" value={lesson.en} dir="ltr" onChange={(v) => updateLesson({ en: v })} />
                </div>
                <div className="mt-3">
                  <TextField label="Heading" value={lesson.heading} onChange={(v) => updateLesson({ heading: v })} />
                </div>
              </details>
            </Card>

            {/* Task form */}
            {lesson.kind === "task" && lesson.task && (
              <Card title="Task form" hint="Staff fill this once per programme; answers appear in Task submissions">
                <FieldsEditor
                  fields={taskFields}
                  value={lesson.task as unknown as Record<string, unknown>}
                  onChange={(next) => updateLesson({ task: next as unknown as LessonTask })}
                />
              </Card>
            )}

            {/* Videos */}
            <VideosCard key={lesson.id} videos={lesson.videos} onChange={(videos) => updateLesson({ videos })} />

            {/* Built-in lesson content */}
            {lesson.kind === "module" && (
              <Card
                title={`Lesson content · ${ar ? "Arabic" : "English"}`}
                hint={lesson.id === "drill" ? undefined : "Add, edit, delete and reorder items — keep both languages in the same order"}
              >
                {contentFields.length === 0 ? (
                  <p className="rounded-xl bg-muted/50 p-4 text-sm text-muted-foreground">
                    The rapid drill draws random objections from the <b>Objection method &amp; bank</b> lesson — edit them there.
                  </p>
                ) : (
                  <FieldsEditor
                    key={`${lesson.id}-${lang}`}
                    fields={contentFields}
                    value={editedContent as unknown as Record<string, unknown>}
                    onChange={(next) => {
                      if (ar) setContent(next as unknown as SalesOrientationContent);
                      else setContentEn(next as unknown as SalesOrientationContent);
                      touch();
                    }}
                  />
                )}
              </Card>
            )}

            {/* Modules */}
            <ModulesCard
              modules={modules}
              lessons={lessons}
              editedContent={editedContent}
              lang={lang}
              ar={ar}
              openCheck={openCheck}
              setOpenCheck={setOpenCheck}
              renameModule={renameModule}
              moveModule={moveModule}
              deleteModule={deleteModule}
              addModule={addModule}
              setContent={setContent}
              setContentEn={setContentEn}
              touch={touch}
            />

            {/* Training-wide settings */}
            <Card title="Training settings" hint="Shared by every lesson">
              <TextField
                label={`Suggested pace · ${ar ? "Arabic" : "English"}`}
                hint="Leave empty for the default wording — update it when the modules change"
                value={editedContent.pace ?? ""}
                dir={ar ? "rtl" : "ltr"}
                onChange={(v) => {
                  if (ar) setContent((cur) => ({ ...cur, pace: v }));
                  else setContentEn((cur) => ({ ...cur, pace: v }));
                  touch();
                }}
              />
              <FieldsEditor
                fields={settingsFields}
                value={content as unknown as Record<string, unknown>}
                onChange={(next) => {
                  setContent(next as unknown as SalesOrientationContent);
                  touch();
                }}
              />
            </Card>
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">Add a lesson to get started.</p>
        )}
      </div>
    </div>
  );
}
