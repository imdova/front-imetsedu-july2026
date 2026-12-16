"use client";

import * as React from "react";
import {
  ArrowLeft, Clock, Mail, Zap, GitBranch, MailOpen, MousePointerClick, Tag, UserMinus,
  Bell, FolderInput, Pencil,
} from "lucide-react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import type { Automation, AutomationTrigger, EmailTemplate } from "@/lib/db/email-marketing";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { MultiSelect, type Option } from "@/components/shared/multi-select";
import {
  FlowCanvas, type FlowPickerItem, type FlowStepView, type FlowTheme, type FlowTone,
} from "@/components/shared/automation-flow/flow-canvas";
import {
  DelayFields, Field, FlowHeader, FlowLayout, FlowSettingsPanel, FlowStepPanel, GroupKindTabs, flowBackClass,
} from "@/components/shared/automation-flow/flow-panels";
import { useFlowSteps } from "@/components/shared/automation-flow/use-flow-steps";
import { cn } from "@/lib/utils";
import {
  type Step, type StepType, type EmailStep, type ConditionStep,
  type ActionStep, type FlowSettings, type ConditionOn,
  type ActionKind, type EmailLanguage, parseFlow, serializeFlow, makeStep, formatDelay,
  CONDITION_LABEL, ACTION_LABEL, triggerSummary, DEFAULT_FROM_NAME, DEFAULT_FROM_EMAIL,
} from "@/features/marketing-admin/lib/automation-steps";

/* ── Visual tokens per step type ── */
const TONE: Record<StepType, FlowTone> = {
  email: { icon: Mail, ring: "ring-blue-500/30", tile: "bg-blue-50 text-blue-600 border-blue-100", dot: "bg-blue-500", label: "Email" },
  delay: { icon: Clock, ring: "ring-amber-500/30", tile: "bg-amber-50 text-amber-600 border-amber-100", dot: "bg-amber-500", label: "Delay" },
  condition: { icon: GitBranch, ring: "ring-violet-500/30", tile: "bg-violet-50 text-violet-600 border-violet-100", dot: "bg-violet-500", label: "Condition" },
  action: { icon: Zap, ring: "ring-emerald-500/30", tile: "bg-emerald-50 text-emerald-600 border-emerald-100", dot: "bg-emerald-500", label: "Action" },
};

const THEME: FlowTheme = {
  trigger: "from-primary to-[#082a6b]",
  triggerSelected: "ring-2 ring-primary/40 ring-offset-2",
  connector: "hover:border-primary hover:text-primary",
  picker: "hover:border-primary/40 hover:bg-primary/[0.03]",
  accent: "text-primary",
};

const ACTION_ICON: Record<ActionKind, React.ElementType> = {
  add_tag: Tag, remove_tag: Tag, move_group: FolderInput, unsubscribe: UserMinus, notify: Bell,
};

const PICKER: { type: StepType; title: string; desc: string }[] = [
  { type: "email", title: "Email", desc: "Send a designed email" },
  { type: "delay", title: "Delay", desc: "Wait before the next step" },
  { type: "condition", title: "Condition", desc: "Continue only if…" },
  { type: "action", title: "Action", desc: "Tag, move, notify…" },
];

const PICKER_HINT = "Add emails, delays and conditions to nurture new subscribers automatically.";

