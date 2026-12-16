"use client";

import * as React from "react";
import { ShieldCheck, User, Mail, Phone, Stethoscope } from "lucide-react";

import { cn } from "@/lib/utils";
import { postWebhook } from "@/lib/webhook";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useResetOnChange } from "@/hooks/use-reset-on-change";
import { FormField, LeadSubmitButton, LeadSuccessCard } from "@/features/marketing/components/lead-form-parts";
import { EMAIL_RE, digitsOnly as digits, useLeadCapture } from "@/features/marketing/lib/use-lead-capture";

const COUNTRY_CODES = [
  { code: "+20", iso: "eg", name: "Egypt" },
  { code: "+966", iso: "sa", name: "Saudi Arabia" },
  { code: "+971", iso: "ae", name: "United Arab Emirates" },
  { code: "+965", iso: "kw", name: "Kuwait" },
  { code: "+974", iso: "qa", name: "Qatar" },
  { code: "+973", iso: "bh", name: "Bahrain" },
  { code: "+968", iso: "om", name: "Oman" },
  { code: "+962", iso: "jo", name: "Jordan" },
  { code: "+1", iso: "us", name: "United States" },
  { code: "+44", iso: "gb", name: "United Kingdom" },
  { code: "+91", iso: "in", name: "India" },
];

/** The visitor's locale never changes mid-session, so there is nothing to watch. */
const subscribeNever = () => () => {};
const noDialCode = () => null;
/** Dial code implied by the browser's locale region, or null. Returns the same
 *  string every call, which `useSyncExternalStore` requires of a snapshot. */
const detectDialCode = (): string | null => {
  try {
    const region = (navigator.languages || [navigator.language])
      .map((l) => l.split("-")[1])
      .find(Boolean)
      ?.toUpperCase();
    const match = region && COUNTRY_CODES.find((c) => c.iso.toUpperCase() === region);
    return match ? match.code : null;
  } catch {
    return null;
  }
};

const SPECIALITIES = ["Doctors", "Dentist", "Pharmacist", "Nurse", "Others"];

/** Real country flag (flagcdn) — renders consistently across OSes, unlike emoji flags. */
function Flag({ iso }: { iso: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/24x18/${iso}.png`}
      srcSet={`https://flagcdn.com/48x36/${iso}.png 2x`}
      width={24}
      height={18}
      alt=""
      loading="lazy"
      className="h-[18px] w-6 shrink-0 rounded-[2px] object-cover ring-1 ring-black/5"
    />
  );
}

type FieldKey = "name" | "email" | "whatsapp" | "speciality";

/**
 * Smart English lead-capture form: Name, Email, WhatsApp (with auto-detected
 * country code) and Speciality. Inline validation with friendly messages,
 * digit-sanitized phone, input icons. Captures the lead via the public funnel,
 * tracks the landing view on mount + a conversion on submit, and fires the
 * browser-side Meta Lead event (deduped against the server CAPI event).
 */
