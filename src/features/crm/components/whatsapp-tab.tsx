"use client";

import * as React from "react";
import { MessageCircle, Phone, ExternalLink } from "lucide-react";
import { toast } from "sonner";

import type { ImportantLink } from "@/lib/dal/important-links";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OfficeCard, OfficeDialog, OfficeLoading, OfficeSection, useOfficeLinks } from "./office-links";

/**
 * WhatsApp contacts — name + number → a shareable wa.me link.
 *
 * Reuses the existing "Important Links" store (no new backend): each contact is
 * saved as a link with category "WhatsApp", `title` = name, `url` = the wa.me
 * link, and `description` = the number as typed (for faithful reload/display).
 * The Important Links tab hides this category so the two don't overlap.
 */
const CATEGORY = "WhatsApp";

const EMERALD_CHIP = "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300";

/** Keep only digits — wa.me needs the full international number with no + or spaces. */
const digits = (s: string) => (s || "").replace(/\D/g, "");
const waLink = (num: string) => `https://wa.me/${digits(num)}`;
/** Pretty display: +<number> (the raw digits, grouped loosely). */
const prettyNumber = (num: string) => {
  const d = digits(num);
  return d ? `+${d}` : "";
};
/** Recover the number from a stored contact (description first, then the url). */
const numberOf = (l: ImportantLink) => digits(l.description) || (l.url.match(/wa\.me\/(\d+)/)?.[1] ?? "");

export function WhatsAppTab() {
  const office = useOfficeLinks();
  const { links, query, editing, setOpen } = office;
  const [form, setForm] = React.useState({ name: "", number: "" });

  const items = links.filter((l) => (l.category || "").toLowerCase() === "whatsapp");
  const q = query.trim().toLowerCase();
  // A name has no digits, and `includes("")` is always true: without this guard
  // every contact matched whatever name was typed and the search never filtered.
  const qDigits = digits(q);
  const visible = q
    ? items.filter(
        (l) => l.title.toLowerCase().includes(q) || (qDigits !== "" && numberOf(l).includes(qDigits)),
      )
    : items;

  const openCreate = () => {
    office.setEditing(null);
    setForm({ name: "", number: "" });
    setOpen(true);
  };
  const openEdit = (l: ImportantLink) => {
    office.setEditing(l);
    setForm({ name: l.title, number: numberOf(l) });
    setOpen(true);
  };

  const nameOk = form.name.trim().length >= 2;
  const numOk = digits(form.number).length >= 8;

  const save = async () => {
    if (!nameOk) {
      toast.error("Name is required");
      return;
    }
    if (!numOk) {
      toast.error("Enter a valid WhatsApp number (with country code)");
      return;
    }
    const num = digits(form.number);
    await office.save(
      {
        title: form.name.trim(),
        url: `https://wa.me/${num}`,
        description: num, // number, for faithful reload
        category: CATEGORY,
      },
      { added: "Contact added", updated: "Contact updated" },
    );
  };

  if (office.loading) return <OfficeLoading />;

  return (
    <div className="space-y-5">
      <OfficeSection
        title="WhatsApp contacts"
        description={
          <>
            Save a name and number to get a ready <code>wa.me</code> link your team can open or share.
          </>
        }
        total={items.length}
        shown={visible.length}
        query={query}
        onQuery={office.setQuery}
        searchPlaceholder="Search name or number…"
        canCreate={office.canCreate}
        addLabel="Add contact"
        onAdd={openCreate}
        empty={{
          icon: MessageCircle,
          chip: EMERALD_CHIP,
          title: "No WhatsApp contacts yet",
          text: "Add a name and number and we'll build the wa.me link for you.",
        }}
        gridClassName="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {visible.map((l) => {
          const num = numberOf(l);
          const link = waLink(num);
          return (
            <OfficeCard
              key={l.id}
              accent="from-emerald-500 to-emerald-400"
              chip={EMERALD_CHIP}
              icon={MessageCircle}
              title={l.title}
              subtitle={
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground" dir="ltr">
                  <Phone className="size-3 shrink-0" /> {prettyNumber(num)}
                </span>
              }
              canManage={office.canManage}
              onEdit={() => openEdit(l)}
              onDelete={() =>
                office.remove(l, "Delete contact", `Remove “${l.title}” from WhatsApp contacts?`)
              }
              action={
                <Button
                  asChild
                  size="sm"
                  className="flex-1 gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="size-4" /> Open chat
                  </a>
                </Button>
              }
              copied={office.copiedId === l.id}
              onCopy={() => office.copy(l.id, waLink(num), "WhatsApp link copied")}
              copyTitle="Copy wa.me link"
            >
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 truncate text-xs text-primary hover:underline"
                dir="ltr"
                title={link}
              >
                <MessageCircle className="size-3 shrink-0" />
                <span className="truncate">wa.me/{num}</span>
              </a>
            </OfficeCard>
          );
        })}
      </OfficeSection>

      {/* Add / edit dialog */}
      <OfficeDialog
        open={office.open}
        onOpenChange={setOpen}
        title={editing ? "Edit WhatsApp contact" : "New WhatsApp contact"}
        className="sm:max-w-md"
        saving={office.saving}
        invalid={!nameOk || !numOk}
        isEdit={Boolean(editing)}
        onSave={save}
      >
        <div className="space-y-1.5">
          <Label>
            Name <span className="text-destructive">*</span>
          </Label>
          <Input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g. Admissions – Ahmed"
          />
        </div>
        <div className="space-y-1.5">
          <Label>
            WhatsApp number <span className="text-destructive">*</span>
          </Label>
          <Input
            value={form.number}
            onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
            placeholder="201115782721"
            inputMode="tel"
            dir="ltr"
          />
          <p className="text-xs text-muted-foreground">
            Full international number, country code first, no <code>+</code> or spaces (e.g.{" "}
            <code>201115782721</code>).
            {numOk && (
              <>
                {" "}
                Link: <code dir="ltr">wa.me/{digits(form.number)}</code>
              </>
            )}
          </p>
        </div>
      </OfficeDialog>
      {office.Confirmation}
    </div>
  );
}