export function AutomationBuilder({
  automation,
  templates = [],
}: {
  automation: Automation;
  templates?: EmailTemplate[];
}) {
  const initial = React.useMemo(() => {
    const flow = parseFlow(automation.steps);
    // Legacy automations stored a single group name in `triggerTag`; seed the
    // new multi-group array from it when the envelope has none yet.
    if ((!flow.settings.triggerGroups || flow.settings.triggerGroups.length === 0) && automation.triggerTag) {
      flow.settings.triggerGroups = automation.triggerTag.split(",").map((s) => s.trim()).filter(Boolean);
    }
    return flow;
  }, [automation.steps, automation.triggerTag]);

  const [name, setName] = React.useState(automation.name);
  const [trigger, setTrigger] = React.useState<AutomationTrigger>(automation.trigger);
  const [active, setActive] = React.useState(automation.active);
  const [settings, setSettings] = React.useState<FlowSettings>(initial.settings);
  const [allGroups, setAllGroups] = React.useState<{ name: string; count: number; kind: "landing" | "course" }[]>([]);
  const [groupTab, setGroupTab] = React.useState<"landing" | "course">("landing");

  React.useEffect(() => {
    dal.emailMarketing.fetchSubscriberGroups().then((res) => {
      if (res.ok) setAllGroups(res.data.map((g) => ({ name: g.name, count: g.count, kind: g.kind })));
    });
  }, []);
  const groupOptions: Option[] = React.useMemo(
    () => allGroups.filter((g) => g.kind === groupTab).map((g) => ({ value: g.name, label: g.name, hint: `${g.count} subscribers` })),
    [allGroups, groupTab],
  );
  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);

  const markDirty = () => setDirty(true);
  const {
    steps, selected, selectedId, setSelectedId, insertAt, update, remove, duplicate, move,
  } = useFlowSteps<StepType, Step>(initial.steps, makeStep, markDirty);
  const templateById = React.useMemo(
    () => Object.fromEntries(templates.map((t) => [t.id, t])),
    [templates],
  );

  const emailCount = steps.filter((s) => s.type === "email").length;

  const view = (step: Step): FlowStepView => {
    if (step.type === "delay") return { pill: formatDelay(step) };
    const template = step.type === "email" && step.templateId ? templateById[step.templateId] : undefined;
    return { icon: step.type === "action" ? ACTION_ICON[step.action] : TONE[step.type].icon, ...describeStep(step, template) };
  };

  const save = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    setSaving(true);
    const res = await dal.emailMarketing.updateAutomation(automation.id, {
      name,
      trigger,
      // Mirror the selected groups into triggerTag (comma-joined) for legacy
      // list-view display; the array is the source of truth in `steps`.
      triggerTag: trigger === "tag_added" ? (settings.triggerGroups ?? []).join(", ") || undefined : undefined,
      active,
      steps: serializeFlow({ settings, steps }),
    });
    setSaving(false);
    if (res.ok) { toast.success("Automation saved"); setDirty(false); }
    else toast.error(res.error);
  };

  return (
    <FlowLayout
      header={
        <FlowHeader
          back={
            <Link href="/admin/marketing/email" className={flowBackClass}>
              <ArrowLeft className="size-4" /> <span className="hidden sm:inline">Email Marketing</span>
            </Link>
          }
          name={name}
          active={active}
          onActiveChange={(v) => { setActive(v); markDirty(); }}
          onSave={save}
          saveDisabled={saving || !dirty}
          saveLabel={saving ? "Saving…" : dirty ? "Save" : "Saved"}
        />
      }
      canvas={
        <FlowCanvas
          theme={THEME}
          tones={TONE}
          picker={PICKER}
          emptyHint={PICKER_HINT}
          trigger={{
            summary: triggerSummary(trigger, settings.triggerGroups),
            selected: selectedId === "__trigger__",
            onClick: () => setSelectedId(null),
          }}
          steps={steps}
          selectedId={selectedId}
          view={view}
          onSelect={setSelectedId}
          onInsert={insertAt}
          onDelete={remove}
          onDuplicate={duplicate}
          onMove={move}
        />
      }
    >
      {selected ? (
        <FlowStepPanel tone={TONE[selected.type]} onClose={() => setSelectedId(null)} onDelete={() => remove(selected.id)}>
          {selected.type === "email" && <EmailFields step={selected} templates={templates} onChange={(p) => update(selected.id, p)} />}
          {selected.type === "delay" && <DelayFields amount={selected.amount} unit={selected.unit} onChange={(p) => update(selected.id, p)} />}
          {selected.type === "condition" && <ConditionFields step={selected} onChange={(p) => update(selected.id, p)} />}
          {selected.type === "action" && <ActionFields step={selected} onChange={(p) => update(selected.id, p)} />}
        </FlowStepPanel>
      ) : (
        <WorkflowSettings
          name={name} setName={(v) => { setName(v); markDirty(); }}
          trigger={trigger} setTrigger={(v) => { setTrigger(v); markDirty(); }}
          groupOptions={groupOptions}
          groupTab={groupTab} setGroupTab={setGroupTab}
          settings={settings} setSettings={(s) => { setSettings(s); markDirty(); }}
          emailCount={emailCount}
          sentCount={automation.sentCount}
        />
      )}
    </FlowLayout>
  );
}

