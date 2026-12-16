"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Plus,
  Trash2,
  Pencil,
  Zap,
} from "lucide-react";
import { dal } from "@/lib/dal";
import type { WaGroup, WaTemplate, WaAutomation } from "@/lib/dal/whatsapp";
import { WhatsappAutomationBuilder } from "@/features/admin/components/whatsapp-automation-builder";
import { cn } from "@/lib/utils";
import { useConfirm } from "@/hooks/use-confirm";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

/* ───────────────────────── Automations ───────────────────────── */

export function AutomationsPanel({ templates, groups, initial, confirm }: {
  templates: WaTemplate[]; groups: WaGroup[]; initial: WaAutomation[];
  confirm: ReturnType<typeof useConfirm>["confirm"];
}) {
  const [items, setItems] = React.useState(initial);
  // null = list view; { automation } = building (automation:null → new).
  const [building, setBuilding] = React.useState<{ automation: WaAutomation | null } | null>(null);

  const refresh = async () => { const r = await dal.whatsapp.fetchAutomations(); if (r.ok) setItems(r.data); };

  const toggleActive = async (a: WaAutomation) => {
    const r = await dal.whatsapp.updateAutomation(a.id, { active: !a.active });
    if (r.ok) { setItems((p) => p.map((x) => (x.id === a.id ? { ...x, active: !a.active } : x))); toast.success(!a.active ? "Activated" : "Paused"); } else toast.error(r.error);
  };
  const del = async (a: WaAutomation) => {
    if (!(await confirm({ title: "Delete automation", description: `“${a.name}”?`, confirmText: "Delete", variant: "destructive" }))) return;
    const r = await dal.whatsapp.deleteAutomation(a.id);
    if (r.ok) { setItems((p) => p.filter((x) => x.id !== a.id)); toast.success("Deleted"); } else toast.error(r.error);
  };

  if (building) {
    return (
      <WhatsappAutomationBuilder
        automation={building.automation}
        templates={templates}
        groups={groups}
        onBack={() => { setBuilding(null); refresh(); }}
        onSaved={refresh}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{items.length} automation{items.length === 1 ? "" : "s"} — WhatsApp drips triggered when a contact joins a group.</p>
        <Button className="gap-1.5" onClick={() => setBuilding({ automation: null })}><Plus className="size-4" /> New automation</Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/70 p-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><Zap className="size-6" /></span>
          <p className="mt-3 text-sm font-medium">No automations yet</p>
          <p className="mt-1 text-xs text-muted-foreground">Build a visual drip that fires when a contact joins a group.</p>
          <Button className="mt-4 gap-1.5" onClick={() => setBuilding({ automation: null })}><Plus className="size-4" /> New automation</Button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((a) => {
            let stepCount = 0; try { stepCount = (JSON.parse(a.steps || "{}").steps ?? []).length; } catch { /* ignore */ }
            return (
              <Card key={a.id}>
                <CardContent className="flex items-center gap-3 py-4">
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", a.active ? "bg-success/12 text-success" : "bg-muted text-muted-foreground")}><Zap className="size-5" /></span>
                  <button className="min-w-0 flex-1 text-left" onClick={() => setBuilding({ automation: a })}>
                    <p className="truncate font-medium">{a.name}</p>
                    <p className="text-xs text-muted-foreground">Joins “{a.triggerTag}” · {stepCount} steps · {a.sentCount} sent</p>
                  </button>
                  <Badge variant={a.active ? "default" : "secondary"}>{a.active ? "Running" : "Paused"}</Badge>
                  <Switch checked={a.active} onCheckedChange={() => toggleActive(a)} />
                  <Button variant="ghost" size="icon" className="size-8" title="Edit" onClick={() => setBuilding({ automation: a })}><Pencil className="size-4" /></Button>
                  <Button variant="ghost" size="icon" className="size-8" title="Delete" onClick={() => del(a)}><Trash2 className="size-4 text-destructive" /></Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
