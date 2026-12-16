import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

/** The dashed panel shown instead of the job list: load error, no match, or no openings. */
export function OpeningsEmpty({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mt-6 grid place-items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-primary/10">
        <Icon className="size-6 text-primary" />
      </span>
      <p className="mt-4 font-heading text-lg font-bold">{title}</p>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{body}</p>
      {action && (
        <Button className="mt-5 gap-1.5" asChild>
          <Link href={action.href}>
            {action.label}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </Button>
      )}
    </div>
  );
}
