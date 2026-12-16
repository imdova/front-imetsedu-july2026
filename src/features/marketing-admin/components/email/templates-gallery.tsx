"use client";

import * as React from "react";
import {
  Plus,
  MoreHorizontal,
  Send,
  FileText,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
  Loader2,
} from "lucide-react";
import type { EmailTemplate, TemplateCategory } from "@/lib/db/email-marketing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/* ────────────────────────── Templates gallery ────────────────────────── */

const UNCATEGORIZED = "__uncat__";

export function TemplatesGallery({
  templates, categories, onNew, onEdit, onDelete, onPreview, onUse, onOpenDesign,
  onAddCategory, onRenameCategory, onDeleteCategory, onSyncCourses,
}: {
  templates: EmailTemplate[]; categories: TemplateCategory[];
  onNew: () => void; onEdit: (t: EmailTemplate) => void; onDelete: (t: EmailTemplate) => void;
  onPreview: (t: EmailTemplate) => void; onUse: (t: EmailTemplate) => void; onOpenDesign: (t: EmailTemplate) => void;
  onAddCategory: (name: string, kind?: "landing" | "course") => void; onRenameCategory: (oldName: string, name: string) => void; onDeleteCategory: (name: string) => void;
  onSyncCourses: () => Promise<void> | void;
}) {
  const [active, setActive] = React.useState<string | null>(null); // null = All
  const [catDlg, setCatDlg] = React.useState<{ mode: "new" | "rename"; original?: string; value: string } | null>(null);
  const [catTab, setCatTab] = React.useState<"landing" | "course">("landing");
  const [syncing, setSyncing] = React.useState(false);
  const shownCats = categories.filter((c) => c.kind === catTab);
  const doSync = async () => { setSyncing(true); await onSyncCourses(); setSyncing(false); };

  const uncatCount = templates.filter((t) => !t.category).length;
  const visible = React.useMemo(() => {
    if (active === null) return templates;
    if (active === UNCATEGORIZED) return templates.filter((t) => !t.category);
    return templates.filter((t) => t.category === active);
  }, [templates, active]);

  const submitCat = () => {
    const v = catDlg?.value.trim();
    if (!v) return;
    if (catDlg!.mode === "new") onAddCategory(v, catTab);
    else if (catDlg!.original && catDlg!.original !== v) onRenameCategory(catDlg!.original, v);
    setCatDlg(null);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[297px_minmax(0,1fr)]">
      {/* Category sidebar */}
      <aside className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-2xl border border-border/60 bg-card">
          <div className="flex items-center justify-between gap-2 border-b border-border/60 p-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Categories</span>
            <button onClick={() => setCatDlg({ mode: "new", value: "" })} title="Add category" className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Plus className="size-4" /></button>
          </div>
          <div className="px-2 pt-2">
            <div className="flex rounded-lg border border-border/60 bg-muted/40 p-0.5 text-xs font-medium">
              {([["landing", "Landing pages"], ["course", "Courses"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setCatTab(k)}
                  className={cn("flex-1 rounded-md px-2 py-1.5 transition-colors", catTab === k ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-0.5 p-2">
            <CatRow label="All templates" count={templates.length} active={active === null} onClick={() => setActive(null)} />
            {shownCats.map((c) => (
              <CatRow
                key={c.name} label={c.name} count={c.count} active={active === c.name}
                onClick={() => setActive(c.name)}
                onRename={() => setCatDlg({ mode: "rename", original: c.name, value: c.name })}
                onDelete={() => onDeleteCategory(c.name)}
              />
            ))}
            {catTab === "course" && (
              <button onClick={doSync} disabled={syncing}
                className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border/70 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-60">
                {syncing ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />} Sync course categories
              </button>
            )}
            {shownCats.length === 0 && catTab === "landing" && (
              <p className="px-2 py-3 text-[11px] text-muted-foreground">No landing categories yet.</p>
            )}
            {catTab === "landing" && uncatCount > 0 && (
              <CatRow label="Uncategorized" count={uncatCount} active={active === UNCATEGORIZED} onClick={() => setActive(UNCATEGORIZED)} />
            )}
          </div>
        </div>
      </aside>

      {/* Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {visible.length} {visible.length === 1 ? "template" : "templates"}{active && active !== UNCATEGORIZED ? ` in “${active}”` : ""}
          </p>
          <Button className="gap-1.5" onClick={onNew}><Plus className="size-4" /> New template</Button>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/70 bg-card p-12 text-center">
            <div className="mx-auto mb-3 grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary"><FileText className="size-6" /></div>
            <p className="text-sm font-medium">No templates here yet</p>
            <Button className="mt-4 gap-1.5" onClick={onNew}><Plus className="size-4" /> New template</Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {visible.map((t) => (
              <TemplateCard key={t.id} t={t} onEdit={onEdit} onDelete={onDelete} onPreview={onPreview} onUse={onUse} onOpenDesign={onOpenDesign} />
            ))}
          </div>
        )}
      </div>

      {/* Add / rename category */}
      <Dialog open={!!catDlg} onOpenChange={(o) => !o && setCatDlg(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>{catDlg?.mode === "new" ? "New category" : "Rename category"}</DialogTitle></DialogHeader>
          <Input value={catDlg?.value ?? ""} autoFocus onChange={(e) => setCatDlg((d) => (d ? { ...d, value: e.target.value } : d))} onKeyDown={(e) => e.key === "Enter" && submitCat()} placeholder="e.g. CIC offers" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setCatDlg(null)}>Cancel</Button>
            <Button onClick={submitCat} disabled={!catDlg?.value.trim()}>{catDlg?.mode === "new" ? "Add" : "Save"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CatRow({ label, count, active, onClick, onRename, onDelete }: {
  label: string; count: number; active: boolean; onClick: () => void; onRename?: () => void; onDelete?: () => void;
}) {
  return (
    <div className={cn("group flex items-center gap-1 rounded-lg pr-1 transition", active ? "bg-primary/10" : "hover:bg-muted/60")}>
      <button onClick={onClick} className="flex min-w-0 flex-1 items-center justify-between gap-2 px-2.5 py-1.5 text-left">
        <span className={cn("truncate text-sm", active ? "font-semibold text-primary" : "text-foreground")}>{label}</span>
        <span className={cn("shrink-0 rounded-full px-1.5 text-[11px] font-semibold tabular-nums", active ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground")}>{count}</span>
      </button>
      {(onRename || onDelete) && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground opacity-0 transition hover:bg-muted group-hover:opacity-100" title="Category options"><MoreHorizontal className="size-3.5" /></button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36">
            {onRename && <DropdownMenuItem onClick={onRename}><Pencil className="size-4" /> Rename</DropdownMenuItem>}
            {onDelete && <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive"><Trash2 className="size-4" /> Delete</DropdownMenuItem>}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}

function TemplateCard({ t, onEdit, onDelete, onPreview, onUse, onOpenDesign }: {
  t: EmailTemplate; onEdit: (t: EmailTemplate) => void; onDelete: (t: EmailTemplate) => void;
  onPreview: (t: EmailTemplate) => void; onUse: (t: EmailTemplate) => void; onOpenDesign: (t: EmailTemplate) => void;
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition hover:shadow-md">
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden border-b border-border/60 bg-muted/40">
        {t.body ? (
          <div className="pointer-events-none absolute left-0 top-0 origin-top-left" style={{ width: 600, transform: "scale(0.417)" }}>
            <iframe title={t.name} srcDoc={t.body} className="h-[520px] w-[600px] border-0 bg-white" scrolling="no" sandbox="" />
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <FileText className="size-7 opacity-40" />
            <span className="text-[11px]">No design yet</span>
          </div>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-foreground/40 opacity-0 backdrop-blur-[1px] transition group-hover:opacity-100">
          <Button size="sm" className="w-32 gap-1.5" onClick={() => onPreview(t)}><Eye className="size-4" /> Preview</Button>
          <Button size="sm" variant="secondary" className="w-32 gap-1.5" onClick={() => onOpenDesign(t)}><Pencil className="size-4" /> Design</Button>
        </div>
      </div>
      {/* Footer */}
      <div className="flex items-center justify-between gap-2 p-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{t.name}</p>
          {t.category ? <span className="mt-0.5 inline-block rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">{t.category}</span> : null}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild><button className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted"><MoreHorizontal className="size-4" /></button></DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => onPreview(t)}><Eye className="size-4" /> Preview</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onOpenDesign(t)}><Pencil className="size-4" /> Edit design</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit(t)}><FileText className="size-4" /> Details</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onUse(t)}><Send className="size-4" /> Use in campaign</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onDelete(t)} className="text-destructive focus:text-destructive"><Trash2 className="size-4" /> Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
