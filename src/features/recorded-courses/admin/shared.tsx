"use client";

import * as React from "react";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";
import type { Result } from "@integration/lib/api-client";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

/**
 * Runs one change against the API, reports a failure, and re-reads the page's
 * server data on success. `busy` covers every button of the calling component.
 */
export function useAction() {
  const router = useRouter();
  const [busy, setBusy] = React.useState(false);
  const run = React.useCallback(
    async <T,>(work: () => Promise<Result<T>>, done?: string): Promise<T | null> => {
      setBusy(true);
      const res = await work();
      setBusy(false);
      if (!res.ok) {
        toast.error(res.error);
        return null;
      }
      if (done) toast.success(done);
      router.refresh();
      return res.data ?? (true as T);
    },
    [router],
  );
  return { busy, run };
}

export function Field({ label, hint, children, className }: { label: React.ReactNode; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="block">
        <span className="mb-1.5 block">{label}</span>
        {children}
      </Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function NativeSelect({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn("h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring", className)}
    />
  );
}

export function Panel({ title, actions, children }: { title?: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-2xl border border-border/70 bg-card p-5">
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="font-semibold">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Table({ head, children, empty }: { head: string[]; children: React.ReactNode; empty?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border/70">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-xs text-muted-foreground">
          <tr>{head.map((h, i) => <th key={i} className="px-3 py-2.5 text-start font-medium whitespace-nowrap">{h}</th>)}</tr>
        </thead>
        <tbody className="[&_td]:px-3 [&_td]:py-2.5 [&_tr]:border-t [&_tr]:border-border/50">
          {children}
          {empty && (
            <tr><td colSpan={head.length} className="text-center text-muted-foreground">Nothing here yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export const day = (value: string | null | undefined) =>
  value ? new Date(value).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "Africa/Cairo" }) : "—";
