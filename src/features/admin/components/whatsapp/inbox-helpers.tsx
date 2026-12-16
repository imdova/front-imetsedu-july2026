"use client";

import { FileText, Mail, Download } from "lucide-react";

/* ───────────────────────── Live Chat (inbox) ───────────────────────── */
export function fmtTime(at?: string) {
  if (!at) return "";
  const d = new Date(at); const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  return sameDay ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString([], { day: "2-digit", month: "short" });
}

/** Date → "YYYY-MM-DDTHH:mm" in local time, for <input type="datetime-local">. */
export function toLocalInput(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

export function fmtDay(at?: string) {
  if (!at) return "";
  const d = new Date(at); const now = new Date();
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((today.getTime() - day.getTime()) / 86_400_000);
  if (diff === 0) return "اليوم";
  if (diff === 1) return "أمس";
  return d.toLocaleDateString([], { day: "2-digit", month: "long", year: "numeric" });
}

export const QUICK_REPLIES = [
  "مرحبًا! كيف يمكنني مساعدتك؟ 😊",
  "شكرًا لتواصلك مع IMETS 🌟",
  "سأتحقق من ذلك وأعود إليك فورًا.",
  "يمكنك حجز مقعدك من هنا:\nhttps://imetsedu.com/free-courses/cphq-preparation",
  "هل لديك أي استفسار آخر؟",
];

export type InboxFilter = "open" | "unread" | "resolved" | "hot" | "due" | "blocked";

/** Lead temperature → display tokens. */
export const TEMP: Record<string, { emoji: string; label: string; chip: string; bar: string; accent: string }> = {
  hot: { emoji: "🔥", label: "Hot", chip: "bg-red-500/10 text-red-600 dark:text-red-400", bar: "bg-red-500", accent: "border-s-red-500" },
  warm: { emoji: "🌤️", label: "Warm", chip: "bg-amber-500/10 text-amber-600 dark:text-amber-500", bar: "bg-amber-500", accent: "border-s-amber-400" },
  cold: { emoji: "❄️", label: "Cold", chip: "bg-sky-500/10 text-sky-600 dark:text-sky-400", bar: "bg-sky-500", accent: "border-s-transparent" },
};

/** A caption is real content; bracket placeholders like [image] / the voice label are not. */
export function isPlaceholderText(t: string): boolean {
  return !t || /^\[.*\]$/.test(t) || t === "🎤 Voice message" || /^📎/.test(t);
}

export function DaySep({ label }: { label: string }) {
  return <div className="my-2 flex justify-center"><span className="rounded-full bg-card px-3 py-0.5 text-[11px] font-medium text-muted-foreground shadow-sm">{label}</span></div>;
}

/** Renders a message attachment inline — image / video / audio player / document link. */
export function WaMedia({ url, type, mime, filename }: { url: string; type: string; mime?: string; filename?: string }) {
  const kind = type === "image" || (mime || "").startsWith("image/") ? "image"
    : type === "video" || (mime || "").startsWith("video/") ? "video"
      : type === "audio" || (mime || "").startsWith("audio/") ? "audio" : "document";
  if (kind === "image") {
    // eslint-disable-next-line @next/next/no-img-element -- arbitrary chat-attachment URLs; next/image can't optimize external user uploads
    return <a href={url} target="_blank" rel="noopener noreferrer" className="block"><img src={url} alt="attachment" className="mb-1 max-h-64 w-auto max-w-full rounded-lg object-cover" /></a>;
  }
  if (kind === "video") {
    return <video src={url} controls className="mb-1 max-h-64 w-auto max-w-full rounded-lg" />;
  }
  if (kind === "audio") {
    return <audio src={url} controls className="mb-1 w-56 max-w-full" />;
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="mb-1 flex items-center gap-2 rounded-lg bg-black/5 p-2 dark:bg-white/10">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><FileText className="size-4" /></span>
      <span className="min-w-0 flex-1 truncate text-xs font-medium">{filename || "Document"}</span>
      <Download className="size-4 shrink-0 text-muted-foreground" />
    </a>
  );
}

export function Field2({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div>
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Icon className="size-3.5" /> {label}</p>
      <p className="mt-0.5 break-words text-sm">{value}</p>
    </div>
  );
}
