"use client";

/**
 * An inbox of submissions that staff move through review: status filter and
 * search, expandable rows, internal notes, delete.
 */
import * as React from "react";
import { Inbox, Loader2, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { Result } from "@/lib/dal";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useConfirm } from "@/hooks/use-confirm";

type Row = { _id: string; status: string; notes?: string };

export type ReviewQueueApi<R extends Row, S extends string> = {
  list: (status: S | "all") => Promise<Result<R[]>>;
  counts: () => Promise<Result<Record<string, number>>>;
  update: (id: string, patch: { status?: S; notes?: string }) => Promise<Result<unknown>>;
  remove: (id: string) => Promise<Result<unknown>>;
};

export function ReviewQueue<R extends Row, S extends string>({
  api,
  statuses,
  statusStyle,
  labels,
  heading,
  searchPlaceholder,
  searchFields,
  emptyTitle,
  noMatchTitle,
  emptyHint,
  noun,
  deleteDescription,
  notesPlaceholder,
  avatar,
  title,
  subtitle,
  date,
  details,
  aside,
}: {
  /** Define at module level: it is an effect dependency. */
  api: ReviewQueueApi<R, S>;
  statuses: readonly S[];
  statusStyle: Record<S, string>;
  labels: Record<S | "all", string>;
  heading: React.ReactNode;
  searchPlaceholder: string;
  searchFields: (row: R) => unknown[];
  emptyTitle: string;
  noMatchTitle: string;
  emptyHint: string;
  /** What one row is called, for the delete button and messages. */
  noun: string;
  deleteDescription: (row: R) => string;
  notesPlaceholder: string;
  avatar: (row: R) => React.ReactNode;
  title: (row: R) => React.ReactNode;
  subtitle: (row: R) => React.ReactNode;
  date: (row: R) => string;
  /** Left column of an opened row. */
  details: (row: R) => React.ReactNode;
  /** Extra block above the status picker. */
  aside?: (row: R) => React.ReactNode;
}) {
  // useConfirm returns { confirm, Confirmation }; <Confirmation /> must render or the dialog never mounts.
  const { confirm, Confirmation } = useConfirm();
  const [rows, setRows] = React.useState<R[]>([]);
  const [counts, setCounts] = React.useState<Record<string, number>>({});
  const [filter, setFilter] = React.useState<S | "all">("all");
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [notes, setNotes] = React.useState<Record<string, string>>({});
  const [savingNotes, setSavingNotes] = React.useState<string | null>(null);

  const load = React.useCallback(
    async (status: S | "all") => {
      const [listRes, countRes] = await Promise.all([api.list(status), api.counts()]);
      if (listRes.ok) setRows(listRes.data);
      else toast.error(listRes.error);
      if (countRes.ok) setCounts(countRes.data);
      setLoading(false);
    },
    [api],
  );

  React.useEffect(() => {
    let alive = true;
    (async () => {
      const [listRes, countRes] = await Promise.all([api.list(filter), api.counts()]);
      if (!alive) return;
      if (listRes.ok) setRows(listRes.data);
      else toast.error(listRes.error);
      if (countRes.ok) setCounts(countRes.data);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [api, filter]);

  const q = query.trim().toLowerCase();
  const visible = q ? rows.filter((r) => searchFields(r).join(" ").toLowerCase().includes(q)) : rows;

  const setStatus = async (row: R, status: S) => {
    const prev = rows;
    // Optimistic — moving through review is the most frequent action, so it should feel instant.
    setRows((r) => r.map((x) => (x._id === row._id ? { ...x, status } : x)));
    const res = await api.update(row._id, { status });
    if (!res.ok) {
      setRows(prev);
      toast.error(res.error);
      return;
    }
    toast.success(`Moved to ${labels[status]}`);
    load(filter);
  };

  const saveNotes = async (row: R) => {
    const value = notes[row._id] ?? row.notes ?? "";
    setSavingNotes(row._id);
    const res = await api.update(row._id, { notes: value });
    setSavingNotes(null);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setRows((r) => r.map((x) => (x._id === row._id ? { ...x, notes: value } : x)));
    toast.success("Notes saved");
  };

  const remove = async (row: R) => {
    const ok = await confirm({
      title: `Delete ${noun}`,
      description: deleteDescription(row),
      confirmText: "Delete",
      variant: "destructive",
    });
    if (!ok) return;
    const res = await api.remove(row._id);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setRows((r) => r.filter((x) => x._id !== row._id));
    toast.success(`${noun.charAt(0).toUpperCase()}${noun.slice(1)} deleted`);
    load(filter);
  };

  return (
    <div className="space-y-5">
      {Confirmation}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>{heading}</div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="ps-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", ...statuses] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1 transition-colors",
              filter === s
                ? "bg-primary text-primary-foreground ring-primary"
                : "bg-card text-muted-foreground ring-border hover:text-foreground",
            )}
          >
            {labels[s]}
            <span
              className={cn(
                "tabular-nums",
                filter === s ? "text-primary-foreground/80" : "text-muted-foreground/70",
              )}
            >
              {counts[s] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid place-items-center rounded-2xl border border-border/70 bg-card py-20">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : visible.length === 0 ? (
        <div className="grid place-items-center rounded-2xl border border-dashed border-border/70 bg-card py-20 text-center">
          <Inbox className="size-8 text-muted-foreground/60" />
          <p className="mt-3 text-sm font-medium">{query ? noMatchTitle : emptyTitle}</p>
          <p className="mt-1 text-xs text-muted-foreground">{emptyHint}</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visible.map((r) => {
            const open = openId === r._id;
            const status = (statuses as readonly string[]).includes(r.status) ? (r.status as S) : statuses[0];
            return (
              <div
                key={r._id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-card transition-shadow",
                  open ? "border-primary/30 shadow-md" : "border-border/70 hover:shadow-sm",
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : r._id)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-start"
                >
                  {avatar(r)}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{title(r)}</span>
                    <span className="block truncate text-xs text-muted-foreground">{subtitle(r)}</span>
                  </span>
                  <span className="hidden text-xs text-muted-foreground sm:block">{date(r)}</span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
                      statusStyle[status],
                    )}
                  >
                    {labels[status]}
                  </span>
                </button>

                {open && (
                  <div className="grid gap-5 border-t border-border/60 bg-muted/20 p-4 md:grid-cols-[1fr_300px]">
                    <div className="min-w-0 space-y-4">{details(r)}</div>

                    <div className="space-y-4">
                      {aside?.(r)}

                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                          Status
                        </p>
                        <Select value={status} onValueChange={(v) => setStatus(r, v as S)}>
                          <SelectTrigger className="w-full bg-card">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {statuses.map((s) => (
                              <SelectItem key={s} value={s}>
                                {labels[s]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                          Internal notes
                        </p>
                        <Textarea
                          rows={4}
                          value={notes[r._id] ?? r.notes ?? ""}
                          onChange={(e) => setNotes((n) => ({ ...n, [r._id]: e.target.value }))}
                          placeholder={notesPlaceholder}
                          className="bg-card"
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full"
                          disabled={savingNotes === r._id}
                          onClick={() => saveNotes(r)}
                        >
                          {savingNotes === r._id ? <Loader2 className="size-4 animate-spin" /> : "Save notes"}
                        </Button>
                      </div>

                      <Button
                        size="sm"
                        variant="ghost"
                        className="w-full gap-1.5 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => remove(r)}
                      >
                        <Trash2 className="size-4" /> Delete {noun}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
