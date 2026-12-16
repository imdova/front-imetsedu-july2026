"use client";

import * as React from "react";
import {
  ArrowLeft, Clock, MessageSquare, Zap, GitBranch, Tag, UserMinus, Bell, Reply,
} from "lucide-react";
import { toast } from "sonner";

import { dal } from "@/lib/dal";
import type { WaAutomation, WaTemplate, WaGroup } from "@/lib/dal/whatsapp";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  type WaStep, type WaStepType, type WaMessageStep, type WaConditionStep,
  type WaActionStep, type WaFlowSettings, type WaConditionOn, type WaActionKind,
  parseWaFlow, serializeWaFlow, makeWaStep, formatWaDelay,
  WA_CONDITION_LABEL, WA_ACTION_LABEL, waTriggerSummary,
} from "@/features/admin/lib/whatsapp-automation-steps";

/* ── Visual tokens per step type ── */
const TONE: Record<WaStepType, FlowTone> = {
  message: { icon: MessageSquare, ring: "ring-emerald-500/30", tile: "bg-emerald-50 text-emerald-600 border-emerald-100", dot: "bg-emerald-500", label: "Message" },
  delay: { icon: Clock, ring: "ring-amber-500/30", tile: "bg-amber-50 text-amber-600 border-amber-100", dot: "bg-amber-500", label: "Delay" },
  condition: { icon: GitBranch, ring: "ring-violet-500/30", tile: "bg-violet-50 text-violet-600 border-violet-100", dot: "bg-violet-500", label: "Condition" },
  action: { icon: Zap, ring: "ring-blue-500/30", tile: "bg-blue-50 text-blue-600 border-blue-100", dot: "bg-blue-500", label: "Action" },
};

const THEME: FlowTheme = {
  trigger: "from-emerald-600 to-emerald-800",
  triggerSelected: "ring-2 ring-emerald-500/40 ring-offset-2",
  connector: "hover:border-emerald-500 hover:text-emerald-600",
  picker: "hover:border-emerald-500/40 hover:bg-emerald-500/[0.03]",
  accent: "text-emerald-600",
};

const ACTION_ICON: Record<WaActionKind, React.ElementType> = { add_tag: Tag, remove_tag: UserMinus, notify: Bell };

const PICKER: { type: WaStepType; title: string; desc: string }[] = [
  { type: "message", title: "Message", desc: "Send an approved template" },
  { type: "delay", title: "Delay", desc: "Wait before the next step" },
  { type: "condition", title: "Condition", desc: "Continue only if…" },
  { type: "action", title: "Action", desc: "Tag or notify…" },
];

const PICKER_HINT = "Add messages, delays and conditions to nurture new contacts automatically.";

