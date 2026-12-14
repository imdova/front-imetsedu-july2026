"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { Loader2, X } from "lucide-react";
import { toast } from "sonner";

import * as recorded from "@/lib/dal/recorded";
import { countries } from "@/constants/countries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PhoneCodeSelect } from "@/components/shared/phone-code-select";
import { tr } from "../lib/text";
import { toInternational } from "./signup-form";

/** For an existing account with no number on file. Optional: it never blocks a lesson. */
export function PhonePrompt({ courseSlug, onClose }: { courseSlug: string; onClose: () => void }) {
  const locale = useLocale();
  const [dial, setDial] = React.useState(countries[0].dial);
  const [local, setLocal] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const whatsapp = toInternational(dial, local);
    if (!/^\+[1-9]\d{7,14}$/.test(whatsapp)) {
      toast.error(tr(locale, "Check your WhatsApp number.", "تأكد من رقم الواتساب."));
      return;
    }
    setBusy(true);
    const res = await recorded.join(courseSlug, whatsapp);
    setBusy(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success(tr(locale, "Saved. Thank you.", "تم الحفظ. شكرًا لك."));
    onClose();
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border/70 bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm">
          {tr(locale, "Add your WhatsApp number so we can help you with this course.", "أضف رقم الواتساب لنساعدك في هذه الدورة.")}
        </p>
        <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label={tr(locale, "Not now", "ليس الآن")}>
          <X className="size-4" />
        </Button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2" dir="ltr">
        <PhoneCodeSelect value={dial} onChange={setDial} />
        <Input value={local} onChange={(e) => setLocal(e.target.value)} type="tel" inputMode="tel" autoComplete="tel-national" required className="max-w-56" aria-label={tr(locale, "WhatsApp number", "رقم الواتساب")} />
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" />}
          {tr(locale, "Save", "حفظ")}
        </Button>
      </div>
    </form>
  );
}
