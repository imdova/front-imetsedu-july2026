import { CheckCircle2, ShieldCheck } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import type { CareerJobDto } from "@/lib/dal/career-hub";
import { formatDate } from "@/features/career-hub/lib/career-taxonomy";

/** The role and its requirements. `children` sits between them and the source note. */
export function JobDescription({
  job,
  locale,
  children,
}: {
  job: CareerJobDto;
  locale: string;
  children?: React.ReactNode;
}) {
  const tr = inlineText(locale);

  return (
    <>
          <section dir={job.language === "ar" ? "rtl" : "ltr"}>
            <h2 className="font-heading text-xl font-bold">{tr("About the role", "عن الوظيفة")}</h2>
            <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-foreground/90">{job.description}</p>
          </section>

          {job.requirements.length > 0 && (
            <section dir={job.language === "ar" ? "rtl" : "ltr"}>
              <h2 className="font-heading text-xl font-bold">{tr("Requirements", "المتطلبات")}</h2>
              <ul className="mt-3 space-y-2.5">
                {job.requirements.map((r, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[15px] leading-relaxed">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-600" />
                    {r}
                  </li>
                ))}
              </ul>
            </section>
          )}

      {children}

          <p className="flex items-start gap-2 rounded-2xl bg-muted/50 p-4 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" />
            <span>
              {tr("Listed by IMETS from: ", "نشرته IMETS نقلًا عن: ")}
              {job.sourceUrl ? (
                <a href={job.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold text-foreground underline-offset-2 hover:underline">
                  {job.sourceName}
                </a>
              ) : (
                <span className="font-semibold text-foreground">{job.sourceName}</span>
              )}
              {" · "}
              {tr("posted ", "نُشرت ")}
              {formatDate(job.postedAt, locale)}.{" "}
              {tr(
                "IMETS is not the employer and takes no part in hiring. Genuine employers never ask for a fee to apply.",
                "IMETS ليست جهة التوظيف ولا تشارك في التعيين. جهات التوظيف الحقيقية لا تطلب رسومًا للتقديم.",
              )}
            </span>
          </p>
    </>
  );
}
