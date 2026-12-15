import * as React from "react";
import { CheckCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

/** Label + control + optional error / hint, used by every landing lead form. */
export function FormField({
  label,
  required,
  error,
  hint,
  icon: Icon,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  icon?: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className={cn("text-xs font-medium text-muted-foreground", Icon && "flex items-center gap-1.5")}>
        {Icon && (
          <>
            <Icon className="size-3.5 text-primary" />{" "}
          </>
        )}
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      {children}
      {error ? (
        <p className="text-xs font-medium text-destructive">{error}</p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground/80">{hint}</p>
      ) : null}
    </div>
  );
}

/** Confirmation shown in place of the form after a successful submission. */
export function LeadSuccessCard({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card className="border-success/30 bg-success/5">
      <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="max-w-sm text-sm text-muted-foreground">{children}</p>
      </CardContent>
    </Card>
  );
}

/** Full-width submit button with the in-flight spinner and label swap. */
export function LeadSubmitButton({
  pending,
  pendingLabel,
  children,
  size,
  disabled,
  className,
}: {
  pending: boolean;
  pendingLabel: React.ReactNode;
  children: React.ReactNode;
  size?: React.ComponentProps<typeof Button>["size"];
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Button type="submit" size={size} className={cn("mt-1 w-full gap-1.5", className)} disabled={pending || disabled}>
      {pending && <Spinner label={null} />}
      {pending ? pendingLabel : children}
    </Button>
  );
}
