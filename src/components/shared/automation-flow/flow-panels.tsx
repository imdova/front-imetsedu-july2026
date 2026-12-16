"use client";

/** The frame around the canvas: top bar, side rail, and the fields both builders share. */
import * as React from "react";
import { Save, Settings2, Sparkles, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { FlowTone } from "./flow-canvas";

export function FlowLayout({
  header,
  canvas,
  children,
}: {
  header: React.ReactNode;
  canvas: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-5">
      {header}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        {canvas}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-border/60 bg-card">{children}</div>
        </div>
      </div>
    </div>
  );
}

export const flowBackClass =
  "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground";

/** Sticky top bar: back link, name, active switch and save. */
export function FlowHeader({
  back,
  name,
  active,
  onActiveChange,
  onSave,
  saveDisabled,
  saveLabel,
}: {
  back: React.ReactNode;
  name: string;
  active: boolean;
  onActiveChange: (v: boolean) => void;
  onSave: () => void;
  saveDisabled: boolean;
  saveLabel: string;
}) {
  return (
    <div className="sticky top-0 z-20 -mx-1 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/80 px-3 py-2.5 backdrop-blur">
      <div className="flex items-center gap-3">
        {back}
        <span className="text-border">/</span>
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="size-3.5" />
          </span>
          <span className="max-w-[42vw] truncate text-sm font-semibold sm:max-w-none">
            {name || "Untitled automation"}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
            active ? "bg-emerald-50 text-emerald-700" : "bg-muted text-muted-foreground",
          )}
        >
          <span
            className={cn("size-1.5 rounded-full", active ? "bg-emerald-500" : "bg-muted-foreground/50")}
          />
          {active ? "Active" : "Paused"}
        </span>
        <Switch checked={active} onCheckedChange={onActiveChange} />
        <Button size="sm" className="gap-1.5" onClick={onSave} disabled={saveDisabled}>
          <Save className="size-4" /> {saveLabel}
        </Button>
      </div>
    </div>
  );
}

/** Rail content while no step is selected. */
export function FlowSettingsPanel({
  accent,
  stats,
  children,
}: {
  accent: string;
  stats: { label: string; value: React.ReactNode }[];
  children: React.ReactNode;
}) {
  return (
    <div className="divide-y divide-border/60">
      <div className="flex items-center gap-2 p-4">
        <Settings2 className={cn("size-4", accent)} />
        <h3 className="text-sm font-semibold">Workflow settings</h3>
      </div>

      <div className="space-y-4 p-4">{children}</div>

      <div className="grid grid-cols-2 gap-px overflow-hidden bg-border/60">
        {stats.map((s) => (
          <div key={s.label} className="bg-card p-4">
            <div className="text-lg font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <p className="p-4 text-xs leading-relaxed text-muted-foreground">
        Select any step in the canvas to edit it, or use the + buttons to insert a new step anywhere in the
        sequence.
      </p>
    </div>
  );
}

/** Rail content for the selected step. */
export function FlowStepPanel({
  tone,
  onClose,
  onDelete,
  children,
}: {
  tone: FlowTone;
  onClose: () => void;
  onDelete: () => void;
  children: React.ReactNode;
}) {
  const Icon = tone.icon;
  return (
    <div className="divide-y divide-border/60">
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="flex items-center gap-2">
          <span className={cn("grid size-8 place-items-center rounded-lg border", tone.tile)}>
            <Icon className="size-4" />
          </span>
          <h3 className="text-sm font-semibold">Edit {tone.label.toLowerCase()}</h3>
        </div>
        <button
          onClick={onClose}
          className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted"
          title="Close"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="space-y-4 p-4">{children}</div>

      <div className="p-4">
        <Button
          variant="outline"
          size="sm"
          className="w-full gap-1.5 text-destructive hover:text-destructive"
          onClick={onDelete}
        >
          <Trash2 className="size-4" /> Delete step
        </Button>
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export function DelayFields<U extends "minutes" | "hours" | "days">({
  amount,
  unit,
  onChange,
  popper,
  hint,
}: {
  amount: number;
  unit: U;
  onChange: (patch: { amount?: number; unit?: U }) => void;
  popper?: boolean;
  hint?: string;
}) {
  return (
    <Field label="Wait duration">
      <div className="flex gap-2">
        <Input
          type="number"
          min={1}
          value={amount}
          onChange={(e) => onChange({ amount: Math.max(1, Number(e.target.value) || 1) })}
          className="w-24"
        />
        <Select value={unit} onValueChange={(v) => onChange({ unit: v as U })}>
          <SelectTrigger className="flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position={popper ? "popper" : undefined}>
            <SelectItem value="minutes">Minutes</SelectItem>
            <SelectItem value="hours">Hours</SelectItem>
            <SelectItem value="days">Days</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {hint && <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{hint}</p>}
    </Field>
  );
}

/** Switches the group picker between landing-page lists and course groups. */
export function GroupKindTabs({
  value,
  onChange,
}: {
  value: "landing" | "course";
  onChange: (v: "landing" | "course") => void;
}) {
  return (
    <div className="mb-2 flex rounded-lg border border-border/60 bg-muted/40 p-0.5 text-xs font-medium">
      {(
        [
          ["landing", "Landing pages"],
          ["course", "Platform courses"],
        ] as const
      ).map(([k, l]) => (
        <button
          key={k}
          type="button"
          onClick={() => onChange(k)}
          className={cn(
            "flex-1 rounded-md px-2 py-1.5 transition-colors",
            value === k
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
