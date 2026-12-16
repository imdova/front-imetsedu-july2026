"use client";

import * as React from "react";
import {
  Zap,
  FileText,
  Megaphone,
  AlertTriangle,
  Inbox,
  BarChart3,
  Gauge,
} from "lucide-react";
import type {
  WaStatus,
  WaGroup,
  WaTemplate,
  WaCampaign,
  WaAutomation,
} from "@/lib/dal/whatsapp";
import { WhatsappSettingsPanel } from "@/features/admin/components/whatsapp-settings-panel";
import { cn } from "@/lib/utils";
import { useConfirm } from "@/hooks/use-confirm";
import { AnalyticsPanel } from "@/features/admin/components/whatsapp/analytics-panel";
import { InboxPanel } from "@/features/admin/components/whatsapp/inbox-panel";
import { CampaignsPanel } from "@/features/admin/components/whatsapp/campaigns-panel";
import { AutomationsPanel } from "@/features/admin/components/whatsapp/automations-panel";
import { TemplatesPanel } from "@/features/admin/components/whatsapp/templates-panel";

type Tab = "inbox" | "analytics" | "templates" | "campaigns" | "automations" | "settings";

export function WhatsappMarketing({
  initialStatus, initialTemplates, initialGroups, initialCampaigns, initialAutomations, initialTab,
}: {
  initialStatus: WaStatus | null;
  initialTemplates: WaTemplate[];
  initialGroups: WaGroup[];
  initialCampaigns: WaCampaign[];
  initialAutomations: WaAutomation[];
  initialTab?: Tab;
}) {
  const [tab, setTab] = React.useState<Tab>(initialTab ?? "inbox");
  const [status] = React.useState(initialStatus);
  const [templates, setTemplates] = React.useState(initialTemplates);
  const [groups] = React.useState(initialGroups);
  const { confirm, Confirmation } = useConfirm();

  const TABS: { key: Tab; label: string; icon: typeof FileText }[] = [
    { key: "inbox", label: "Live Chat", icon: Inbox },
    { key: "analytics", label: "Analytics", icon: BarChart3 },
    { key: "campaigns", label: "Campaigns", icon: Megaphone },
    { key: "automations", label: "Automations", icon: Zap },
    { key: "templates", label: "Templates", icon: FileText },
    { key: "settings", label: "Settings", icon: Gauge },
  ];

  return (
    <div className="space-y-5">
      {/* Config banner */}
      {!status?.configured && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50 p-4 text-sm dark:border-amber-500/30 dark:bg-amber-950/30">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-semibold text-amber-800 dark:text-amber-300">WhatsApp Cloud API isn’t connected yet</p>
            <p className="mt-0.5 text-amber-700/90 dark:text-amber-300/80">
              Set <code className="rounded bg-amber-100 px-1 dark:bg-amber-900/40">WHATSAPP_TOKEN</code> and{" "}
              <code className="rounded bg-amber-100 px-1 dark:bg-amber-900/40">WHATSAPP_PHONE_NUMBER_ID</code> in the backend env (and{" "}
              <code className="rounded bg-amber-100 px-1 dark:bg-amber-900/40">WHATSAPP_AUTOMATION_ENGINE=on</code> for automations). You can build campaigns &amp; automations now — they’ll send once connected.
            </p>
          </div>
        </div>
      )}
      {/* Underline tabs */}
      <div className="flex gap-6 border-b border-border/60">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              "relative -mb-px flex items-center gap-1.5 pb-3 text-sm font-medium transition-colors",
              tab === t.key ? "text-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <t.icon className="size-4" /> {t.label}
            {tab === t.key && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded bg-primary" />}
          </button>
        ))}
      </div>

      {tab === "inbox" && <InboxPanel templates={templates} connected={!!status?.configured} confirm={confirm} />}
      {tab === "analytics" && <AnalyticsPanel />}
      {tab === "campaigns" && <CampaignsPanel initial={initialCampaigns} confirm={confirm} />}
      {tab === "automations" && <AutomationsPanel templates={templates} groups={groups} initial={initialAutomations} confirm={confirm} />}
      {tab === "settings" && <WhatsappSettingsPanel />}
      {tab === "templates" && <TemplatesPanel templates={templates} setTemplates={setTemplates} confirm={confirm} wabaId={status?.wabaId} />}
      {Confirmation}
    </div>
  );
}
