import type { LucideIcon } from "lucide-react";

/** The deep-blue band behind the hero, numbers and closing calls of the about page. */
export const BLUE_GRAD = "bg-[radial-gradient(130%_130%_at_15%_0%,#1e5fd0_0%,#0b3fa8_45%,#071d4a_100%)]";

export function Heading({ title, subtitle, center }: { title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-balance font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-[2rem]">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function Card({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-md">
      <span className="grid size-11 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue ring-1 ring-brand-blue/15">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-4 font-heading text-base font-bold text-brand-navy">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
    </div>
  );
}
