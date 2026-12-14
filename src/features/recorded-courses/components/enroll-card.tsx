"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { CreditCard, Loader2, MessageCircle, PlayCircle, ShieldCheck, Store, Zap } from "lucide-react";
import { toast } from "sonner";

import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/store";
import { useMounted } from "@/hooks/use-mounted";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { countries } from "@/constants/countries";
import { PhoneCodeSelect } from "@/components/shared/phone-code-select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePrices } from "../hooks/use-prices";
import { coursePath, learnPath, money, tr, whatsappLink } from "../lib/text";
import { GOLD_BUTTON } from "./course-sections";
import { SignupForm, toInternational } from "./signup-form";

/**
 * Price and the way to buy. The amount shown is the server's quote for this
 * visitor; checkout sends no amount and no currency.
 */
export function EnrollCard({ slug, title, enrolled: knownEnrolled }: { slug: string; title: string; enrolled?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const mounted = useMounted();
  const { user } = useAuth();
  const signedIn = mounted && !!user;
  const prices = usePrices();

  const [enrolled, setEnrolled] = React.useState(false);
  const [code, setCode] = React.useState("");
  const [coupon, setCoupon] = React.useState<recorded.CouponPreview | null>(null);
  const [busy, setBusy] = React.useState<string | null>(null);
  const [signupOpen, setSignupOpen] = React.useState(false);
  const [askPhone, setAskPhone] = React.useState<"card" | "reference" | null>(null);
  const [dial, setDial] = React.useState(countries[0].dial);
  const [phone, setPhone] = React.useState("");

  const userId = user?.id;
  React.useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    void recorded.getLearnerCourse(slug).then((r) => {
      if (!cancelled && r.ok) setEnrolled(r.data.enrolled);
    });
    return () => { cancelled = true; };
  }, [slug, userId]);

  async function applyCoupon() {
    if (!code.trim()) return;
    if (!signedIn) return setSignupOpen(true);
    setBusy("coupon");
    const res = await recorded.checkCoupon(slug, code.trim());
    setBusy(null);
    if (!res.ok) {
      setCoupon(null);
      toast.error(res.error);
      return;
    }
    setCoupon(res.data);
  }

  async function pay(method?: "card" | "reference", withPhone?: string) {
    if (!signedIn) return setSignupOpen(true);
    setBusy(method ?? "card");
    const res = await recorded.checkout({
      courseSlug: slug,
      couponCode: coupon?.code,
      method,
      locale: locale === "ar" ? "ar" : "en",
      phone: withPhone,
    });
    setBusy(null);
    if (!res.ok) {
      // Fawry needs a mobile number the account does not have yet.
      if (/mobile number/i.test(res.error)) return setAskPhone(method ?? "card");
      toast.error(res.error);
      return;
    }
    const order = res.data;
    if (order.status === "paid") return router.push(`/recorded-courses/checkout/success?order=${order._id}`);
    if (order.redirectUrl) return window.location.assign(order.redirectUrl);
    router.push(`/recorded-courses/checkout/pending?order=${order._id}`);
  }

  if (knownEnrolled || (signedIn && enrolled)) {
    return (
      <div className="space-y-3 rounded-2xl border border-border/70 bg-card p-5">
        <p className="text-sm font-medium">{tr(locale, "You are enrolled in this course.", "أنت مشترك في هذه الدورة.")}</p>
        <Button asChild className="w-full">
          <Link href={learnPath(slug)}><PlayCircle className="size-4" /> {tr(locale, "Continue learning", "تابع التعلم")}</Link>
        </Button>
      </div>
    );
  }

  const quote = prices?.items[slug];
  const free = coupon?.total === 0;
  // A 100 % coupon enrolls without any gateway.
  const canPay = !!quote && (free || prices!.payments.available);
  const methods = prices?.payments.methods ?? [];
  const ask = whatsappLink(tr(
    locale,
    `Hello, I want to enroll in the recorded course "${title}".`,
    `مرحبًا، أريد الاشتراك في الدورة المسجلة "${title}".`,
  ));

  const percentOff = quote && quote.amount < quote.price ? Math.round((1 - quote.amount / quote.price) * 100) : 0;

  return (
    <div className="space-y-4 rounded-2xl border border-border/70 bg-card p-5 text-card-foreground shadow-lg">
      {coupon ? (
        <div className="text-center">
          <p className="font-heading text-4xl font-bold tabular-nums text-primary">{money(coupon.total, coupon.currency, locale)}</p>
          <p className="text-sm text-emerald-600">
            {tr(locale, `${coupon.code} applied: you save`, `تم تطبيق ${coupon.code}: وفّرت`)} {money(coupon.discount, coupon.currency, locale)}
          </p>
        </div>
      ) : quote ? (
        <div>
          {percentOff > 0 && (
            <span className="inline-block rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
              {tr(locale, `${percentOff}% OFF`, `خصم ${percentOff}%`)}
            </span>
          )}
          <p className="mt-1 flex flex-wrap items-baseline justify-center gap-3">
            {percentOff > 0 && (
              <span className="text-xl font-semibold text-muted-foreground line-through tabular-nums">
                {money(quote.price, quote.currency, locale)}
              </span>
            )}
            <span className="font-heading text-4xl font-bold tabular-nums text-primary">{money(quote.amount, quote.currency, locale)}</span>
          </p>
          <p className="mt-1 text-center text-xs font-medium text-muted-foreground">
            {tr(locale, "One-time payment • Lifetime access", "دفعة واحدة • وصول مدى الحياة")}
          </p>
        </div>
      ) : null}

      {prices === undefined && <div className="h-24 animate-pulse rounded-lg bg-muted" />}

      {canPay && (
        <div className="space-y-2">
          {free ? (
            <Button className={cn(GOLD_BUTTON, "h-11 w-full")} onClick={() => void pay()} disabled={!!busy}>
              {busy && <Loader2 className="size-4 animate-spin" />}
              {tr(locale, "Enroll for free", "اشترك مجانًا")}
            </Button>
          ) : (
            <>
              <Button className={cn(GOLD_BUTTON, "h-11 w-full text-base")} onClick={() => void pay(methods.includes("card") ? "card" : methods[0])} disabled={!!busy}>
                {busy === "card" ? <Loader2 className="size-4 animate-spin" /> : <CreditCard className="size-4" />}
                {tr(locale, "Enroll now", "اشترك الآن")}
              </Button>
              {methods.includes("reference") && (
                <Button variant="outline" className="w-full" onClick={() => void pay("reference")} disabled={!!busy}>
                  {busy === "reference" ? <Loader2 className="size-4 animate-spin" /> : <Store className="size-4" />}
                  {tr(locale, "Pay at a Fawry outlet", "ادفع من منفذ فوري")}
                </Button>
              )}
            </>
          )}
        </div>
      )}

      {askPhone && (
        <form
          className="space-y-2 rounded-xl border border-border/70 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            const value = toInternational(dial, phone);
            setAskPhone(null);
            void pay(askPhone, value);
          }}
        >
          <p className="text-sm">{tr(locale, "Fawry needs your mobile number.", "فوري يحتاج رقم موبايلك.")}</p>
          <div className="flex gap-2" dir="ltr">
            <PhoneCodeSelect value={dial} onChange={setDial} />
            <Input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <Button type="submit" className="w-full">{tr(locale, "Continue", "متابعة")}</Button>
        </form>
      )}

      {quote && !canPay && (
        <p className="rounded-xl bg-muted px-4 py-3 text-center text-sm font-medium">
          {tr(locale, "Online payment coming soon", "الدفع الإلكتروني قريبًا")}
        </p>
      )}

      <Button
        asChild
        variant={quote && !canPay ? "default" : "outline"}
        className={cn("h-11 w-full rounded-full", quote && !canPay && GOLD_BUTTON)}
      >
        <a href={ask} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-4" /> {tr(locale, "Ask us on WhatsApp", "تواصل معنا على واتساب")}
        </a>
      </Button>

      {canPay && (
        <div className="grid grid-cols-2 divide-x divide-border/70 text-xs font-medium rtl:divide-x-reverse">
          <p className="flex items-center justify-center gap-2"><ShieldCheck className="size-5 text-primary" /> {tr(locale, "Secure payment", "دفع آمن")}</p>
          <p className="flex items-center justify-center gap-2"><Zap className="size-5 text-amber-500" /> {tr(locale, "Instant access", "وصول فوري")}</p>
        </div>
      )}

      {/* No coupon box while payment is closed: it sends people hunting for codes.
          A 100 % code therefore cannot be redeemed there either. */}
      {quote && prices!.payments.available && (
        <div className="flex gap-2">
          <Input
            value={code}
            onChange={(e) => { setCode(e.target.value); setCoupon(null); }}
            placeholder={tr(locale, "Coupon code", "كود الخصم")}
            aria-label={tr(locale, "Coupon code", "كود الخصم")}
            dir="ltr"
          />
          <Button variant="outline" onClick={() => void applyCoupon()} disabled={busy === "coupon" || !code.trim()}>
            {busy === "coupon" && <Loader2 className="size-4 animate-spin" />}
            {tr(locale, "Apply", "تطبيق")}
          </Button>
        </div>
      )}

      <Dialog open={signupOpen} onOpenChange={setSignupOpen}>
        <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{tr(locale, "Create your account", "أنشئ حسابك")}</DialogTitle>
            <DialogDescription>
              {tr(locale, "Then press Enroll again to pay.", "ثم اضغط اشترك مرة أخرى للدفع.")}
            </DialogDescription>
          </DialogHeader>
          <SignupForm courseSlug={slug} returnTo={coursePath(slug)} onDone={() => setSignupOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
