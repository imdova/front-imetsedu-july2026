import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { BadgeCheck, ShieldAlert, ShieldX } from "lucide-react";

import * as recorded from "@/lib/dal/recorded";
import { field, tr } from "@/features/recorded-courses/lib/text";

// Personal data: verifiable by whoever holds the certificate, not searchable.
export const metadata: Metadata = { title: "Certificate verification", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function VerifyPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const res = await recorded.verifyCertificate(decodeURIComponent(id));
  const certificate = res.ok ? res.data : null;

  const date = (value: string) =>
    new Date(value).toLocaleDateString(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long", timeZone: "Africa/Cairo" });

  const Icon = !certificate ? ShieldAlert : certificate.valid ? BadgeCheck : ShieldX;
  const heading = !certificate
    ? tr(locale, "No certificate found with this ID", "لا توجد شهادة بهذا الرقم")
    : certificate.valid
      ? tr(locale, "This certificate is valid", "هذه الشهادة صحيحة")
      : tr(locale, "This certificate has been revoked", "تم إلغاء هذه الشهادة");

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="rounded-2xl border border-border/70 bg-card p-6 text-center shadow-sm sm:p-8">
        <Icon className={`mx-auto size-14 ${!certificate ? "text-muted-foreground" : certificate.valid ? "text-emerald-600" : "text-destructive"}`} />
        <h1 className="mt-4 font-heading text-2xl font-bold">{heading}</h1>
        <p className="mt-1 text-sm text-muted-foreground" dir="ltr">{certificate?.certificateId ?? decodeURIComponent(id)}</p>

        {certificate && (
          <dl className="mt-6 space-y-4 text-start">
            {[
              [tr(locale, "Name", "الاسم"), certificate.studentName],
              [tr(locale, "Course", "الدورة"), field(certificate, "courseTitle", locale)],
              [tr(locale, "Completed on", "تاريخ الإتمام"), date(certificate.completedAt)],
              [tr(locale, "Issued on", "تاريخ الإصدار"), date(certificate.issuedAt)],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-b border-border/60 pb-2">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-end text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-6 text-xs text-muted-foreground">IMETS Medical School</p>
      </div>
    </div>
  );
}
