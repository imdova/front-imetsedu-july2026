import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { SeoSection } from "@/features/marketing/lib/course-content";

/* ------------------------------------------------------------------ */
/* SEO long-form content (What is X / Why become Y)                    */
/* ------------------------------------------------------------------ */
export function CourseSeoContent({ locale, sections }: { locale: string; sections: SeoSection[] }) {
  if (!sections.length) return null;
  return (
    <section className="scroll-mt-32 space-y-8" dir={locale === "ar" ? "rtl" : "ltr"}>
      {sections.map((s) => (
        <div key={s.heading}>
          {/* h2, not a styled <p>: these are the page's long-form answers to
              "what is X / why X", which is the whole reason they exist. */}
          <h2 className="font-heading text-xl font-semibold">{s.heading}</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{s.body}</p>

          {/* Contextual links, with anchors written for the target page. */}
          {s.links?.length ? (
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {s.links.map((l) => (
                <Link key={l.href} href={l.href} className="font-medium text-primary hover:underline">
                  {l.label}
                </Link>
              ))}
            </p>
          ) : null}

          {/* Facts table — server-rendered and always open, so it can win a
              featured snippet. Google will not pull one from behind a click. */}
          {s.table && (
            <div className="mt-4 overflow-x-auto rounded-xl border border-border/70">
              <table className="w-full min-w-[520px] border-collapse text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    {s.table.head.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="border-b border-border/70 px-4 py-2.5 text-start font-semibold text-foreground"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((row, ri) => (
                    <tr key={ri} className="border-b border-border/50 last:border-0">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={cn(
                            "px-4 py-2.5 align-top leading-relaxed",
                            ci === 0 ? "font-medium text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {s.subs?.map((sub) => (
            <div key={sub.heading} className="mt-5">
              <h3 className="font-heading text-base font-semibold">{sub.heading}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{sub.body}</p>
            </div>
          ))}

          {s.note && (
            <p className="mt-3 text-xs text-muted-foreground">
              {s.note.text}{" "}
              {s.note.href && (
                <a
                  href={s.note.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  {s.note.label ?? s.note.href}
                </a>
              )}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
