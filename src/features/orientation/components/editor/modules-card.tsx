"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  ClipboardList,
  Plus,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FieldsEditor } from "@/features/orientation/components/structured-fields";
import { type OrientationModule } from "@/features/orientation/lib/course-map";
import { moduleCheckFields, type EditLang } from "@/features/orientation/lib/editor-specs";
import { type ModuleCheck, type OrientationLesson, type SalesOrientation as SalesOrientationContent } from "@/features/orientation/lib/sales-orientation";
import { Card } from "@/features/orientation/components/editor/fields";

/** Module titles, order, and each module's knowledge check. */
export function ModulesCard({
  modules,
  lessons,
  editedContent,
  lang,
  ar,
  openCheck,
  setOpenCheck,
  renameModule,
  moveModule,
  deleteModule,
  addModule,
  setContent,
  setContentEn,
  touch,
}: {
  modules: OrientationModule[];
  lessons: OrientationLesson[];
  editedContent: SalesOrientationContent;
  lang: EditLang;
  ar: boolean;
  openCheck: string | null;
  setOpenCheck: (id: string | null) => void;
  renameModule: (id: string, lang: EditLang, value: string) => void;
  moveModule: (i: number, dir: -1 | 1) => void;
  deleteModule: (id: string) => Promise<void>;
  addModule: () => void;
  setContent: React.Dispatch<React.SetStateAction<SalesOrientationContent>>;
  setContentEn: React.Dispatch<React.SetStateAction<SalesOrientationContent>>;
  touch: () => void;
}) {
  return (
    <Card title={`Modules (${modules.length})`} hint="Titles in both languages · deleting a module moves its lessons, it never deletes them">
      <ol className="space-y-2">
        {modules.map((m, i) => {
          const count = lessons.filter((l) => l.moduleId === m.id).length;
          const check = editedContent.moduleChecks?.[m.id];
          const questions = check?.questions.length ?? 0;
          return (
            <li key={m.id} className="rounded-xl border border-border/70 p-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-xs font-bold">{i + 1}</span>
              <Input
                dir="ltr"
                value={m.title.en}
                placeholder="Title (English)"
                onChange={(e) => renameModule(m.id, "en", e.target.value)}
                className={cn("h-8 min-w-[10rem] flex-1", !m.title.en.trim() && "border-destructive")}
              />
              <Input
                dir="rtl"
                value={m.title.ar}
                placeholder="العنوان بالعربي"
                onChange={(e) => renameModule(m.id, "ar", e.target.value)}
                className={cn("h-8 min-w-[10rem] flex-1", !m.title.ar.trim() && "border-destructive")}
              />
              <span className="w-20 text-xs text-muted-foreground">
                {count} lesson{count === 1 ? "" : "s"}
              </span>
              <Button type="button" size="icon" variant="ghost" className="size-8" disabled={i === 0} onClick={() => moveModule(i, -1)} title="Move up">
                <ArrowUp className="size-3.5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="size-8"
                disabled={i === modules.length - 1}
                onClick={() => moveModule(i, 1)}
                title="Move down"
              >
                <ArrowDown className="size-3.5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="size-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                disabled={modules.length <= 1}
                onClick={() => deleteModule(m.id)}
                title="Delete module"
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-border/60 pt-2">
              <Button
                type="button"
                size="sm"
                variant={openCheck === m.id ? "secondary" : "outline"}
                className="h-8 gap-1.5"
                aria-expanded={openCheck === m.id}
                onClick={() => setOpenCheck(openCheck === m.id ? null : m.id)}
              >
                <ClipboardList className="size-3.5" />
                Module check · {questions} question{questions === 1 ? "" : "s"} ({ar ? "Arabic" : "English"})
              </Button>
              <span className="text-[11px] text-muted-foreground">
                {questions ? "Shown at the end of this module; passing it completes the module." : "No questions — no check for this module."}
              </span>
            </div>
            {openCheck === m.id && (
              <div className="mt-3 rounded-xl bg-muted/40 p-3">
                <FieldsEditor
                  key={`${m.id}-${lang}`}
                  fields={moduleCheckFields}
                  value={(check ?? { passPercent: 70, questions: [] }) as unknown as Record<string, unknown>}
                  onChange={(next) => {
                    const update = (cur: SalesOrientationContent): SalesOrientationContent => ({
                      ...cur,
                      moduleChecks: { ...(cur.moduleChecks ?? {}), [m.id]: next as unknown as ModuleCheck },
                    });
                    if (ar) setContent(update);
                    else setContentEn(update);
                    touch();
                  }}
                />
              </div>
            )}
            </li>
          );
        })}
      </ol>
      <Button type="button" variant="outline" size="sm" className="gap-1.5" onClick={addModule}>
        <Plus className="size-3.5" /> Add module
      </Button>
      <p className="text-[11px] text-muted-foreground">
        Put lessons into a module with each lesson&apos;s <b>Module</b> setting, or move a lesson past the edge of its module in the list.
      </p>
    </Card>
  );
}
