"use client";

/**
 * The course's own videos: one VdoCipher folder, linked to the course, with the
 * same upload, preview and delete as the Video Library.
 */
import * as React from "react";
import { ChevronLeft, ChevronRight, Film, Folder, FolderPlus, Loader2, RefreshCw, Search, UploadCloud } from "lucide-react";
import { toast } from "sonner";

import { dal } from "@/lib/dal";
import type { FolderView, LibraryVideo, VdoAccount, VideoFolder } from "@/lib/dal/video-library";
import * as recorded from "@/lib/dal/recorded";
import { useConfirm } from "@/hooks/use-confirm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { PAGE_SIZE } from "@/features/video-library/lib/constants";
import { UploadDialog } from "@/features/video-library/components/upload-dialog";
import { VideoCard } from "@/features/video-library/components/video-card";
import { VideoPreviewDialog } from "@/features/video-library/components/video-preview-dialog";
import { NativeSelect, useAction } from "./shared";
import { SectionCard } from "./ui";

const DESCRIPTION = "Upload this course's videos here and organise them in folders. Add them to lessons from the Curriculum tab.";

/** Shown until the course has a folder: make one, or point at one that exists. */
function ChooseFolder({ course, accounts }: { course: recorded.AdminCourse; accounts: VdoAccount[] }) {
  const { busy, run } = useAction();
  const [account, setAccount] = React.useState(accounts[0].id);
  const [folders, setFolders] = React.useState<{ account: string; rows: VideoFolder[] } | null>(null);
  const [picked, setPicked] = React.useState("");
  const [creating, setCreating] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    void dal.videoLibrary.fetchFolder("root", account).then((r) => {
      if (cancelled) return;
      if (!r.ok) toast.error(r.error);
      setFolders({ account, rows: r.ok ? r.data.folders : [] });
    });
    return () => { cancelled = true; };
  }, [account]);

  const link = (videoFolderId: string) =>
    run(() => recorded.adminUpdateCourse(course._id, { videoFolderId, videoAccountId: account }), "Course folder set");

  async function create() {
    setCreating(true);
    const made = await dal.videoLibrary.createFolder(course.titleEn.slice(0, 120), "root", account);
    if (made.ok) await link(made.data.id);
    else toast.error(made.error);
    setCreating(false);
  }

  const rows = folders?.account === account ? folders.rows : [];

  return (
    <div className="grid place-items-center gap-4 rounded-xl border border-dashed px-4 py-12 text-center">
      <Folder className="size-9 text-primary" />
      <div>
        <p className="font-semibold">This course has no video folder yet</p>
        <p className="text-sm text-muted-foreground">Make a new one, or use a folder you already have in the Video Library.</p>
      </div>
      {accounts.length > 1 && (
        <NativeSelect className="w-auto" aria-label="VdoCipher account" value={account} onChange={(e) => { setAccount(e.target.value); setPicked(""); }}>
          {accounts.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
        </NativeSelect>
      )}
      <Button type="button" disabled={busy || creating} onClick={() => void create()}>
        {creating ? <Loader2 className="size-4 animate-spin" /> : <FolderPlus className="size-4" />} Create a folder for this course
      </Button>
      {rows.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <NativeSelect className="w-auto max-w-72" aria-label="Existing folder" value={picked} onChange={(e) => setPicked(e.target.value)}>
            <option value="">Or choose an existing folder…</option>
            {rows.map((f) => <option key={f.id} value={f.id}>{f.name} ({f.videosCount})</option>)}
          </NativeSelect>
          <Button type="button" variant="outline" disabled={!picked || busy} onClick={() => void link(picked)}>Use this folder</Button>
        </div>
      )}
    </div>
  );
}

interface Listing {
  key: string;
  view: FolderView | null;
  videos: { count: number; rows: LibraryVideo[] } | null;
  error: string;
}

