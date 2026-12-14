"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { useAuth } from "@/store";
import { useMounted } from "@/hooks/use-mounted";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { coursePath, learnPath, money, tr, whatsappLink } from "../lib/text";

const POLL_MS = 4000;
const MAX_POLLS = 90;

export type CheckoutOutcome = "success" | "pending" | "failed";

/**
 * Where the gateway sends the buyer back. What is shown comes from the order as
 * the server knows it, not from the address: only a verified payment event
 * turns an order "paid".
 */
export function CheckoutResult({ outcome, orderId }: { outcome: CheckoutOutcome; orderId: string }) {
  const locale = useLocale();
  const mounted = useMounted();
  const { user } = useAuth();
  const [order, setOrder] = React.useState<recorded.RecordedOrderSummary | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [polls, setPolls] = React.useState(0);

  const signedIn = mounted && !!user;
  const waiting = !order || order.status === "pending";

  React.useEffect(() => {
    if (!signedIn || !orderId || !waiting || polls > MAX_POLLS) return;
    const timer = window.setTimeout(async () => {
      const res = await recorded.getOrder(orderId);
      if (res.ok) setOrder(res.data);
      else if (!order) setError(res.error);
      setPolls((n) => n + 1);
    }, polls ? POLL_MS : 0);
    return () => window.clearTimeout(timer);
  }, [signedIn, orderId, waiting, polls, order]);

  const box = (icon: React.ReactNode, title: string, body: React.ReactNode, actions?: React.ReactNode) => (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="mx-auto mb-4 flex justify-center">{icon}</div>
      <h1 className="font-heading text-2xl font-bold">{title}</h1>
      <div className="mt-2 text-sm text-muted-foreground">{body}</div>
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  );
  const spinner = <Loader2 className="size-10 animate-spin text-primary" />;

  if (!mounted) return box(spinner, "", null);
  if (!user) {
    const back = `/recorded-courses/checkout/${outcome}?order=${orderId}`;
    return box(<Clock className="size-10 text-muted-foreground" />, tr(locale, "Sign in to see your order", "سجّل الدخول لرؤية طلبك"), null,
      <Button asChild><Link href={`/login?next=${encodeURIComponent(back)}`}>{tr(locale, "Sign in", "تسجيل الدخول")}</Link></Button>);
  }
  if (!orderId || error) {
    return box(<XCircle className="size-10 text-destructive" />, tr(locale, "Order not found", "الطلب غير موجود"), error,
      <Button asChild><Link href="/recorded-courses">{tr(locale, "All recorded courses", "كل الدورات المسجلة")}</Link></Button>);
  }
  if (!order) return box(spinner, tr(locale, "Loading your order…", "جارٍ تحميل طلبك…"), null);

  const summary = (
    <p>
      {order.courseTitle} · {money(order.amount, order.currency, locale)}
      <br />
      <span dir="ltr">{order.number}</span>
    </p>
  );
  const help = (
    <Button asChild variant="outline">
      <a href={whatsappLink(tr(locale, `Hello, I need help with order ${order.number}.`, `مرحبًا، أحتاج مساعدة في الطلب ${order.number}.`))} target="_blank" rel="noopener noreferrer">
        {tr(locale, "Ask us on WhatsApp", "تواصل معنا على واتساب")}
      </a>
    </Button>
  );
  const retry = <Button asChild><Link href={coursePath(order.courseSlug)}>{tr(locale, "Try again", "حاول مرة أخرى")}</Link></Button>;

  if (order.status === "paid") {
    return box(<CheckCircle2 className="size-12 text-emerald-600" />, tr(locale, "Payment received — you are enrolled", "تم الدفع — أنت الآن مشترك"), summary,
      <Button asChild><Link href={learnPath(order.courseSlug)}>{tr(locale, "Start learning", "ابدأ التعلم")}</Link></Button>);
  }

  if (order.status === "pending" && order.referenceNumber) {
    return box(<Clock className="size-10 text-amber-600" />, tr(locale, "Pay at any Fawry outlet", "ادفع في أي منفذ فوري"),
      <>
        {summary}
        <p className="mt-5 text-xs uppercase tracking-wide">{tr(locale, "Reference code", "كود الدفع")}</p>
        <p dir="ltr" className="font-mono text-3xl font-bold tracking-widest text-foreground">{order.referenceNumber}</p>
        {order.expiresAt && (
          <p className="mt-1">
            {tr(locale, "Valid until", "صالح حتى")}{" "}
            {new Date(order.expiresAt).toLocaleString(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "medium", timeStyle: "short" })}
          </p>
        )}
        <ol className="mx-auto mt-5 max-w-sm list-decimal space-y-1 ps-5 text-start">
          <li>{tr(locale, "Go to a Fawry outlet or open your Fawry app.", "توجّه إلى منفذ فوري أو افتح تطبيق فوري.")}</li>
          <li>{tr(locale, "Choose “Fawry Pay” and give the code above.", "اختر «فوري باي» وأعطِ الكود أعلاه.")}</li>
          <li>{tr(locale, "Your course opens by itself once the payment is confirmed. We also email you.", "تُفتح الدورة تلقائيًا بعد تأكيد الدفع، ونرسل لك بريدًا.")}</li>
        </ol>
      </>,
      help);
  }

  if (order.status === "pending" && outcome !== "failed") {
    return box(spinner, tr(locale, "Confirming your payment…", "جارٍ تأكيد الدفع…"),
      <>
        {summary}
        <p className="mt-3">{tr(locale, "This usually takes a few seconds. You can close the page; we will email you.", "يستغرق ذلك ثوانٍ عادةً. يمكنك إغلاق الصفحة وسنرسل لك بريدًا.")}</p>
      </>,
      help);
  }

  if (order.status === "refunded") {
    return box(<XCircle className="size-10 text-muted-foreground" />, tr(locale, "This order was refunded", "تم رد قيمة هذا الطلب"), summary, help);
  }

  return box(<XCircle className="size-10 text-destructive" />,
    order.status === "expired" ? tr(locale, "This payment link expired", "انتهت صلاحية رابط الدفع") : tr(locale, "Payment not completed", "لم يكتمل الدفع"),
    <>
      {summary}
      <p className="mt-3">{tr(locale, "You have not been charged for an unfinished payment.", "لم يتم خصم أي مبلغ لعملية لم تكتمل.")}</p>
    </>,
    <>{retry}{help}</>);
}