export function WhatsappAutomationBuilder({
  automation, templates, groups, onBack, onSaved,
}: {
  automation: WaAutomation | null;
  templates: WaTemplate[];
  groups: WaGroup[];
  onBack: () => void;
  onSaved: () => void;
}) {
  const firstTpl = templates[0];
  const mkMessage = React.useCallback(
    () => makeWaStep("message", firstTpl?.name, firstTpl?.language, firstTpl?.variables ?? 0),
    [firstTpl],
  );

  const initial = React.useMemo(() => {
    const flow = parseWaFlow(automation?.steps);
    if ((!flow.settings.triggerGroups || flow.settings.triggerGroups.length === 0) && automation?.triggerTag) {
      flow.settings.triggerGroups = automation.triggerTag.split(",").map((s) => s.trim()).filter(Boolean);
    }
    // A brand-new automation starts with one message step so the canvas isn't empty.
    if (!automation && flow.steps.length === 0) flow.steps = [mkMessage()];
    return flow;
  }, [automation, mkMessage]);

  const [name, setName] = React.useState(automation?.name ?? "");
  const [active, setActive] = React.useState(automation?.active ?? true);
  const [settings, setSettings] = React.useState<WaFlowSettings>(initial.settings);
  const [saving, setSaving] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);
  const markDirty = () => setDirty(true);
  const {
    steps, selected, selectedId, setSelectedId, insertAt, update, remove, duplicate, move,
  } = useFlowSteps<WaStepType, WaStep>(
    initial.steps,
    (type) => (type === "message" ? mkMessage() : makeWaStep(type)),
    markDirty,
  );

  const [groupList, setGroupList] = React.useState<WaGroup[]>(groups);
  // Always pull the current full group list (incl. newly-registered empty ones) when the builder opens.
  React.useEffect(() => {
    dal.whatsapp.fetchGroups().then((r) => { if (r.ok) setGroupList(r.data); });
  }, []);
  const [groupTab, setGroupTab] = React.useState<"landing" | "course">("landing");
  const groupOptions: Option[] = React.useMemo(
    () => groupList.filter((g) => (g.kind ?? "landing") === groupTab).map((g) => ({ value: g.name, label: g.name, hint: `${g.phoneCount} with phone` })),
    [groupList, groupTab],
  );
  const createGroup = async (name: string) => {
    const r = await dal.whatsapp.createGroup(name, groupTab);
    if (!r.ok) { toast.error(r.error); return; }
    const gr = await dal.whatsapp.fetchGroups();
    if (gr.ok) setGroupList(gr.data);
    toast.success(`Group “${name}” created`);
  };
  const templateByName = React.useMemo(
    () => Object.fromEntries(templates.map((t) => [t.name, t])),
    [templates],
  );

  const messageCount = steps.filter((s) => s.type === "message").length;

  const view = (step: WaStep): FlowStepView => {
    if (step.type === "delay") return { pill: formatWaDelay(step) };
    const template = step.type === "message" && step.templateName ? templateByName[step.templateName] : undefined;
    const icon = step.type === "action" ? ACTION_ICON[step.action] : step.type === "condition" ? Reply : TONE[step.type].icon;
    return { icon, ...describeStep(step, template) };
  };

  const save = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    if (!settings.triggerGroups.length) { toast.error("Pick at least one trigger group"); return; }
    if (!steps.some((s) => s.type === "message" && s.templateName)) {
      toast.error("Add at least one message with a template"); return;
    }
    setSaving(true);
    const payload = {
      name,
      trigger: "tag_added",
      triggerTag: settings.triggerGroups.join(", "),
      steps: serializeWaFlow({ settings, steps }),
      active,
    };
    const res = automation
      ? await dal.whatsapp.updateAutomation(automation.id, payload)
      : await dal.whatsapp.createAutomation(payload);
    setSaving(false);
    if (res.ok) { toast.success(automation ? "Automation saved" : "Automation created"); setDirty(false); onSaved(); }
    else toast.error(res.error);
  };

  return (
    <FlowLayout
      header={
        <FlowHeader
          back={
            <button onClick={onBack} className={flowBackClass}>
              <ArrowLeft className="size-4" /> <span className="hidden sm:inline">Automations</span>
            </button>
          }
          name={name}
          active={active}
          onActiveChange={(v) => { setActive(v); markDirty(); }}
          onSave={save}
          saveDisabled={saving || (!dirty && !!automation)}
          saveLabel={saving ? "Saving…" : dirty || !automation ? "Save" : "Saved"}
        />
      }
      canvas={
        <FlowCanvas
          theme={THEME}
          tones={TONE}
          picker={PICKER}
          emptyHint={PICKER_HINT}
          trigger={{
            summary: waTriggerSummary(settings.triggerGroups),
            selected: selectedId === null,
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
          {selected.type === "message" && <MessageFields step={selected} templates={templates} onChange={(p) => update(selected.id, p)} />}
          {selected.type === "delay" && (
            <DelayFields
              amount={selected.amount}
              unit={selected.unit}
              onChange={(p) => update(selected.id, p)}
              popper
              hint="Add a delay before a condition so the contact has time to reply."
            />
          )}
          {selected.type === "condition" && <ConditionFields step={selected} onChange={(p) => update(selected.id, p)} />}
          {selected.type === "action" && <ActionFields step={selected} onChange={(p) => update(selected.id, p)} />}
        </FlowStepPanel>
      ) : (
        <WorkflowSettings
          name={name} setName={(v) => { setName(v); markDirty(); }}
          groupOptions={groupOptions}
          groupTab={groupTab} setGroupTab={setGroupTab}
          onCreateGroup={createGroup}
          settings={settings} setSettings={(s) => { setSettings(s); markDirty(); }}
          messageCount={messageCount}
          sentCount={automation?.sentCount ?? 0}
        />
      )}
    </FlowLayout>
  );
}

/** Fill `{{n}}` in a template body with the step params (for the card preview). */
function renderPreview(body: string, params: string[]): string {
  let out = body;
  params.forEach((p, i) => { out = out.split(`{{${i + 1}}}`).join(p || `{{${i + 1}}}`); });
  return out;
}

function describeStep(step: WaStep, template?: WaTemplate): { title: string; subtitle?: string } {
  switch (step.type) {
    case "message": {
      if (!step.templateName) return { title: "No template linked", subtitle: "Pick an approved template" };
      const preview = template?.body ? renderPreview(template.body, step.params ?? []) : "";
      return { title: step.name || step.templateName, subtitle: preview || `Template · ${step.templateName}` };
    }
    case "condition":
      return { title: "Continue only if…", subtitle: `Contact ${WA_CONDITION_LABEL[step.on]}` };
    case "action":
      return { title: WA_ACTION_LABEL[step.action], subtitle: step.value || undefined };
    default:
      return { title: "" };
  }
}

/* ────────────────────────── Inspector rail ────────────────────────── */

