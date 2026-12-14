"use client";

import * as React from "react";
import { Download, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { day, Field, NativeSelect, Panel, Table, useAction } from "./shared";

interface Props {
  courses: recorded.AdminCourseRow[];
  stats: recorded.CourseStats[];
  revenue: { currency: recorded.RecordedCurrency; total: number; orders: number }[];
  coupons: recorded.Coupon[];
  leads: recorded.RecordedLead[];
  log: recorded.AccessLogRow[];
}

const amount = (value: number, currency: string) => `${value.toLocaleString("en-US")} ${currency}`;

// ─── Orders ───────────────────────────────────────────────

function Orders({ courses }: { courses: recorded.AdminCourseRow[] }) {
  const [filter, setFilter] = React.useState({ gateway: "", status: "", currency: "", courseId: "" });
  const [page, setPage] = React.useState(1);
  const [data, setData] = React.useState<{ total: number; limit: number; data: recorded.AdminOrder[] } | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    const params: Record<string, string | number> = { page, limit: 50 };
    for (const [k, v] of Object.entries(filter)) if (v) params[k] = v;
    void recorded.adminOrders(params).then((r) => {
      if (cancelled) return;
      if (r.ok) setData(r.data);
      else toast.error(r.error);
    });
    return () => { cancelled = true; };
  }, [filter, page]);

  const select = (key: keyof typeof filter, label: string, options: [string, string][]) => (
    <NativeSelect className="w-auto" aria-label={label} value={filter[key]} onChange={(e) => { setPage(1); setFilter((f) => ({ ...f, [key]: e.target.value })); }}>
      <option value="">{label}: all</option>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </NativeSelect>
  );
  const pages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  return (
    <Panel title="Orders">
      <div className="flex flex-wrap gap-2">
        {select("status", "Status", ["pending", "paid", "failed", "expired", "refunded"].map((s) => [s, s]))}
        {select("gateway", "Gateway", [["stripe", "Stripe"], ["fawry", "Fawry"], ["coupon", "100% coupon"]])}
        {select("currency", "Currency", [["EGP", "EGP"], ["SAR", "SAR"], ["USD", "USD"]])}
        {select("courseId", "Course", courses.map((c) => [c._id, c.titleEn]))}
      </div>
      {!data ? (
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      ) : (
        <>
          <Table head={["Order", "Student", "Course", "Amount", "Gateway", "Status", "Date"]} empty={data.data.length === 0}>
            {data.data.map((o) => (
              <tr key={o._id}>
                <td className="font-mono text-xs">{o.number}</td>
                <td>{o.user?.name ?? "—"}<p className="text-xs text-muted-foreground">{o.user?.email}</p></td>
                <td>{o.courseTitle}</td>
                <td className="whitespace-nowrap tabular-nums">
                  {amount(o.amount, o.currency)}
                  {o.couponCode && <p className="text-xs text-muted-foreground">{o.couponCode}</p>}
                  {o.refundedAmount > 0 && <p className="text-xs text-destructive">refunded {amount(o.refundedAmount, o.currency)}</p>}
                </td>
                <td>{o.gateway}</td>
                <td><Badge variant={o.status === "paid" ? "default" : "secondary"}>{o.status}</Badge></td>
                <td className="whitespace-nowrap">{day(o.createdAt)}</td>
              </tr>
            ))}
          </Table>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{data.total} orders</span>
            <span className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
              {page} / {pages}
              <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
            </span>
          </div>
        </>
      )}
    </Panel>
  );
}

// ─── Coupons ──────────────────────────────────────────────

