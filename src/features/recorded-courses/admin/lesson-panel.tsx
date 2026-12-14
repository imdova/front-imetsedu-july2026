"use client";

import * as React from "react";
import {
  CircleCheck, CircleHelp, Clock, FileText, Layers, Library, Loader2, PlayCircle, Search, Trash2, TriangleAlert,
  Upload, Video, X,
} from "lucide-react";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import * as recorded from "@/lib/dal/recorded";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Field, NativeSelect, useAction } from "./shared";
import { CARD } from "./ui";

const API = process.env.NEXT_PUBLIC_API_URL || "https://main-api.imetsedu.com";

/** 1850 → "30:50", 4972 → "1:22:52". */
export function clock(seconds: number): string {
  if (!seconds) return "";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

/** The reverse of `clock`; null when it is not a time. */
function parseClock(text: string): number | null {
  if (!text.trim()) return 0;
  const parts = text.trim().split(":");
  if (parts.length > 3 || parts.some((p) => !/^\d+$/.test(p))) return null;
  return parts.reduce((total, part) => total * 60 + Number(part), 0);
}

/** Length of a local video file, read by the browser. 0 if it cannot tell. */
function videoLength(file: File): Promise<number> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    const finish = (seconds: number) => { URL.revokeObjectURL(url); resolve(seconds); };
    video.preload = "metadata";
    video.onloadedmetadata = () => finish(Number.isFinite(video.duration) ? Math.round(video.duration) : 0);
    video.onerror = () => finish(0);
    video.src = url;
  });
}

