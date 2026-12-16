import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { CourseRow } from "@/types";
import { courseAnchorText } from "@/features/blog/lib/course-anchors";

export function RelatedCourseLinks({
  courses,
  postSlug,
  locale,
}: {
  courses: CourseRow[];
  postSlug: string;
  locale: string;
}) {
  return (
    <section className="mt-10 border-t border-border/60 pt-8">
      <h2 className="font-heading text-xl font-semibold">
        {locale === "ar" ? "برامج ذات صلة" : "Related courses"}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {courses.map((c) => {
          const title = courseAnchorText(c, postSlug, locale);
          return (
            <li key={c.slug}>
              <Link
                href={`/courses/${c.slug}`}
                className="group flex items-start gap-3 rounded-xl border border-border/70 bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-foreground group-hover:text-primary">
                    {title}
                  </span>
                  {c.category && (
                    <span className="mt-0.5 block text-xs text-muted-foreground">{c.category}</span>
                  )}
                </span>
                <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary rtl:rotate-180" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
