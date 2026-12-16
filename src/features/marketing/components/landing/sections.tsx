import { ArrowRight, CheckCircle2, GraduationCap, Sparkles, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { CheckList } from "./blocks";

/** Whole sections that look the same on every light landing page that has them. */

export function AuthoritiesStrip({ label, items }: { label: string; items: string[] }) {
  return (
    <section className="border-b border-border/60 bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 py-6 sm:px-6 lg:px-8">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
        {items.map((a) => (
          <span key={a} className="rounded-md bg-muted px-3 py-1 text-sm font-semibold text-foreground/70">
            {a}
          </span>
        ))}
      </div>
    </section>
  );
}

export function StatsBand({
  stats,
  icons,
  className,
}: {
  stats: { value: string; label: string }[];
  icons: LucideIcon[];
  /** The border the page draws around the band. */
  className: string;
}) {
  return (
    <section className={cn("border-border/60 bg-primary text-primary-foreground", className)}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s, i) => {
          const Icon = icons[i];
          return (
            <div key={s.label} className="text-center">
              <Icon className="mx-auto mb-2 size-6 opacity-90" />
              <p className="text-3xl font-bold tracking-tight">{s.value}</p>
              <p className="text-sm opacity-90">{s.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function InstructorSection({
  instructor,
}: {
  instructor: { eyebrow: string; name: string; role: string; bio: string; points: string[] };
}) {
  return (
    <section className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="mx-auto grid aspect-square w-full max-w-xs place-items-center rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5">
          <GraduationCap className="size-20 text-primary/50" />
        </div>
        <div className="space-y-4">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            <Sparkles className="size-4" /> {instructor.eyebrow}
          </p>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{instructor.name}</h2>
            <p className="text-sm text-muted-foreground">{instructor.role}</p>
          </div>
          <p className="text-muted-foreground">{instructor.bio}</p>
          <CheckList items={instructor.points} />
        </div>
      </div>
    </section>
  );
}

export function PricingSection({
  title,
  sub,
  plans,
  popular,
  children,
}: {
  title: string;
  sub: string;
  plans: {
    name: string;
    price: string;
    tagline: string;
    features: string[];
    cta: string;
    highlight: boolean;
  }[];
  popular: string;
  /** Anything below the plans, such as payment methods. */
  children?: React.ReactNode;
}) {
  return (
    <section className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="mt-3 text-muted-foreground">{sub}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {plans.map((p) => (
            <Card
              key={p.name}
              className={cn("h-full", p.highlight && "border-primary shadow-lg shadow-primary/10")}
            >
              <CardContent className="flex h-full flex-col gap-4 py-6">
                {p.highlight && (
                  <span className="w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {popular}
                  </span>
                )}
                <div>
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.tagline}</p>
                </div>
                <p className="text-2xl font-bold">{p.price}</p>
                <ul className="flex-1 space-y-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="inline-flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={p.highlight ? "default" : "outline"} className="w-full">
                  <a href="#apply">{p.cta}</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

export function FaqSection({ title, faqs }: { title: string; faqs: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">{title}</h2>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-xl border border-border/70 bg-card px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {f.q}
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90 rtl:rotate-180 rtl:group-open:-rotate-90" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Closing section with the second copy of the form (`children`), at `#apply`. */
export function ApplySection({
  title,
  sub,
  bullets,
  footnote,
  children,
}: {
  title: string;
  sub: string;
  bullets: string[];
  footnote?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id="apply" className="border-t border-border/60 bg-gradient-to-b from-background to-primary/5">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="text-muted-foreground">{sub}</p>
          <CheckList items={bullets} />
          {footnote}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Bottom bar on phones that jumps to the form. */
export function StickyApplyBar({
  href,
  label,
  row,
  children,
}: {
  href: string;
  label: string;
  /** Lay the button out beside `children` (a price). */
  row?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 p-3 backdrop-blur lg:hidden",
        row && "flex items-center gap-3",
      )}
    >
      {children}
      <Button asChild size="lg" className="w-full gap-1.5">
        <a href={href}>
          {label} <ArrowRight className="size-4 rtl:rotate-180" />
        </a>
      </Button>
    </div>
  );
}