function WorkflowSettings({
  name, setName, groupOptions, groupTab, setGroupTab, onCreateGroup, settings, setSettings, messageCount, sentCount,
}: {
  name: string; setName: (v: string) => void;
  groupOptions: Option[];
  groupTab: "landing" | "course"; setGroupTab: (t: "landing" | "course") => void;
  onCreateGroup: (name: string) => void;
  settings: WaFlowSettings; setSettings: (s: WaFlowSettings) => void;
  messageCount: number; sentCount: number;
}) {
  return (
    <FlowSettingsPanel
      accent={THEME.accent}
      stats={[
        { label: "Messages in flow", value: messageCount },
        { label: "Total sent", value: sentCount.toLocaleString() },
      ]}
    >
      <Field label="Workflow name">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="CPHQ WhatsApp welcome" />
      </Field>
      <Field label="Trigger — when a contact joins group(s)">
        <GroupKindTabs value={groupTab} onChange={setGroupTab} />
        <MultiSelect
          options={groupOptions}
          value={settings.triggerGroups}
          onChange={(v) => setSettings({ ...settings, triggerGroups: v })}
          placeholder="Select or create groups…"
          searchPlaceholder="Search or type a new group…"
          emptyText={groupTab === "course" ? "No course groups — type a name to create one." : "Type a name to create a group."}
          creatable
          onCreate={onCreateGroup}
        />
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
          A contact enters this flow when they join <span className="font-medium">any</span> of the selected groups. Type a new name to create an empty group you can tag contacts into later.
        </p>
      </Field>
    </FlowSettingsPanel>
  );
}

function MessageFields({ step, templates, onChange }: {
  step: WaMessageStep; templates: WaTemplate[]; onChange: (p: Partial<WaMessageStep>) => void;
}) {
  const tpl = templates.find((t) => t.name === step.templateName);
  const varCount = tpl?.variables ?? 0;
  const params = step.params ?? [];

  const pickTemplate = (v: string) => {
    const t = templates.find((x) => x.name === v);
    const count = t?.variables ?? 0;
    onChange({
      templateName: v,
      language: t?.language ?? "ar",
      params: Array.from({ length: count }, (_, i) => params[i] ?? (i === 0 ? "{{name}}" : "")),
    });
  };
  const setParam = (i: number, val: string) =>
    onChange({ params: Array.from({ length: varCount }, (_, j) => (j === i ? val : params[j] ?? "")) });

  return (
    <>
      <Field label="Step name">
        <Input value={step.name ?? ""} onChange={(e) => onChange({ name: e.target.value })} placeholder="Internal name (not shown to contacts)" />
      </Field>
      <Field label="Template">
        {templates.length === 0 ? (
          <p className="rounded-lg bg-amber-50 p-2.5 text-xs text-amber-700">No templates yet — add Meta-approved templates in the Templates tab first.</p>
        ) : (
          <Select value={step.templateName || undefined} onValueChange={pickTemplate}>
            <SelectTrigger><SelectValue placeholder="Pick a template" /></SelectTrigger>
            <SelectContent position="popper">
              {templates.map((t) => <SelectItem key={t.id} value={t.name}>{t.name} · {t.language}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
      </Field>

      {tpl?.body && (
        <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
          <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Preview</p>
          <p className="whitespace-pre-wrap text-xs leading-relaxed text-foreground" dir="auto">{renderPreview(tpl.body, params)}</p>
        </div>
      )}

      {varCount > 0 && (
        <Field label="Template variables">
          <div className="space-y-2">
            {Array.from({ length: varCount }).map((_, i) => (
              <Input
                key={i}
                value={params[i] ?? ""}
                onChange={(e) => setParam(i, e.target.value)}
                placeholder={`{{${i + 1}}}${i === 0 ? " — e.g. {{name}}" : ""}`}
              />
            ))}
            <p className="text-[11px] text-muted-foreground">Use <code className="rounded bg-muted px-1">{"{{name}}"}</code> to insert the contact&apos;s first name.</p>
          </div>
        </Field>
      )}
    </>
  );
}

function ConditionFields({ step, onChange }: { step: WaConditionStep; onChange: (p: Partial<WaConditionStep>) => void }) {
  const opts: { v: WaConditionOn; icon: React.ElementType }[] = [
    { v: "replied", icon: Reply },
    { v: "not_replied", icon: MessageSquare },
  ];
  return (
    <Field label="Continue only if the contact…">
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
            <span>{WA_CONDITION_LABEL[v]}</span>
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
        If the check fails, the contact leaves the flow (no further steps run).
      </p>
    </Field>
  );
}

function ActionFields({ step, onChange }: { step: WaActionStep; onChange: (p: Partial<WaActionStep>) => void }) {
  const needsValue = step.action === "add_tag" || step.action === "remove_tag" || step.action === "notify";
  const valueLabel = step.action === "notify" ? "Note for the team" : "Tag / group name";
  return (
    <>
      <Field label="Action">
        <Select value={step.action} onValueChange={(v) => onChange({ action: v as WaActionKind })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent position="popper">
            {(Object.keys(WA_ACTION_LABEL) as WaActionKind[]).map((a) => (
              <SelectItem key={a} value={a}>{WA_ACTION_LABEL[a]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      {needsValue && (
        <Field label={valueLabel}>
          <Input value={step.value ?? ""} onChange={(e) => onChange({ value: e.target.value })} placeholder={valueLabel} />
        </Field>
      )}
      {step.action === "add_tag" && (
        <p className="rounded-lg bg-blue-50 p-2.5 text-xs text-blue-700">Adds this group/tag to the contact&apos;s subscriber record — useful to enrol them into another flow.</p>
      )}
    </>
  );
}
