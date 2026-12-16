"use client";

import * as React from "react";
import {
  Link2,
  ExternalLink,
  Star,
  FileText,
  CreditCard,
  Share2,
  Camera,
  Play,
  Globe,
  MessageCircle,
  Send,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import type { ImportantLink } from "@/lib/dal/important-links";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OfficeCard, OfficeDialog, OfficeLoading, OfficeSection, useOfficeLinks } from "./office-links";

const emptyForm = { title: "", url: "", description: "", category: "" };

/** Map a link (title + url) to a brand-ish icon + colour. */
function brand(title: string, url: string): { Icon: LucideIcon; chip: string; accent: string } {
  const t = `${title} ${url}`.toLowerCase();
  if (t.includes("facebook") || t.includes("fb.com") || t.includes("fb.me"))
    return {
      Icon: Share2,
      chip: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
      accent: "from-blue-500 to-blue-400",
    };
  if (t.includes("instagram") || t.includes("instagr.am"))
    return {
      Icon: Camera,
      chip: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
      accent: "from-pink-500 to-fuchsia-400",
    };
  if (t.includes("youtube") || t.includes("youtu.be"))
    return {
      Icon: Play,
      chip: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
      accent: "from-red-500 to-red-400",
    };
  if (t.includes("whatsapp") || t.includes("wa.me"))
    return {
      Icon: MessageCircle,
      chip: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
      accent: "from-emerald-500 to-emerald-400",
    };
  if (t.includes("telegram") || t.includes("t.me"))
    return {
      Icon: Send,
      chip: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
      accent: "from-sky-500 to-sky-400",
    };
  if (t.includes("review") || t.includes("rating") || t.includes("testimonial"))
    return {
      Icon: Star,
      chip: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
      accent: "from-amber-500 to-amber-400",
    };
  if (t.includes("policy") || t.includes("terms") || t.includes("privacy") || t.includes("refund"))
    return {
      Icon: FileText,
      chip: "bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300",
      accent: "from-slate-500 to-slate-400",
    };
  if (
    t.includes("pay") ||
    t.includes("checkout") ||
    t.includes("invoice") ||
    t.includes("fawry") ||
    t.includes("stripe")
  )
    return {
      Icon: CreditCard,
      chip: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
      accent: "from-violet-500 to-violet-400",
    };
  return {
    Icon: Globe,
    chip: "bg-primary/10 text-primary",
    accent: "from-primary to-primary/50",
  };
}

/** Turn a possibly-relative href into an absolute, openable URL. */
function toHref(url: string): string {
  const u = url.trim();
  if (!u) return "#";
  if (/^https?:\/\//i.test(u) || u.startsWith("/")) return u;
  return `https://${u}`;
}

/** Short, readable version of a URL for display. */
function prettyUrl(url: string): string {
  return url
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/$/, "");
}

export function ImportantLinksTab() {
  const office = useOfficeLinks();
  const { links, query, editing, setOpen } = office;
  const [form, setForm] = React.useState(emptyForm);

  // WhatsApp contacts live in their own "WhatsApp" tab (same store, category
  // "WhatsApp") — keep them out of the general links list so they don't double-show.
  const baseLinks = links.filter((l) => (l.category || "").toLowerCase() !== "whatsapp");
  const q = query.trim().toLowerCase();
  const visible = q
    ? baseLinks.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.url.toLowerCase().includes(q) ||
          l.category.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q),
      )
    : baseLinks;

  const openCreate = () => {
    office.setEditing(null);
    setForm(emptyForm);
    setOpen(true);
  };
  const openEdit = (l: ImportantLink) => {
    office.setEditing(l);
    setForm({
      title: l.title,
      url: l.url,
      description: l.description,
      category: l.category,
    });
    setOpen(true);
  };

  const save = async () => {
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!form.url.trim()) {
      toast.error("URL is required");
      return;
    }
    await office.save(
      {
        title: form.title.trim(),
        url: form.url.trim(),
        description: form.description.trim(),
        category: form.category.trim(),
      },
      { added: "Link added", updated: "Link updated" },
    );
  };

  if (office.loading) return <OfficeLoading />;

  return (
    <div className="space-y-5">
      <OfficeSection
        title="Important links"
        description="Quick-access links your team opens every day — reviews, policies, payment links, social pages."
        total={baseLinks.length}
        shown={visible.length}
        query={query}
        onQuery={office.setQuery}
        searchPlaceholder="Search…"
        canCreate={office.canCreate}
        addLabel="Add link"
        onAdd={openCreate}
        empty={{
          icon: Link2,
          chip: "bg-primary/10 text-primary",
          title: "No links yet",
          text: "Add your reviews page, policy pages, payment links and social pages so your team can reach them in one click.",
        }}
        gridClassName="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((l) => {
          const b = brand(l.title, l.url);
          return (
            <OfficeCard
              key={l.id}
              accent={b.accent}
              chip={b.chip}
              icon={b.Icon}
              title={l.title}
              subtitle={l.category && <span className="text-xs text-muted-foreground">{l.category}</span>}
              canManage={office.canManage}
              onEdit={() => openEdit(l)}
              onDelete={() => office.remove(l, "Delete link", `“${l.title}”?`)}
              action={
                <Button asChild size="sm" className="flex-1 gap-1.5">
                  <a href={toHref(l.url)} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="size-4" /> Open
                  </a>
                </Button>
              }
              copied={office.copiedId === l.id}
              onCopy={() => office.copy(l.id, toHref(l.url), "Link copied")}
              copyTitle="Copy link"
            >
              {l.description.trim() && (
                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{l.description}</p>
              )}
              <a
                href={toHref(l.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 truncate text-xs text-primary hover:underline"
                title={l.url}
              >
                <Globe className="size-3 shrink-0" /> <span className="truncate">{prettyUrl(l.url)}</span>
              </a>
            </OfficeCard>
          );
        })}
      </OfficeSection>

      {/* Add / edit dialog (super-admin) */}
      <OfficeDialog
        open={office.open}
        onOpenChange={setOpen}
        title={editing ? "Edit link" : "New link"}
        className="sm:max-w-lg"
        saving={office.saving}
        invalid={!form.title.trim() || !form.url.trim()}
        isEdit={Boolean(editing)}
        onSave={save}
      >
        <div className="space-y-1.5">
          <Label>
            Title <span className="text-destructive">*</span>
          </Label>
          <Input
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="e.g. Reviews page, Refund policy, Facebook page"
          />
        </div>
        <div className="space-y-1.5">
          <Label>
            URL <span className="text-destructive">*</span>
          </Label>
          <Input
            value={form.url}
            onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
            placeholder="/success-stories  or  https://facebook.com/imetsedu"
          />
          <p className="text-xs text-muted-foreground">
            Site path (e.g. <code>/success-stories</code>) or full URL. Opens in a new tab.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Category</Label>
            <Input
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              placeholder="e.g. Social, Policy, Payment"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label>Description</Label>
          <Textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Optional note about when/how to use this link"
          />
        </div>
      </OfficeDialog>
      {office.Confirmation}
    </div>
  );
}
