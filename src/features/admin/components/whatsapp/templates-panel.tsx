"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  MessageSquare,
  Send,
  Plus,
  Trash2,
  Pencil,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Tag,
  X,
  Paperclip,
  RefreshCw,
} from "lucide-react";
import { dal } from "@/lib/dal";
import type { WaTemplate, WaTemplateFolder } from "@/lib/dal/whatsapp";
import { MediaPreview } from "@/features/admin/components/whatsapp-shared";
import { cn } from "@/lib/utils";
import { useConfirm } from "@/hooks/use-confirm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ───────────────────────── Templates ───────────────────────── */
const EMPTY_TPL = { name: "", language: "ar", category: "marketing", folder: "", body: "", variables: 0, headerUrl: "", headerKind: "", headerFilename: "" };

const WA_UNCAT = "__uncat__";

export function TemplatesPanel({ templates, setTemplates, confirm, wabaId }: {
  templates: WaTemplate[]; setTemplates: React.Dispatch<React.SetStateAction<WaTemplate[]>>;
  confirm: ReturnType<typeof useConfirm>["confirm"];
  wabaId?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<WaTemplate | null>(null);
  const [form, setForm] = React.useState(EMPTY_TPL);
  const [saving, setSaving] = React.useState(false);
  const [tplUploading, setTplUploading] = React.useState(false);
  const tplFileRef = React.useRef<HTMLInputElement>(null);
  const [activeCat, setActiveCat] = React.useState<string | null>(null); // null = All
  const [folders, setFolders] = React.useState<WaTemplateFolder[]>([]);
  const [catDlg, setCatDlg] = React.useState<{ mode: "new" | "rename"; original?: string; value: string } | null>(null);
  const [folderTab, setFolderTab] = React.useState<"landing" | "course">("landing");
  const [syncingFolders, setSyncingFolders] = React.useState(false);

  const refreshFolders = React.useCallback(async () => { const r = await dal.whatsapp.fetchTemplateFolders(); if (r.ok) setFolders(r.data); }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- loader setState only after an await
  React.useEffect(() => { refreshFolders(); }, [refreshFolders]);

  const uncatCount = templates.filter((t) => !(t.folder || "").trim()).length;

  const submitCat = async () => {
    const v = catDlg?.value.trim(); if (!v) return;
    const r = catDlg!.mode === "new"
      ? await dal.whatsapp.createTemplateFolder(v, folderTab)
      : (catDlg!.original && catDlg!.original !== v ? await dal.whatsapp.renameTemplateFolder(catDlg!.original, v) : { ok: true } as const);
    if (!r.ok) { toast.error(r.error); return; }
    if (catDlg!.mode === "rename" && activeCat === catDlg!.original) setActiveCat(v);
    toast.success(catDlg!.mode === "new" ? "Category created" : "Category renamed");
    setCatDlg(null); refreshFolders();
    const tr = await dal.whatsapp.fetchTemplates(); if (tr.ok) setTemplates(tr.data);
  };
  const deleteCat = async (name: string) => {
    if (!(await confirm({ title: "Delete category", description: `“${name}” will be removed. Its templates become uncategorized.`, confirmText: "Delete", variant: "destructive" }))) return;
    const r = await dal.whatsapp.deleteTemplateFolder(name);
    if (!r.ok) { toast.error(r.error); return; }
    if (activeCat === name) setActiveCat(null);
    toast.success("Category deleted"); refreshFolders();
    const tr = await dal.whatsapp.fetchTemplates(); if (tr.ok) setTemplates(tr.data);
  };

  const syncFolders = async () => {
    setSyncingFolders(true);
    const r = await dal.whatsapp.syncCourseTemplateFolders();
    setSyncingFolders(false);
    if (!r.ok) { toast.error(r.error); return; }
    toast.success(`Synced ${r.data.synced} course${r.data.synced === 1 ? "" : "s"}${r.data.created ? ` · ${r.data.created} new` : ""}`);
    refreshFolders();
  };
  const shownFolders = folders.filter((f) => (f.kind ?? "landing") === folderTab);

  const visible = React.useMemo(() => {
    if (activeCat === null) return templates;
    if (activeCat === WA_UNCAT) return templates.filter((t) => !(t.folder || "").trim());
    return templates.filter((t) => (t.folder || "").trim() === activeCat);
  }, [templates, activeCat]);

  const openNew = () => {
    setEditing(null);
    setForm({ ...EMPTY_TPL, folder: activeCat && activeCat !== WA_UNCAT ? activeCat : "" });
    setOpen(true);
  };
  const openEdit = (t: WaTemplate) => { setEditing(t); setForm({ name: t.name, language: t.language, category: t.category, folder: t.folder ?? "", body: t.body, variables: t.variables, headerUrl: t.headerUrl ?? "", headerKind: t.headerKind ?? "", headerFilename: t.headerFilename ?? "" }); setOpen(true); };

  const [checkingStatus, setCheckingStatus] = React.useState(false);
  const [submittingId, setSubmittingId] = React.useState<string | null>(null);
  const metaManagerUrl = `https://business.facebook.com/wa/manage/message-templates/${wabaId ? `?waba_id=${wabaId}` : ""}`;

  const submitForApproval = async (t: WaTemplate) => {
    setSubmittingId(t.id);
    const r = await dal.whatsapp.submitTemplate(t.id);
    setSubmittingId(null);
    if (!r.ok) { toast.error(r.error); return; }
    toast.success(`Submitted for review${r.data.renamed ? ` as “${r.data.name}” (name normalized to Meta rules)` : ""}`);
    const tr = await dal.whatsapp.fetchTemplates(); if (tr.ok) setTemplates(tr.data);
  };

  const checkApprovals = async () => {
    setCheckingStatus(true);
    const r = await dal.whatsapp.syncTemplateStatuses();
    if (r.ok) {
      const s = r.data;
      toast.success(`${s.approved} approved · ${s.pending} pending · ${s.rejected} rejected${s.notFound ? ` · ${s.notFound} not on Meta` : ""}`);
      const tr = await dal.whatsapp.fetchTemplates(); if (tr.ok) setTemplates(tr.data);
    } else toast.error(r.error);
    setCheckingStatus(false);
  };

  // Meta reviews templates on its side and doesn't tell us when it's done. Refresh
  // quietly when the tab opens with anything still pending, so an approved template
  // doesn't sit at "Pending" until someone clicks Check approvals.
  const hasPending = templates.some((t) => ["pending", "in_appeal"].includes(String(t.status)));
  React.useEffect(() => {
    if (!hasPending) return;
    let alive = true;
    (async () => {
      const r = await dal.whatsapp.syncTemplateStatuses();
      if (!alive || !r.ok) return;
      const tr = await dal.whatsapp.fetchTemplates();
      if (alive && tr.ok) setTemplates(tr.data);
    })();
    return () => {
      alive = false;
    };
    // Once per open, not after every edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onTplHeaderFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    if (f.size > 25 * 1024 * 1024) { toast.error("File too large (max 25MB)"); return; }
    if (f.type.startsWith("audio/")) { toast.error("Meta doesn't allow audio/voice in template headers — use image, video or PDF."); return; }
    setTplUploading(true);
    const r = await dal.whatsapp.uploadCampaignMedia(f, { filename: f.name });
    setTplUploading(false);
    if (!r.ok) { toast.error(r.error); return; }
    if (!["image", "video", "document"].includes(r.data.kind)) { toast.error("Unsupported header type — use image, video or PDF."); return; }
    setForm((p) => ({ ...p, headerUrl: r.data.url, headerKind: r.data.kind, headerFilename: r.data.filename }));
  };

  const save = async () => {
    if (!form.name.trim()) { toast.error("Template name is required (must match Meta)"); return; }
    setSaving(true);
    const payload = { ...form, folder: form.folder.trim() };
    const r = editing ? await dal.whatsapp.updateTemplate(editing.id, payload) : await dal.whatsapp.createTemplate(payload);
    setSaving(false);
    if (!r.ok) { toast.error(r.error); return; }
    setTemplates((p) => editing ? p.map((x) => (x.id === r.data.id ? r.data : x)) : [r.data, ...p]);
    toast.success(editing ? "Saved" : "Template added");
    setOpen(false); refreshFolders();
  };
  const del = async (t: WaTemplate) => {
    if (!(await confirm({ title: "Delete template", description: `“${t.name}”?`, confirmText: "Delete", variant: "destructive" }))) return;
    const r = await dal.whatsapp.deleteTemplate(t.id);
    if (r.ok) { setTemplates((p) => p.filter((x) => x.id !== t.id)); toast.success("Deleted"); refreshFolders(); } else toast.error(r.error);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[297px_minmax(0,1fr)]">
      {/* Category sidebar */}
      <aside className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-2xl border border-border/60 bg-card">
          <div className="flex items-center justify-between gap-2 border-b border-border/60 p-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Categories</span>
            <button onClick={() => setCatDlg({ mode: "new", value: "" })} title="New category" className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Plus className="size-4" /></button>
          </div>
          <div className="px-2 pt-2">
            <div className="flex rounded-lg border border-border/60 bg-muted/40 p-0.5 text-xs font-medium">
              {([["landing", "Landing pages"], ["course", "Courses"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setFolderTab(k)}
                  className={cn("flex-1 rounded-md px-2 py-1.5 transition-colors", folderTab === k ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-0.5 p-2">
            <WaCatRow label="All templates" count={templates.length} active={activeCat === null} onClick={() => setActiveCat(null)} />
            {shownFolders.map((c) => (
              <WaCatRow key={c.name} label={c.name} count={c.count} active={activeCat === c.name} onClick={() => setActiveCat(c.name)}
                onRename={() => setCatDlg({ mode: "rename", original: c.name, value: c.name })} onDelete={() => deleteCat(c.name)} />
            ))}
            {folderTab === "course" && (
              <button onClick={syncFolders} disabled={syncingFolders}
                className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border/70 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-60">
                {syncingFolders ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />} Sync course categories
              </button>
            )}
            {shownFolders.length === 0 && folderTab === "landing" && (
              <p className="px-2 py-3 text-[11px] text-muted-foreground">No landing categories yet.</p>
            )}
            {folderTab === "landing" && uncatCount > 0 && (
              <WaCatRow label="Uncategorized" count={uncatCount} active={activeCat === WA_UNCAT} onClick={() => setActiveCat(WA_UNCAT)} />
            )}
          </div>
          <p className="border-t border-border/60 p-3 text-[11px] leading-relaxed text-muted-foreground">
            Add a category here, or assign one by typing its name in a template’s <span className="font-medium">Category</span> field.
          </p>
        </div>
      </aside>

      {/* Add / rename category */}
      <Dialog open={!!catDlg} onOpenChange={(o) => !o && setCatDlg(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>{catDlg?.mode === "new" ? "New category" : "Rename category"}</DialogTitle></DialogHeader>
          <Input value={catDlg?.value ?? ""} autoFocus onChange={(e) => setCatDlg((d) => (d ? { ...d, value: e.target.value } : d))} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); submitCat(); } }} placeholder="e.g. CPHQ, CIC offers" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setCatDlg(null)}>Cancel</Button>
            <Button onClick={submitCat} disabled={!catDlg?.value.trim()}>{catDlg?.mode === "new" ? "Add" : "Save"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {visible.length} {visible.length === 1 ? "template" : "templates"}{activeCat && activeCat !== WA_UNCAT ? ` in “${activeCat}”` : ""}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-1.5" onClick={checkApprovals} disabled={checkingStatus}>
              {checkingStatus ? <Loader2 className="size-4 animate-spin" /> : <RefreshCw className="size-4" />} Check approvals
            </Button>
            <Button className="gap-1.5" onClick={openNew}><Plus className="size-4" /> New template</Button>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/70 bg-card p-12 text-center">
            <div className="mx-auto mb-3 grid size-12 place-items-center rounded-2xl bg-success/12 text-success"><MessageSquare className="size-6" /></div>
            <p className="text-sm font-medium">{templates.length === 0 ? "No templates yet" : "No templates here yet"}</p>
            <p className="mt-1 text-xs text-muted-foreground">Add one that matches an approved Meta template name.</p>
            <Button className="mt-4 gap-1.5" onClick={openNew}><Plus className="size-4" /> New template</Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {visible.map((t) => (
              <Card key={t.id}>
                <CardContent className="space-y-3 pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="grid size-9 place-items-center rounded-lg bg-success/12 text-success"><MessageSquare className="size-[18px]" /></span>
                      <div>
                        <p className="font-mono text-sm font-medium">{t.name}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          {(t.folder || "").trim() && <Badge className="gap-1 bg-primary/10 text-primary hover:bg-primary/15"><Tag className="size-2.5" /> {t.folder}</Badge>}
                          <Badge variant="secondary" className="capitalize">{t.category}</Badge>
                          <Badge variant="outline" className="uppercase">{t.language}</Badge>
                          {t.variables > 0 && <Badge variant="outline">{t.variables} vars</Badge>}
                          {t.status === "approved" ? (
                            <Badge className="gap-1 bg-success/12 text-success hover:bg-success/15"><CheckCircle2 className="size-3" /> Approved</Badge>
                          ) : t.status === "pending" || t.status === "in_appeal" ? (
                            <Badge className="gap-1 bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/40 dark:text-amber-300"><Clock className="size-3" /> Pending</Badge>
                          ) : t.status === "rejected" ? (
                            <Badge variant="destructive" className="gap-1"><AlertTriangle className="size-3" /> Rejected</Badge>
                          ) : (
                            <Badge variant="outline" className="text-muted-foreground">Not submitted</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {t.status === "approved" ? (
                        <span title="Approved by Meta" className="grid size-7 place-items-center rounded-full bg-success/12 text-success"><CheckCircle2 className="size-4" /></span>
                      ) : t.status === "pending" || t.status === "in_appeal" ? null : t.status === "rejected" ? (
                        <a href={metaManagerUrl} target="_blank" rel="noreferrer" title="Rejected templates must be edited & resubmitted in Meta WhatsApp Manager">
                          <Button variant="outline" size="sm" className="h-7 px-2 text-xs">Fix in Meta</Button>
                        </a>
                      ) : (
                        <Button variant="outline" size="sm" className="h-7 gap-1 px-2 text-xs" onClick={() => submitForApproval(t)} disabled={submittingId === t.id}>
                          {submittingId === t.id ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />} Submit for approval
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" className="size-7" onClick={() => openEdit(t)}><Pencil className="size-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="size-7" onClick={() => del(t)}><Trash2 className="size-3.5 text-destructive" /></Button>
                    </div>
                  </div>
                  {t.body && <p dir={t.language.startsWith("ar") ? "rtl" : "ltr"} className="rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">{t.body}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>{editing ? "Edit template" : "New template"}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5"><Label>Template name (must match Meta) <span className="text-destructive">*</span></Label><Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. cphq_welcome_ar" className="font-mono" /></div>
            <div className="space-y-1.5">
              <Label>Category <span className="font-normal text-muted-foreground">(for organizing — like email)</span></Label>
              <Input list="wa-folders" value={form.folder} onChange={(e) => setForm((f) => ({ ...f, folder: e.target.value }))} placeholder="e.g. CPHQ, CIC offers — type or pick, optional" />
              <datalist id="wa-folders">{folders.map((c) => <option key={c.name} value={c.name} />)}</datalist>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Language</Label><Input value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))} placeholder="ar / en_US" /></div>
              <div className="space-y-1.5"><Label>Type <span className="font-normal text-muted-foreground">(Meta)</span></Label>
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent position="popper"><SelectItem value="marketing">Marketing</SelectItem><SelectItem value="utility">Utility</SelectItem><SelectItem value="authentication">Authentication</SelectItem></SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5"><Label>Body preview (use {"{{1}}"} for variables)</Label><Textarea rows={4} dir={form.language.startsWith("ar") ? "rtl" : "ltr"} value={form.body} onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))} /></div>

            {/* Header media */}
            <input ref={tplFileRef} type="file" accept="image/*,video/*,.pdf" className="hidden" onChange={onTplHeaderFile} />
            <div className="space-y-1.5">
              <Label>Header media <span className="font-normal text-muted-foreground">(optional — image, video or PDF)</span></Label>
              {form.headerUrl ? (
                <div className="flex items-start gap-3 rounded-lg border border-border/60 bg-muted/30 p-3">
                  <div className="min-w-0 flex-1">
                    <MediaPreview media={{ url: form.headerUrl, kind: form.headerKind, mime: "", filename: form.headerFilename }} />
                  </div>
                  <Button variant="ghost" size="icon" className="size-8" title="Remove" onClick={() => setForm((p) => ({ ...p, headerUrl: "", headerKind: "", headerFilename: "" }))}><X className="size-4" /></Button>
                </div>
              ) : (
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => tplFileRef.current?.click()} disabled={tplUploading}>
                  {tplUploading ? <Loader2 className="size-4 animate-spin" /> : <Paperclip className="size-4" />} {tplUploading ? "Uploading…" : "Attach image / video / PDF"}
                </Button>
              )}
              <p className="text-[11px] text-muted-foreground">
                Sent as the template&apos;s header on every campaign send. The Meta template must be approved <span className="font-medium">with a matching media header</span>. Voice/audio isn&apos;t supported by Meta template headers.
              </p>
            </div>

            <div className="space-y-1.5"><Label>Number of variables</Label><Input type="number" min={0} value={form.variables} onChange={(e) => setForm((f) => ({ ...f, variables: Number(e.target.value) }))} className="w-24" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>Cancel</Button>
            <Button onClick={save} disabled={saving} className="gap-1.5">{saving && <Loader2 className="size-4 animate-spin" />}{editing ? "Save" : "Add"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function WaCatRow({ label, count, active, onClick, onRename, onDelete }: { label: string; count: number; active: boolean; onClick: () => void; onRename?: () => void; onDelete?: () => void }) {
  return (
    <div className={cn("group flex items-center gap-1 rounded-lg pe-1 transition", active ? "bg-primary/10" : "hover:bg-muted/60")}>
      <button onClick={onClick} className="flex min-w-0 flex-1 items-center justify-between gap-2 px-2.5 py-1.5 text-left">
        <span className={cn("truncate text-sm", active ? "font-semibold text-primary" : "text-foreground")}>{label}</span>
        <span className={cn("shrink-0 rounded-full px-1.5 text-[11px] font-semibold tabular-nums", active ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground")}>{count}</span>
      </button>
      {(onRename || onDelete) && (
        <span className="flex shrink-0 items-center opacity-0 transition group-hover:opacity-100">
          {onRename && <button type="button" title="Rename" onClick={onRename} className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Pencil className="size-3" /></button>}
          {onDelete && <button type="button" title="Delete" onClick={onDelete} className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"><Trash2 className="size-3" /></button>}
        </span>
      )}
    </div>
  );
}
