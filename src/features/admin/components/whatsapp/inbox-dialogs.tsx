"use client";

import * as React from "react";
import {
  Send,
  Plus,
  Trash2,
  Pencil,
  Loader2,
} from "lucide-react";
import type { WaTemplate, WaList } from "@/lib/dal/whatsapp";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { fillPreview } from "@/features/admin/components/whatsapp/fill-preview";
import { ListMessageDraft, NewConversationDraft } from "@/features/admin/components/whatsapp/inbox-panel";

/** Create, rename and delete contact lists, or start a message to one. */
export function ManageListsDialog({ manageOpen, setManageOpen, newListName, setNewListName, createList, lists, renameListFn, deleteListFn, openListMsg }: {
  manageOpen: boolean;
  setManageOpen: (open: boolean) => void;
  newListName: string;
  setNewListName: (name: string) => void;
  createList: (name: string) => Promise<void>;
  lists: WaList[];
  renameListFn: (oldName: string, to: string) => Promise<void>;
  deleteListFn: (name: string) => Promise<void>;
  openListMsg: (name: string) => void;
}) {
  return (
    <Dialog open={manageOpen} onOpenChange={setManageOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Manage lists</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div className="flex gap-2">
            <Input value={newListName} onChange={(e) => setNewListName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); createList(newListName); } }} placeholder="New list name…" />
            <Button className="gap-1.5 shrink-0" onClick={() => createList(newListName)}><Plus className="size-4" /> Add</Button>
          </div>
          {lists.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border/70 p-6 text-center text-sm text-muted-foreground">No lists yet.</p>
          ) : (
            <div className="max-h-72 space-y-1 overflow-y-auto">
              {lists.map((l) => <ManageListRow key={l.name} list={l} onRename={renameListFn} onDelete={deleteListFn} onMessage={() => { setManageOpen(false); openListMsg(l.name); }} />)}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Send free text or an approved template to every member of a list. */
export function SendListMessageDialog({ listMsg, setListMsg, templates, sending, sendToList }: {
  listMsg: ListMessageDraft | null;
  setListMsg: React.Dispatch<React.SetStateAction<ListMessageDraft | null>>;
  templates: WaTemplate[];
  sending: boolean;
  sendToList: () => Promise<void>;
}) {
  return (
    <Dialog open={!!listMsg} onOpenChange={(o) => !o && setListMsg(null)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Message “{listMsg?.name}”</DialogTitle></DialogHeader>
        {listMsg && (() => {
          const ltpl = templates.find((t) => t.name === listMsg.templateName);
          const varCount = ltpl?.variables ?? 0;
          return (
            <div className="space-y-3">
              {/* Text vs Template toggle */}
              <div className="flex gap-1 rounded-lg bg-muted p-1 text-xs">
                {(["text", "template"] as const).map((mk) => (
                  <button key={mk} type="button" onClick={() => setListMsg((m) => (m ? { ...m, mode: mk } : m))}
                    className={cn("flex-1 rounded-md px-2 py-1.5 font-medium transition-colors", listMsg.mode === mk ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                    {mk === "text" ? "Free text (open windows)" : "Template (reaches all)"}
                  </button>
                ))}
              </div>

              {listMsg.mode === "text" ? (
                <>
                  <p className="text-[11px] text-muted-foreground">Sends to everyone in this list whose 24-hour window is open. Contacts outside the window are skipped — use a template to reach them.</p>
                  <Textarea rows={5} value={listMsg.text} onChange={(e) => setListMsg((m) => (m ? { ...m, text: e.target.value } : m))} placeholder="Type your message…" dir="auto" />
                </>
              ) : (
                <>
                  <p className="text-[11px] text-muted-foreground">Sends an approved template to <span className="font-medium">every</span> member of the list (works even outside the 24h window). <code className="rounded bg-muted px-1">{"{{name}}"}</code> is replaced with each contact’s name.</p>
                  <Select value={listMsg.templateName || undefined} onValueChange={(v) => { const t = templates.find((x) => x.name === v); setListMsg((m) => (m ? { ...m, templateName: v, params: Array.from({ length: t?.variables ?? 0 }, (_, i) => (i === 0 ? "{{name}}" : "")) } : m)); }}>
                    <SelectTrigger><SelectValue placeholder={templates.length ? "Pick a template" : "No templates"} /></SelectTrigger>
                    <SelectContent position="popper">{templates.map((t) => <SelectItem key={t.id} value={t.name}>{t.name} · {t.language}</SelectItem>)}</SelectContent>
                  </Select>
                  {ltpl?.body && <p dir={ltpl.language.startsWith("ar") ? "rtl" : "ltr"} className="rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">{fillPreview(ltpl.body, listMsg.params)}</p>}
                  {varCount > 0 && Array.from({ length: varCount }).map((_, i) => (
                    <Input key={i} value={listMsg.params[i] ?? ""} onChange={(e) => setListMsg((m) => (m ? { ...m, params: Array.from({ length: varCount }, (_, j) => (j === i ? e.target.value : m.params[j] ?? "")) } : m))} placeholder={`{{${i + 1}}}${i === 0 ? " — {{name}} allowed" : ""}`} />
                  ))}
                </>
              )}
            </div>
          );
        })()}
        <DialogFooter>
          <Button variant="outline" onClick={() => setListMsg(null)} disabled={sending}>Cancel</Button>
          <Button onClick={sendToList} disabled={sending || (listMsg?.mode === "text" ? !listMsg?.text.trim() : !listMsg?.templateName)} className="gap-1.5">{sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />} Send</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Start a chat with a new number, which needs an approved template. */
export function NewConversationDialog({ newOpen, setNewOpen, nc, setNc, templates, sending, startNew }: {
  newOpen: boolean;
  setNewOpen: (open: boolean) => void;
  nc: NewConversationDraft;
  setNc: React.Dispatch<React.SetStateAction<NewConversationDraft>>;
  templates: WaTemplate[];
  sending: boolean;
  startNew: () => Promise<void>;
}) {
  return (
    <Dialog open={newOpen} onOpenChange={setNewOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>New conversation</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Starting a chat with a number that hasn’t messaged you first requires an approved template.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label>Phone (country code) <span className="text-destructive">*</span></Label><Input value={nc.phone} onChange={(e) => setNc((s) => ({ ...s, phone: e.target.value }))} placeholder="9665xxxxxxxx" className="font-mono" /></div>
            <div className="space-y-1.5"><Label>Name (optional)</Label><Input value={nc.name} onChange={(e) => setNc((s) => ({ ...s, name: e.target.value }))} /></div>
          </div>
          <div className="space-y-1.5">
            <Label>Template <span className="text-destructive">*</span></Label>
            <Select value={nc.tplName} onValueChange={(v) => { const t = templates.find((x) => x.name === v); setNc((s) => ({ ...s, tplName: v, params: Array.from({ length: t?.variables ?? 0 }, (_, i) => (i === 0 ? "{{name}}" : "")) })); }}>
              <SelectTrigger><SelectValue placeholder={templates.length ? "Pick a template" : "No templates"} /></SelectTrigger>
              <SelectContent position="popper">{templates.map((t) => <SelectItem key={t.id} value={t.name}>{t.name} · {t.language}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          {nc.params.map((p, i) => (
            <Input key={i} value={p} onChange={(e) => setNc((s) => ({ ...s, params: s.params.map((x, j) => (j === i ? e.target.value : x)) }))} placeholder={`{{${i + 1}}} — {{name}} allowed`} />
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setNewOpen(false)} disabled={sending}>Cancel</Button>
          <Button onClick={startNew} disabled={sending} className="gap-1.5">{sending && <Loader2 className="size-4 animate-spin" />}<Send className="size-4" /> Start</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ManageListRow({ list, onRename, onDelete, onMessage }: { list: WaList; onRename: (oldName: string, to: string) => void; onDelete: (name: string) => void; onMessage: () => void }) {
  const [editing, setEditing] = React.useState(false);
  const [val, setVal] = React.useState(list.name);
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border/60 px-2.5 py-1.5">
      {editing ? (
        <>
          <Input value={val} autoFocus onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { onRename(list.name, val); setEditing(false); } if (e.key === "Escape") { setEditing(false); setVal(list.name); } }} className="h-7 text-sm" />
          <Button size="sm" className="h-7 shrink-0" onClick={() => { onRename(list.name, val); setEditing(false); }}>Save</Button>
        </>
      ) : (
        <>
          <span className="min-w-0 flex-1 truncate text-sm font-medium">{list.name}</span>
          <span className="shrink-0 rounded-full bg-muted px-1.5 text-[11px] font-semibold tabular-nums text-muted-foreground">{list.count}</span>
          <Button size="sm" variant="outline" className="h-7 shrink-0 gap-1 px-2 text-[11px]" disabled={!list.count} onClick={onMessage}><Send className="size-3" /> Message</Button>
          <button type="button" title="Rename" onClick={() => { setVal(list.name); setEditing(true); }} className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted"><Pencil className="size-3.5" /></button>
          <button type="button" title="Delete" onClick={() => onDelete(list.name)} className="grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"><Trash2 className="size-3.5" /></button>
        </>
      )}
    </div>
  );
}
