"use client";

import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Inbox,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import { dal } from "@/lib/dal";
import type { CareerVacancyDto, CareerVacancyStatus } from "@/lib/dal/career-hub";
import { Button } from "@/components/ui/button";
import { ReviewQueue, type ReviewQueueApi } from "@/components/shared/review-queue";
import { countryOf, employmentOf, formatDate } from "@/features/career-hub/lib/career-taxonomy";

const STATUSES: CareerVacancyStatus[] = ["new", "reviewing", "converted", "rejected"];

const STATUS_STYLE: Record<CareerVacancyStatus, string> = {
  new: "bg-primary/10 text-primary ring-primary/20",
  reviewing: "bg-amber-100 text-amber-800 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300",
  converted: "bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300",
  rejected: "bg-muted text-muted-foreground ring-border",
};

const LABEL: Record<CareerVacancyStatus | "all", string> = {
  all: "All",
  new: "New",
  reviewing: "Reviewing",
  converted: "Listed",
  rejected: "Rejected",
};

const API: ReviewQueueApi<CareerVacancyDto, CareerVacancyStatus> = {
  list: (status) => dal.careerHub.fetchVacancies(status),
  counts: () => dal.careerHub.fetchVacancyCounts(),
  update: (id, patch) => dal.careerHub.updateVacancy(id, patch),
  remove: (id) => dal.careerHub.deleteVacancy(id),
};

/**
 * Vacancies employers submitted at /careers/post-a-job.
 *
 * Nothing here is public. Verify the employer, then "Create listing" opens the
 * listing form prefilled; saving it marks the submission as listed.
 */
export function CareerVacanciesManager() {
  return (
    <ReviewQueue
      api={API}
      statuses={STATUSES}
      statusStyle={STATUS_STYLE}
      labels={LABEL}
      heading={
        <>
          <h1 className="flex items-center gap-2 font-heading text-2xl font-bold tracking-tight">
            <Inbox className="size-6 text-primary" /> Employer vacancies
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Roles employers submitted at <span className="font-medium">/careers/post-a-job</span>. Verify the
            employer before listing anything.
          </p>
        </>
      }
      searchPlaceholder="Company, role, contact…"
      searchFields={(r) => [
        r.companyName,
        r.jobTitle,
        r.contactName,
        r.email,
        r.city,
        countryOf(r.country)?.en,
      ]}
      emptyTitle="No submissions yet"
      noMatchTitle="No submissions match your search"
      emptyHint="They appear here as soon as an employer submits a role."
      noun="submission"
      deleteDescription={(r) =>
        `${r.companyName}'s “${r.jobTitle}” submission will be permanently removed. A listing already created from it is kept.`
      }
      notesPlaceholder="Verification steps, calls made…"
      avatar={(r) => (
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-xl">
          {countryOf(r.country)?.flag ?? <Building2 className="size-4" />}
        </span>
      )}
      title={(r) => r.jobTitle}
      subtitle={(r) => (
        <>
          {r.companyName} · {[r.city, countryOf(r.country)?.en].filter(Boolean).join(", ")}
        </>
      )}
      date={(r) => formatDate(r.createdAt, "en")}
      details={(r) => <VacancyDetails row={r} />}
      aside={(r) =>
        r.status === "converted" ? (
          <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:ring-emerald-900">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
            <span>
              A listing was created from this submission.{" "}
              <Link href="/admin/career-hub/jobs" className="font-semibold underline">
                Open listings
              </Link>
            </span>
          </div>
        ) : (
          <Button className="w-full gap-1.5" asChild>
            <Link href={`/admin/career-hub/jobs?fromVacancy=${r._id}`}>
              <Sparkles className="size-4" /> Create listing from this
            </Link>
          </Button>
        )
      }
    />
  );
}

function VacancyDetails({ row: r }: { row: CareerVacancyDto }) {
  const country = countryOf(r.country);
  const waDigits = r.phone.replace(/\D/g, "");
  return (
    <>
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 font-medium ring-1 ring-border">
          {r.contactName}
        </span>
        <a
          href={`mailto:${r.email}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 font-medium ring-1 ring-border hover:ring-primary/40"
        >
          <Mail className="size-3.5" /> {r.email}
        </a>
        <a
          href={`https://wa.me/${waDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 font-medium text-emerald-700 ring-1 ring-emerald-200 hover:ring-emerald-400 dark:bg-emerald-950/30 dark:text-emerald-300 dark:ring-emerald-900"
        >
          <MessageCircle className="size-3.5" /> <span dir="ltr">{r.phone}</span>
        </a>
        {r.applyUrl && (
          <a
            href={r.applyUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 font-medium ring-1 ring-border hover:ring-primary/40"
          >
            <ExternalLink className="size-3.5" /> Application link
          </a>
        )}
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3.5" />
          {country?.flag} {[r.city, country?.en].filter(Boolean).join(", ")}
        </span>
        <span>{employmentOf(r.employmentType)?.en ?? r.employmentType}</span>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Description</p>
        <p className="mt-1.5 whitespace-pre-line rounded-xl bg-card p-3 text-sm leading-relaxed ring-1 ring-border/60">
          {r.description}
        </p>
      </div>
    </>
  );
}
