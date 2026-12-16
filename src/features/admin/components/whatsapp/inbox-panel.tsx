"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  MessageSquare,
  Send,
  Plus,
  Trash2,
  Loader2,
  Users,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Clock,
  CheckCheck,
  ArrowLeft,
  Search,
  Info,
  StickyNote,
  Check,
  Mail,
  CalendarDays,
  Tag,
  X,
  Paperclip,
  Mic,
  Clock3,
  Sparkles,
  ScrollText,
  Gauge,
  Ban,
} from "lucide-react";
import { dal } from "@/lib/dal";
import type {
  WaGroup,
  WaTemplate,
  WaConversation,
  WaThread,
  WaList,
} from "@/lib/dal/whatsapp";
import { fmtDur } from "@/features/admin/components/whatsapp-shared";
import { cn } from "@/lib/utils";
import { useConfirm } from "@/hooks/use-confirm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fmtTime, toLocalInput, fmtDay, QUICK_REPLIES, InboxFilter, TEMP, isPlaceholderText, DaySep, WaMedia, Field2 } from "@/features/admin/components/whatsapp/inbox-helpers";
import { ManageListsDialog, SendListMessageDialog, NewConversationDialog } from "@/features/admin/components/whatsapp/inbox-dialogs";
import { useVoiceRecorder } from "@/features/admin/components/whatsapp/use-voice-recorder";

export type ListMessageDraft = { name: string; mode: "text" | "template"; text: string; templateName: string; params: string[] };

export type NewConversationDraft = { phone: string; name: string; tplName: string; params: string[] };

