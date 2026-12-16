import { ArrowRight, CheckCircle2, Sparkles, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Hero of the light landing pages. `children` is the right-hand column (video, form). */
export function LandingHero({
  icon: Icon,
  badge,
  h1a,
  h1b,
  sub,
  primary,
  secondary,
  facts,
  gridClassName = "lg:grid-cols-[1.1fr_0.9fr]",
  headingClassName,
  children,
}: {
  icon: LucideIcon;
  badge: string;
  h1a: string;
  h1b: string;
  sub: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  facts: string[];
  gridClassName?: string;
  headingClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-primary/5 to-background">
      <div
        className={cn(
          "mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:py-20 lg:px-8",
          gridClassName,
        )}
      >
        <div className="space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Icon className="size-3.5" /> {badge}
          </span>
          <h1 className={cn("text-4xl font-bold leading-tight tracking-tight sm:text-5xl", headingClassName)}>
            {h1a} <span className="text-primary">{h1b}</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">{sub}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-1.5">
              <a href={primary.href}>
                {primary.label} <ArrowRight className="size-4 rtl:rotate-180" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={secondary.href}>{secondary.label}</a>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {facts.map((f) => (
              <li key={f} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-success" /> {f}
              </li>
            ))}
          </ul>
        </div>
        {children}
      </div>
    </section>
  );
}

/** The small line above the hero form. */
export function FormEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
      <Sparkles className="size-4" /> {children}
    </p>
  );
}
