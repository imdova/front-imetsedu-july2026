import type { CareerJobDto } from "@/lib/dal/career-hub";
import { countryOf, SCHEMA_EMPLOYMENT } from "@/features/career-hub/lib/career-taxonomy";

/** schema.org JobPosting of one opening. */
export function jobPostingLd(job: CareerJobDto, url: string) {
  const description = [
    job.description,
    ...(job.requirements.length ? ["Requirements:", ...job.requirements.map((r) => `• ${r}`)] : []),
  ]
    .join("\n")
    .replace(/\n/g, "<br>");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description,
    url,
    datePosted: job.postedAt,
    ...(job.expiresAt && { validThrough: job.expiresAt }),
    employmentType: SCHEMA_EMPLOYMENT[job.employmentType] ?? "FULL_TIME",
    hiringOrganization: { "@type": "Organization", name: job.employer },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        ...(job.city && { addressLocality: job.city }),
        addressCountry: job.country,
      },
    },
    ...(job.employmentType === "remote" && {
      jobLocationType: "TELECOMMUTE",
      applicantLocationRequirements: { "@type": "Country", name: countryOf(job.country)?.en },
    }),
    ...(job.salaryCurrency &&
      (job.salaryMin != null || job.salaryMax != null) && {
        baseSalary: {
          "@type": "MonetaryAmount",
          currency: job.salaryCurrency,
          value: {
            "@type": "QuantitativeValue",
            ...(job.salaryMin != null && { minValue: job.salaryMin }),
            ...(job.salaryMax != null && { maxValue: job.salaryMax }),
            unitText: job.salaryPeriod === "year" ? "YEAR" : "MONTH",
          },
        },
      }),
    ...(job.experienceMin != null && {
      experienceRequirements: {
        "@type": "OccupationalExperienceRequirements",
        monthsOfExperience: job.experienceMin * 12,
      },
    }),
    // Applications happen on the employer's side, never on this page.
    directApply: false,
  };
}