/** XMLHttpRequest rather than fetch: a large upload needs a progress bar. */
function uploadVideo(lessonId: string, file: File, onProgress: (percent: number) => void): Promise<string | null> {
  return new Promise((resolve) => {
    const form = new FormData();
    form.append("video", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API}/admin/recorded/lessons/${encodeURIComponent(lessonId)}/video`);
    const token = useStore.getState().user?.access_token;
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100)); };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) return resolve(null);
      try {
        const body = JSON.parse(xhr.responseText) as { message?: string | string[] };
        resolve(String(body.message ?? `Upload failed (${xhr.status})`));
      } catch {
        resolve(xhr.status === 413 ? "The file is larger than the server accepts" : `Upload failed (${xhr.status})`);
      }
    };
    xhr.onerror = () => resolve("Upload failed: the connection dropped");
    xhr.send(form);
  });
}

/**
 * Pick a VdoCipher video; its id and length fill the lesson. VdoCipher searches
 * one folder at a time, so the folder is chosen first, the course's own by default.
 */
function VdoPicker({ course, onPick }: { course: recorded.AdminCourse; onPick: (id: string, seconds: number) => void }) {
  const [accounts, setAccounts] = React.useState<{ id: string; label: string }[]>([]);
  const [account, setAccount] = React.useState(course.videoAccountId ?? "");
  const [folders, setFolders] = React.useState<{ id: string; name: string }[]>([]);
  const [folder, setFolder] = React.useState(course.videoFolderId || "root");
  const [query, setQuery] = React.useState("");
  const [rows, setRows] = React.useState<{ id: string; title: string; length: number }[] | null>(null);
  const [busy, setBusy] = React.useState(false);
  const own = course.videoFolderId && account === course.videoAccountId ? course.videoFolderId : "";

  React.useEffect(() => {
    void dal.videoLibrary.fetchAccounts().then((r) => {
      if (!r.ok) return;
      setAccounts(r.data);
      setAccount((current) => current || (r.data[0]?.id ?? ""));
    });
  }, []);

  React.useEffect(() => {
    if (!account) return;
    let cancelled = false;
    void dal.videoLibrary.fetchFolder("root", account).then((r) => { if (!cancelled && r.ok) setFolders(r.data.folders); });
    return () => { cancelled = true; };
  }, [account]);

  React.useEffect(() => {
    if (!account) return;
    let cancelled = false;
    void dal.videoLibrary.fetchVideos({ folderId: folder, account, limit: 40 }).then((r) => {
      if (cancelled) return;
      if (!r.ok) toast.error(r.error);
      setRows(r.ok ? r.data.rows : []);
    });
    return () => { cancelled = true; };
  }, [account, folder]);

  async function search() {
    setBusy(true);
    const res = await dal.videoLibrary.fetchVideos({ q: query.trim() || undefined, folderId: folder, account, limit: 40 });
    setBusy(false);
    if (!res.ok) return toast.error(res.error);
    setRows(res.data.rows);
  }

  return (
    <div className="space-y-2 rounded-xl border border-dashed border-border p-3">
      {accounts.length > 1 && (
        <NativeSelect value={account} onChange={(e) => { setAccount(e.target.value); setFolder("root"); setRows(null); }} aria-label="VdoCipher account">
          {accounts.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
        </NativeSelect>
      )}
      <NativeSelect value={folder} onChange={(e) => { setFolder(e.target.value); setRows(null); }} aria-label="Folder">
        {own && <option value={own}>This course&apos;s folder</option>}
        <option value="root">Videos outside any folder</option>
        {folders.filter((f) => f.id !== own).map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
      </NativeSelect>
      <div className="flex gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void search(); } }}
          placeholder="Search by title"
        />
        <Button type="button" variant="outline" onClick={() => void search()} disabled={busy}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />} Find
        </Button>
      </div>
      {!rows && <p className="text-sm text-muted-foreground">Loading videos…</p>}
      {rows && (
        <ul className="max-h-44 overflow-y-auto text-sm">
          {rows.length === 0 && <li className="text-muted-foreground">No videos found.</li>}
          {rows.map((v) => (
            <li key={v.id}>
              <button type="button" className="flex w-full justify-between gap-3 rounded-md px-2 py-1.5 text-start hover:bg-muted" onClick={() => { onPick(v.id, v.length); setRows(null); }}>
                <span className="truncate">{v.title}</span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{clock(v.length)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Heading({ icon: Icon, children }: { icon: typeof Video; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold">
      <Icon className="size-4 text-primary" /> {children}
    </span>
  );
}

export function LessonPanel({
  course, lesson, onClose, onSaved, onDelete, onDirty,
}: {
  course: recorded.AdminCourse;
  lesson: recorded.AdminLesson;
  /** Closing by hand: the parent asks first when there are unsaved edits. */
  onClose: () => void;
  /** Closing after a save: there is nothing to ask about. */
  onSaved: () => void;
  onDelete: () => void;
  onDirty: (dirty: boolean) => void;
}) {
  const router = useRouter();
  const { busy, run } = useAction();
  const moduleIndex = course.modules.findIndex((m) => m._id === lesson.moduleId);
  const position = (course.modules[moduleIndex]?.lessons.findIndex((l) => l._id === lesson._id) ?? 0) + 1;
  const server = {
    titleEn: lesson.titleEn,
    titleAr: lesson.titleAr ?? "",
    isFree: lesson.isFree,
    length: clock(lesson.durationSec),
    vdocipherVideoId: lesson.vdocipherVideoId ?? "",
    quizId: lesson.quizId ?? "",
    moduleId: lesson.moduleId,
    order: String(position),
  };
  const [form, setForm] = React.useState(server);
  const [progress, setProgress] = React.useState<number | null>(null);
  const [picking, setPicking] = React.useState(false);
  const [removing, setRemoving] = React.useState(false);
  const isVideo = lesson.type === "video";
  const hasFile = !!lesson.freeVideoFile;
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));

  const dirty = JSON.stringify(form) !== JSON.stringify(server);
  React.useEffect(() => { onDirty(dirty); }, [dirty, onDirty]);

  async function done(event: React.FormEvent) {
    event.preventDefault();
    if (!dirty) return onClose();
    const durationSec = parseClock(form.length);
    if (durationSec === null) return toast.error("Write the duration as mm:ss, for example 30:50");
    // A free lesson with no file would put a "watch free" button on the site that cannot play.
    if (isVideo && form.isFree && !hasFile && course.status === "published") {
      return toast.error("Upload the MP4 first. The course is public.");
    }
    const saved = await run(
      () => recorded.adminUpdateLesson(lesson._id, {
        titleEn: form.titleEn.trim(),
        titleAr: form.titleAr.trim(),
        isFree: form.isFree,
        ...(isVideo
          ? { durationSec, vdocipherVideoId: form.vdocipherVideoId.trim() }
          : { quizId: form.quizId || null }),
      }),
      "Lesson saved",
    );
    if (!saved) return;
    const order = Math.floor(Number(form.order)) || position;
    if (form.moduleId !== lesson.moduleId || order !== position) {
      const modules = course.modules.map((m) => {
        const ids = m.lessons.map((l) => l._id).filter((i) => i !== lesson._id);
        if (m._id === form.moduleId) ids.splice(Math.max(0, Math.min(ids.length, order - 1)), 0, lesson._id);
        return { id: m._id, lessonIds: ids };
      });
      if (!(await run(() => recorded.adminReorder(course._id, modules)))) return;
    }
    onSaved();
  }

  async function chooseVideo(file: File) {
    const seconds = await videoLength(file);
    setProgress(0);
    const error = await uploadVideo(lesson._id, file, setProgress);
    setProgress(null);
    if (error) return toast.error(error);
    // Free only once the file is there; the length decides when it counts as watched.
    const res = await recorded.adminUpdateLesson(lesson._id, { isFree: true, ...(seconds ? { durationSec: seconds } : {}) });
    if (!res.ok) toast.error(res.error);
    else toast.success("Video uploaded. The lesson is free to preview.");
    setForm((f) => ({ ...f, isFree: true, ...(seconds ? { length: clock(seconds) } : {}) }));
    router.refresh();
  }

  async function removeVideo() {
    setRemoving(false);
    if (lesson.isFree && !(await run(() => recorded.adminUpdateLesson(lesson._id, { isFree: false })))) return;
    if (await run(() => recorded.adminDeleteVideo(lesson._id), "Video removed")) set("isFree", false);
  }

  const ready = form.isFree ? hasFile : !!form.vdocipherVideoId.trim();

  return (
    <aside className={cn(CARD, "overflow-hidden")}>
      <header className="flex items-start gap-3 bg-gradient-to-br from-[#0b1f5e] to-[#1c5bb8] p-4 text-white">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15">
          {isVideo ? <Video className="size-5" /> : <CircleHelp className="size-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-heading font-bold leading-snug">Edit Lesson: {moduleIndex + 1}.{position} {lesson.titleEn}</h3>
          <p className="text-xs text-white/80">Update lesson details, {isVideo ? "video" : "quiz"} and basic settings.</p>
        </div>
        <Button type="button" variant="ghost" size="icon" className="text-white hover:bg-white/15 hover:text-white" aria-label="Close the lesson editor" onClick={onClose}>
          <X className="size-4" />
        </Button>
      </header>

      <form onSubmit={done}>
        <div className="space-y-4 p-4">
          <Field label="Lesson title *"><Input value={form.titleEn} onChange={(e) => set("titleEn", e.target.value)} required /></Field>
          <Field label="Lesson title (Arabic)"><Input value={form.titleAr} onChange={(e) => set("titleAr", e.target.value)} dir="rtl" /></Field>
          <Field label="Module">
            <NativeSelect value={form.moduleId} onChange={(e) => set("moduleId", e.target.value)}>
              {course.modules.map((m) => <option key={m._id} value={m._id}>{m.titleEn}</option>)}
            </NativeSelect>
          </Field>

          {!isVideo ? (
            <Field label="Quiz" hint="Write the questions in the Quizzes tab.">
              <NativeSelect value={form.quizId} onChange={(e) => set("quizId", e.target.value)}>
                <option value="">Choose a quiz…</option>
                {course.quizzes.map((q) => <option key={q._id} value={q._id}>{q.titleEn}</option>)}
              </NativeSelect>
            </Field>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Heading icon={Video}>Video</Heading>
                {form.isFree ? (
                  <Button asChild type="button" variant="outline" size="sm" className="border-primary text-primary">
                    <label className={cn("cursor-pointer", progress !== null && "pointer-events-none opacity-50")}>
                      <Upload className="size-4" /> {hasFile ? "Replace MP4" : "Upload MP4"}
                      <input
                        type="file"
                        accept="video/mp4,.mp4"
                        className="sr-only"
                        disabled={progress !== null}
                        onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void chooseVideo(f); }}
                      />
                    </label>
                  </Button>
                ) : (
                  <Button type="button" variant="outline" size="sm" className="border-primary text-primary" onClick={() => setPicking((p) => !p)}>
                    <Library className="size-4" /> {picking ? "Close library" : "Video library"}
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border/70 p-3">
                <span className="relative grid h-14 w-24 shrink-0 place-items-center rounded-lg bg-muted text-primary">
                  <PlayCircle className="size-6" />
                  {form.length && <span className="absolute bottom-1 end-1 rounded bg-black/70 px-1 text-[10px] tabular-nums text-white">{form.length}</span>}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{form.isFree ? "Free video on our server" : "VdoCipher video"}</p>
                  <p className={cn("inline-flex items-center gap-1 text-xs", ready ? "text-emerald-600" : "text-amber-600")}>
                    {ready ? <CircleCheck className="size-3.5" /> : <TriangleAlert className="size-3.5" />}
                    {ready ? "Video ready" : "No video yet"}
                  </p>
                </div>
                {form.isFree && hasFile && (
                  <Button type="button" variant="outline" size="icon" aria-label="Remove the video" onClick={() => setRemoving(true)}>
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                )}
              </div>

              {progress !== null && (
                <div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={progress}>
                    <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Uploading… {progress}%. Keep this page open.</p>
                </div>
              )}

              {!form.isFree && (
                <>
                  <Input value={form.vdocipherVideoId} onChange={(e) => set("vdocipherVideoId", e.target.value)} dir="ltr" className="font-mono text-xs" placeholder="VdoCipher video ID" aria-label="VdoCipher video ID" />
                  {picking && (
                    <VdoPicker course={course} onPick={(id, seconds) => { setForm((f) => ({ ...f, vdocipherVideoId: id, length: clock(seconds) })); setPicking(false); }} />
                  )}
                </>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {isVideo && (
              <Field label={<Heading icon={Clock}>Duration</Heading>}>
                <Input value={form.length} onChange={(e) => set("length", e.target.value)} placeholder="mm:ss" dir="ltr" />
              </Field>
            )}
            <Field label={<Heading icon={Layers}>Lesson order</Heading>}>
              <Input type="number" min={1} value={form.order} onChange={(e) => set("order", e.target.value)} dir="ltr" />
            </Field>
          </div>

          <div className="space-y-2">
            <p><Heading icon={FileText}>Lesson material</Heading> <span className="text-xs text-muted-foreground">(optional PDF)</span></p>
            {lesson.attachments.map((a) => (
              <div key={a._id} className="flex items-center justify-between gap-2 rounded-lg border border-border/70 px-3 py-1.5 text-sm">
                <span className="inline-flex min-w-0 items-center gap-2"><FileText className="size-4 shrink-0 text-muted-foreground" /> <span className="truncate">{a.name}</span></span>
                <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${a.name}`} onClick={() => void run(() => recorded.adminDeleteAttachment(lesson._id, a._id), "Attachment removed")}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            ))}
            <Button asChild type="button" variant="outline" className="w-full border-dashed" disabled={busy}>
              <label className="cursor-pointer">
                <Upload className="size-4" /> Upload material
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    if (file) void run(() => recorded.adminAddAttachment(lesson._id, file, file.name.replace(/\.pdf$/i, "")), "Attachment added");
                  }}
                />
              </label>
            </Button>
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
            <PlayCircle className="size-5 shrink-0 text-primary" />
            <span className="flex-1">
              <span className="block text-sm font-semibold">Free preview lesson</span>
              <span className="block text-xs text-muted-foreground">
                The first one plays without an account; the others ask the visitor to sign up.
              </span>
            </span>
            <Switch checked={form.isFree} onCheckedChange={(v) => set("isFree", v)} />
          </label>
        </div>

        <footer className="flex items-center justify-between gap-2 border-t border-border/70 p-4">
          <Button type="button" variant="outline" className="border-destructive/40 text-destructive hover:text-destructive" onClick={onDelete}>
            <Trash2 className="size-4" /> Delete lesson
          </Button>
          <Button type="submit" disabled={busy || progress !== null}>
            {busy ? <Loader2 className="size-4 animate-spin" /> : <CircleCheck className="size-4" />} {dirty ? "Save" : "Done"}
          </Button>
        </footer>
      </form>

      <ConfirmModal
        isOpen={removing}
        onClose={() => setRemoving(false)}
        title="Remove this video?"
        description="The file is deleted from the server and the lesson stops being free."
        confirmText="Remove"
        loading={busy}
        onConfirm={() => void removeVideo()}
      />
    </aside>
  );
}
