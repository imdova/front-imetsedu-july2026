import { SITE_LOGO, SITE_URL, localeUrl } from "@/lib/seo";

import type { Job } from "../jobs.config";

/** schema.org JobPosting, built from the same config as the page. Facts on the page only. */
export function jobPostingJsonLd(job: Job) {
  const p = job.page;
  const list = (items: { strong?: string; text: string }[]) =>
    `<ul>${items.map((i) => `<li>${i.strong ?? ""}${i.text}</li>`).join("")}</ul>`;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [
      `<p>${job.seo.description}</p>`,
      ...p.about.paragraphs.map((a) => `<p>${a.before ?? ""}${a.strong ?? ""}${a.text}</p>`),
      `<h3>${p.tasks.title}</h3>${list(p.tasks.items)}`,
      `<h3>${p.requirements.title}</h3>${list(p.requirements.items)}`,
    ].join(""),
    url: localeUrl(`/jobs/${job.slug}`, "ar"),
    datePosted: job.datePosted,
    employmentType: "PART_TIME",
    workHours: p.summary[1].value + "، " + p.summary[2].value,
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: { "@type": "Country", name: job.country.name },
    hiringOrganization: { "@type": "Organization", name: job.school, sameAs: SITE_URL, logo: SITE_LOGO },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: job.currency,
      value: { "@type": "QuantitativeValue", value: job.baseSalary, unitText: "MONTH" },
    },
    directApply: true,
  };
}
