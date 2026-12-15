"use client";

import * as React from "react";
import { ShieldCheck, User, Phone, Mail, Star } from "lucide-react";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";
import { gaEvent } from "@/lib/analytics";

// Must match FREE_ACCESS_KEY in free-course-gate.tsx (kept literal to avoid
// pulling the gate's player/quiz deps into this landing-page bundle).
const FREE_ACCESS_KEY = "imets_free_access";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { FormField } from "@/features/marketing/components/lead-form-parts";
import { EMAIL_RE, digitsOnly as digits, useLeadCapture } from "@/features/marketing/lib/use-lead-capture";

/** Arab-country dialing codes (code + flag). */
const COUNTRIES = [
  { code: "+20", iso: "eg", name: "مصر" },
  { code: "+966", iso: "sa", name: "السعودية" },
  { code: "+971", iso: "ae", name: "الإمارات" },
  { code: "+965", iso: "kw", name: "الكويت" },
  { code: "+974", iso: "qa", name: "قطر" },
  { code: "+973", iso: "bh", name: "البحرين" },
  { code: "+968", iso: "om", name: "عُمان" },
  { code: "+962", iso: "jo", name: "الأردن" },
  { code: "+961", iso: "lb", name: "لبنان" },
  { code: "+964", iso: "iq", name: "العراق" },
  { code: "+970", iso: "ps", name: "فلسطين" },
  { code: "+963", iso: "sy", name: "سوريا" },
  { code: "+967", iso: "ye", name: "اليمن" },
  { code: "+249", iso: "sd", name: "السودان" },
  { code: "+218", iso: "ly", name: "ليبيا" },
  { code: "+216", iso: "tn", name: "تونس" },
  { code: "+213", iso: "dz", name: "الجزائر" },
  { code: "+212", iso: "ma", name: "المغرب" },
];

/**
 * Minimal registration for the CPHQ free-lecture page (name + email + WhatsApp).
 * On success it stashes the lead in sessionStorage and routes to the full
 * thank-you page (celebration → qualification wizard → WhatsApp).
 */
export function CphqLectureForm({
  path, courseName, thankYouPath = "/lp/free-lecture-cphq/thank-you",
  region = "Egypt", defaultCode = "+20",
}: {
  path: string; courseName: string; whatsappNumber?: string; thankYouPath?: string;
  /** Region tag stored on the captured lead (default "Egypt"). */
  region?: string;
  /** Pre-selected dialing code (default Egypt "+20"). */
  defaultCode?: string;
}) {
  const router = useRouter();
  const [form, setForm] = React.useState({ name: "", email: "", code: defaultCode, whatsapp: "" });
  const { submitting, submit: capture } = useLeadCapture(path);
  const startedRef = React.useRef(false);

  const set = (k: "name" | "email" | "code" | "whatsapp", v: string) => {
    if (!startedRef.current) { startedRef.current = true; gaEvent("form_started"); } // GA4: first interaction
    setForm((f) => ({ ...f, [k]: v }));
  };
  const fullPhone = () => `${form.code}${digits(form.whatsapp)}`;
  const valid = form.name.trim().length > 1 && EMAIL_RE.test(form.email.trim()) && digits(form.whatsapp).length >= 8;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) { toast.error("اكمل بياناتك بشكل صحيح"); return; }
    gaEvent("form_submit"); // GA4
    const lead = { name: form.name.trim(), email: form.email.trim(), whatsapp: fullPhone() };
    // holdOnSuccess: keep the button disabled through the navigation below.
    const ok = await capture({ ...lead, interest: courseName, region }, courseName, { holdOnSuccess: true });
    if (ok) {
      try {
        sessionStorage.setItem("imets_cphq_lead", JSON.stringify({ ...lead, path, courseName }));
        // Persist the lead so free-courses pages can greet them by name later.
        localStorage.setItem("imets_lead", JSON.stringify(lead));
        // Already registered here → unlock the free-lecture player so they skip
        // the gate form on /free-courses/*.
        localStorage.setItem(FREE_ACCESS_KEY, "1");
      } catch { /* ignore */ }
      router.push(thankYouPath);
    }
  };

  const selIso = COUNTRIES.find((c) => c.code === form.code)?.iso ?? "eg";
  return (
    <form onSubmit={submit} dir="rtl" className="space-y-3.5">
      <FormField label="الاسم" icon={User}>
        <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="اسمك بالكامل" />
      </FormField>
      <FormField label="البريد الإلكتروني" icon={Mail}>
        <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="name@email.com" dir="ltr" className="text-left" />
      </FormField>
      <FormField label="رقم الواتساب" icon={Phone}>
        <div className="flex items-center gap-2">
          <Select value={form.code} onValueChange={(v) => set("code", v)}>
            <SelectTrigger className="w-[104px] shrink-0">
              <span className="flex items-center gap-1.5"><Flag iso={selIso} /> {form.code}</span>
            </SelectTrigger>
            <SelectContent position="popper" align="start" sideOffset={4} className="max-h-64">
              {COUNTRIES.map((c) => (
                <SelectItem key={c.code} value={c.code}>
                  <span className="flex items-center gap-2"><Flag iso={c.iso} /> {c.name} <span className="text-muted-foreground">{c.code}</span></span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input type="tel" inputMode="numeric" value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="10xxxxxxxx" className="text-left" dir="ltr" />
        </div>
      </FormField>
      <Button type="submit" size="lg" className="w-full gap-2" disabled={submitting || !valid}>
        {submitting ? <><Spinner label={null} /> جارٍ الحجز…</> : "احجز مقعدي المجاني الآن"}
      </Button>
      <div className="flex flex-col items-center gap-1">
        <span className="flex text-[#f4c430]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}</span>
        <span className="text-center text-xs font-medium text-muted-foreground">انضم لأكثر من 17,000 متخصص صحي بدأوا رحلتهم مع IMETS</span>
      </div>
      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
        <ShieldCheck className="size-3.5 text-primary" /> بياناتك آمنة — لن نشاركها مع أي جهة.
      </p>
    </form>
  );
}

function Flag({ iso }: { iso: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`https://flagcdn.com/24x18/${iso}.png`} alt={iso} width={20} height={15} className="rounded-[2px]" />;
}
