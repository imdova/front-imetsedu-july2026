"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  MessageSquare,
  Send,
  Plus,
  Trash2,
  Loader2,
  Megaphone,
  AlertTriangle,
  RefreshCw,
  Eye,
  Ban,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import type { WaCampaign } from "@/lib/dal/whatsapp";
import { CampaignStatusBadge, cancelCampaignPrompt } from "@/features/admin/components/whatsapp-shared";
import { cn } from "@/lib/utils";
import { useConfirm } from "@/hooks/use-confirm";
import { Button } from "@/components/ui/button";

/* ───────────────────────── Campaigns ───────────────────────── */
/* Campaign management list — the wizard lives on /admin/whatsapp-campaigns/new. */

export function CampaignsPanel({ initial, confirm }: {
  initial: WaCampaign[];
  confirm: ReturnType<typeof useConfirm>["confirm"];
}) {
  const [campaigns, setCampaigns] = React.useState(initial);
  const [busyId, setBusyId] = React.useState<string | null>(null);

  const refresh = async () => { const r = await dal.whatsapp.fetchCampaigns(); if (r.ok) setCampaigns(r.data); };

  const sendNow = async (c: WaCampaign) => {
    if (!(await confirm({ title: "Send campaign", description: `“${c.name}” will be sent to ${c.total} recipients now.`, confirmText: "Send" }))) return;
    setBusyId(c.id);
    const r = await dal.whatsapp.sendCampaign(c.id);
    setBusyId(null);
    // A refused send stores its reason on the campaign — refresh so the row shows it.
    if (!r.ok) { toast.error(r.error); refresh(); return; }
    toast.success(r.data.cancelled
      ? `Cancelled — ${r.data.sent} of ${r.data.total} were sent first`
      : `Sent ${r.data.sent}/${r.data.total}${r.data.failed ? ` · ${r.data.failed} failed` : ""}`);
    refresh();
  };

  const cancel = async (c: WaCampaign) => {
    if (!(await confirm({ ...cancelCampaignPrompt(c.name, c.running), variant: "destructive" }))) return;
    setBusyId(c.id);
    const r = await dal.whatsapp.cancelCampaign(c.id);
    setBusyId(null);
    if (!r.ok) { toast.error(r.error); refresh(); return; }
    toast.success(r.data.wasRunning ? "Cancelled — the send stops before its next message" : "Cancelled");
    refresh();
  };

  const del = async (c: WaCampaign) => {
    if (!(await confirm({ title: "Delete campaign", description: `“${c.name}”?`, confirmText: "Delete", variant: "destructive" }))) return;
    const r = await dal.whatsapp.deleteCampaign(c.id);
    if (r.ok) { setCampaigns((p) => p.filter((x) => x.id !== c.id)); toast.success("Deleted"); } else toast.error(r.error);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{campaigns.length} campaign{campaigns.length === 1 ? "" : "s"} — click a name for its full report.</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="size-9" title="Refresh delivery statuses" onClick={refresh}><RefreshCw className="size-4" /></Button>
          <Link href="/admin/whatsapp-campaigns/new"><Button className="gap-1.5"><Plus className="size-4" /> New campaign</Button></Link>
        </div>
      </div>

      {campaigns.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/70 bg-card p-12 text-center">
          <div className="mx-auto mb-3 grid size-12 place-items-center rounded-2xl bg-success/12 text-success"><Megaphone className="size-6" /></div>
          <p className="text-sm font-medium">No campaigns yet</p>
          <p className="mt-1 text-xs text-muted-foreground">Build a broadcast from a template or free text + media.</p>
          <Link href="/admin/whatsapp-campaigns/new"><Button className="mt-4 gap-1.5"><Plus className="size-4" /> New campaign</Button></Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
          <div className="hidden grid-cols-[minmax(0,1fr)_120px_200px_150px_110px] gap-3 border-b border-border/70 bg-muted/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground md:grid">
            <span>Campaign</span><span>Status</span><span>Delivery</span><span>Sent at</span><span className="text-right">Actions</span>
          </div>
          <div className="divide-y divide-border/60">
            {campaigns.map((c) => {
              const undelivered = c.deliveryFailedCount > 0 || c.status === "failed";
              return (
                <div key={c.id} className="grid gap-2 px-4 py-3 md:grid-cols-[minmax(0,1fr)_120px_200px_150px_110px] md:items-center md:gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", undelivered ? "bg-destructive/10 text-destructive" : "bg-success/12 text-success")}>
                      {undelivered ? <AlertTriangle className="size-4" /> : <MessageSquare className="size-4" />}
                    </span>
                    <div className="min-w-0">
                      <Link href={`/admin/whatsapp-campaigns/${c.id}`} className="block truncate text-sm font-medium hover:text-primary hover:underline">{c.name}</Link>
                      <p className="truncate text-[11px] text-muted-foreground">{c.mode === "manual" ? "Manual message" : `Template · ${c.templateName}`} · {c.total} recipients</p>
                    </div>
                  </div>
                  <div><CampaignStatusBadge status={c.status} running={c.running} /></div>
                  <div className="min-w-0 text-xs text-muted-foreground">
                    {c.status === "failed" ? (
                      <>
                        <span className="tabular-nums text-destructive">{c.failedCount} of {c.total} rejected</span>
                        {c.lastError && <p className="mt-0.5 truncate text-[11px] text-destructive" title={c.lastError}>{c.lastError}</p>}
                      </>
                    ) : c.status === "sent" || c.status === "cancelled" ? (
                      <>
                        <span className="tabular-nums">{c.sentCount} accepted</span>
                        {c.deliveredCount > 0 && <span className="text-success"> · {c.deliveredCount} delivered</span>}
                        {c.deliveryFailedCount > 0 && <span className="text-destructive"> · {c.deliveryFailedCount} failed</span>}
                        {undelivered && c.deliveryError && <p className="mt-0.5 truncate text-[11px] text-destructive" title={c.deliveryError}>{c.deliveryError}</p>}
                      </>
                    ) : c.lastError ? (
                      // A draft the pre-flight refused to send — say why instead of "—".
                      <p className="truncate text-[11px] text-destructive" title={c.lastError}>{c.lastError}</p>
                    ) : "—"}
                  </div>
                  <div className="text-xs text-muted-foreground">{c.sentAt ? new Date(c.sentAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "—"}</div>
                  <div className="flex items-center gap-1 md:justify-end">
                    <Link href={`/admin/whatsapp-campaigns/${c.id}`}><Button variant="ghost" size="icon" className="size-8" title="View report"><Eye className="size-4" /></Button></Link>
                    {c.status === "draft" && (
                      <Button variant="ghost" size="icon" className="size-8" title="Send now" onClick={() => sendNow(c)} disabled={busyId === c.id}>
                        {busyId === c.id ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4 text-primary" />}
                      </Button>
                    )}
                    {c.status === "sending" && (
                      <Button variant="ghost" size="icon" className="size-8" title={c.running ? "Cancel sending" : "Cancel (interrupted)"} onClick={() => cancel(c)} disabled={busyId === c.id}>
                        {busyId === c.id ? <Loader2 className="size-4 animate-spin" /> : <Ban className="size-4 text-destructive" />}
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" className="size-8" title="Delete" onClick={() => del(c)}><Trash2 className="size-4 text-destructive" /></Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
