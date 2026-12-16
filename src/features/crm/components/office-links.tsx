"use client";

/**
 * What the two Office link tabs (Important links, WhatsApp contacts) share: both
 * read and write the Important Links store and present it as searchable cards.
 */
import * as React from "react";
import { Pencil, Trash2, Plus, Search, SearchX, Loader2, Copy, Check, type LucideIcon } from "lucide-react";
import { toast } from "sonner";

import { dal } from "@/lib/dal";
import type { ImportantLink } from "@/lib/dal/important-links";
import { usePermission } from "@/hooks/use-permission";
import { useConfirm } from "@/hooks/use-confirm";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type LinkPayload = Parameters<typeof dal.importantLinks.createImportantLink>[0];

/** Load, save, delete and copy for one Office tab. */
export function useOfficeLinks() {
  const canCreate = usePermission("crm.office.create");
  const canEdit = usePermission("crm.office.edit");
  const canDelete = usePermission("crm.office.delete");
  const canManage = canCreate || canEdit || canDelete;
  const { confirm, Confirmation } = useConfirm();

  const [links, setLinks] = React.useState<ImportantLink[]>([]);
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<ImportantLink | null>(null);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await dal.importantLinks.fetchImportantLinks();
      if (cancelled) return;
      if (res.ok) setLinks(res.data);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const copy = async (id: string, text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success(message);
      window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1500);
    } catch {
      toast.error("Couldn't copy — select the link manually");
    }
  };

  const save = async (payload: LinkPayload, messages: { added: string; updated: string }) => {
    setSaving(true);
    const res = editing
      ? await dal.importantLinks.updateImportantLink(editing.id, payload)
      : await dal.importantLinks.createImportantLink(payload);
    setSaving(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setLinks((p) => (editing ? p.map((x) => (x.id === res.data.id ? res.data : x)) : [...p, res.data]));
    toast.success(editing ? messages.updated : messages.added);
    setOpen(false);
  };

  const remove = async (l: ImportantLink, title: string, description: string) => {
    if (!(await confirm({ title, description, confirmText: "Delete", variant: "destructive" }))) return;
    const res = await dal.importantLinks.deleteImportantLink(l.id);
    if (res.ok) {
      setLinks((p) => p.filter((x) => x.id !== l.id));
      toast.success("Deleted");
    } else toast.error(res.error);
  };

  return {
    canCreate,
    canManage,
    Confirmation,
    links,
    query,
    setQuery,
    loading,
    copiedId,
    copy,
    open,
    setOpen,
    editing,
    setEditing,
    saving,
    save,
    remove,
  };
}

export function OfficeLoading() {
  return (
    <div className="flex min-h-[280px] items-center justify-center rounded-2xl border bg-card">
      <Loader2 className="size-6 animate-spin text-muted-foreground" />
    </div>
  );
}

/** Heading with count, search and add button, then the empty / no-match / grid states. */
export function OfficeSection({
  title,
  description,
  total,
  shown,
  query,
  onQuery,
  searchPlaceholder,
  canCreate,
  addLabel,
  onAdd,
  empty,
  gridClassName,
  children,
}: {
  title: string;
  description: React.ReactNode;
  total: number;
  shown: number;
  query: string;
  onQuery: (q: string) => void;
  searchPlaceholder: string;
  canCreate: boolean;
  addLabel: string;
  onAdd: () => void;
  empty: { icon: LucideIcon; chip: string; title: string; text: React.ReactNode };
  gridClassName: string;
  children: React.ReactNode;
}) {
  const EmptyIcon = empty.icon;
  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            {title} <span className="ms-1 text-sm font-normal text-muted-foreground">· {total}</span>
          </h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-52 sm:flex-none">
            <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="ps-9"
            />
          </div>
          {canCreate && (
            <Button className="shrink-0 gap-1.5" onClick={onAdd}>
              <Plus className="size-4" /> <span className="hidden sm:inline">{addLabel}</span>
            </Button>
          )}
        </div>
      </div>

      {total === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 bg-gradient-to-b from-muted/30 to-transparent py-20 text-center">
          <span className={cn("grid size-14 place-items-center rounded-2xl", empty.chip)}>
            <EmptyIcon className="size-7" />
          </span>
          <p className="font-medium text-foreground">{empty.title}</p>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">{empty.text}</p>
          {canCreate && (
            <Button variant="outline" className="gap-1.5" onClick={onAdd}>
              <Plus className="size-4" /> {addLabel}
            </Button>
          )}
        </div>
      ) : shown === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/70 py-16 text-center">
          <span className="grid size-12 place-items-center rounded-xl bg-muted text-muted-foreground">
            <SearchX className="size-6" />
          </span>
          <p className="text-sm text-muted-foreground">Nothing matches “{query}”.</p>
          <Button variant="ghost" size="sm" onClick={() => onQuery("")}>
            Clear search
          </Button>
        </div>
      ) : (
        <div className={gridClassName}>{children}</div>
      )}
    </>
  );
}

export function OfficeCard({
  accent,
  chip,
  icon: Icon,
  title,
  subtitle,
  canManage,
  onEdit,
  onDelete,
  action,
  copied,
  onCopy,
  copyTitle,
  children,
}: {
  accent: string;
  chip: string;
  icon: LucideIcon;
  title: string;
  subtitle?: React.ReactNode;
  canManage: boolean;
  onEdit: () => void;
  onDelete: () => void;
  /** The main button in the footer. */
  action: React.ReactNode;
  copied: boolean;
  onCopy: () => void;
  copyTitle: string;
  children: React.ReactNode;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <span className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", accent)} />
      <div className="flex flex-1 flex-col p-4 pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex min-w-0 items-center gap-2.5">
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", chip)}>
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <h4 className="truncate font-semibold text-foreground">{title}</h4>
              {subtitle}
            </div>
          </div>
          {canManage && (
            <div className="flex shrink-0 items-center opacity-0 transition-opacity group-hover:opacity-100">
              <Button variant="ghost" size="icon" className="size-7" title="Edit" onClick={onEdit}>
                <Pencil className="size-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="size-7" title="Delete" onClick={onDelete}>
                <Trash2 className="size-3.5 text-destructive" />
              </Button>
            </div>
          )}
        </div>
        {children}
      </div>
      <div className="flex items-center gap-2 border-t p-3">
        {action}
        <Button
          variant={copied ? "default" : "outline"}
          size="sm"
          className="gap-1.5"
          onClick={onCopy}
          title={copyTitle}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </Button>
      </div>
    </article>
  );
}

/** The add / edit dialog frame. */
export function OfficeDialog({
  open,
  onOpenChange,
  title,
  className,
  saving,
  invalid,
  isEdit,
  onSave,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  className: string;
  saving: boolean;
  invalid: boolean;
  isEdit: boolean;
  onSave: () => void;
  children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={className}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4">{children}</div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={onSave} disabled={saving || invalid} className="gap-1.5">
            {saving && <Loader2 className="size-4 animate-spin" />}
            {isEdit ? "Save" : "Create"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