function CourseFolder({
  course, root, account, onOpenLesson,
}: {
  course: recorded.AdminCourse;
  root: string;
  account: string;
  onOpenLesson: (lessonId: string) => void;
}) {
  const { busy, run } = useAction();
  const { confirm, Confirmation } = useConfirm();
  const [folderId, setFolderId] = React.useState(root);
  const [page, setPage] = React.useState(1);
  const [q, setQ] = React.useState("");
  const [search, setSearch] = React.useState("");
  const [round, setRound] = React.useState(0);
  const [listing, setListing] = React.useState<Listing | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [preview, setPreview] = React.useState<{ id: string; title: string } | null>(null);
  const [naming, setNaming] = React.useState<string | null>(null);

  const key = `${folderId}|${page}|${q}|${round}`;
  React.useEffect(() => {
    let cancelled = false;
    void Promise.all([
      dal.videoLibrary.fetchFolder(folderId, account),
      dal.videoLibrary.fetchVideos({ folderId, page, limit: PAGE_SIZE, q: q || undefined, account }),
    ]).then(([view, videos]) => {
      if (cancelled) return;
      setListing({
        key,
        view: view.ok ? view.data : null,
        videos: videos.ok ? videos.data : null,
        error: (!view.ok && view.error) || (!videos.ok && videos.error) || "",
      });
    });
    return () => { cancelled = true; };
  }, [key, folderId, page, q, account]);

  const loading = listing?.key !== key;
  const view = listing?.view;
  const rows = listing?.videos?.rows ?? [];
  const pages = Math.max(1, Math.ceil((listing?.videos?.count ?? 0) / PAGE_SIZE));
  const folderName = view?.current?.name ?? course.titleEn;
  // Breadcrumb from the course folder down: what is above it is the library's business.
  const trail = view?.path.slice(Math.max(0, view.path.findIndex((p) => p.id === root))) ?? [];
  const reload = () => setRound((n) => n + 1);
  const open = (id: string) => { setFolderId(id); setPage(1); setQ(""); setSearch(""); };

  const usedBy = (videoId: string) =>
    course.modules.flatMap((m) => m.lessons).filter((l) => l.type === "video" && !l.isFree && l.vdocipherVideoId === videoId);

  async function remove(v: LibraryVideo) {
    const lessons = usedBy(v.id);
    const yes = await confirm({
      title: "Delete video",
      description: `“${v.title}” will be permanently deleted from VdoCipher. ${lessons.length ? `The lesson “${lessons[0].titleEn}” uses it and will stop playing.` : `Any lecture that uses video ID ${v.id} will stop playing.`}`,
      confirmText: "Delete",
      variant: "destructive",
    });
    if (!yes) return;
    const r = await dal.videoLibrary.deleteVideo(v.id, account);
    if (!r.ok) return void toast.error(r.error);
    toast.success("Video deleted");
    reload();
  }

  async function makeFolder(event: React.FormEvent) {
    event.preventDefault();
    const name = naming?.trim();
    if (!name) return;
    const r = await dal.videoLibrary.createFolder(name, folderId, account);
    if (!r.ok) return void toast.error(r.error);
    toast.success("Folder created");
    setNaming(null);
    reload();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <form className="flex min-w-60 flex-1 items-center gap-2" onSubmit={(e) => { e.preventDefault(); setQ(search.trim()); setPage(1); }}>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search videos…" aria-label="Search videos in this folder" className="ps-9" />
          </div>
          <Button type="submit" variant="outline">Search</Button>
        </form>
        <Button type="button" variant="outline" size="icon" onClick={reload} aria-label="Refresh">
          <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
        </Button>
        <Button type="button" variant="outline" onClick={() => setNaming("")}><FolderPlus className="size-4" /> New folder</Button>
        <Button type="button" onClick={() => setUploading(true)}><UploadCloud className="size-4" /> Upload video</Button>
      </div>

      {naming !== null && (
        <form onSubmit={makeFolder} className="flex flex-wrap items-center gap-2">
          <Input autoFocus value={naming} onChange={(e) => setNaming(e.target.value)} placeholder="Folder name" maxLength={120} aria-label="New folder name" className="max-w-72" />
          <Button type="submit" disabled={!naming.trim()}>Create</Button>
          <Button type="button" variant="ghost" onClick={() => setNaming(null)}>Cancel</Button>
        </form>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-sm">
        <nav aria-label="Folder path" className="flex flex-wrap items-center gap-1.5">
          {trail.length ? trail.map((p, i) => (
            <React.Fragment key={p.id}>
              {i > 0 && <span className="text-muted-foreground">/</span>}
              {i === trail.length - 1
                ? <span className="font-medium">{p.name}</span>
                : <button type="button" className="text-muted-foreground hover:text-foreground" onClick={() => open(p.id)}>{p.name}</button>}
            </React.Fragment>
          )) : <span className="font-medium">{folderName}</span>}
          {q && (
            <span className="ms-2 text-muted-foreground">
              · results for “{q}” <button type="button" className="text-primary hover:underline" onClick={() => { setQ(""); setSearch(""); }}>clear</button>
            </span>
          )}
        </nav>
        <Button
          type="button" variant="ghost" size="sm" disabled={busy}
          onClick={() => void run(() => recorded.adminUpdateCourse(course._id, { videoFolderId: "" }))}
        >
          Change course folder
        </Button>
      </div>

      {listing?.error && !loading && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{listing.error}</p>
      )}

      {!q && !!view?.folders.length && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {view.folders.map((f) => (
            <button key={f.id} type="button" onClick={() => open(f.id)} className="flex items-center gap-3 rounded-xl border bg-card p-3 text-start hover:border-primary/50">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-amber-50 text-amber-600"><Folder className="size-5" /></span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{f.name}</span>
                <span className="block text-xs text-muted-foreground">{f.videosCount} video{f.videosCount === 1 ? "" : "s"}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {!listing ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
        </div>
      ) : rows.length > 0 ? (
        <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${loading ? "opacity-60" : ""}`}>
          {rows.map((v) => (
            <VideoCard key={v.id} video={v} onPlay={() => setPreview({ id: v.id, title: v.title })} onDelete={() => void remove(v)}>
              {usedBy(v.id).map((l) => (
                <button key={l._id} type="button" onClick={() => onOpenLesson(l._id)} className="block w-full truncate text-start text-xs text-primary hover:underline">
                  Used in: {l.titleEn}
                </button>
              ))}
            </VideoCard>
          ))}
        </div>
      ) : !listing.error && !loading && (
        <div className="grid place-items-center gap-2 rounded-xl border border-dashed py-14 text-center">
          <Film className="size-8 text-muted-foreground" />
          <p className="text-sm font-medium">{q ? "No videos match your search" : "No videos in this folder yet"}</p>
          {!q && <Button type="button" size="sm" onClick={() => setUploading(true)}><UploadCloud className="size-4" /> Upload video</Button>}
        </div>
      )}

      {pages > 1 && (
        <div className="flex items-center justify-between border-t pt-4 text-sm">
          <span className="text-muted-foreground">Page {page} of {pages}</span>
          <div className="flex gap-2">
            <Button type="button" variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}><ChevronLeft className="size-4 rtl:rotate-180" /> Previous</Button>
            <Button type="button" variant="outline" size="sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next <ChevronRight className="size-4 rtl:rotate-180" /></Button>
          </div>
        </div>
      )}

      <UploadDialog open={uploading} onOpenChange={setUploading} account={account} folderId={folderId} folderName={folderName} onFinished={reload} />
      <VideoPreviewDialog video={preview} account={account} onClose={() => setPreview(null)} />
      {Confirmation}
    </div>
  );
}

export function VideosTab({ course, onOpenLesson }: { course: recorded.AdminCourse; onOpenLesson: (lessonId: string) => void }) {
  const [accounts, setAccounts] = React.useState<{ rows: VdoAccount[]; error: string } | null>(null);

  React.useEffect(() => {
    void dal.videoLibrary.fetchAccounts().then((r) => setAccounts(r.ok ? { rows: r.data, error: "" } : { rows: [], error: r.error }));
  }, []);

  const account = course.videoAccountId || accounts?.rows[0]?.id || "";

  return (
    <SectionCard icon={Film} title="Course videos" description={DESCRIPTION}>
      {!accounts ? (
        <Skeleton className="h-40 rounded-xl" />
      ) : accounts.error || !accounts.rows.length ? (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {accounts.error ? `The videos could not be loaded (${accounts.error}). Managing videos needs an administrator account.` : "No VdoCipher account is configured. Add one in the Video Library."}
        </p>
      ) : course.videoFolderId ? (
        <CourseFolder key={course.videoFolderId} course={course} root={course.videoFolderId} account={account} onOpenLesson={onOpenLesson} />
      ) : (
        <ChooseFolder course={course} accounts={accounts.rows} />
      )}
    </SectionCard>
  );
}
