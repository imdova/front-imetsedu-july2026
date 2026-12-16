"use client";

import * as React from "react";
import {
  Upload,
  Plus,
  UserPlus,
  Target,
  X,
  List,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { dal } from "@/lib/dal";
import type { AudienceOption, ManualRecipient, SubscriberGroup } from "@/lib/db/email-marketing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { isEmail } from "@/features/marketing-admin/components/campaign-wizard/is-email";

/* ══════════════════════════ Step 3: recipients ══════════════════════════ */
export function RecipientsStep({
  audiences, sources, toggleSource, manual, setManual,
}: {
  audiences: AudienceOption[];
  sources: string[];
  toggleSource: (key: string) => void;
  manual: ManualRecipient[];
  setManual: React.Dispatch<React.SetStateAction<ManualRecipient[]>>;
}) {
  const groups = React.useMemo(() => {
    const m = new Map<string, AudienceOption[]>();
    for (const a of audiences) { if (!m.has(a.group)) m.set(a.group, []); m.get(a.group)!.push(a); }
    return [...m.entries()];
  }, [audiences]);

  return (
    <Tabs defaultValue="audiences" className="space-y-4">
      <TabsList>
        <TabsTrigger value="audiences"><Target className="mr-1.5 size-4" /> Groups &amp; audiences</TabsTrigger>
        <TabsTrigger value="lists"><List className="mr-1.5 size-4" /> Mailer List</TabsTrigger>
        <TabsTrigger value="manual"><UserPlus className="mr-1.5 size-4" /> Add manually</TabsTrigger>
        <TabsTrigger value="import"><Upload className="mr-1.5 size-4" /> Import from Excel</TabsTrigger>
      </TabsList>

      <TabsContent value="audiences" className="space-y-5">
        {groups.map(([group, items]) => (
          <div key={group} className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{group}</p>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {items.map((a) => {
                const on = sources.includes(a.key);
                return (
                  <button
                    key={a.key}
                    type="button"
                    onClick={() => toggleSource(a.key)}
                    className={cn(
                      "flex flex-col gap-2 rounded-xl border p-3 text-left transition-colors",
                      on ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border/70 hover:bg-muted/40",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Checkbox checked={on} className="pointer-events-none" />
                      <Badge variant="secondary" className="tabular-nums">{a.count.toLocaleString()}</Badge>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium leading-tight">{a.label}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{a.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {audiences.length === 0 && (
          <div className="rounded-xl border border-dashed border-border/70 p-10 text-center text-sm text-muted-foreground">
            No platform audiences available.
          </div>
        )}
      </TabsContent>

      <TabsContent value="lists">
        <MailerListTab sources={sources} toggleSource={toggleSource} />
      </TabsContent>

      <TabsContent value="manual">
        <ManualEntry manual={manual} setManual={setManual} />
      </TabsContent>

      <TabsContent value="import">
        <ExcelImport onImport={(rows) => setManual((p) => dedupe([...p, ...rows]))} />
        {manual.length > 0 && <ManualList manual={manual} setManual={setManual} className="mt-4" />}
      </TabsContent>
    </Tabs>
  );
}

const dedupe = (rows: ManualRecipient[]) => {
  const m = new Map<string, ManualRecipient>();
  for (const r of rows) if (r.email) m.set(r.email.toLowerCase(), r);
  return [...m.values()];
};

/* ══════════════════════════ Mailer List tab ══════════════════════════ */
/**
 * Create a reusable, saved mailer list and import subscribers into it.
 * A list is a landing-kind subscriber group; selecting one adds its
 * `newsletter:<name>` key to the campaign's sources (same as an audience).
 */
function MailerListTab({
  sources, toggleSource,
}: {
  sources: string[];
  toggleSource: (key: string) => void;
}) {
  const [lists, setLists] = React.useState<SubscriberGroup[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [newName, setNewName] = React.useState("");
  const [creating, setCreating] = React.useState(false);
  const [importingTo, setImportingTo] = React.useState<string | null>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const targetList = React.useRef<string>("");

  const load = React.useCallback(async () => {
    const res = await dal.emailMarketing.fetchSubscriberGroups();
    if (res.ok) setLists(res.data.filter((g) => g.kind === "landing"));
    setLoading(false);
  }, []);
  React.useEffect(() => {
    const t = setTimeout(() => { void load(); }, 0);
    return () => clearTimeout(t);
  }, [load]);

  const createList = async () => {
    const name = newName.trim();
    if (!name) return;
    setCreating(true);
    const res = await dal.emailMarketing.createSubscriberGroup(name, "landing");
    setCreating(false);
    if (res.ok) { setNewName(""); toast.success(`List “${name}” created`); void load(); }
    else toast.error(res.error);
  };

  const startImport = (name: string) => { targetList.current = name; fileRef.current?.click(); };

  const onFile = async (file: File) => {
    const list = targetList.current;
    setImportingTo(list);
    try {
      const rows = await parseRecipientsFile(file);
      if (rows.length === 0) { toast.error("No valid rows found. Expected columns: name, email."); return; }
      const res = await dal.emailMarketing.importSubscribers(
        rows.map((r) => ({ email: r.email, name: r.name })), list,
      );
      if (res.ok) {
        toast.success(`Imported ${res.data.imported.toLocaleString()} into “${list}” (${res.data.created.toLocaleString()} new)`);
        void load();
      } else toast.error(res.error);
    } catch {
      toast.error("Could not read that file. Use a .xlsx or .csv with name & email columns.");
    } finally {
      setImportingTo(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) void onFile(f); }}
      />

      {/* Create a list */}
      <div className="flex flex-col gap-2 rounded-xl border border-border/70 bg-muted/30 p-3 sm:flex-row sm:items-center">
        <Input
          placeholder="New mailer list name — e.g. CPHQ July intake"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && createList()}
          className="sm:flex-1"
        />
        <Button onClick={createList} disabled={creating || !newName.trim()}>
          <Plus className="size-4" /> Create list
        </Button>
      </div>

      {/* Existing lists */}
      {loading ? (
        <div className="grid place-items-center rounded-xl border border-dashed border-border/70 p-10 text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
        </div>
      ) : lists.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/70 p-8 text-center text-sm text-muted-foreground">
          No mailer lists yet. Create one above, then import subscribers into it.
        </div>
      ) : (
        <div className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border/70">
          {lists.map((g) => {
            const key = `newsletter:${g.name}`;
            const on = sources.includes(key);
            const busy = importingTo === g.name;
            return (
              <div key={g.name} className={cn("flex items-center gap-3 p-3", on && "bg-primary/5")}>
                <Checkbox checked={on} onCheckedChange={() => toggleSource(key)} />
                <button type="button" onClick={() => toggleSource(key)} className="min-w-0 flex-1 text-left">
                  <p className="truncate text-sm font-medium">{g.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {g.count.toLocaleString()} subscriber{g.count === 1 ? "" : "s"}
                  </p>
                </button>
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => startImport(g.name)} disabled={busy}>
                  {busy ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
                  {busy ? "Importing…" : "Import"}
                </Button>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Ticked lists are added to this campaign&apos;s recipients. Imports upsert by email
        (<span className="font-medium">name</span> &amp; <span className="font-medium">email</span> columns) and lists stay reusable across campaigns.
      </p>
    </div>
  );
}

function ManualEntry({
  manual, setManual,
}: {
  manual: ManualRecipient[];
  setManual: React.Dispatch<React.SetStateAction<ManualRecipient[]>>;
}) {
  const [n, setN] = React.useState("");
  const [e, setE] = React.useState("");
  const add = () => {
    if (!isEmail(e)) { toast.error("Enter a valid email"); return; }
    setManual((p) => dedupe([...p, { name: n.trim(), email: e.trim() }]));
    setN(""); setE("");
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input placeholder="Full name (optional)" value={n} onChange={(ev) => setN(ev.target.value)} className="sm:flex-1" />
        <Input
          placeholder="email@example.com"
          value={e}
          onChange={(ev) => setE(ev.target.value)}
          onKeyDown={(ev) => ev.key === "Enter" && add()}
          className="sm:flex-1"
        />
        <Button onClick={add}><Plus className="size-4" /> Add</Button>
      </div>
      {manual.length > 0
        ? <ManualList manual={manual} setManual={setManual} />
        : <p className="rounded-lg border border-dashed border-border/70 p-6 text-center text-sm text-muted-foreground">No manual recipients yet.</p>}
    </div>
  );
}

function ManualList({
  manual, setManual, className,
}: {
  manual: ManualRecipient[];
  setManual: React.Dispatch<React.SetStateAction<ManualRecipient[]>>;
  className?: string;
}) {
  return (
    <div className={cn("rounded-lg border border-border/70", className)}>
      <div className="flex items-center justify-between border-b border-border/70 px-3 py-2">
        <p className="text-xs font-medium text-muted-foreground">{manual.length.toLocaleString()} recipient{manual.length === 1 ? "" : "s"}</p>
        <Button variant="ghost" size="sm" onClick={() => setManual([])}>Clear all</Button>
      </div>
      <div className="max-h-64 divide-y divide-border/60 overflow-y-auto">
        {manual.map((r) => (
          <div key={r.email} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
            <div className="min-w-0">
              <p className="truncate font-medium">{r.name || "—"}</p>
              <p className="truncate text-xs text-muted-foreground">{r.email}</p>
            </div>
            <Button variant="ghost" size="icon" className="size-7" onClick={() => setManual((p) => p.filter((x) => x.email !== r.email))}>
              <X className="size-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Parse an .xlsx/.xls/.csv into recipients, matching any name/email columns. */
async function parseRecipientsFile(file: File): Promise<ManualRecipient[]> {
  const XLSX = await import("xlsx");
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
  const rows: ManualRecipient[] = [];
  for (const raw of json) {
    const entries = Object.entries(raw);
    const emailKey = entries.find(([k]) => /e-?mail/i.test(k));
    const nameKey = entries.find(([k]) => /name/i.test(k));
    const email = String(emailKey?.[1] ?? "").trim();
    const nm = String(nameKey?.[1] ?? "").trim();
    if (isEmail(email)) rows.push({ email, name: nm });
  }
  return rows;
}

function ExcelImport({ onImport }: { onImport: (rows: ManualRecipient[]) => void }) {
  const [loading, setLoading] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setLoading(true);
    try {
      const rows = await parseRecipientsFile(file);
      if (rows.length === 0) { toast.error("No valid rows found. Expected columns: name, email."); return; }
      onImport(rows);
      toast.success(`Imported ${rows.length} recipient${rows.length === 1 ? "" : "s"}`);
    } catch {
      toast.error("Could not read that file. Use a .xlsx or .csv with name & email columns.");
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-border/70 p-10 text-center transition-colors hover:border-primary/50 hover:bg-muted/30"
      >
        <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
          <Upload className="size-6" />
        </div>
        <p className="text-sm font-medium">{loading ? "Reading file…" : "Click to upload a spreadsheet"}</p>
        <p className="text-xs text-muted-foreground">.xlsx, .xls or .csv with <span className="font-medium">name</span> and <span className="font-medium">email</span> columns</p>
      </button>
    </div>
  );
}