export function InboxPanel({ templates, connected, confirm }: { templates: WaTemplate[]; connected: boolean; confirm: ReturnType<typeof useConfirm>["confirm"] }) {
  const [convos, setConvos] = React.useState<WaConversation[]>([]);
  const [active, setActive] = React.useState<string | null>(null);
  const [thread, setThread] = React.useState<WaThread | null>(null);
  const [text, setText] = React.useState("");
  const [note, setNote] = React.useState("");
  const [mode, setMode] = React.useState<"reply" | "note">("reply");
  const [sending, setSending] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState<InboxFilter>("open");
  const [showInfo, setShowInfo] = React.useState(true);
  const [quickOpen, setQuickOpen] = React.useState(false);
  const [allLabels, setAllLabels] = React.useState<string[]>([]);
  const [labelFilter, setLabelFilter] = React.useState<string | null>(null);
  const [labelInput, setLabelInput] = React.useState("");
  const [lists, setLists] = React.useState<WaList[]>([]);
  const [listFilter, setListFilter] = React.useState<string | null>(null);
  const [manageOpen, setManageOpen] = React.useState(false);
  const [listMsg, setListMsg] = React.useState<ListMessageDraft | null>(null);
  const openListMsg = (name: string) => setListMsg({ name, mode: "text", text: "", templateName: templates[0]?.name ?? "", params: Array.from({ length: templates[0]?.variables ?? 0 }, (_, i) => (i === 0 ? "{{name}}" : "")) });
  const [newListName, setNewListName] = React.useState("");
  const [selected, setSelected] = React.useState<string[]>([]);
  const [bulkList, setBulkList] = React.useState("");
  const [groups, setGroups] = React.useState<WaGroup[]>([]);
  const [newOpen, setNewOpen] = React.useState(false);
  const [nc, setNc] = React.useState<NewConversationDraft>({ phone: "", name: "", tplName: templates[0]?.name ?? "", params: [] });
  const [uploading, setUploading] = React.useState(false);
  const [aiBusy, setAiBusy] = React.useState<"summary" | "suggest" | "intent" | null>(null);
  const [aiPanel, setAiPanel] = React.useState<{ action: "summary" | "intent"; text: string } | null>(null);
  const [fuEdit, setFuEdit] = React.useState(false);
  const [fuDate, setFuDate] = React.useState("");
  const [fuNote, setFuNote] = React.useState("");
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => { const id = window.setInterval(() => setNow(Date.now()), 30_000); return () => window.clearInterval(id); }, []);
  const bottomRef = React.useRef<HTMLDivElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  // Size the inbox to fill from its top edge to the viewport bottom, so the reply
  // box is always visible regardless of page chrome height or browser zoom.
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [boxH, setBoxH] = React.useState<number | undefined>(undefined);
  React.useEffect(() => {
    const recalc = () => {
      const el = wrapRef.current; if (!el) return;
      const top = el.getBoundingClientRect().top;
      setBoxH(Math.max(420, Math.round(window.innerHeight - top - 16)));
    };
    const raf = window.requestAnimationFrame(recalc);
    window.addEventListener("resize", recalc);
    return () => { window.cancelAnimationFrame(raf); window.removeEventListener("resize", recalc); };
  }, []);

  const loadConvos = React.useCallback(async () => {
    const [r, l, ls] = await Promise.all([dal.whatsapp.fetchConversations(), dal.whatsapp.fetchLabels(), dal.whatsapp.fetchLists()]);
    if (r.ok) setConvos(r.data);
    if (l.ok) setAllLabels(l.data);
    if (ls.ok) setLists(ls.data);
  }, []);
  const loadThread = React.useCallback(async (phone: string) => { const r = await dal.whatsapp.fetchThread(phone); if (r.ok) setThread(r.data); }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- loaders setState only after an await
  React.useEffect(() => { loadConvos(); const id = window.setInterval(loadConvos, 12_000); return () => window.clearInterval(id); }, [loadConvos]);
  React.useEffect(() => {
    if (!active) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loaders setState only after an await
    loadThread(active); dal.whatsapp.markConversationRead(active).then(loadConvos);
    const id = window.setInterval(() => loadThread(active), 8_000);
    return () => window.clearInterval(id);
  }, [active, loadThread, loadConvos]);
  React.useEffect(() => { bottomRef.current?.scrollIntoView({ block: "end" }); }, [thread?.messages.length]);

  const sendFile = React.useCallback(async (file: File, voice = false) => {
    if (!active) return;
    setUploading(true);
    const r = await dal.whatsapp.sendMedia(active, file, { voice });
    setUploading(false);
    if (!r.ok) { toast.error(r.error); return; }
    loadThread(active); loadConvos();
  }, [active, loadThread, loadConvos]);

  const { recording, recSecs, startRec, stopRec } = useVoiceRecorder((file) => sendFile(file, true));

  const onPickFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      if (f.size > 25 * 1024 * 1024) { toast.error("File too large (max 25MB)"); }
      else sendFile(f);
    }
    e.target.value = "";
  };

  const q = search.trim().toLowerCase();
  const filtered = convos.filter((c) => {
    // Blocked contacts stay out of every view except their own filter.
    if (filter !== "blocked" && c.blocked) return false;
    if (filter === "blocked" && !c.blocked) return false;
    if (filter === "open" && c.status === "resolved") return false;
    if (filter === "unread" && (!c.unread || c.status === "resolved")) return false;
    if (filter === "resolved" && c.status !== "resolved") return false;
    if (filter === "hot" && (c.temperature !== "hot" || c.status === "resolved")) return false;
    if (filter === "due" && !c.followUpAt) return false;
    if (labelFilter && !(c.labels || []).includes(labelFilter)) return false;
    if (listFilter && !(c.lists || []).includes(listFilter)) return false;
    if (q && !`${c.name} ${c.phone} ${c.lastMessage} ${(c.labels || []).join(" ")} ${(c.lists || []).join(" ")}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const blockedCount = convos.filter((c) => c.blocked).length;
  const unreadCount = convos.filter((c) => c.unread > 0 && c.status !== "resolved" && !c.blocked).length;
  const hotCount = convos.filter((c) => c.temperature === "hot" && c.status !== "resolved").length;
  const nowMs = now;
  const dueCount = convos.filter((c) => c.followUpAt && new Date(c.followUpAt).getTime() < nowMs).length;
  // When viewing Hot leads, surface the highest score first; Due → soonest reminder first.
  const shown = filter === "hot" ? [...filtered].sort((a, b) => (b.score || 0) - (a.score || 0))
    : filter === "due" ? [...filtered].sort((a, b) => new Date(a.followUpAt || 0).getTime() - new Date(b.followUpAt || 0).getTime())
    : filtered;

  const startNew = async () => {
    const phone = nc.phone.replace(/\D/g, "");
    if (phone.length < 8) { toast.error("Enter a valid number with country code"); return; }
    if (!nc.tplName) { toast.error("Pick a template"); return; }
    setSending(true);
    const t = templates.find((x) => x.name === nc.tplName);
    const r = await dal.whatsapp.startConversation({ phone, name: nc.name, templateName: nc.tplName, language: t?.language ?? "ar", params: nc.params });
    setSending(false);
    if (!r.ok) { toast.error(r.error); return; }
    toast.success("Conversation started");
    setNewOpen(false); setNc({ phone: "", name: "", tplName: templates[0]?.name ?? "", params: [] });
    await loadConvos(); setActive(phone); setMode("reply");
  };

  const applyLabels = async (next: string[]) => {
    if (!active) return;
    const r = await dal.whatsapp.setLabels(active, next);
    if (!r.ok) { toast.error(r.error); return; }
    setThread((t) => (t ? { ...t, labels: next } : t));
    loadConvos();
  };
  const removeLabel = (l: string) => applyLabels((thread?.labels || []).filter((x) => x !== l));
  const addLabel = (l: string) => { const v = l.trim(); if (v && !(thread?.labels || []).includes(v)) applyLabels([...(thread?.labels || []), v]); setLabelInput(""); };

  const refreshLists = async () => { const ls = await dal.whatsapp.fetchLists(); if (ls.ok) setLists(ls.data); };
  React.useEffect(() => { dal.whatsapp.fetchGroups().then((r) => { if (r.ok) setGroups(r.data); }); }, []);
  const setContactGroupFn = async (group: string, add: boolean) => {
    if (!active) return;
    const r = await dal.whatsapp.setContactGroup(active, group, add);
    if (!r.ok) { toast.error(r.error); return; }
    toast.success(add ? `Added to “${group}” — drip will start` : `Removed from “${group}”`);
    loadThread(active); loadConvos();
  };
  const toggleSelect = (phone: string) => setSelected((s) => (s.includes(phone) ? s.filter((x) => x !== phone) : [...s, phone]));
  const addSelectedToList = async () => {
    if (!bulkList || selected.length === 0) return;
    const results = await Promise.all(selected.map((phone) => {
      const c = convos.find((x) => x.phone === phone);
      const next = [...new Set([...(c?.lists || []), bulkList])];
      return dal.whatsapp.setConversationLists(phone, next);
    }));
    const failed = results.filter((r) => !r.ok).length;
    if (failed) toast.error(`${failed} of ${selected.length} failed`);
    else toast.success(`Added ${selected.length} chat${selected.length === 1 ? "" : "s"} to “${bulkList}”`);
    setSelected([]); setBulkList("");
    loadConvos(); refreshLists(); if (active) loadThread(active);
  };
  const toggleConvList = async (name: string) => {
    if (!active) return;
    const cur = thread?.lists || [];
    const next = cur.includes(name) ? cur.filter((x) => x !== name) : [...cur, name];
    const r = await dal.whatsapp.setConversationLists(active, next);
    if (!r.ok) { toast.error(r.error); return; }
    setThread((t) => (t ? { ...t, lists: next } : t));
    refreshLists(); loadConvos();
  };
  const createList = async (name: string) => {
    const v = name.trim(); if (!v) return;
    const r = await dal.whatsapp.createList(v);
    if (!r.ok) { toast.error(r.error); return; }
    setNewListName(""); toast.success("List created"); refreshLists();
  };
  const renameListFn = async (oldName: string, to: string) => {
    const v = to.trim(); if (!v || v === oldName) return;
    const r = await dal.whatsapp.renameList(oldName, v);
    if (!r.ok) { toast.error(r.error); return; }
    if (listFilter === oldName) setListFilter(v);
    toast.success("List renamed"); refreshLists(); loadConvos(); if (active) loadThread(active);
  };
  const deleteListFn = async (name: string) => {
    if (!(await confirm({ title: "Delete list", description: `“${name}” will be removed from all conversations.`, confirmText: "Delete", variant: "destructive" }))) return;
    const r = await dal.whatsapp.deleteList(name);
    if (!r.ok) { toast.error(r.error); return; }
    if (listFilter === name) setListFilter(null);
    toast.success("List deleted"); refreshLists(); loadConvos(); if (active) loadThread(active);
  };
  const sendToList = async () => {
    if (!listMsg) return;
    if (listMsg.mode === "text" && !listMsg.text.trim()) return;
    if (listMsg.mode === "template" && !listMsg.templateName) { toast.error("Pick a template"); return; }
    const payload = listMsg.mode === "template"
      ? { templateName: listMsg.templateName, language: templates.find((t) => t.name === listMsg.templateName)?.language ?? "ar", params: listMsg.params }
      : { text: listMsg.text.trim() };
    setSending(true);
    const r = await dal.whatsapp.sendListMessage(listMsg.name, payload);
    setSending(false);
    if (!r.ok) { toast.error(r.error); return; }
    const { sent, skipped, failed } = r.data;
    toast.success(`Sent to ${sent}${skipped ? ` · ${skipped} skipped (window closed)` : ""}${failed ? ` · ${failed} failed` : ""}`);
    setListMsg(null);
  };

  const sendReply = async () => {
    if (!active || !text.trim()) return;
    setSending(true);
    const r = await dal.whatsapp.replyText(active, text.trim());
    setSending(false);
    if (!r.ok) { toast.error(r.error); return; }
    setText("");
    loadThread(active); loadConvos();
  };
  const runAi = async (action: "summary" | "suggest" | "intent") => {
    if (!active || aiBusy) return;
    setAiBusy(action);
    const r = await dal.whatsapp.aiCopilot(active, action);
    setAiBusy(null);
    if (!r.ok) { toast.error(r.error); return; }
    if (!r.data.ok) { toast.error(r.data.error || "AI error"); return; }
    if (action === "suggest") {
      setMode("reply");
      setText((t) => (t.trim() ? t.trim() + "\n" : "") + r.data.result);
      toast.success("تم إدراج الرد المقترح — راجعه قبل الإرسال");
    } else {
      setAiPanel({ action, text: r.data.result });
    }
  };
  const saveFollowUp = async () => {
    if (!active || !fuDate) return;
    const r = await dal.whatsapp.setFollowUp(active, { at: new Date(fuDate).toISOString(), note: fuNote.trim() });
    if (!r.ok) { toast.error(r.error); return; }
    toast.success("تم ضبط التذكير");
    setFuEdit(false); setFuNote(""); loadThread(active); loadConvos();
  };
  const removeFollowUp = async () => {
    if (!active) return;
    const r = await dal.whatsapp.clearFollowUp(active);
    if (!r.ok) { toast.error(r.error); return; }
    setFuEdit(false); loadThread(active); loadConvos();
  };
  const saveNote = async () => {
    if (!active || !note.trim()) return;
    setSending(true);
    const r = await dal.whatsapp.addNote(active, note.trim());
    setSending(false);
    if (!r.ok) { toast.error(r.error); return; }
    setNote(""); loadThread(active);
  };
  const toggleResolve = async () => {
    if (!active || !thread) return;
    const next = thread.status === "resolved" ? "open" : "resolved";
    const r = await dal.whatsapp.setConversationStatus(active, next);
    if (!r.ok) { toast.error(r.error); return; }
    toast.success(next === "resolved" ? "Resolved" : "Reopened");
    loadThread(active); loadConvos();
  };

  /** Block/unblock the open contact — blocked numbers can't receive messages and their inbound is dropped. */
  const toggleBlock = async () => {
    if (!active || !thread) return;
    const next = !thread.blocked;
    if (next && !window.confirm(`Block +${active}?\n\nTheir incoming messages will be ignored, and no reply or campaign can be sent to this number until you unblock them.`)) return;
    const r = await dal.whatsapp.setConversationBlocked(active, next);
    if (!r.ok) { toast.error(r.error); return; }
    toast.success(next ? "Contact blocked" : "Contact unblocked");
    loadThread(active); loadConvos();
  };

  const activeConvo = convos.find((c) => c.phone === active);
  const contact = thread?.contact;

  // Precompute which message starts a new day (for date separators).
  const daySep = new Map<string, string>();
  { let ld = ""; for (const m of thread?.messages ?? []) { const d = fmtDay(m.at); if (d && d !== ld) { ld = d; daySep.set(m.id, d); } } }
  const cols = showInfo && active ? "lg:grid-cols-[390px_1fr_280px]" : "lg:grid-cols-[390px_1fr]";

  return (
    <div ref={wrapRef} style={boxH ? { height: boxH } : undefined} className={cn("grid gap-0 overflow-hidden rounded-2xl border border-border/70 min-h-[420px] [grid-template-rows:minmax(0,1fr)]", !boxH && "h-[calc(100dvh_-_200px)]", cols)}>
      {/* ── Conversation list ── */}
      <div className={cn("flex min-h-0 flex-col border-e border-border/60 bg-card", active && "hidden lg:flex")}>
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/60 px-3">
          <p className="text-sm font-semibold">Conversations{convos.length ? ` · ${convos.length}` : ""}</p>
          <Button size="sm" className="h-8 gap-1.5" onClick={() => { const t = templates[0]; setNc({ phone: "", name: "", tplName: t?.name ?? "", params: Array.from({ length: t?.variables ?? 0 }, (_, i) => (i === 0 ? "{{name}}" : "")) }); setNewOpen(true); }}><Plus className="size-3.5" /> New</Button>
        </div>
        <div className="space-y-2 border-b border-border/60 p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name / number / label…" className="ps-8" />
          </div>
          <div className="flex flex-wrap gap-1">
            {([["open", "Open"], ["hot", `🔥 Hot${hotCount ? ` ${hotCount}` : ""}`], ["due", `⏰ Due${dueCount ? ` ${dueCount}` : ""}`], ["unread", `Unread${unreadCount ? ` ${unreadCount}` : ""}`], ["resolved", "Resolved"], ["blocked", `🚫 Blocked${blockedCount ? ` ${blockedCount}` : ""}`]] as [InboxFilter, string][]).map(([k, l]) => (
              <button key={k} type="button" onClick={() => setFilter(k)} className={cn("rounded-full px-2.5 py-1 text-xs font-medium transition-colors", filter === k ? (k === "hot" ? "bg-red-500 text-white" : k === "due" ? "bg-amber-500 text-white" : "bg-primary text-primary-foreground") : k === "hot" && hotCount ? "bg-red-500/10 text-red-600 hover:bg-red-500/20 dark:text-red-400" : k === "due" && dueCount ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 dark:text-amber-400" : "bg-muted text-muted-foreground hover:bg-muted/70")}>{l}</button>
            ))}
          </div>
          {allLabels.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {labelFilter && <button type="button" onClick={() => setLabelFilter(null)} className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary"><X className="size-2.5" /> {labelFilter}</button>}
              {!labelFilter && allLabels.slice(0, 8).map((l) => (
                <button key={l} type="button" onClick={() => setLabelFilter(l)} className="inline-flex items-center gap-1 rounded-full border border-border/70 px-2 py-0.5 text-[10px] text-muted-foreground hover:bg-muted"><Tag className="size-2.5" /> {l}</button>
              ))}
            </div>
          )}
          {/* Lists (segments) */}
          <div className="flex flex-wrap items-center gap-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground"><Users className="size-3" /> Lists</span>
            {lists.map((l) => (
              <button key={l.name} type="button" onClick={() => setListFilter(listFilter === l.name ? null : l.name)}
                className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] transition-colors",
                  listFilter === l.name ? "border-primary bg-primary/10 font-medium text-primary" : "border-border/70 text-muted-foreground hover:bg-muted")}>
                {l.name} <span className="tabular-nums opacity-70">{l.count}</span>
              </button>
            ))}
            <button type="button" onClick={() => setManageOpen(true)} title="Manage lists" className="grid size-5 place-items-center rounded-full border border-dashed border-border/70 text-muted-foreground hover:bg-muted hover:text-foreground"><Plus className="size-3" /></button>
          </div>
          {listFilter && (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-primary/10 px-2.5 py-1.5">
              <span className="truncate text-[11px] font-medium text-primary">Filtering “{listFilter}”</span>
              <Button size="sm" className="h-7 gap-1.5 px-2 text-[11px]" onClick={() => openListMsg(listFilter)}><Send className="size-3" /> Message list</Button>
            </div>
          )}
        </div>
        {/* Bulk add-to-list bar */}
        {selected.length > 0 && (
          <div className="flex items-center gap-2 border-b border-border/60 bg-primary/5 px-3 py-2">
            <span className="whitespace-nowrap text-xs font-semibold text-primary">{selected.length} selected</span>
            <Select value={bulkList} onValueChange={setBulkList}>
              <SelectTrigger className="h-8 flex-1 text-xs"><SelectValue placeholder={lists.length ? "Add to list…" : "No lists yet — create one"} /></SelectTrigger>
              <SelectContent position="popper">{lists.map((l) => <SelectItem key={l.name} value={l.name}>{l.name}</SelectItem>)}</SelectContent>
            </Select>
            <Button size="sm" className="h-8 shrink-0" disabled={!bulkList} onClick={addSelectedToList}>Add</Button>
            <button type="button" onClick={() => { setSelected([]); setBulkList(""); }} title="Clear selection" className="shrink-0 text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {shown.length === 0 ? (
            <p className="p-6 text-center text-sm text-muted-foreground">{convos.length === 0 ? (connected ? "No conversations yet — they appear when a customer messages your WhatsApp number." : "Connect the Cloud API + webhook to receive messages.") : filter === "hot" ? "No hot leads right now." : filter === "due" ? "لا توجد متابعات مجدولة." : "No conversations match."}</p>
          ) : shown.map((c) => {
            const checked = selected.includes(c.phone);
            return (
            <div key={c.phone}
              className={cn("group flex w-full items-center border-b border-s-2 border-border/40 transition-colors", (TEMP[c.temperature] ?? TEMP.cold).accent, active === c.phone ? "bg-primary/10" : checked ? "bg-primary/[0.04]" : "hover:bg-muted/50")}>
              <button type="button" title="Select chat" onClick={() => toggleSelect(c.phone)}
                className={cn("ms-3 grid size-5 shrink-0 place-items-center rounded border transition", checked ? "border-primary bg-primary text-primary-foreground opacity-100" : cn("border-border/60 text-transparent", selected.length > 0 ? "opacity-100" : "opacity-0 group-hover:opacity-100"))}>
                <Check className="size-3.5" />
              </button>
              <button type="button" onClick={() => { setActive(c.phone); setMode("reply"); setAiPanel(null); setFuEdit(false); }}
                className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-start">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#25D366]/12 text-sm font-bold text-[#128C7E]">{(c.name || c.phone).charAt(0).toUpperCase()}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">{c.blocked ? <Ban className="me-1 inline size-3.5 text-destructive" /> : c.temperature === "hot" && <span title={`Hot lead · ${c.score}/100`}>🔥 </span>}{c.name || `+${c.phone}`}</span>
                    <span className="shrink-0 text-[10px] text-muted-foreground">{fmtTime(c.lastMessageAt)}</span>
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-muted-foreground">{c.lastDirection === "out" ? "↩ " : ""}{c.lastMessage}</span>
                    {c.status === "resolved" ? <CheckCircle2 className="size-3.5 shrink-0 text-success" /> : c.unread > 0 ? <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#25D366] text-[10px] font-bold text-white">{c.unread}</span> : null}
                  </span>
                  {(c.followUpAt || (c.labels || []).length > 0 || (c.lists || []).length > 0) && (
                    <span className="mt-1 flex flex-wrap gap-1">
                      {c.followUpAt && (() => { const od = new Date(c.followUpAt).getTime() < nowMs; return (
                        <span title={`متابعة: ${new Date(c.followUpAt).toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" })}`} className={cn("inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9px] font-medium", od ? "bg-red-500/15 text-red-600 dark:text-red-400" : "bg-amber-500/15 text-amber-700 dark:text-amber-400")}><Clock3 className="size-2" />{od ? "متأخر" : fmtDay(c.followUpAt)}</span>
                      ); })()}
                      {(c.lists || []).slice(0, 3).map((l) => <span key={`li-${l}`} className="inline-flex items-center gap-0.5 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 dark:text-emerald-400"><Users className="size-2" />{l}</span>)}
                      {(c.labels || []).slice(0, 3).map((l) => <span key={`la-${l}`} className="rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-medium text-primary">{l}</span>)}
                    </span>
                  )}
                </span>
              </button>
            </div>
            );
          })}
        </div>
      </div>

      {/* ── Thread ── */}
      <div className={cn("flex min-h-0 min-w-0 flex-col bg-[#efeae2]/40 dark:bg-muted/20", !active && "hidden lg:flex")}>
        {!active ? (
          <div className="grid flex-1 place-items-center p-8 text-center text-sm text-muted-foreground">
            <div><MessageSquare className="mx-auto mb-2 size-8 opacity-40" />Select a conversation to view the chat.</div>
          </div>
        ) : (
          <>
            <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border/60 bg-card px-4">
              <button type="button" className="lg:hidden" onClick={() => { setActive(null); setThread(null); }}><ArrowLeft className="size-5" /></button>
              <span className="grid size-9 place-items-center rounded-full bg-[#25D366]/12 text-sm font-bold text-[#128C7E]">{(activeConvo?.name || active).charAt(0).toUpperCase()}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{activeConvo?.name || contact?.name || `+${active}`}</p>
                <p className="text-[11px] text-muted-foreground">+{active}</p>
              </div>
              {thread?.blocked
                ? <Badge variant="secondary" className="gap-1 bg-destructive/12 text-destructive"><Ban className="size-3" /> blocked</Badge>
                : thread && (thread.windowOpen
                  ? <Badge className="gap-1 bg-success/12 text-success"><CheckCircle2 className="size-3" /> open window</Badge>
                  : <Badge variant="secondary" className="gap-1"><Clock className="size-3" /> 24h closed</Badge>)}
              {!thread?.blocked && (
                <Button variant="outline" size="sm" className="gap-1.5" onClick={toggleResolve}>
                  {thread?.status === "resolved" ? <><X className="size-3.5" /> Reopen</> : <><Check className="size-3.5" /> Resolve</>}
                </Button>
              )}
              <Button
                variant={thread?.blocked ? "outline" : "ghost"}
                size={thread?.blocked ? "sm" : "icon"}
                className={cn(thread?.blocked ? "gap-1.5" : "size-8 text-muted-foreground hover:text-destructive")}
                title={thread?.blocked ? "Unblock this contact" : "Block this contact"}
                onClick={toggleBlock}
              >
                {thread?.blocked ? <><Ban className="size-3.5" /> Unblock</> : <Ban className="size-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="size-8" title="Client info" onClick={() => setShowInfo((s) => !s)}><Info className="size-4" /></Button>
            </div>

            <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto p-4">
              {thread?.messages.map((m) => {
                const sep = daySep.get(m.id) || null;
                if (m.direction === "note") {
                  return (
                    <React.Fragment key={m.id}>
                      {sep && <DaySep label={sep} />}
                      <div className="flex justify-center">
                        <div className="max-w-[80%] rounded-lg border border-amber-300/50 bg-amber-50 px-3 py-1.5 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-300">
                          <span className="inline-flex items-center gap-1 font-semibold"><StickyNote className="size-3" /> ملاحظة داخلية{m.author ? ` · ${m.author}` : ""}</span>
                          <p className="mt-0.5 whitespace-pre-wrap" dir="auto">{m.text}</p>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                }
                return (
                  <React.Fragment key={m.id}>
                    {sep && <DaySep label={sep} />}
                    <div className={cn("flex", m.direction === "out" ? "justify-end" : "justify-start")}>
                      <div className={cn("max-w-[75%] rounded-2xl px-3 py-2 text-sm shadow-sm", m.direction === "out" ? "bg-[#dcf8c6] text-[#0a1424] dark:bg-[#005c4b] dark:text-white" : "bg-card")}>
                        {m.mediaUrl && <WaMedia url={m.mediaUrl} type={m.type} mime={m.mime} filename={m.filename} />}
                        {!(m.mediaUrl && isPlaceholderText(m.text)) && <p className="whitespace-pre-wrap break-words" dir="auto">{m.text}</p>}
                        <p className={cn("mt-0.5 flex items-center justify-end gap-1 text-[10px]", m.direction === "out" ? "text-[#0a1424]/50 dark:text-white/60" : "text-muted-foreground")}>
                          {fmtTime(m.at)}
                          {m.direction === "out" && (m.status === "failed"
                            ? <AlertTriangle className="size-3 text-destructive" />
                            : <CheckCheck className={cn("size-3", m.status === "read" ? "text-sky-500" : "")} />)}
                        </p>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
              <div ref={bottomRef} />
            </div>

            {/* Reply / Note composer — replaced by a banner while the contact is blocked */}
            {thread?.blocked ? (
              <div className="flex flex-wrap items-center justify-center gap-3 border-t border-border/60 bg-destructive/5 p-4 text-center">
                <p className="text-sm text-muted-foreground">
                  <Ban className="me-1.5 inline size-4 text-destructive" />
                  This contact is blocked — incoming messages are ignored and nothing can be sent to them.
                </p>
                <Button variant="outline" size="sm" className="gap-1.5" onClick={toggleBlock}><Ban className="size-3.5" /> Unblock</Button>
              </div>
            ) : (
            <div className="border-t border-border/60 bg-card p-3">
              <div className="mb-2 flex items-center gap-4">
                {(["reply", "note"] as const).map((mk) => (
                  <button key={mk} type="button" onClick={() => setMode(mk)} className={cn("relative pb-1 text-xs font-semibold transition-colors", mode === mk ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                    {mk === "reply" ? "Reply" : "Internal note"}
                    {mode === mk && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded bg-primary" />}
                  </button>
                ))}
                {mode === "reply" && thread && (
                  <div className="ms-auto flex items-center gap-0.5 rounded-full border border-violet-300/50 bg-violet-50/60 px-1 py-0.5 dark:border-violet-500/30 dark:bg-violet-950/20">
                    <span className="ps-1.5 text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">AI</span>
                    <button type="button" onClick={() => runAi("suggest")} disabled={!!aiBusy} title="اقترح ردًا جاهزًا" className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-100 disabled:opacity-50 dark:text-violet-300 dark:hover:bg-violet-900/40">
                      {aiBusy === "suggest" ? <Loader2 className="size-3.5 animate-spin" /> : <Sparkles className="size-3.5" />} Suggest reply
                    </button>
                    <button type="button" onClick={() => runAi("summary")} disabled={!!aiBusy} title="لخّص المحادثة" className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-100 disabled:opacity-50 dark:text-violet-300 dark:hover:bg-violet-900/40">
                      {aiBusy === "summary" ? <Loader2 className="size-3.5 animate-spin" /> : <ScrollText className="size-3.5" />} Summarize
                    </button>
                    <button type="button" onClick={() => runAi("intent")} disabled={!!aiBusy} title="حلّل نية العميل" className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-100 disabled:opacity-50 dark:text-violet-300 dark:hover:bg-violet-900/40">
                      {aiBusy === "intent" ? <Loader2 className="size-3.5 animate-spin" /> : <Gauge className="size-3.5" />} Intent
                    </button>
                  </div>
                )}
                {mode === "reply" && thread?.windowOpen && (
                  <div className="relative">
                    <Button variant="ghost" size="sm" className="gap-1 text-xs" onClick={() => setQuickOpen((o) => !o)}><Zap className="size-3.5" /> Quick replies</Button>
                    {quickOpen && (
                      <div className="absolute bottom-9 end-0 z-10 w-72 space-y-1 rounded-xl border border-border/70 bg-card p-1.5 shadow-lg">
                        {QUICK_REPLIES.map((qr, i) => (
                          <button key={i} type="button" onClick={() => { setText((t) => (t ? t + "\n" : "") + qr); setQuickOpen(false); }} className="block w-full truncate rounded-lg px-2 py-1.5 text-start text-xs hover:bg-muted" dir="rtl">{qr}</button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {mode === "reply" && aiPanel && (
                <div className="mb-2 rounded-xl border border-violet-300/50 bg-violet-50/50 p-3 dark:border-violet-500/30 dark:bg-violet-950/20">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300">
                      {aiPanel.action === "summary" ? <><ScrollText className="size-3.5" /> ملخص المحادثة</> : <><Gauge className="size-3.5" /> تحليل النية</>}
                    </span>
                    <button type="button" onClick={() => setAiPanel(null)} className="text-violet-500 hover:text-violet-700 dark:hover:text-violet-300"><X className="size-3.5" /></button>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90" dir="auto">{aiPanel.text}</p>
                </div>
              )}

              {mode === "note" ? (
                <div className="flex items-end gap-2">
                  <Textarea rows={1} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a private note (not sent to the customer)…" dir="auto" className="max-h-32 min-h-[42px] resize-none bg-amber-50/50 dark:bg-amber-950/10" />
                  <Button onClick={saveNote} disabled={sending || !note.trim()} variant="secondary" className="shrink-0 gap-1.5">{sending ? <Loader2 className="size-4 animate-spin" /> : <StickyNote className="size-4" />} Note</Button>
                </div>
              ) : (
                recording ? (
                  <div className="flex items-center gap-3 rounded-xl border border-red-300/60 bg-red-50/60 px-3 py-2.5 dark:border-red-500/30 dark:bg-red-950/20">
                    <span className="size-2.5 animate-pulse rounded-full bg-red-500" />
                    <span className="text-sm font-semibold tabular-nums text-red-700 dark:text-red-300">{fmtDur(recSecs)}</span>
                    <span className="text-xs text-muted-foreground">Recording voice…</span>
                    <div className="ms-auto flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="gap-1.5" onClick={() => stopRec(false)}><Trash2 className="size-4" /> Cancel</Button>
                      <Button size="sm" className="gap-1.5" onClick={() => stopRec(true)} disabled={uploading}>{uploading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />} Send</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-end gap-1.5">
                    <input ref={fileInputRef} type="file" hidden onChange={onPickFile}
                      accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip" />
                    <Button variant="ghost" size="icon" className="size-10 shrink-0" title="Attach file" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                      {uploading ? <Loader2 className="size-5 animate-spin" /> : <Paperclip className="size-5" />}
                    </Button>
                    <Textarea rows={1} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendReply(); } }} placeholder="Type a reply…" dir="auto" className="max-h-32 min-h-[42px] resize-none" />
                    {text.trim() ? (
                      <Button onClick={sendReply} disabled={sending} className="size-10 shrink-0 rounded-full p-0">{sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}</Button>
                    ) : (
                      <Button variant="ghost" size="icon" className="size-10 shrink-0" title="Record voice" onClick={startRec} disabled={uploading}><Mic className="size-5" /></Button>
                    )}
                  </div>
                )
              )}
            </div>
            )}
          </>
        )}
      </div>

      {/* ── Client info panel ── */}
      {showInfo && active && (
        <aside className="hidden min-h-0 flex-col border-s border-border/60 bg-card lg:flex">
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/60 px-4">
            <p className="text-sm font-semibold">Client info</p>
            <button type="button" onClick={() => setShowInfo(false)}><X className="size-4 text-muted-foreground" /></button>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm">
            <div className="text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#25D366]/12 text-xl font-bold text-[#128C7E]">{(activeConvo?.name || contact?.name || active).charAt(0).toUpperCase()}</span>
              <p className="mt-2 font-semibold">{activeConvo?.name || contact?.name || "Unknown"}</p>
              <a href={`https://wa.me/${active}`} target="_blank" rel="noopener noreferrer" className="text-xs text-[#128C7E] hover:underline">+{active}</a>
            </div>
            {typeof thread?.score === "number" && (() => {
              const t = TEMP[thread.temperature || "cold"] ?? TEMP.cold;
              return (
                <div className="rounded-xl border border-border/60 p-3">
                  <div className="flex items-center justify-between">
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", t.chip)}>{t.emoji} {t.label} lead</span>
                    <span className="text-sm font-bold tabular-nums">{thread.score}<span className="text-[10px] font-normal text-muted-foreground">/100</span></span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", t.bar)} style={{ width: `${thread.score}%` }} /></div>
                  <p className="mt-1.5 text-[10px] leading-relaxed text-muted-foreground">Auto-scored from buying intent, recency, engagement &amp; unread — higher means more likely to convert.</p>
                </div>
              );
            })()}
            {/* Follow-up reminder */}
            {(() => {
              const fu = thread?.followUpAt ? new Date(thread.followUpAt) : null;
              const overdue = !!fu && fu.getTime() < now;
              if (fuEdit) {
                return (
                  <div className="rounded-xl border border-border/60 p-3">
                    <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold"><Clock3 className="size-3.5" /> تذكير المتابعة</p>
                    <input type="datetime-local" value={fuDate} onChange={(e) => setFuDate(e.target.value)} className="mb-2 w-full rounded-lg border border-input bg-background px-2.5 py-1.5 text-xs" />
                    <Input value={fuNote} onChange={(e) => setFuNote(e.target.value)} placeholder="سبب المتابعة (اختياري)…" dir="auto" className="mb-2 h-8 text-xs" />
                    <div className="flex gap-1.5">
                      <Button size="sm" className="h-7 flex-1 gap-1 text-xs" onClick={saveFollowUp} disabled={!fuDate}><Check className="size-3.5" /> حفظ</Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setFuEdit(false)}>إلغاء</Button>
                    </div>
                  </div>
                );
              }
              if (fu) {
                return (
                  <div className={cn("rounded-xl border p-3", overdue ? "border-red-300/60 bg-red-50/50 dark:border-red-500/30 dark:bg-red-950/20" : "border-border/60")}>
                    <div className="flex items-center justify-between">
                      <span className={cn("inline-flex items-center gap-1.5 text-xs font-semibold", overdue && "text-red-600 dark:text-red-400")}><Clock3 className="size-3.5" /> {overdue ? "متأخر — للمتابعة" : "متابعة مجدولة"}</span>
                      <button type="button" onClick={removeFollowUp} title="تم" className="text-muted-foreground hover:text-success"><CheckCircle2 className="size-4" /></button>
                    </div>
                    <p className="mt-1.5 text-sm font-medium tabular-nums" dir="auto">{fu.toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" })}</p>
                    {thread?.followUpNote && <p className="mt-0.5 text-xs text-muted-foreground" dir="auto">{thread.followUpNote}</p>}
                    <button type="button" onClick={() => { setFuDate(toLocalInput(fu)); setFuNote(thread?.followUpNote || ""); setFuEdit(true); }} className="mt-1.5 text-[11px] text-primary hover:underline">تعديل</button>
                  </div>
                );
              }
              return (
                <button type="button" onClick={() => { setFuDate(toLocalInput(new Date(Date.now() + 864e5))); setFuNote(""); setFuEdit(true); }} className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-border/70 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
                  <Clock3 className="size-3.5" /> جدولة متابعة
                </button>
              );
            })()}
            <Field2 icon={Mail} label="Email" value={contact?.email || "—"} />
            <Field2 icon={CalendarDays} label="Joined" value={contact?.createdAt ? new Date(contact.createdAt).toLocaleDateString() : "—"} />
            <Field2 icon={Info} label="Source" value={contact?.source || "—"} />
            <div>
              <p className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Zap className="size-3.5 text-emerald-600" /> Groups · start drip</p>
              <div className="flex flex-wrap gap-1">
                {(contact?.tags || []).length === 0 && <span className="text-xs text-muted-foreground">Not in any group yet.</span>}
                {(contact?.tags || []).map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">{t}<button type="button" title="Remove from group" onClick={() => setContactGroupFn(t, false)}><X className="size-2.5" /></button></span>
                ))}
              </div>
              <div className="mt-1.5">
                <Select value="" onValueChange={(v) => v && setContactGroupFn(v, true)}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="➕ Add to a group…" /></SelectTrigger>
                  <SelectContent position="popper">
                    {groups.filter((g) => !(contact?.tags || []).includes(g.name)).map((g) => <SelectItem key={g.name} value={g.name}>{g.name} <span className="text-muted-foreground">· {g.phoneCount}</span></SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">Adds this contact to a subscriber group — its WhatsApp &amp; email drip starts on the next cycle.</p>
            </div>
            <div className="border-t border-border/60 pt-3">
              <p className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tag className="size-3.5" /> Labels</p>
              <div className="flex flex-wrap gap-1">
                {(thread?.labels || []).length === 0 && <span className="text-xs text-muted-foreground">None</span>}
                {(thread?.labels || []).map((l) => (
                  <span key={l} className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">{l}<button type="button" onClick={() => removeLabel(l)}><X className="size-2.5" /></button></span>
                ))}
              </div>
              <div className="mt-1.5 flex gap-1">
                <Input value={labelInput} onChange={(e) => setLabelInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addLabel(labelInput); } }} placeholder="Add label…" list="wa-labels" className="h-8 text-xs" />
                <datalist id="wa-labels">{allLabels.map((l) => <option key={l} value={l} />)}</datalist>
                <Button size="sm" variant="outline" className="h-8 shrink-0" onClick={() => addLabel(labelInput)}>Add</Button>
              </div>
            </div>
            {/* Lists membership */}
            <div className="border-t border-border/60 pt-3">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Users className="size-3.5" /> Lists</p>
                <button type="button" onClick={() => setManageOpen(true)} className="text-[10px] font-medium text-primary hover:underline">Manage</button>
              </div>
              {lists.length === 0 ? (
                <p className="text-xs text-muted-foreground">No lists yet — create one to segment contacts.</p>
              ) : (
                <div className="flex flex-wrap gap-1">
                  {lists.map((l) => {
                    const on = (thread?.lists || []).includes(l.name);
                    return (
                      <button key={l.name} type="button" onClick={() => toggleConvList(l.name)}
                        className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] transition-colors",
                          on ? "border-primary bg-primary/10 font-medium text-primary" : "border-border/70 text-muted-foreground hover:bg-muted")}>
                        {on ? <Check className="size-2.5" /> : <Plus className="size-2.5" />} {l.name}
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="mt-1.5 flex gap-1">
                <Input value={newListName} onChange={(e) => setNewListName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const v = newListName.trim(); if (v) { createList(v).then(() => toggleConvList(v)); } } }} placeholder="New list… (adds this contact)" className="h-8 text-xs" />
                <Button size="sm" variant="outline" className="h-8 shrink-0" onClick={() => { const v = newListName.trim(); if (v) createList(v).then(() => toggleConvList(v)); }}>Add</Button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Manage lists */}
      <ManageListsDialog
        manageOpen={manageOpen}
        setManageOpen={setManageOpen}
        newListName={newListName}
        setNewListName={setNewListName}
        createList={createList}
        lists={lists}
        renameListFn={renameListFn}
        deleteListFn={deleteListFn}
        openListMsg={openListMsg}
      />

      {/* Send message to list */}
      <SendListMessageDialog
        listMsg={listMsg}
        setListMsg={setListMsg}
        templates={templates}
        sending={sending}
        sendToList={sendToList}
      />

      {/* New conversation */}
      <NewConversationDialog
        newOpen={newOpen}
        setNewOpen={setNewOpen}
        nc={nc}
        setNc={setNc}
        templates={templates}
        sending={sending}
        startNew={startNew}
      />
    </div>
  );
}
