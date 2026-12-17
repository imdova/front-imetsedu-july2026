"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { dal } from "@/lib/dal/public";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PhoneCodeSelect } from "@/components/shared/phone-code-select";

const EMPTY = { name: "", email: "", code: "+20", phone: "", message: "" };

/** Digits only, accepting Arabic-Indic and Persian numerals. */
const toDigits = (value: string) =>
  value
    .replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf))
    .replace(/\D/g, "");

export function ContactForm() {
  const t = useTranslations("Marketing");
  const [form, setForm] = React.useState(EMPTY);
  const [submitting, setSubmitting] = React.useState(false);
  const set = (k: keyof typeof EMPTY, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = toDigits(form.phone);
    const message = form.message.trim();
    if (name.length < 2 || phone.length < 6 || !message) {
      toast.error(t("applyRequired"));
      return;
    }

    setSubmitting(true);
    // The message is what must not be lost, and success depends on it alone.
    const sent = await dal.landing.sendContactMessage({
      name,
      email,
      message,
      phone: `${form.code} ${phone}`,
    });
    if (!sent.ok) {
      setSubmitting(false);
      toast.error(t("contactFailed"));
      return;
    }
    // A CRM lead for a new contact. The backend refuses a phone or email it
    // already has; the message is saved above, so that is not the visitor's error.
    await dal.crm.createLead({
      fullName: name,
      email,
      phone,
      phoneCountryCode: form.code,
      whatsApp: phone,
      whatsAppCountryCode: form.code,
      source: "Contact page",
      leadType: "warm",
      note: `Contact page message: ${message}`,
    });
    setSubmitting(false);
    toast.success(t("contactSent"));
    setForm(EMPTY);
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="c-name">{t("contactName")}</Label>
          <Input id="c-name" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="c-email">{t("contactEmail")}</Label>
          <Input id="c-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} required />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="c-phone">{t("contactPhone")}</Label>
        <div className="flex gap-2">
          <PhoneCodeSelect value={form.code} onChange={(v) => set("code", v)} />
          <Input id="c-phone" type="tel" dir="ltr" autoComplete="tel-national" value={form.phone} onChange={(e) => set("phone", e.target.value)} required />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="c-msg">{t("contactMessage")}</Label>
        <Textarea id="c-msg" rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} required />
      </div>
      <Button type="submit" disabled={submitting} className="w-full gap-1.5 sm:w-auto">
        {submitting && <Loader2 className="size-4 animate-spin" />}
        {t("contactSend")}
      </Button>
    </form>
  );
}