export function SimpleLeadForm({ path, courseName, webhookUrl }: { path: string; courseName: string; webhookUrl?: string }) {
  const [form, setForm] = React.useState({ name: "", email: "", code: "+20", whatsapp: "", speciality: "" });
  const [touched, setTouched] = React.useState<Record<FieldKey, boolean>>({
    name: false, email: false, whatsapp: false, speciality: false,
  });
  const [done, setDone] = React.useState(false);
  // Records the landing view on mount and handles capture + conversion tracking.
  const { submitting, submit: capture } = useLeadCapture(path);

  // Auto-detect the visitor's country code (smart default).
  // null on the server and the first client render, so the markup still matches;
  // the browser's own locale is only readable after that.
  const detectedCode = React.useSyncExternalStore(subscribeNever, detectDialCode, noDialCode);
  useResetOnChange([detectedCode], () => {
    if (detectedCode) setForm((f) => ({ ...f, code: detectedCode }));
  });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const blur = (k: FieldKey) => setTouched((t) => ({ ...t, [k]: true }));

  // Validation
  const nameOk = form.name.trim().length >= 2;
  const emailOk = EMAIL_RE.test(form.email.trim());
  const phoneOk = digits(form.whatsapp).length >= 7;
  const isValid = nameOk && emailOk && phoneOk;

  const errors: Record<FieldKey, string> = {
    name: touched.name && !nameOk ? "Please enter your full name." : "",
    email: touched.email && !emailOk ? "Enter a valid email address." : "",
    whatsapp: touched.whatsapp && !phoneOk
      ? (form.whatsapp.trim() ? "Enter a valid phone number." : "Please enter your WhatsApp number.")
      : "",
    speciality: "",
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setTouched({ name: true, email: true, whatsapp: true, speciality: true });
      return;
    }
    const whatsapp = form.whatsapp.trim() ? `${form.code} ${digits(form.whatsapp)}` : "";
    const ok = await capture(
      {
        name: form.name.trim(), email: form.email.trim(), whatsapp,
        profession: form.speciality, interest: courseName,
      },
      courseName,
    );
    if (!ok) return;
    setDone(true);
    if (webhookUrl) {
      postWebhook(webhookUrl, {
        name: form.name.trim(), email: form.email.trim(), whatsapp,
        speciality: form.speciality, interest: courseName, path, source: "landing-form",
      });
    }
  };

  if (done) {
    return (
      <LeadSuccessCard title={<>Thanks, {form.name.trim().split(" ")[0]}!</>}>
        An admissions advisor will reach out{form.whatsapp ? " on WhatsApp" : " by email"} within 24 hours to confirm your seat.
      </LeadSuccessCard>
    );
  }

  return (
    <Card className="shadow-lg shadow-primary/5">
      <CardContent className="py-6">
        <form onSubmit={submit} className="grid gap-4" dir="ltr" noValidate>
          <FormField label="Full name" required error={errors.name}>
            <InputIcon icon={User}>
              <Input
                className="pl-9"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                onBlur={() => blur("name")}
                aria-invalid={!!errors.name}
                placeholder="Dr. Sara Hassan"
                autoComplete="name"
              />
            </InputIcon>
          </FormField>

          <FormField label="Email" required error={errors.email}>
            <InputIcon icon={Mail}>
              <Input
                className="pl-9"
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => blur("email")}
                aria-invalid={!!errors.email}
                placeholder="you@email.com"
                autoComplete="email"
              />
            </InputIcon>
          </FormField>

          <FormField label="WhatsApp" required error={errors.whatsapp} hint="We'll send your study plan here.">
            <div className="flex gap-2">
              {/* Radix reports "" when the code is set from code before its hidden
                  native <select> has the options; there is no empty choice to pick. */}
              <Select value={form.code} onValueChange={(v) => { if (v) set("code", v); }}>
                <SelectTrigger className="w-28 shrink-0"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {COUNTRY_CODES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      <span className="flex items-center gap-2">
                        <Flag iso={c.iso} />
                        <span>{c.code}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <InputIcon icon={Phone} className="flex-1">
                <Input
                  className="pl-9"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={(e) => set("whatsapp", e.target.value.replace(/[^\d\s]/g, ""))}
                  onBlur={() => blur("whatsapp")}
                  aria-invalid={!!errors.whatsapp}
                  placeholder="10 1234 5678"
                  autoComplete="tel-national"
                />
              </InputIcon>
            </div>
          </FormField>

          <FormField label="Speciality">
            <Select value={form.speciality} onValueChange={(v) => set("speciality", v)}>
              <SelectTrigger>
                <span className="flex items-center gap-2">
                  <Stethoscope className="size-4 text-muted-foreground" />
                  <SelectValue placeholder="Select your speciality" />
                </span>
              </SelectTrigger>
              <SelectContent>
                {SPECIALITIES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </FormField>

          <LeadSubmitButton size="lg" pending={submitting} pendingLabel="Submitting…">
            Book my seat - Now
          </LeadSubmitButton>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5" /> No payment required. We&apos;ll never share your details.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

function InputIcon({
  icon: Icon, className, children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("relative", className)}>
      <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      {children}
    </div>
  );
}