function describeStep(step: Step, template?: EmailTemplate): { title: string; subtitle?: string } {
  switch (step.type) {
    case "email":
      return { title: step.subject || "Untitled email", subtitle: template ? `Design · ${template.name}` : step.previewText || "No design linked" };
    case "condition":
      return { title: "Continue only if…", subtitle: `Subscriber ${CONDITION_LABEL[step.on]}` };
    case "action":
      return { title: ACTION_LABEL[step.action], subtitle: step.value || undefined };
    default:
      return { title: "" };
  }
}

/* ────────────────────────── Inspector rail ────────────────────────── */

function WorkflowSettings({
  name, setName, trigger, setTrigger, groupOptions, groupTab, setGroupTab,
  settings, setSettings, emailCount, sentCount,
}: {
  name: string; setName: (v: string) => void;
  trigger: AutomationTrigger; setTrigger: (v: AutomationTrigger) => void;
  groupOptions: Option[];
  groupTab: "landing" | "course"; setGroupTab: (t: "landing" | "course") => void;
  settings: FlowSettings; setSettings: (s: FlowSettings) => void;
  emailCount: number; sentCount: number;
}) {
  return (
    <FlowSettingsPanel
      accent={THEME.accent}
      stats={[
        { label: "Emails in flow", value: emailCount },
        { label: "Total sent", value: sentCount.toLocaleString() },
      ]}
    >
      <Field label="Workflow name">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Welcome series" />
      </Field>
      <Field label="Trigger">
        <Select value={trigger} onValueChange={(v) => setTrigger(v as AutomationTrigger)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="subscriber_created">New subscriber joins</SelectItem>
            <SelectItem value="tag_added">When a subscriber joins a group</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      {trigger === "tag_added" && (
        <Field label="Groups">
          <GroupKindTabs value={groupTab} onChange={setGroupTab} />
          <MultiSelect
            options={groupOptions}
            value={settings.triggerGroups ?? []}
            onChange={(v) => setSettings({ ...settings, triggerGroups: v })}
            placeholder="Select one or more groups…"
            searchPlaceholder="Search groups…"
            emptyText={groupTab === "course" ? "No course groups yet." : "No landing-page groups yet."}
          />
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
            A subscriber enters this flow when they join <span className="font-medium">any</span> of the selected groups.
          </p>
        </Field>
      )}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">Who is it from?</Label>
        <Input
          value={settings.fromName ?? DEFAULT_FROM_NAME}
          onChange={(e) => setSettings({ ...settings, fromName: e.target.value })}
          placeholder={DEFAULT_FROM_NAME}
        />
        <Input
          type="email" dir="ltr"
          value={settings.fromEmail ?? DEFAULT_FROM_EMAIL}
          onChange={(e) => setSettings({ ...settings, fromEmail: e.target.value })}
          placeholder={DEFAULT_FROM_EMAIL}
        />
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Applied to every email in this automation.
        </p>
      </div>

      <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 p-3">
        <span>
          <span className="block text-sm font-medium">Repeat for re-joins</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">Re-enter a subscriber if they trigger again (max once per day).</span>
        </span>
        <Switch checked={settings.repeat} onCheckedChange={(v) => setSettings({ ...settings, repeat: v })} />
      </label>
    </FlowSettingsPanel>
  );
}

function EmailFields({ step, templates, onChange }: {
  step: EmailStep; templates: EmailTemplate[]; onChange: (p: Partial<EmailStep>) => void;
}) {
  return (
    <>
      <Field label="Email name">
        <Input value={step.name ?? ""} onChange={(e) => onChange({ name: e.target.value })} placeholder="Internal name (not shown to recipients)" />
      </Field>
      <Field label="Email subject">
        <Input value={step.subject} onChange={(e) => onChange({ subject: e.target.value })} placeholder="Welcome to IMETS 👋  ·  use {$last_name} to personalize" />
      </Field>

      {/* Email content */}
      <Field label="Email content">
        <Select value={step.templateId ?? "none"} onValueChange={(v) => onChange({ templateId: v === "none" ? undefined : v })}>
          <SelectTrigger><SelectValue placeholder="Pick a design" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No design</SelectItem>
            {templates.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      {step.templateId ? (
        <Link
          href={`/admin/marketing/email/builder?templateId=${step.templateId}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
        >
          <Pencil className="size-3.5" /> Edit email content in the builder
        </Link>
      ) : (
        <p className="text-xs text-muted-foreground">Pick a saved design, or create new ones in the Email builder.</p>
      )}

      {/* Tracking options */}
      <Section label="Tracking options">
        <CheckRow
          checked={!!step.trackClicks}
          onChange={(v) => onChange({ trackClicks: v })}
          title="Google Analytics link tracking"
          desc="Track clicks from this email (requires GA on your website)."
        />
        <CheckRow
          checked={step.trackOpens ?? true}
          onChange={(v) => onChange({ trackOpens: v })}
          title="Opens metric tracking"
          desc="Track opens with an invisible beacon embedded in the email."
        />
      </Section>

      {/* Language */}
      <Field label="Language">
        <Select value={step.language ?? "ar"} onValueChange={(v) => onChange({ language: v as EmailLanguage })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="ar">العربية (Arabic)</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </>
  );
}

/** Labelled block that groups several controls under one heading. */
function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

/** A checkbox-style row (title + description + switch) for tracking toggles. */
function CheckRow({ checked, onChange, title, desc }: {
  checked: boolean; onChange: (v: boolean) => void; title: string; desc: string;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-3 rounded-lg border border-border/60 bg-muted/20 p-2.5">
      <span>
        <span className="block text-xs font-medium">{title}</span>
        <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">{desc}</span>
      </span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );
}

function ConditionFields({ step, onChange }: { step: ConditionStep; onChange: (p: Partial<ConditionStep>) => void }) {
  const opts: { v: ConditionOn; icon: React.ElementType }[] = [
    { v: "opened", icon: MailOpen },
    { v: "not_opened", icon: Mail },
    { v: "clicked", icon: MousePointerClick },
    { v: "not_clicked", icon: MousePointerClick },
  ];
  return (
    <Field label="Continue only if the subscriber…">
      <div className="space-y-1.5">
        {opts.map(({ v, icon: I }) => (
          <button
            key={v}
            onClick={() => onChange({ on: v })}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg border p-2.5 text-left text-sm transition",
              step.on === v ? "border-violet-400 bg-violet-50/60 ring-1 ring-violet-500/20" : "border-border/60 hover:bg-muted/50",
            )}
          >
            <I className={cn("size-4", step.on === v ? "text-violet-600" : "text-muted-foreground")} />
            <span>{CONDITION_LABEL[v]}</span>
          </button>
        ))}
      </div>
    </Field>
  );
}

function ActionFields({ step, onChange }: { step: ActionStep; onChange: (p: Partial<ActionStep>) => void }) {
  const needsValue = step.action === "add_tag" || step.action === "remove_tag" || step.action === "move_group" || step.action === "notify";
  const valueLabel =
    step.action === "move_group" ? "Group name"
      : step.action === "notify" ? "Notify email"
        : "Tag";
  return (
    <>
      <Field label="Action">
        <Select value={step.action} onValueChange={(v) => onChange({ action: v as ActionKind })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {(Object.keys(ACTION_LABEL) as ActionKind[]).map((a) => (
              <SelectItem key={a} value={a}>{ACTION_LABEL[a]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      {needsValue && (
        <Field label={valueLabel}>
          <Input value={step.value ?? ""} onChange={(e) => onChange({ value: e.target.value })} placeholder={valueLabel} />
        </Field>
      )}
      {step.action === "unsubscribe" && (
        <p className="rounded-lg bg-amber-50 p-2.5 text-xs text-amber-700">The subscriber will be removed from future sends in this flow.</p>
      )}
    </>
  );
}
