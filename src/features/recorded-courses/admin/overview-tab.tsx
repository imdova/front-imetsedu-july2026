"use client";

import * as React from "react";
import {
  Activity, Award, BarChart3, Check, ChevronRight, CircleCheck, CircleDashed, DollarSign, Layers, Pencil, Target,
  UserPlus, Users, Zap, type LucideIcon,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { cn } from "@/lib/utils";
import { missing } from "./content-builder";
import { day, NativeSelect } from "./shared";
import { SectionCard, StatTile } from "./ui";

const DAY = 86_400_000;
const cairoDay = (value: number | string) => new Date(value).toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
const shortDay = (key: string) => new Date(`${key}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// ─── Chart ────────────────────────────────────────────────

const W = 640, H = 220, LEFT = 34, RIGHT = 10, TOP = 12, BOTTOM = 24;

/** One series over time: enrollments per day, with a hover readout. */
function EnrollmentsChart({ points }: { points: { key: string; count: number }[] }) {
  const [hover, setHover] = React.useState<number | null>(null);
  const max = Math.max(4, Math.ceil(Math.max(...points.map((p) => p.count)) / 4) * 4);
  const x = (i: number) => LEFT + (i * (W - LEFT - RIGHT)) / Math.max(1, points.length - 1);
  const y = (v: number) => TOP + (1 - v / max) * (H - TOP - BOTTOM);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.count).toFixed(1)}`).join("");
  const labelEvery = Math.ceil(points.length / 7);
  const at = hover === null ? null : points[hover];

  return (
    <div className="relative" dir="ltr">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Enrollments per day, last ${points.length} days`}
        className="w-full text-primary"
        onPointerLeave={() => setHover(null)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const inView = ((e.clientX - box.left) / box.width) * W;
          const i = Math.round(((inView - LEFT) / (W - LEFT - RIGHT)) * (points.length - 1));
          setHover(Math.max(0, Math.min(points.length - 1, i)));
        }}
      >
        {[0, max / 2, max].map((v) => (
          <g key={v}>
            <line x1={LEFT} x2={W - RIGHT} y1={y(v)} y2={y(v)} className="stroke-border" strokeWidth="1" />
            <text x={LEFT - 8} y={y(v) + 4} textAnchor="end" className="fill-muted-foreground text-[11px]">{v}</text>
          </g>
        ))}
        {points.map((p, i) => (i % labelEvery === 0 ? (
          <text key={p.key} x={x(i)} y={H - 6} textAnchor="middle" className="fill-muted-foreground text-[11px]">{shortDay(p.key)}</text>
        ) : null))}
        <path d={`${line}L${x(points.length - 1)} ${y(0)}L${x(0)} ${y(0)}Z`} fill="currentColor" opacity="0.12" />
        <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        {at && hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={TOP} y2={H - BOTTOM} className="stroke-muted-foreground" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={x(hover)} cy={y(at.count)} r="4.5" fill="currentColor" className="stroke-card" strokeWidth="2" />
          </g>
        )}
      </svg>
      {at && hover !== null && (
        <div
          className="pointer-events-none absolute top-1 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1 text-xs shadow-md"
          style={{ left: `${Math.min(90, Math.max(10, (x(hover) / W) * 100))}%` }}
        >
          <span className="font-semibold tabular-nums">{at.count}</span> enrolled · {shortDay(at.key)}
        </div>
      )}
    </div>
  );
}

// ─── Tab ──────────────────────────────────────────────────

export interface OverviewData {
  /** Null when this account may not see sales. */
  stats: recorded.CourseStats | null;
  students: recorded.CourseStudent[] | null;
  leads: recorded.RecordedLead[] | null;
}

export function OverviewTab({
  course, stats, students, leads, onTab,
}: OverviewData & { course: recorded.AdminCourse; onTab: (tab: "curriculum" | "students") => void }) {
  const [now] = React.useState(() => Date.now());
  const [range, setRange] = React.useState(30);

  const active = students?.filter((s) => s.status === "active") ?? [];
  const perDay = new Map<string, number>();
  for (const s of active) perDay.set(cairoDay(s.enrolledAt), (perDay.get(cairoDay(s.enrolledAt)) ?? 0) + 1);
  const points = Array.from({ length: range }, (_, i) => {
    const key = cairoDay(now - (range - 1 - i) * DAY);
    return { key, count: perDay.get(key) ?? 0 };
  });
  const inRange = points.reduce((sum, p) => sum + p.count, 0);

  const revenue = Object.entries(stats?.revenue ?? {}).map(([c, v]) => `${(v ?? 0).toLocaleString("en-US")} ${c}`);
  const noSales = stats ? undefined : "Needs the sales permission";

  const lessons = course.modules.flatMap((m) => m.lessons);
  const health = [
    { ok: course.status === "published", label: "Course is published and visible" },
    { ok: lessons.length > 0 && lessons.every((l) => !missing(l)), label: "All lessons have content" },
    { ok: (["egp", "sar", "usd"] as const).every((c) => (course.pricing?.[c]?.price ?? 0) > 0), label: "Prices set in all three currencies" },
    { ok: !!course.thumbnailUrl, label: "Cover image added" },
    { ok: !!course.descriptionEn, label: "Description added" },
    { ok: !!course.instructor?.nameEn, label: "Instructor added" },
    { ok: lessons.some((l) => l.isFree && l.freeVideoFile), label: "A free preview video is uploaded" },
  ];
  const score = Math.round((health.filter((h) => h.ok).length / health.length) * 100);

  const events = [
    ...active.map((s) => ({
      at: s.enrolledAt, icon: CircleCheck as LucideIcon,
      text: `${s.user?.name ?? "A student"} ${s.source === "grant" ? "was given access" : "enrolled"}`,
    })),
    ...(leads ?? []).map((l) => ({ at: l.signedUpAt, icon: UserPlus as LucideIcon, text: `${l.name} signed up` })),
  ].sort((a, b) => +new Date(b.at) - +new Date(a.at)).slice(0, 8);

  const quick = "flex w-full items-center gap-3 rounded-xl border border-border/70 p-3 text-start transition-colors hover:border-primary/40 hover:bg-primary/5";
  const action = (Icon: LucideIcon, title: string, hint: string) => (
    <>
      <Icon className="size-4 shrink-0 text-primary" />
      <span className="flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-xs text-muted-foreground">{hint}</span>
      </span>
      <ChevronRight className="size-4 text-muted-foreground rtl:rotate-180" />
    </>
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile icon={Users} value={stats ? stats.students : "—"} label="Enrollments" hint={noSales} />
        <StatTile icon={DollarSign} value={stats ? revenue[0] ?? "0" : "—"} label="Total revenue" hint={revenue.slice(1).join(" · ") || noSales} />
        <StatTile icon={Award} value={stats ? `${stats.completionRate}%` : "—"} label="Completion rate" hint={noSales} />
        <StatTile icon={UserPlus} value={stats ? stats.signups : "—"} label="Signups" hint={stats ? `${stats.freeViews} free lesson views` : noSales} />
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <SectionCard
            icon={BarChart3}
            title="Enrollments"
            description={students ? `${inRange} in the last ${range} days` : "Needs the sales permission"}
            actions={
              <NativeSelect className="w-auto" aria-label="Period" value={range} onChange={(e) => setRange(Number(e.target.value))}>
                <option value={14}>Last 14 days</option>
                <option value={30}>Last 30 days</option>
                <option value={90}>Last 90 days</option>
              </NativeSelect>
            }
          >
            {students && <EnrollmentsChart points={points} />}
          </SectionCard>

          <SectionCard icon={Activity} title="Recent activity">
            {events.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">No recent activity yet.</p>
            ) : (
              <ul className="divide-y divide-border/60">
                {events.map((e, i) => (
                  <li key={i} className="flex items-center gap-3 py-2.5 text-sm">
                    <e.icon className="size-4 shrink-0 text-primary" />
                    <span className="min-w-0 flex-1 truncate">{e.text}</span>
                    <span className="whitespace-nowrap text-xs text-muted-foreground">{day(e.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>
        </div>

        <div className="space-y-4">
          <SectionCard icon={Activity} title="Course health">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative grid size-24 shrink-0 place-items-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90 text-primary" aria-hidden>
                  <circle cx="18" cy="18" r="15.9" fill="none" className="stroke-muted" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${score} 100`} />
                </svg>
                <p className="text-center">
                  <span className="block font-heading text-xl font-bold tabular-nums">{score}%</span>
                  <span className="block text-[10px] text-muted-foreground">Overall</span>
                </p>
              </div>
              <ul className="min-w-44 flex-1 space-y-1.5 text-sm">
                {health.map((h) => (
                  <li key={h.label} className={cn("flex items-start gap-2", !h.ok && "text-muted-foreground")}>
                    {h.ok ? <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" /> : <CircleDashed className="mt-0.5 size-4 shrink-0 text-amber-500" />}
                    {h.label}
                  </li>
                ))}
              </ul>
            </div>
          </SectionCard>

          <SectionCard icon={Target} title="Learning outcomes">
            {course.learnEn.length === 0 ? (
              <p className="text-sm text-muted-foreground">Add learning outcomes in the course editor to show them here.</p>
            ) : (
              <ul className="space-y-1.5 text-sm">
                {course.learnEn.map((item, i) => (
                  <li key={i} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" /> {item}</li>
                ))}
              </ul>
            )}
          </SectionCard>

          <SectionCard icon={Zap} title="Quick actions">
            <div className="space-y-2">
              <Link href={`/admin/recorded-courses/${course._id}/edit`} className={quick}>{action(Pencil, "Edit course", "Details, prices and page content")}</Link>
              <button type="button" className={quick} onClick={() => onTab("curriculum")}>{action(Layers, "Manage lessons", "Add, edit or reorder lessons")}</button>
              <button type="button" className={quick} onClick={() => onTab("students")}>{action(Users, "View students", "Who has access to this course")}</button>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
