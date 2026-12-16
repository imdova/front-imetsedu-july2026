"use client";

import * as React from "react";
import { Briefcase, Flag, Mail, MessageCircle, Stethoscope } from "lucide-react";

import { dal } from "@/lib/dal";
import type { AuthorApplicationDto } from "@/lib/dal/author-applications";
import { getInitials } from "@/lib/utils";
import { ReviewQueue, type ReviewQueueApi } from "@/components/shared/review-queue";

const STATUSES = ["new", "reviewing", "accepted", "rejected"] as const;
type Status = (typeof STATUSES)[number];

const STATUS_STYLE: Record<Status, string> = {
  new: "bg-primary/10 text-primary ring-primary/20",
  reviewing: "bg-amber-100 text-amber-800 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300",
  accepted: "bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300",
  rejected: "bg-muted text-muted-foreground ring-border",
};

const LABEL: Record<Status | "all", string> = {
  all: "All",
  new: "New",
  reviewing: "Reviewing",
  accepted: "Accepted",
  rejected: "Rejected",
};

const fmt = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" }) : "—";

const API: ReviewQueueApi<AuthorApplicationDto, Status> = {
  list: (status) => dal.authorApplications.fetchApplications(status),
  counts: () => dal.authorApplications.fetchApplicationCounts(),
  update: (id, patch) => dal.authorApplications.updateApplication(id, patch),
  remove: (id) => dal.authorApplications.deleteApplication(id),
};

/**
 * "Write for IMETS" author applications.
 *
 * Read-mostly: the only writes are moving an application through review and
 * leaving internal notes. What the applicant submitted is never editable here.
 */
export function AuthorApplicationsManager() {
  return (
    <ReviewQueue
      api={API}
      statuses={STATUSES}
      statusStyle={STATUS_STYLE}
      labels={LABEL}
      heading={
        <>
          <h1 className="font-heading text-2xl font-bold tracking-tight">Author applications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Healthcare professionals applying via the public “Write for IMETS” page.
          </p>
        </>
      }
      searchPlaceholder="Search name, email, topic…"
      searchFields={(r) => [
        r.fullName,
        r.email,
        r.whatsapp,
        r.nationality,
        r.profession,
        r.jobTitle,
        ...(r.interests ?? []),
      ]}
      emptyTitle="No applications yet"
      noMatchTitle="No applications match your search"
      emptyHint="They appear here as soon as someone applies at /become-author."
      noun="application"
      deleteDescription={(r) => `${r.fullName}'s application will be permanently removed.`}
      notesPlaceholder="Only visible to admins"
      avatar={(r) => (
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-sky-500 text-sm font-bold text-white">
          {getInitials(r.fullName)}
        </span>
      )}
      title={(r) => r.fullName}
      subtitle={(r) => (
        <>
          {r.jobTitle} · {r.profession} · {r.nationality}
        </>
      )}
      date={(r) => fmt(r.createdAt)}
      details={(r) => <ApplicationDetails row={r} />}
    />
  );
}

function ApplicationDetails({ row: r }: { row: AuthorApplicationDto }) {
  const waDigits = r.whatsapp.replace(/\D/g, "");
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <a
          href={`mailto:${r.email}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 text-xs font-medium ring-1 ring-border hover:ring-primary/40"
        >
          <Mail className="size-3.5" /> {r.email}
        </a>
        <a
          href={`https://wa.me/${waDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200 hover:ring-emerald-400 dark:bg-emerald-950/30 dark:text-emerald-300 dark:ring-emerald-900"
        >
          <MessageCircle className="size-3.5" /> <span dir="ltr">{r.whatsapp}</span>
        </a>
      </div>

      <dl className="grid gap-3 text-sm sm:grid-cols-3">
        <Detail icon={Stethoscope} label="Profession" value={r.profession} />
        <Detail icon={Briefcase} label="Job title" value={r.jobTitle} />
        <Detail icon={Flag} label="Nationality" value={r.nationality} />
      </dl>

      {r.interests?.length > 0 && (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Areas of interest
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {r.interests.map((i) => (
              <span
                key={i}
                className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
              >
                {i}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Bio</p>
        <p className="mt-1.5 whitespace-pre-line rounded-xl bg-card p-3 text-sm leading-relaxed ring-1 ring-border/60">
          {r.bio}
        </p>
      </div>
    </>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-card p-3 ring-1 ring-border/60">
      <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </dt>
      <dd className="mt-1 truncate font-medium">{value || "—"}</dd>
    </div>
  );
}
