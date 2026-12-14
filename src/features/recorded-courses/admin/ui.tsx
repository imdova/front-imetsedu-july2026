"use client";

/**
 * Building blocks of the recorded-course admin screens: cards with an icon
 * header, stat tiles, the banner, and the line-by-line list editor.
 */
import * as React from "react";
import { ArrowUp, Plus, X, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const CARD = "rounded-2xl border border-border/70 bg-card shadow-sm";

/** 1 lesson, 2 lessons. */
export const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function IconSquare({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary", className)}>
      <Icon className="size-5" />
    </span>
  );
}

export function SectionCard({
  icon, title, description, actions, children, className,
}: {
  icon: LucideIcon;
  title: React.ReactNode;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn(CARD, "space-y-4 p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconSquare icon={icon} />
          <div>
            <h2 className="font-heading text-base font-bold leading-tight">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
          </div>
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function StatTile({ icon, value, label, hint }: { icon: LucideIcon; value: React.ReactNode; label: string; hint?: string }) {
  return (
    <div className={cn(CARD, "flex items-center gap-3 p-4")}>
      <IconSquare icon={icon} />
      <div className="min-w-0">
        <p className="truncate font-heading text-2xl font-bold tabular-nums leading-tight">{value}</p>
        <p className="truncate text-sm text-muted-foreground">{label}</p>
        {hint && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  );
}

/** The dark blue band at the top of a course and of the course form. */
export function Banner({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#071747] via-[#0b1f5e] to-[#1c5bb8] p-5 text-white shadow-sm sm:p-6", className)}>
      <svg aria-hidden viewBox="0 0 120 140" className="pointer-events-none absolute -bottom-4 end-4 hidden h-44 text-white/10 md:block">
        <path fill="none" stroke="currentColor" strokeWidth="6" d="M60 6 112 26v40c0 34-22 56-52 68C30 122 8 100 8 66V26z" />
        <path fill="currentColor" d="M52 44h16v18h18v16H68v18H52V78H34V62h18z" />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

export function LabelWithCount({ label, value, max, required }: { label: string; value: string; max?: number; required?: boolean }) {
  return (
    <span className="flex items-baseline justify-between gap-2">
      <span>
        {label}
        {required && <span className="ms-0.5 text-destructive">*</span>}
      </span>
      {max !== undefined && <span className="text-xs font-normal tabular-nums text-muted-foreground">{value.length}/{max}</span>}
    </span>
  );
}

/** A list edited one item at a time. Pasting several lines adds several items. */
export function ItemList({
  items, onChange, placeholder, dir,
}: {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
  dir?: "rtl" | "ltr";
}) {
  const [text, setText] = React.useState("");

  function add(raw = text) {
    const added = raw.split("\n").map((l) => l.trim()).filter(Boolean);
    if (added.length) onChange([...items, ...added]);
    setText("");
  }
  const moveUp = (i: number) => {
    const next = [...items];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onChange(next);
  };

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold tabular-nums text-primary">{i + 1}</span>
          <Input value={item} dir={dir} aria-label={`Item ${i + 1}`} onChange={(e) => onChange(items.map((x, y) => (y === i ? e.target.value : x)))} />
          <Button type="button" variant="ghost" size="icon" disabled={i === 0} aria-label={`Move item ${i + 1} up`} onClick={() => moveUp(i)}>
            <ArrowUp className="size-4" />
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label={`Remove item ${i + 1}`} onClick={() => onChange(items.filter((_x, y) => y !== i))}>
            <X className="size-4" />
          </Button>
        </div>
      ))}
      <div className="flex gap-1.5">
        <Input
          value={text}
          dir={dir}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData("text");
            if (!pasted.includes("\n")) return;
            e.preventDefault();
            add(text + pasted);
          }}
          // Text left in the box would be lost on save.
          onBlur={() => add()}
        />
        <Button type="button" variant="outline" size="icon" aria-label="Add item" onClick={() => add()}>
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  );
}
