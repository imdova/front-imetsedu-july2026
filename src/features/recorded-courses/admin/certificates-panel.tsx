"use client";

import * as React from "react";
import { Eye, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { day, Field, Panel, Table, useAction } from "./shared";

type FieldKey = keyof recorded.CertificateTemplate["fields"];
const LABELS: Record<FieldKey, string> = {
  name: "Student name", course: "Course name", date: "Completion date", certificateId: "Certificate ID", qr: "QR code",
};

function Template({ template }: { template: recorded.CertificateTemplate }) {
  const { busy, run } = useAction();
  const [fields, setFields] = React.useState(() =>
    Object.fromEntries(
      (Object.keys(LABELS) as FieldKey[]).map((k) => {
        const { x, y, size, color } = template.fields[k];
        return [k, { x, y, size, color }];
      }),
    ) as recorded.CertificateTemplate["fields"],
  );

  const set = (key: FieldKey, patch: Partial<recorded.TemplateField>) => setFields((f) => ({ ...f, [key]: { ...f[key], ...patch } }));
  const number = (key: FieldKey, prop: "x" | "y" | "size", max: number) => (
    <Input type="number" min={prop === "size" ? 1 : 0} max={max} step="0.5" value={fields[key][prop]} onChange={(e) => set(key, { [prop]: Number(e.target.value) })} className="w-20" aria-label={`${LABELS[key]} ${prop}`} />
  );

  return (
    <Panel title="Certificate template">
      <p className="text-sm text-muted-foreground">
        A landscape A4 design (PNG or JPEG, about 2000 × 1414). Positions are percentages of the page: across, down, and size.
        Without a background, the built-in design is used.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button asChild variant="outline" disabled={busy}>
          <label className="cursor-pointer">
            <ImagePlus className="size-4" /> {template.backgroundFile ? "Replace background" : "Upload background"}
            <input
              type="file"
              accept="image/png,image/jpeg"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void run(() => recorded.adminSetBackground(file), "Background saved");
              }}
            />
          </label>
        </Button>
        {template.backgroundFile && (
          <Button variant="ghost" className="text-destructive" disabled={busy} onClick={() => void run(() => recorded.adminRemoveBackground(), "Background removed")}>
            <Trash2 className="size-4" /> Remove background
          </Button>
        )}
      </div>
      <Table head={["Field", "Across %", "Down %", "Size %", "Colour"]}>
        {(Object.keys(LABELS) as FieldKey[]).map((key) => (
          <tr key={key}>
            <td>{LABELS[key]}</td>
            <td>{number(key, "x", 100)}</td>
            <td>{number(key, "y", 100)}</td>
            <td>{number(key, "size", 40)}</td>
            <td>
              <input type="color" value={fields[key].color} onChange={(e) => set(key, { color: e.target.value })} aria-label={`${LABELS[key]} colour`} />
            </td>
          </tr>
        ))}
      </Table>
      <div className="flex flex-wrap gap-2">
        <Button disabled={busy} onClick={() => void run(() => recorded.adminSaveTemplate(fields), "Positions saved")}>
          {busy && <Loader2 className="size-4 animate-spin" />} Save positions
        </Button>
        <Button variant="outline" onClick={() => void recorded.adminPreviewCertificate().then((r) => { if (!r.ok) toast.error(r.error); })}>
          <Eye className="size-4" /> Download a sample
        </Button>
      </div>
    </Panel>
  );
}

export function CertificatesPanel({ certificates, template }: { certificates: recorded.AdminCertificate[]; template: recorded.CertificateTemplate | null }) {
  const { busy, run } = useAction();
  const [action, setAction] = React.useState<{ kind: "revoke" | "reissue"; certificate: recorded.AdminCertificate } | null>(null);
  const [text, setText] = React.useState("");

  return (
    <div className="space-y-5">
      <Panel title="Issued certificates">
        <Table head={["ID", "Name on certificate", "Account", "Course", "Issued", "Status", ""]} empty={certificates.length === 0}>
          {certificates.map((c) => (
            <tr key={c._id}>
              <td className="font-mono text-xs"><Link href={`/verify/${c.certificateId}`} className="hover:underline">{c.certificateId}</Link></td>
              <td>{c.studentName}</td>
              <td className="text-xs text-muted-foreground">{c.user?.email ?? "—"}</td>
              <td>{c.courseTitleEn}</td>
              <td className="whitespace-nowrap">{day(c.issuedAt)}</td>
              <td>
                <Badge variant={c.status === "valid" ? "default" : "destructive"}>{c.status}</Badge>
                {c.revokedReason && <p className="text-xs text-muted-foreground">{c.revokedReason}</p>}
              </td>
              <td>
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="sm" onClick={() => { setText(c.studentName); setAction({ kind: "reissue", certificate: c }); }}>Reissue</Button>
                  {c.status === "valid" && (
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => { setText(""); setAction({ kind: "revoke", certificate: c }); }}>Revoke</Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Panel>

      {template && <Template key={template.backgroundFile} template={template} />}

      <Dialog open={!!action} onOpenChange={(o) => !o && setAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{action?.kind === "revoke" ? "Revoke certificate" : "Reissue certificate"}</DialogTitle>
            <DialogDescription>
              {action?.kind === "revoke"
                ? "Its verification page will say it has been revoked."
                : "The current one is revoked and a new ID is issued with this name."}
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!action) return;
              const { _id } = action.certificate;
              const done = await run(
                () => (action.kind === "revoke" ? recorded.adminRevokeCertificate(_id, text.trim()) : recorded.adminReissueCertificate(_id, text.trim())),
                action.kind === "revoke" ? "Certificate revoked" : "Certificate reissued",
              );
              if (done) setAction(null);
            }}
          >
            <Field label={action?.kind === "revoke" ? "Reason" : "Name on the certificate"}>
              <Input value={text} onChange={(e) => setText(e.target.value)} required minLength={3} maxLength={action?.kind === "revoke" ? 300 : 80} />
            </Field>
            <Button type="submit" className="w-full" variant={action?.kind === "revoke" ? "destructive" : "default"} disabled={busy}>
              {busy && <Loader2 className="size-4 animate-spin" />} Confirm
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
