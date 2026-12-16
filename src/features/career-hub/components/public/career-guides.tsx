import { BookOpen } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Link } from "@/i18n/navigation";

export function CareerGuides({
  locale,
  guides,
}: {
  locale: string;
  guides: { slug: string; title: string; excerpt?: string }[];
}) {
  const tr = inlineText(locale);

  return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{tr("Career guides", "أدلة مهنية")}</p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight">{tr("Plan your next move", "خطّط لخطوتك القادمة")}</h2>
            </div>
            <Link href="/blog" className="text-sm font-medium text-primary hover:underline">
              {tr("All articles", "كل المقالات")}
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col rounded-2xl border border-border/70 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"
              >
                <BookOpen className="size-5 text-primary" />
                <h3 className="mt-3 font-heading text-sm font-bold leading-snug group-hover:text-primary">{p.title}</h3>
                {p.excerpt && <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{p.excerpt}</p>}
              </Link>
            ))}
          </div>
        </section>
  );
}
