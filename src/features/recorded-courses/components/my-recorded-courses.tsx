"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { Award, Download, Loader2, PlayCircle } from "lucide-react";
import { toast } from "sonner";

import { Link, useRouter } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/shared/smart-image";
import { coursePath, field, learnPath, money, tr } from "../lib/text";

function ClaimForm({ courseSlug, title, suggested }: { courseSlug: string; title: string; suggested: string }) {
  const locale = useLocale();
  const router = useRouter();
  const [name, setName] = React.useState(suggested);
  const [busy, setBusy] = React.useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    const res = await recorded.claimCertificate(courseSlug, name.trim());
    setBusy(false);
    if (!res.ok) return toast.error(res.error);
    toast.success(tr(locale, "Certificate issued", "تم إصدار الشهادة"));
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-emerald-600/30 bg-emerald-50 p-5 dark:bg-emerald-950/30">
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {tr(
          locale,
          "Write your name exactly as it should appear on the certificate. It cannot be changed afterwards.",
          "اكتب اسمك كما تريد أن يظهر على الشهادة. لا يمكن تغييره بعد ذلك.",
        )}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Input value={name} onChange={(e) => setName(e.target.value)} required minLength={3} maxLength={80} className="max-w-sm bg-background" />
        <Button type="submit" disabled={busy || name.trim().length < 3}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Award className="size-4" />}
          {tr(locale, "Issue my certificate", "أصدر شهادتي")}
        </Button>
      </div>
    </form>
  );
}

export function MyRecordedCourses({
  courses, certificates, orders,
}: {
  courses: recorded.MyRecordedCourse[];
  certificates: recorded.MyCertificates;
  orders: recorded.RecordedOrderSummary[];
}) {
  const locale = useLocale();
  const [downloading, setDownloading] = React.useState<string | null>(null);
  const date = (value: string) => new Date(value).toLocaleDateString(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "medium" });

  async function download(c: recorded.RecordedCertificateDto) {
    setDownloading(c._id);
    const res = await recorded.downloadCertificate(c._id, `certificate-${c.certificateId}.pdf`);
    setDownloading(null);
    if (!res.ok) toast.error(res.error);
  }

  const STATUS: Record<recorded.OrderStatus, string> = {
    pending: tr(locale, "Pending", "قيد الانتظار"),
    paid: tr(locale, "Paid", "مدفوع"),
    failed: tr(locale, "Failed", "فشل"),
    expired: tr(locale, "Expired", "منتهي"),
    refunded: tr(locale, "Refunded", "مسترد"),
  };

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        {courses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center">
            <p className="text-muted-foreground">{tr(locale, "You have no recorded courses yet.", "لا توجد دورات مسجلة بعد.")}</p>
            <Button asChild className="mt-3"><Link href="/recorded-courses">{tr(locale, "Browse recorded courses", "تصفح الدورات المسجلة")}</Link></Button>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <article key={c.courseId} className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
              <div className="relative aspect-video bg-muted">
                {c.thumbnailUrl && <SmartImage src={c.thumbnailUrl} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <h2 className="font-semibold leading-snug">
                  <Link href={coursePath(c.slug)} className="hover:text-primary">{field(c, "title", locale)}</Link>
                </h2>
                <div className="mt-auto">
                  <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={c.progressPercent} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full bg-emerald-600" style={{ width: `${c.progressPercent}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{c.progressPercent}% {tr(locale, "complete", "مكتمل")}</p>
                </div>
                <Button asChild>
                  <Link href={learnPath(c.slug)} prefetch={false}>
                    <PlayCircle className="size-4" />
                    {c.progressPercent ? tr(locale, "Continue", "تابع") : tr(locale, "Start", "ابدأ")}
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {(certificates.ready.length > 0 || certificates.certificates.length > 0) && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">{tr(locale, "Certificates", "الشهادات")}</h2>
          {certificates.ready.map((r) => (
            <ClaimForm key={r.courseSlug} courseSlug={r.courseSlug} title={field(r, "title", locale)} suggested={certificates.suggestedName} />
          ))}
          {certificates.certificates.map((c) => (
            <div key={c._id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card p-4">
              <div>
                <p className="font-semibold">{field(c, "courseTitle", locale)}</p>
                <p className="text-sm text-muted-foreground">
                  {c.studentName} · {date(c.completedAt)} ·{" "}
                  <Link href={`/verify/${c.certificateId}`} className="text-primary hover:underline" dir="ltr">{c.certificateId}</Link>
                </p>
              </div>
              {c.status === "valid" ? (
                <Button variant="outline" onClick={() => void download(c)} disabled={downloading === c._id}>
                  {downloading === c._id ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                  {tr(locale, "Download PDF", "تحميل PDF")}
                </Button>
              ) : (
                <Badge variant="destructive">{tr(locale, "Revoked", "ملغاة")}</Badge>
              )}
            </div>
          ))}
        </section>
      )}

      {orders.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{tr(locale, "Orders", "الطلبات")}</h2>
          <div className="overflow-x-auto rounded-2xl border border-border/70 bg-card">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b border-border/70">
                  {[tr(locale, "Order", "الطلب"), tr(locale, "Course", "الدورة"), tr(locale, "Amount", "المبلغ"), tr(locale, "Status", "الحالة"), tr(locale, "Date", "التاريخ")].map((h) => (
                    <th key={h} className="px-4 py-3 text-start font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id} className="border-b border-border/50 last:border-0">
                    <td className="px-4 py-3 font-mono text-xs" dir="ltr">
                      <Link href={`/recorded-courses/checkout/pending?order=${o._id}`} className="hover:underline">{o.number}</Link>
                    </td>
                    <td className="px-4 py-3">{o.courseTitle}</td>
                    <td className="px-4 py-3 tabular-nums">{money(o.amount, o.currency, locale)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={o.status === "paid" ? "default" : "secondary"}>{STATUS[o.status]}</Badge>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{date(o.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
