"use client";

import * as React from "react";
import {
  ChevronDown,
  GitBranch,
  ChevronRight,
  ArrowLeft,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { usePipelineStages } from "@/hooks/use-pipeline-stages";

export type PipelineStageList = { id: string; title: string; stages: { key: string; name: string }[] };

/** Colored status dot keyed off the backend stage key/name. */
function stageDot(key: string, name: string): string {
  const k = `${key} ${name}`.toLowerCase();
  if (k.includes("lost")) return "bg-destructive";
  if (k.includes("enrol")) return "bg-success";
  if (k.includes("wait") || k.includes("payment")) return "bg-warning";
  if (k.includes("contact") || k.includes("qualif")) return "bg-chart-2";
  return "bg-muted-foreground/60";
}

/**
 * Two-level "Pipeline Status" control: the lead can belong to several pipelines,
 * so the menu first lets you pick a pipeline, then a stage *within* that pipeline
 * (matching the backend's per-pipeline stage model). Selecting a stage moves the
 * lead in that specific pipeline.
 */
export function PipelineStatusMenu({
  pipelines,
  pipelineStages,
  fallbackLabel,
  onMove,
  t,
}: {
  pipelines: { id: string; title: string; stage: string }[];
  pipelineStages: PipelineStageList[];
  fallbackLabel: string;
  onMove: (pipelineId: string, stageKey: string, stageName: string) => void;
  t: (key: string, values?: Record<string, number | string>) => string;
}) {
  const [open, setOpen] = React.useState(false);
  const [view, setView] = React.useState<string | null>(null);

  const active = view ? pipelineStages.find((p) => p.id === view) : null;
  // Resolve names exactly like the pipeline board does: filter the excluded
  // internal keys ("qualified"/"payment") and apply the CRM-settings name
  // overlay, then render straight off this list — key and name come from
  // the same object here, so they can never drift apart like they did
  // before (when a separate raw-list iteration was re-paired via a lookup
  // keyed only by `key`, which broke once a stray duplicate stage shifted
  // the overlay's position-based names — "Enrolled" ended up saving as
  // "Waiting Payment").
  const { stages: activeStages } = usePipelineStages(active?.stages);

  const currentStageKey = (id: string) => pipelines.find((p) => p.id === id)?.stage;

  // Trigger button shows the current stage of the lead's primary pipeline,
  // named using THAT pipeline's own stage list (not an unrelated default
  // pipeline's), same as the pipeline board resolves names per-pipeline.
  const primary = pipelines[0];
  const primaryStages = primary ? pipelineStages.find((p) => p.id === primary.id)?.stages : undefined;
  const { getDisplayName: getPrimaryDisplayName } = usePipelineStages(primaryStages);
  const current = primary ? getPrimaryDisplayName(primary.stage) : fallbackLabel;

  return (
    <DropdownMenu open={open} onOpenChange={(o) => { setOpen(o); if (!o) setView(null); }}>
      <DropdownMenuTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <GitBranch className="size-4" />
          {t("pipelineStatusLabel")} · {current}
          <ChevronDown className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        {!view ? (
          <>
            <DropdownMenuLabel className="text-xs uppercase tracking-wide text-muted-foreground">
              {t("selectPipeline")}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {pipelines.length ? (
              pipelines.map((p) => (
                <DropdownMenuItem key={p.id} onSelect={(e) => { e.preventDefault(); setView(p.id); }} className="gap-2">
                  <GitBranch className="size-4 text-muted-foreground" />
                  {p.title}
                  <ChevronRight className="ms-auto size-4 opacity-60 rtl:rotate-180" />
                </DropdownMenuItem>
              ))
            ) : (
              <DropdownMenuItem disabled>{t("noPipeline")}</DropdownMenuItem>
            )}
          </>
        ) : (
          <>
            <DropdownMenuItem onSelect={(e) => { e.preventDefault(); setView(null); }} className="gap-2 font-medium">
              <ArrowLeft className="size-4 rtl:rotate-180" />
              {active?.title}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {activeStages.map((s) => {
              const isCurrent = currentStageKey(view) === s.key;
              const isLost = `${s.key} ${s.name}`.toLowerCase().includes("lost");
              const displayName = s.name;
              return (
                <DropdownMenuItem
                  key={s.key}
                  disabled={isCurrent}
                  onSelect={() => onMove(view, s.key, displayName)}
                  className={cn("gap-2", isLost && "text-destructive focus:text-destructive")}
                >
                  <span className={cn("size-2 rounded-full", stageDot(s.key, s.name))} />
                  {displayName}
                  {isCurrent && <Check className="ms-auto size-4 text-primary" />}
                </DropdownMenuItem>
              );
            })}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
