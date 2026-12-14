"use client";

import * as React from "react";
import { FileText, Loader2, Search, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import * as recorded from "@/lib/dal/recorded";
import { useStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, NativeSelect, useAction } from "./shared";

const API = process.env.NEXT_PUBLIC_API_URL || "https://main-api.imetsedu.com";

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

/** Search the VdoCipher library; picking a video fills its id and length. */
function VdoPicker({ onPick }: { onPick: (id: string, seconds: number) => void }) {
  const [accounts, setAccounts] = React.useState<{ id: string; label: string }[]>([]);
  const [account, setAccount] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [rows, setRows] = React.useState<{ id: string; title: string; length: number }[] | null>(null);
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    void dal.videoLibrary.fetchAccounts().then((r) => {
      if (!r.ok) return;
      setAccounts(r.data);
      setAccount(r.data[0]?.id ?? "");
    });
  }, []);

  async function search() {
    setBusy(true);
    const res = await dal.videoLibrary.fetchVideos({ q: query.trim() || undefined, account, limit: 20 });
    setBusy(false);
    if (!res.ok) return toast.error(res.error);
    setRows(res.data.rows);
  }

  return (
    <div className="space-y-2 rounded-xl border border-dashed border-border p-3">
      <div className="flex flex-wrap gap-2">
        {accounts.length > 1 && (
          <NativeSelect value={account} onChange={(e) => setAccount(e.target.value)} className="w-auto" aria-label="VdoCipher account">
            {accounts.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
          </NativeSelect>
        )}
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void search(); } }}
          placeholder="Search the video library by title"
          className="min-w-40 flex-1"
        />
        <Button type="button" variant="outline" onClick={() => void search()} disabled={busy}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />} Find
        </Button>
      </div>
      {rows && (
        <ul className="max-h-40 overflow-y-auto text-sm">
          {rows.length === 0 && <li className="text-muted-foreground">No videos found.</li>}
          {rows.map((v) => (
            <li key={v.id}>
              <button type="button" className="flex w-full justify-between gap-3 rounded-md px-2 py-1.5 text-start hover:bg-muted" onClick={() => { onPick(v.id, v.length); setRows(null); }}>
                <span className="truncate">{v.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{Math.round(v.length / 60)} min</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function LessonDialog({
  course, lesson, onClose,
}: {
  course: recorded.AdminCourse;
  lesson: recorded.AdminLesson;
  onClose: () => void;
}) {
  const router = useRouter();
  const { busy, run } = useAction();
  const [form, setForm] = React.useState({
    titleEn: lesson.titleEn,
    titleAr: lesson.titleAr ?? "",
    isFree: lesson.isFree,
    minutes: String(Math.floor((lesson.durationSec || 0) / 60)),
    seconds: String((lesson.durationSec || 0) % 60),
    vdocipherVideoId: lesson.vdocipherVideoId ?? "",
    quizId: lesson.quizId ?? "",
    moduleId: lesson.moduleId,
  });
  const [progress, setProgress] = React.useState<number | null>(null);
  const isVideo = lesson.type === "video";
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));
  const durationSec = (Number(form.minutes) || 0) * 60 + (Number(form.seconds) || 0);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const saved = await run(
      () => recorded.adminUpdateLesson(lesson._id, {
        titleEn: form.titleEn,
        titleAr: form.titleAr,
        isFree: form.isFree,
        ...(isVideo
          ? { durationSec, vdocipherVideoId: form.vdocipherVideoId.trim() }
          : { quizId: form.quizId || null }),
      }),
      "Lesson saved",
    );
    if (!saved) return;
    if (form.moduleId !== lesson.moduleId) {
      const modules = course.modules.map((m) => ({
        id: m._id,
        lessonIds: [...m.lessons.map((l) => l._id).filter((i) => i !== lesson._id), ...(m._id === form.moduleId ? [lesson._id] : [])],
      }));
      await run(() => recorded.adminReorder(course._id, modules));
    }
    onClose();
  }

  async function chooseVideo(file: File) {
    const length = await videoLength(file);
    setProgress(0);
    const error = await uploadVideo(lesson._id, file, setProgress);
    setProgress(null);
    if (error) {
      toast.error(error);
      return;
    }
    if (length) {
      set("minutes", String(Math.floor(length / 60)));
      set("seconds", String(length % 60));
      // The length decides when the lesson counts as watched, so store it now.
      await recorded.adminUpdateLesson(lesson._id, { durationSec: length });
    }
    toast.success("Video uploaded");
    router.refresh();
  }

  return (
    <Dialog open onOpenChange={(open) => !open && progress === null && onClose()}>
      <DialogContent className="max-h-[92svh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isVideo ? "Video lesson" : "Quiz lesson"}</DialogTitle>
          <DialogDescription>{lesson.titleEn}</DialogDescription>
        </DialogHeader>
        <form onSubmit={save} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Title (English)"><Input value={form.titleEn} onChange={(e) => set("titleEn", e.target.value)} required /></Field>
            <Field label="Title (Arabic)"><Input value={form.titleAr} onChange={(e) => set("titleAr", e.target.value)} dir="rtl" /></Field>
            <Field label="Module">
              <NativeSelect value={form.moduleId} onChange={(e) => set("moduleId", e.target.value)}>
                {course.modules.map((m) => <option key={m._id} value={m._id}>{m.titleEn}</option>)}
              </NativeSelect>
            </Field>
            <label className="flex items-center gap-2 self-end pb-2 text-sm">
              <Checkbox checked={form.isFree} onCheckedChange={(v) => set("isFree", v === true)} />
              Free preview lesson
            </label>
          </div>

          {!isVideo && (
            <Field label="Quiz" hint="Create quizzes in the Quizzes tab.">
              <NativeSelect value={form.quizId} onChange={(e) => set("quizId", e.target.value)}>
                <option value="">Choose a quiz…</option>
                {course.quizzes.map((q) => <option key={q._id} value={q._id}>{q.titleEn}</option>)}
              </NativeSelect>
            </Field>
          )}

          {isVideo && form.isFree && (
            <div className="space-y-2 rounded-xl border border-border/70 p-3">
              <p className="text-sm font-medium">Free video (MP4, stored on our server)</p>
              <p className="text-xs text-muted-foreground">
                {lesson.freeVideoFile ? "A video is uploaded. Choosing another replaces it." : "No video yet."}
                {!lesson.isFree && " Save the lesson as free before uploading."}
              </p>
              {progress === null ? (
                <div className="flex flex-wrap gap-2">
                  <Button asChild type="button" variant="outline" disabled={!lesson.isFree}>
                    <label className={lesson.isFree ? "cursor-pointer" : "pointer-events-none opacity-50"}>
                      <Upload className="size-4" /> Upload MP4
                      <input
                        type="file"
                        accept="video/mp4,.mp4"
                        className="sr-only"
                        disabled={!lesson.isFree}
                        onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void chooseVideo(f); }}
                      />
                    </label>
                  </Button>
                  {lesson.freeVideoFile && (
                    <Button type="button" variant="ghost" className="text-destructive" onClick={() => void run(() => recorded.adminDeleteVideo(lesson._id), "Video removed")}>
                      <Trash2 className="size-4" /> Remove
                    </Button>
                  )}
                </div>
              ) : (
                <div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={progress}>
                    <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Uploading… {progress}%. Keep this window open.</p>
                </div>
              )}
            </div>
          )}

          {isVideo && !form.isFree && (
            <div className="space-y-2">
              <Field label="VdoCipher video ID" hint="Paid videos play only for enrolled students.">
                <Input value={form.vdocipherVideoId} onChange={(e) => set("vdocipherVideoId", e.target.value)} dir="ltr" className="font-mono" />
              </Field>
              <VdoPicker onPick={(id, length) => setForm((f) => ({ ...f, vdocipherVideoId: id, minutes: String(Math.floor(length / 60)), seconds: String(length % 60) }))} />
            </div>
          )}

          {isVideo && (
            <Field label="Length" hint="A lesson is complete once 90% of this length has been watched.">
              <span className="flex items-center gap-2" dir="ltr">
                <Input type="number" min={0} value={form.minutes} onChange={(e) => set("minutes", e.target.value)} className="w-24" aria-label="Minutes" />
                min
                <Input type="number" min={0} max={59} value={form.seconds} onChange={(e) => set("seconds", e.target.value)} className="w-20" aria-label="Seconds" />
                sec
              </span>
            </Field>
          )}

          <div className="space-y-2 rounded-xl border border-border/70 p-3">
            <p className="text-sm font-medium">PDF attachments</p>
            {lesson.attachments.map((a) => (
              <div key={a._id} className="flex items-center justify-between gap-2 text-sm">
                <span className="inline-flex items-center gap-2"><FileText className="size-4 text-muted-foreground" /> {a.name}</span>
                <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${a.name}`} onClick={() => void run(() => recorded.adminDeleteAttachment(lesson._id, a._id), "Attachment removed")}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            ))}
            <Button asChild type="button" variant="outline" size="sm" disabled={busy}>
              <label className="cursor-pointer">
                <Upload className="size-4" /> Add PDF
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

          <Button type="submit" disabled={busy || progress !== null}>
            {busy && <Loader2 className="size-4 animate-spin" />} Save lesson
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