function CouponDialog({ coupon, courses, onClose }: { coupon: recorded.Coupon | null; courses: recorded.AdminCourseRow[]; onClose: () => void }) {
  const { busy, run } = useAction();
  const [form, setForm] = React.useState({
    code: coupon?.code ?? "",
    type: coupon?.type ?? ("percent" as "percent" | "fixed"),
    percent: String(coupon?.percent || ""),
    egp: String(coupon?.amounts?.egp || ""),
    sar: String(coupon?.amounts?.sar || ""),
    usd: String(coupon?.amounts?.usd || ""),
    expiresAt: coupon?.expiresAt?.slice(0, 10) ?? "",
    usageLimit: String(coupon?.usageLimit ?? 0),
    active: coupon?.active ?? true,
    courseIds: coupon?.courseIds ?? [],
  });
  const bind = (key: "code" | "percent" | "egp" | "sar" | "usd" | "expiresAt" | "usageLimit") => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const body: recorded.CouponInput = {
      code: form.code.trim(),
      type: form.type,
      percent: form.type === "percent" ? Number(form.percent) : 0,
      amounts: form.type === "fixed" ? { egp: Number(form.egp) || 0, sar: Number(form.sar) || 0, usd: Number(form.usd) || 0 } : { egp: 0, sar: 0, usd: 0 },
      // To the end of that day, Cairo time.
      expiresAt: form.expiresAt ? `${form.expiresAt}T23:59:59+02:00` : null,
      usageLimit: Math.max(0, Math.floor(Number(form.usageLimit) || 0)),
      active: form.active,
      courseIds: form.courseIds,
    };
    const saved = await run(() => (coupon ? recorded.adminUpdateCoupon(coupon._id, body) : recorded.adminCreateCoupon(body)), "Coupon saved");
    if (saved) onClose();
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92svh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{coupon ? "Edit coupon" : "New coupon"}</DialogTitle>
          <DialogDescription>A fixed discount is set separately for each currency.</DialogDescription>
        </DialogHeader>
        <form onSubmit={save} className="space-y-3">
          <Field label="Code"><Input {...bind("code")} required minLength={3} dir="ltr" className="uppercase" /></Field>
          <Field label="Type">
            <NativeSelect value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as "percent" | "fixed" }))}>
              <option value="percent">Percentage</option>
              <option value="fixed">Fixed amount</option>
            </NativeSelect>
          </Field>
          {form.type === "percent" ? (
            <Field label="Percentage off" hint="100 enrolls the student without any payment."><Input type="number" min={1} max={100} required {...bind("percent")} /></Field>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <Field label="EGP off"><Input type="number" min={0} {...bind("egp")} /></Field>
              <Field label="SAR off"><Input type="number" min={0} {...bind("sar")} /></Field>
              <Field label="USD off"><Input type="number" min={0} {...bind("usd")} /></Field>
            </div>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Field label="Last day (optional)"><Input type="date" {...bind("expiresAt")} /></Field>
            <Field label="Usage limit" hint="0 = unlimited"><Input type="number" min={0} {...bind("usageLimit")} /></Field>
          </div>
          {/* Not a <Field>: that is a <label>, and each course here has its own. */}
          <fieldset>
            <legend className="mb-1.5 text-sm font-medium">Courses</legend>
            <div className="max-h-32 space-y-1 overflow-y-auto">
              {courses.map((c) => (
                <label key={c._id} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={form.courseIds.includes(c._id)}
                    onCheckedChange={(v) => setForm((f) => ({ ...f, courseIds: v === true ? [...f.courseIds, c._id] : f.courseIds.filter((x) => x !== c._id) }))}
                  />
                  {c.titleEn}
                </label>
              ))}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">None ticked means every course.</p>
          </fieldset>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox checked={form.active} onCheckedChange={(v) => setForm((f) => ({ ...f, active: v === true }))} /> Active
          </label>
          <Button type="submit" className="w-full" disabled={busy}>{busy && <Loader2 className="size-4 animate-spin" />} Save</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Coupons({ coupons, courses }: { coupons: recorded.Coupon[]; courses: recorded.AdminCourseRow[] }) {
  const { run } = useAction();
  const [editing, setEditing] = React.useState<recorded.Coupon | "new" | null>(null);

  return (
    <Panel title="Coupons" actions={<Button size="sm" onClick={() => setEditing("new")}><Plus className="size-4" /> New coupon</Button>}>
      <Table head={["Code", "Discount", "Used", "Expires", "Active", ""]} empty={coupons.length === 0}>
        {coupons.map((c) => (
          <tr key={c._id}>
            <td className="font-mono">{c.code}</td>
            <td>{c.type === "percent" ? `${c.percent}%` : `${c.amounts.egp || "—"} EGP / ${c.amounts.sar || "—"} SAR / ${c.amounts.usd || "—"} USD`}</td>
            <td className="tabular-nums">{c.usedCount}{c.usageLimit ? ` / ${c.usageLimit}` : ""}</td>
            <td>{day(c.expiresAt)}</td>
            <td>{c.active ? "Yes" : "No"}</td>
            <td>
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" aria-label={`Edit ${c.code}`} onClick={() => setEditing(c)}><Pencil className="size-4" /></Button>
                <Button variant="ghost" size="icon" aria-label={`Delete ${c.code}`} onClick={() => void run(() => recorded.adminDeleteCoupon(c._id), "Coupon removed or deactivated")}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </Table>
      {editing && <CouponDialog coupon={editing === "new" ? null : editing} courses={courses} onClose={() => setEditing(null)} />}
    </Panel>
  );
}

// ─── Access ───────────────────────────────────────────────

/** With `fixedCourseId` it shows one course's students, without the picker and the log. */
export function Access({
  courses = [], log = [], fixedCourseId,
}: {
  courses?: recorded.AdminCourseRow[];
  log?: recorded.AccessLogRow[];
  fixedCourseId?: string;
}) {
  const { busy, run } = useAction();
  const [courseId, setCourseId] = React.useState(fixedCourseId ?? courses[0]?._id ?? "");
  const [students, setStudents] = React.useState<recorded.CourseStudent[] | null>(null);
  const [version, setVersion] = React.useState(0);
  const [revoking, setRevoking] = React.useState<recorded.CourseStudent | null>(null);
  const [reason, setReason] = React.useState("");

  React.useEffect(() => {
    if (!courseId) return;
    let cancelled = false;
    void recorded.adminStudents(courseId).then((r) => { if (!cancelled && r.ok) setStudents(r.data); });
    return () => { cancelled = true; };
  }, [courseId, version]);

  async function grant(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const done = await run(
      () => recorded.adminGrant({ courseId, email: String(data.get("email")).trim(), reason: String(data.get("reason")).trim() }),
      "Access granted",
    );
    if (done) {
      form.reset();
      setVersion((v) => v + 1);
    }
  }

  return (
    <div className="space-y-4">
      <Panel title="Students and access">
        <p className="text-sm text-muted-foreground">Payments enroll students by themselves. Use this only for exceptions; every change is logged with your account and reason.</p>
        {!fixedCourseId && (
          <Field label="Course">
            <NativeSelect value={courseId} onChange={(e) => { setStudents(null); setCourseId(e.target.value); }}>
              {courses.map((c) => <option key={c._id} value={c._id}>{c.titleEn}</option>)}
            </NativeSelect>
          </Field>
        )}
        <form onSubmit={grant} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <Input name="email" type="email" required placeholder="Student's account email" />
          <Input name="reason" required minLength={3} maxLength={300} placeholder="Reason" />
          <Button type="submit" disabled={busy || !courseId}>Grant access</Button>
        </form>
        <Table head={["Student", "How", "Since", "Completed", "Access", ""]} empty={students?.length === 0}>
          {students?.map((s, i) => (
            <tr key={s.user?._id ?? i}>
              <td>{s.user?.name ?? "—"}<p className="text-xs text-muted-foreground">{s.user?.email}</p></td>
              <td>{s.source === "grant" ? "Granted" : "Paid"}</td>
              <td>{day(s.enrolledAt)}</td>
              <td>{day(s.completedAt)}</td>
              <td><Badge variant={s.status === "active" ? "default" : "secondary"}>{s.status}</Badge></td>
              <td className="text-end">
                {s.status === "active" && s.user && (
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => { setReason(""); setRevoking(s); }}>Revoke</Button>
                )}
              </td>
            </tr>
          ))}
        </Table>
      </Panel>

      {!fixedCourseId && (
        <Panel title="Access log">
          <Table head={["When", "Action", "Student", "Course", "Reason", "By"]} empty={log.length === 0}>
            {log.map((l, i) => (
              <tr key={i}>
                <td className="whitespace-nowrap">{day(l.at)}</td>
                <td>{l.action}</td>
                <td>{l.user}</td>
                <td>{l.course}</td>
                <td>{l.reason}</td>
                <td>{l.admin}</td>
              </tr>
            ))}
          </Table>
        </Panel>
      )}

      <Dialog open={!!revoking} onOpenChange={(o) => !o && setRevoking(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Revoke access</DialogTitle>
            <DialogDescription>{revoking?.user?.name} loses the paid lessons, quizzes and exam at once.</DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!revoking?.user) return;
              const userId = revoking.user._id;
              if (await run(() => recorded.adminRevoke({ userId, courseId, reason: reason.trim() }), "Access revoked")) {
                setRevoking(null);
                setVersion((v) => v + 1);
              }
            }}
          >
            <Field label="Reason"><Input value={reason} onChange={(e) => setReason(e.target.value)} required minLength={3} maxLength={300} /></Field>
            <Button type="submit" variant="destructive" className="w-full" disabled={busy}>Revoke access</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────

export function SalesPanel({ courses, stats, revenue, coupons, leads, log }: Props) {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {(["EGP", "SAR", "USD"] as const).map((currency) => {
          const row = revenue.find((r) => r.currency === currency);
          return (
            <div key={currency} className="rounded-2xl border border-border/70 bg-card p-4">
              <p className="text-xs text-muted-foreground">Revenue · {currency}</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">{(row?.total ?? 0).toLocaleString("en-US")}</p>
              <p className="text-xs text-muted-foreground">{row?.orders ?? 0} paid orders</p>
            </div>
          );
        })}
      </div>

      <Tabs defaultValue="courses">
        <TabsList>
          <TabsTrigger value="courses">By course</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="leads">Leads</TabsTrigger>
          <TabsTrigger value="coupons">Coupons</TabsTrigger>
          <TabsTrigger value="access">Access</TabsTrigger>
        </TabsList>

        <TabsContent value="courses">
          <Panel title="From free view to certificate">
            <Table head={["Course", "Free views", "Signups", "Checkouts", "Paid", "Students", "Completion", "Revenue"]} empty={stats.length === 0}>
              {stats.map((s) => (
                <tr key={s.courseId}>
                  <td>{s.titleEn}</td>
                  <td className="tabular-nums">{s.freeViews}</td>
                  <td className="tabular-nums">{s.signups}</td>
                  <td className="tabular-nums">{s.checkoutsStarted}</td>
                  <td className="tabular-nums">{s.paidEnrollments}</td>
                  <td className="tabular-nums">{s.students}</td>
                  <td className="tabular-nums">{s.completionRate}%</td>
                  <td className="whitespace-nowrap">
                    {Object.entries(s.revenue).map(([c, v]) => <p key={c}>{amount(v ?? 0, c)}</p>)}
                  </td>
                </tr>
              ))}
            </Table>
          </Panel>
        </TabsContent>

        <TabsContent value="orders"><Orders courses={courses} /></TabsContent>

        <TabsContent value="leads">
          <Panel
            title="Signups"
            actions={
              <Button size="sm" variant="outline" onClick={() => void recorded.adminExportLeads().then((r) => { if (!r.ok) toast.error(r.error); })}>
                <Download className="size-4" /> Export CSV
              </Button>
            }
          >
            <Table head={["Name", "Email", "WhatsApp", "Course", "Country", "Enrolled", "Signed up"]} empty={leads.length === 0}>
              {leads.map((l, i) => (
                <tr key={i}>
                  <td>{l.name}</td>
                  <td>{l.email}</td>
                  <td dir="ltr">
                    <a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{l.phone}</a>
                  </td>
                  <td>{l.course}</td>
                  <td>{l.country || "—"}</td>
                  <td>{l.enrolled ? "Yes" : "No"}</td>
                  <td className="whitespace-nowrap">{day(l.signedUpAt)}</td>
                </tr>
              ))}
            </Table>
          </Panel>
        </TabsContent>

        <TabsContent value="coupons"><Coupons coupons={coupons} courses={courses} /></TabsContent>
        <TabsContent value="access"><Access courses={courses} log={log} /></TabsContent>
      </Tabs>
    </div>
  );
}
