import { CheckCircle2 } from "lucide-react";

import { tr } from "./tr";

/* ------------------------------------------------------------------ */
/* Why This Diploma — six cards (Why Choose + Benefits + Why Study)  */
/* ------------------------------------------------------------------ */
export function CourseWhyThisDiploma({
  locale,
  cards,
  title,
}: {
  locale: string;
  cards: { title: string; body: string }[];
  /** Keyword-bearing H2. Falls back to the generic brand line. */
  title?: string;
}) {
  if (!cards.length) return null;
  return (
    <section id="why-choose" className="scroll-mt-32">
      <h2 className="font-heading text-2xl font-bold tracking-tight">
        {title ??
          tr(locale, "Why Healthcare Professionals Choose IMETS", "لماذا يختار متخصصو الرعاية الصحية IMETS")}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        {tr(
          locale,
          "Six reasons professionals pick this program — without the repeated essays.",
          "ستة أسباب لاختيار هذا البرنامج — بدون مقالات متكررة.",
        )}
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((r) => (
          <div key={r.title} className="rounded-xl border border-border/60 bg-background/80 p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <CheckCircle2 className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{r.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
