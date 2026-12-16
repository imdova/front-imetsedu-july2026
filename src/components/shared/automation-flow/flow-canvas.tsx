"use client";

/**
 * The drip-flow canvas shared by the email and WhatsApp automation builders:
 * trigger, connectors with an "add step" picker, step cards and their toolbar.
 */
import * as React from "react";
import { ChevronDown, ChevronUp, Clock, Copy, Flag, Plus, Trash2, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/** Visual tokens of one step type. */
export type FlowTone = { icon: React.ElementType; ring: string; tile: string; dot: string; label: string };

/** Class names that give each builder its accent. */
export type FlowTheme = {
  /** Gradient of the trigger card. */
  trigger: string;
  /** Ring of the trigger card while selected. */
  triggerSelected: string;
  /** Hover state of the "+" button. */
  connector: string;
  /** Hover state of a picker tile. */
  picker: string;
  /** Icon colour in the settings rail. */
  accent: string;
};

export type FlowPickerItem<K extends string> = { type: K; title: string; desc: string };

/** How one step looks: a delay is a small pill, everything else a card. */
export type FlowStepView = { pill: string } | { icon: React.ElementType; title: string; subtitle?: string };

export function FlowCanvas<K extends string, S extends { id: string; type: K }>({
  theme,
  tones,
  picker,
  emptyHint,
  trigger,
  steps,
  selectedId,
  view,
  onSelect,
  onInsert,
  onDelete,
  onDuplicate,
  onMove,
}: {
  theme: FlowTheme;
  tones: Record<K, FlowTone>;
  picker: FlowPickerItem<K>[];
  emptyHint: string;
  trigger: { summary: string; selected: boolean; onClick: () => void };
  steps: S[];
  selectedId: string | null;
  view: (step: S) => FlowStepView;
  onSelect: (id: string) => void;
  onInsert: (index: number, type: K) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onMove: (id: string, dir: -1 | 1) => void;
}) {
  const connector = (index: number) => (
    <Connector theme={theme} tones={tones} picker={picker} onInsert={(t) => onInsert(index, t)} />
  );

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-[radial-gradient(circle_at_1px_1px,theme(colors.border/60)_1px,transparent_0)] [background-size:22px_22px]">
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-10">
        <TriggerNode theme={theme} {...trigger} />

        {steps.length === 0 ? (
          <>
            {connector(0)}
            <EmptyDrop hint={emptyHint} tones={tones} picker={picker} onInsert={(t) => onInsert(0, t)} />
          </>
        ) : (
          steps.map((step, i) => (
            <React.Fragment key={step.id}>
              {connector(i)}
              <StepNode
                view={view(step)}
                tone={tones[step.type]}
                index={i}
                total={steps.length}
                selected={selectedId === step.id}
                onSelect={() => onSelect(step.id)}
                onDelete={() => onDelete(step.id)}
                onDuplicate={() => onDuplicate(step.id)}
                onMove={(d) => onMove(step.id, d)}
              />
            </React.Fragment>
          ))
        )}

        {steps.length > 0 && (
          <>
            {connector(steps.length)}
            <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <Flag className="size-3.5" /> End of workflow
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function TriggerNode({
  theme,
  summary,
  selected,
  onClick,
}: {
  theme: FlowTheme;
  summary: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative w-full rounded-2xl border border-transparent bg-gradient-to-br",
        theme.trigger,
        "p-4 text-left text-white shadow-sm transition",
        selected ? theme.triggerSelected : "hover:shadow-md",
      )}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-white/15 backdrop-blur">
          <Zap className="size-5" />
        </span>
        <div className="min-w-0">
          <div className="text-[11px] font-medium uppercase tracking-wide text-white/70">Trigger</div>
          <div className="truncate text-sm font-semibold">{summary}</div>
        </div>
      </div>
    </button>
  );
}

function Connector<K extends string>({
  theme,
  tones,
  picker,
  onInsert,
}: {
  theme: FlowTheme;
  tones: Record<K, FlowTone>;
  picker: FlowPickerItem<K>[];
  onInsert: (t: K) => void;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative flex h-11 w-full items-center justify-center">
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-border via-border to-border/40" />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            aria-label="Add step"
            className={cn(
              "relative z-10 grid size-7 place-items-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition hover:scale-110",
              theme.connector,
            )}
          >
            <Plus className="size-4" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="center" className="w-64 p-2">
          <p className="px-2 pb-1.5 pt-1 text-xs font-medium text-muted-foreground">Add a next step</p>
          <div className="grid grid-cols-2 gap-1.5">
            {picker.map((p) => {
              const Icon = tones[p.type].icon;
              return (
                <button
                  key={p.type}
                  onClick={() => {
                    onInsert(p.type);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex flex-col items-start gap-1.5 rounded-lg border border-border/60 p-2.5 text-left transition",
                    theme.picker,
                  )}
                >
                  <span
                    className={cn("grid size-8 place-items-center rounded-lg border", tones[p.type].tile)}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="text-xs font-semibold">{p.title}</span>
                  <span className="text-[10px] leading-tight text-muted-foreground">{p.desc}</span>
                </button>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

function EmptyDrop<K extends string>({
  hint,
  tones,
  picker,
  onInsert,
}: {
  hint: string;
  tones: Record<K, FlowTone>;
  picker: FlowPickerItem<K>[];
  onInsert: (t: K) => void;
}) {
  return (
    <div className="w-full rounded-2xl border border-dashed border-border/70 bg-background/60 p-6 text-center">
      <p className="text-sm font-medium">Build your sequence</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {picker.map((p) => {
          const Icon = tones[p.type].icon;
          return (
            <Button
              key={p.type}
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={() => onInsert(p.type)}
            >
              <Icon className="size-3.5" /> {p.title}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

function StepNode({
  view,
  tone,
  index,
  total,
  selected,
  onSelect,
  onDelete,
  onDuplicate,
  onMove,
}: {
  view: FlowStepView;
  tone: FlowTone;
  index: number;
  total: number;
  selected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onMove: (d: -1 | 1) => void;
}) {
  const toolbar = (
    <NodeToolbar index={index} total={total} onDelete={onDelete} onDuplicate={onDuplicate} onMove={onMove} />
  );

  // Compact pill for delays.
  if ("pill" in view) {
    return (
      <div className={cn("group relative", selected && "z-10")}>
        <button
          onClick={onSelect}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm shadow-sm transition hover:shadow",
            selected ? "border-amber-400 ring-2 ring-amber-500/20" : "border-border/70",
          )}
        >
          <Clock className="size-4 text-amber-500" />
          <span className="font-medium text-foreground">{view.pill}</span>
        </button>
        {toolbar}
      </div>
    );
  }

  const { icon: Icon, title, subtitle } = view;
  return (
    <div className={cn("group relative w-full", selected && "z-10")}>
      <button
        onClick={onSelect}
        className={cn(
          "flex w-full items-center gap-3 rounded-2xl border bg-card p-3.5 text-left shadow-sm transition hover:shadow-md",
          selected ? cn("border-transparent ring-2 ring-offset-1", tone.ring) : "border-border/70",
        )}
      >
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl border", tone.tile)}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={cn("inline-block size-1.5 rounded-full", tone.dot)} />
            <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {tone.label}
            </span>
          </div>
          <div className="mt-0.5 truncate text-sm font-semibold text-foreground">{title}</div>
          {subtitle && <div className="truncate text-xs text-muted-foreground">{subtitle}</div>}
        </div>
      </button>
      {toolbar}
    </div>
  );
}

function NodeToolbar({
  index,
  total,
  onDelete,
  onDuplicate,
  onMove,
}: {
  index: number;
  total: number;
  onDelete: () => void;
  onDuplicate: () => void;
  onMove: (d: -1 | 1) => void;
}) {
  return (
    <div className="pointer-events-none absolute -right-2 top-1/2 flex -translate-y-1/2 translate-x-full flex-col gap-1 opacity-0 transition group-hover:pointer-events-auto group-hover:opacity-100">
      <IconBtn title="Move up" disabled={index === 0} onClick={() => onMove(-1)}>
        <ChevronUp className="size-3.5" />
      </IconBtn>
      <IconBtn title="Move down" disabled={index === total - 1} onClick={() => onMove(1)}>
        <ChevronDown className="size-3.5" />
      </IconBtn>
      <IconBtn title="Duplicate" onClick={onDuplicate}>
        <Copy className="size-3.5" />
      </IconBtn>
      <IconBtn title="Delete" onClick={onDelete} danger>
        <Trash2 className="size-3.5" />
      </IconBtn>
    </div>
  );
}

function IconBtn({
  children,
  onClick,
  title,
  disabled,
  danger,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "grid size-6 place-items-center rounded-md border border-border bg-background shadow-sm transition hover:bg-muted disabled:opacity-30",
        danger && "hover:border-destructive/40 hover:text-destructive",
      )}
    >
      {children}
    </button>
  );
}
