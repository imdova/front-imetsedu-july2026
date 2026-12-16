"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VideoFrame } from "@/features/orientation/components/lesson-videos";
import { youTubeId, vdoCipherId, type OrientationVideo } from "@/features/orientation/lib/sales-orientation";
import { newId } from "@/features/orientation/components/editor/new-lesson";
import { Card } from "@/features/orientation/components/editor/fields";

/** A lesson's YouTube videos: paste a link, title it in both languages, reorder, preview, remove. */
export function VideosCard({
  videos,
  onChange,
}: {
  videos: OrientationVideo[];
  onChange: (videos: OrientationVideo[]) => void;
}) {
  const [url, setUrl] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [preview, setPreview] = React.useState<string | null>(null);

  const add = () => {
    const clean = url.trim();
    // A VdoCipher video is private: its 32-character id is the whole address,
    // which is why this accepts a bare id where YouTube needs a full link.
    const vdo = vdoCipherId(clean);
    const isYouTube = !!youTubeId(clean) && /^https:\/\//i.test(clean);
    if (!vdo && !isYouTube) {
      toast.error("Paste a YouTube link (https://youtu.be/…) or a 32-character VdoCipher video id.");
      return;
    }
    onChange([
      ...videos,
      {
        id: newId(),
        title: title.trim(),
        titleAr: "",
        provider: vdo ? "vdocipher" : "youtube",
        url: vdo ?? clean,
        duration: "",
      },
    ]);
    setUrl("");
    setTitle("");
  };

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= videos.length) return;
    const next = [...videos];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  const patch = (id: string, p: Partial<OrientationVideo>) => onChange(videos.map((x) => (x.id === id ? { ...x, ...p } : x)));

  return (
    <Card title={`Videos (${videos.length})`} hint="YouTube links or VdoCipher ids — watched videos count towards video lessons, in this order">
      {videos.length > 0 && (
        <ul className="space-y-2">
          {videos.map((v, i) => (
            <li key={v.id} className="space-y-2 rounded-xl border border-border/70 p-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  dir="ltr"
                  value={v.title}
                  placeholder="Title (English)"
                  onChange={(e) => patch(v.id, { title: e.target.value })}
                  className="h-8 min-w-[10rem] flex-1"
                />
                <Input
                  dir="rtl"
                  value={v.titleAr ?? ""}
                  placeholder="العنوان بالعربي"
                  onChange={(e) => patch(v.id, { titleAr: e.target.value })}
                  className="h-8 min-w-[10rem] flex-1"
                />
                <Input
                  dir="ltr"
                  value={v.duration ?? ""}
                  placeholder="5:12"
                  onChange={(e) => patch(v.id, { duration: e.target.value })}
                  className="h-8 w-20"
                  title="Running time (optional)"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  dir="ltr"
                  value={v.url}
                  onChange={(e) => patch(v.id, { url: e.target.value })}
                  className={cn("h-8 min-w-[14rem] flex-1 text-xs", !youTubeId(v.url) && "border-destructive")}
                  title="YouTube link"
                />
                <Button type="button" size="sm" variant="ghost" className="h-8 gap-1" onClick={() => setPreview(preview === v.id ? null : v.id)}>
                  <Eye className="size-3.5" /> {preview === v.id ? "Hide" : "Preview"}
                </Button>
                <Button type="button" size="icon" variant="ghost" className="size-8" disabled={i === 0} onClick={() => move(i, -1)} title="Move up">
                  <ArrowUp className="size-3.5" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-8"
                  disabled={i === videos.length - 1}
                  onClick={() => move(i, 1)}
                  title="Move down"
                >
                  <ArrowDown className="size-3.5" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => onChange(videos.filter((x) => x.id !== v.id))}
                  title="Delete video"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
              {!youTubeId(v.url) && <p className="text-[11px] text-destructive">Not a valid YouTube link — it won&apos;t be saved.</p>}
              {preview === v.id && youTubeId(v.url) && (
                <div className="max-w-xl">
                  <VideoFrame video={{ id: v.id, url: v.url, title: v.title }} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="space-y-2 rounded-xl bg-muted/40 p-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            dir="ltr"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            }}
            placeholder="https://www.youtube.com/watch?v=…  or  https://youtu.be/…"
            className="sm:flex-[3]"
          />
          <Input dir="ltr" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title (optional)" className="sm:flex-[2]" />
          <Button type="button" className="gap-1.5" onClick={add} disabled={!url.trim()}>
            <Plus className="size-4" /> Add video
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Upload the recording to YouTube first — <b>Unlisted</b> keeps it off search while still playing here — then paste its link.
        </p>
      </div>
    </Card>
  );
}
