import { CheckCircle2, type LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * Small building blocks of the light landing pages. The pages keep their own
 * section wrappers, because width, background and borders differ between them.
 */

type TitledText = { title: string; body: string };

export function SectionHeading({
  title,
  sub,
  titleClassName,
}: {
  title: string;
  sub: string;
  titleClassName?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className={cn("text-3xl font-bold tracking-tight", titleClassName)}>{title}</h2>
      <p className="mt-3 text-muted-foreground">{sub}</p>
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-2">
          <CheckCircle2 className="size-4 text-success" /> {item}
        </li>
      ))}
    </ul>
  );
}

function IconSquare({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
      <Icon className="size-5" />
    </div>
  );
}

/** Cards with an icon, a title and a line of text. */
export function IconCards({ items, icons }: { items: TitledText[]; icons: LucideIcon[] }) {
  return items.map((item, i) => (
    <Card key={item.title} className="h-full">
      <CardContent className="space-y-2 py-6">
        <IconSquare icon={icons[i] ?? CheckCircle2} />
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm text-muted-foreground">{item.body}</p>
      </CardContent>
    </Card>
  ));
}

/** The same content without the card frame. */
export function IconColumns({ items, icons }: { items: TitledText[]; icons: LucideIcon[] }) {
  return items.map((item, i) => (
    <div key={item.title} className="space-y-2">
      <IconSquare icon={icons[i] ?? CheckCircle2} />
      <h3 className="font-semibold">{item.title}</h3>
      <p className="text-sm text-muted-foreground">{item.body}</p>
    </div>
  ));
}

export function StepCards({ steps, className }: { steps: TitledText[]; className?: string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <div key={step.title} className={cn("rounded-xl border border-border/70 bg-card p-5", className)}>
          <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {i + 1}
          </span>
          <h3 className="mt-3 font-semibold">{step.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Quote cards. `mark` sits above each quote (stars or a quotation mark). */
export function TestimonialCards({
  testimonials,
  mark,
}: {
  testimonials: { quote: string; name: string; role: string }[];
  mark: React.ReactNode;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {testimonials.map((t) => (
        <Card key={t.name} className="h-full">
          <CardContent className="flex h-full flex-col gap-4 py-6">
            {mark}
            <p className="flex-1 text-sm leading-relaxed text-foreground/90">{t.quote}</p>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-primary/10 font-semibold text-primary">
                {t.name.charAt(0)}
              </span>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
