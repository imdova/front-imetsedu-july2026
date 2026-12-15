"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FormField, LeadSubmitButton, LeadSuccessCard } from "@/features/marketing/components/lead-form-parts";
import { useLeadCapture } from "@/features/marketing/lib/use-lead-capture";

const PATH = "/free-exam";

export function FreeExamForm() {
  const [form, setForm] = React.useState({
    name: "", email: "", whatsapp: "", profession: "", interest: "", region: "",
  });
  const [done, setDone] = React.useState(false);
  const { submitting, submit: capture } = useLeadCapture(PATH);

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (await capture(form, form.interest || "Free exam")) setDone(true);
  };

  if (done) {
    return (
      <LeadSuccessCard title="You're registered!">
        Thanks {form.name.split(" ")[0]} — our team will email you the free exam details shortly.
      </LeadSuccessCard>
    );
  }

  return (
    <Card>
      <CardContent className="py-6">
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Full name" required><Input value={form.name} onChange={(e) => set("name", e.target.value)} required /></FormField>
            <FormField label="Email" required><Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required /></FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="WhatsApp"><Input value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="+20…" /></FormField>
            <FormField label="Profession"><Input value={form.profession} onChange={(e) => set("profession", e.target.value)} /></FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Interested in"><Input value={form.interest} onChange={(e) => set("interest", e.target.value)} placeholder="e.g. PMP, Finance…" /></FormField>
            <FormField label="Region / City"><Input value={form.region} onChange={(e) => set("region", e.target.value)} /></FormField>
          </div>
          <LeadSubmitButton pending={submitting} pendingLabel="Submitting…" disabled={!form.name.trim() || !form.email.trim()}>
            Get my free exam
          </LeadSubmitButton>
        </form>
      </CardContent>
    </Card>
  );
}
