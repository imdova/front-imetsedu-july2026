"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import { useAuth } from "@/store";
import * as recorded from "@/lib/dal/recorded";
import { toAuthUser, persistSessionCookie, persistRefreshToken } from "@/lib/auth-session";
import { countries } from "@/constants/countries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PhoneCodeSelect } from "@/components/shared/phone-code-select";
import { tr } from "../lib/text";

/** +<code><number>, dropping spaces and the leading 0 people type after a country code. */
export function toInternational(dial: string, local: string): string {
  const digits = local.replace(/[^\d]/g, "").replace(/^0+/, "");
  return `${dial.replace(/[^\d+]/g, "")}${digits}`;
}

/**
 * Quick signup from a course page: name, WhatsApp, email, password. Creates the
 * account and the lead, signs the visitor in and stays on the same page.
 */
export function SignupForm({ courseSlug, returnTo, onDone }: { courseSlug: string; returnTo: string; onDone?: () => void }) {
  const locale = useLocale();
  const { setUser } = useAuth();
  const [dial, setDial] = React.useState(countries[0].dial);
  const [busy, setBusy] = React.useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const whatsapp = toInternational(dial, value("whatsapp"));
    if (!/^\+[1-9]\d{7,14}$/.test(whatsapp)) {
      toast.error(tr(locale, "Check your WhatsApp number.", "تأكد من رقم الواتساب."));
      return;
    }
    setBusy(true);
    const res = await recorded.signup({
      name: value("name"), email: value("email"), password: value("password"), whatsapp, courseSlug,
    });
    setBusy(false);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    const user = toAuthUser(res.data);
    setUser(user);
    persistSessionCookie(user);
    if (res.data.refresh_token) persistRefreshToken(res.data.refresh_token);
    onDone?.();
  }

  return (
    <form onSubmit={submit} className="space-y-3 text-start">
      <div className="space-y-1.5">
        <Label htmlFor="rc-name">{tr(locale, "Full name", "الاسم بالكامل")}</Label>
        <Input id="rc-name" name="name" required minLength={2} maxLength={50} autoComplete="name" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="rc-whatsapp">{tr(locale, "WhatsApp number", "رقم الواتساب")}</Label>
        <div className="flex gap-2" dir="ltr">
          <PhoneCodeSelect value={dial} onChange={setDial} />
          <Input id="rc-whatsapp" name="whatsapp" type="tel" inputMode="tel" required autoComplete="tel-national" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="rc-email">{tr(locale, "Email", "البريد الإلكتروني")}</Label>
        <Input id="rc-email" name="email" type="email" required autoComplete="email" dir="ltr" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="rc-password">{tr(locale, "Password (6 characters or more)", "كلمة المرور (٦ أحرف على الأقل)")}</Label>
        <Input id="rc-password" name="password" type="password" required minLength={6} maxLength={50} autoComplete="new-password" dir="ltr" />
      </div>
      <Button type="submit" className="w-full" disabled={busy}>
        {busy && <Loader2 className="size-4 animate-spin" />}
        {tr(locale, "Create free account", "أنشئ حسابك المجاني")}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {tr(locale, "Already have an account?", "لديك حساب بالفعل؟")}{" "}
        <Link href={`/login?next=${encodeURIComponent(returnTo)}`} className="font-medium text-primary hover:underline">
          {tr(locale, "Sign in", "تسجيل الدخول")}
        </Link>
      </p>
    </form>
  );
}
