"use client";

import { CheckCircle2, Circle, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { BuilderMeta, BuilderCourse } from "@/features/blog-admin/components/article-builder";
import { AiButton } from "@/features/blog-admin/components/article/fields";

/* ── SEO + readability ── */
export function SeoPanel({
  focusKeyword, setFocusKeyword, analysis, read, meta, setM, onAuto, autoBusy, courses,
}: {
  focusKeyword: string;
  setFocusKeyword: (v: string) => void;
  analysis: { checks: { label: string; pass: boolean }[]; score: number };
  read: { score: number; label: string; words: number };
  meta: BuilderMeta;
  setM: <K extends keyof BuilderMeta>(k: K, v: BuilderMeta[K]) => void;
  onAuto: () => void;
  autoBusy: boolean;
  courses: BuilderCourse[];
}) {
  const scoreLabel = analysis.score >= 70 ? "Good" : analysis.score >= 40 ? "Fair" : "Needs work";
  const scoreColor = analysis.score >= 70 ? "text-success" : analysis.score >= 40 ? "text-warning" : "text-destructive";
  const barColor = analysis.score >= 70 ? "bg-success" : analysis.score >= 40 ? "bg-warning" : "bg-destructive";
  const metaTitle = meta.seoTitle || meta.title;
  const metaDesc = meta.seoDescription || meta.excerpt;
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">SEO analysis</span>
          <span className={cn("text-sm font-medium", scoreColor)}>{analysis.score} · {scoreLabel}</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", barColor)} style={{ width: `${analysis.score}%` }} /></div>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium text-muted-foreground">Focus keyword</Label>
          <AiButton label="Auto" busy={autoBusy} onClick={onAuto} />
        </div>
        <Input value={focusKeyword} onChange={(e) => setFocusKeyword(e.target.value)} placeholder="e.g. SCFHS exam prep" />
      </div>
      <ul className="space-y-1.5">
        {analysis.checks.map((c) => (
          <li key={c.label} className="flex items-center gap-2 text-xs">
            {c.pass ? <CheckCircle2 className="size-3.5 shrink-0 text-success" /> : <Circle className="size-3.5 shrink-0 text-muted-foreground" />}
            <span className={c.pass ? "text-muted-foreground" : ""}>{c.label}</span>
          </li>
        ))}
      </ul>
      <div className="space-y-3 border-t border-border/60 pt-4">
        <p className="text-xs font-semibold text-muted-foreground">Search metadata</p>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground">Meta title</Label>
          {/* The page title exactly as typed: the site adds no brand to an article.
              The API refuses more than 60, so the field stops there too. */}
          <Input value={meta.seoTitle} maxLength={60} onChange={(e) => setM("seoTitle", e.target.value)} placeholder="Defaults to title" />
          <div className="flex items-start justify-between gap-2 text-[11px] text-muted-foreground">
            <span>Shown as the page title exactly as typed — no brand is added. Put the main keyword first.</span>
            <span className={cn("shrink-0", metaTitle.length > 60 && "font-medium text-destructive")}>{metaTitle.length}/60</span>
          </div>
          {!meta.seoTitle && meta.title.length > 60 && (
            <p className="text-[11px] text-destructive">The title is {meta.title.length} characters and Google cuts at about 60 — write a shorter meta title.</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground">Meta description</Label>
          <Textarea rows={3} value={meta.seoDescription} onChange={(e) => setM("seoDescription", e.target.value)} placeholder="Defaults to excerpt" />
          <p className="text-end text-[11px] text-muted-foreground">{metaDesc.length}/160</p>
        </div>

        {/* Related courses — curated internal links. The course title becomes the
            anchor text, which is what makes the link worth anything for SEO. */}
        {courses.length > 0 && (
          <div className="space-y-1.5 border-t border-border/60 pt-4">
            <Label className="text-xs font-medium text-muted-foreground">Related courses</Label>
            <p className="text-[11px] text-muted-foreground">
              Linked at the end of the article. Pick only courses this article is genuinely about.
            </p>
            <div className="mt-1.5 max-h-56 space-y-0.5 overflow-y-auto rounded-xl border border-border/60 p-1.5">
              {courses.map((c) => {
                const on = meta.relatedCourseSlugs.includes(c.slug);
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() =>
                      setM(
                        "relatedCourseSlugs",
                        on
                          ? meta.relatedCourseSlugs.filter((x) => x !== c.slug)
                          : [...meta.relatedCourseSlugs, c.slug],
                      )
                    }
                    className={cn(
                      "flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-start text-xs transition-colors",
                      on ? "bg-primary/10 text-foreground ring-1 ring-primary/20" : "text-muted-foreground hover:bg-muted/60",
                    )}
                  >
                    <span className={cn(
                      "mt-0.5 grid size-4 shrink-0 place-items-center rounded border",
                      on ? "border-primary bg-primary text-primary-foreground" : "border-border",
                    )}>
                      {on && <Check className="size-3" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium leading-snug">{c.title}</span>
                      {c.category && c.category !== "—" && (
                        <span className="text-[10px] text-muted-foreground">{c.category}</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {meta.relatedCourseSlugs.length > 0 && (
              <p className="text-[11px] text-primary">{meta.relatedCourseSlugs.length} selected</p>
            )}
          </div>
        )}
      </div>
      <div className="space-y-1 border-t border-border/60 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Readability</span>
          <span className="text-sm font-medium">{read.label} · {read.score}/100</span>
        </div>
        <p className="text-xs text-muted-foreground">{read.words} words</p>
      </div>
    </div>
  );
}
