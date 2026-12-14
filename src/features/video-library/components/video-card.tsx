"use client";

import { Copy, Film, Loader2, Play, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { LibraryVideo } from "@/lib/dal/video-library";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const duration = (sec: number) => {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
};

function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  if (s === "ready") return <Badge className="border-green-200 bg-green-50 text-green-700">Ready</Badge>;
  if (s.includes("fail") || s.includes("error")) return <Badge variant="destructive">Failed</Badge>;
  // PRE-Upload / Queued / Encoding … — it is on its way, just not playable yet.
  return <Badge className="border-amber-200 bg-amber-50 text-amber-700">{s === "encoding" ? "Processing" : status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}</Badge>;
}

async function copyId(id: string) {
  try { await navigator.clipboard.writeText(id); toast.success("Video ID copied"); } catch { toast.error("Could not copy — select the ID and copy it manually"); }
}

/** One VdoCipher video: poster, length, status, ID and delete. */
export function VideoCard({
  video: v, onPlay, onDelete, children,
}: {
  video: LibraryVideo;
  onPlay: () => void;
  onDelete: () => void;
  /** Extra line above the delete button. */
  children?: React.ReactNode;
}) {
  const ready = v.status.toLowerCase() === "ready";
  return (
    <article className="overflow-hidden rounded-xl border bg-card">
      <button
        type="button"
        disabled={!ready}
        onClick={onPlay}
        aria-label={ready ? `Play ${v.title}` : `${v.title} is not ready yet`}
        className="group relative block aspect-video w-full bg-muted disabled:cursor-not-allowed"
      >
        {v.poster ? (
          // eslint-disable-next-line @next/next/no-img-element -- VdoCipher poster CDN, admin-only thumbnails
          <img src={v.poster} alt="" loading="lazy" className="size-full object-cover" />
        ) : (
          <span className="grid size-full place-items-center text-muted-foreground">{ready ? <Film className="size-8" /> : <Loader2 className="size-6 animate-spin" />}</span>
        )}
        {ready && <span className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100"><span className="grid size-12 place-items-center rounded-full bg-black/60 text-white"><Play className="size-5 translate-x-0.5 fill-current" /></span></span>}
        {v.length > 0 && <span className="absolute bottom-2 end-2 rounded bg-black/75 px-1.5 py-0.5 text-xs font-medium text-white tabular-nums">{duration(v.length)}</span>}
      </button>
      <div className="space-y-3 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-medium leading-snug" title={v.title}>{v.title}</h3>
          <StatusBadge status={v.status} />
        </div>
        <div className="flex items-center justify-between gap-2 rounded-md bg-muted/60 px-2.5 py-1.5">
          <code className="truncate font-mono text-xs text-muted-foreground" title={v.id}>{v.id}</code>
          <Button type="button" variant="ghost" size="icon-sm" onClick={() => void copyId(v.id)} aria-label="Copy video ID"><Copy className="size-4" /></Button>
        </div>
        {children}
        <Button type="button" variant="outline" size="icon-sm" className="text-destructive hover:text-destructive" onClick={onDelete} aria-label={`Delete ${v.title}`}><Trash2 className="size-4" /></Button>
      </div>
    </article>
  );
}
