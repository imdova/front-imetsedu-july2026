/** Server-side lookups shared by the two job routes. */
import { dal } from "@/lib/dal";
import { fetchJobIsOpen } from "@/lib/dal/jobs";

import type { Job } from "../jobs.config";

/** The school's own logo from site settings, with the bundled one as a fallback. */
export async function jobsLogo(): Promise<string> {
  const res = await dal.siteSettings.fetchPublicSettings().catch(() => null);
  return (res?.ok && res.data.branding?.logoUrl) || "/logo-512.png";
}

/** Closed here or closed in the API: either one stops applications. */
export async function jobIsOpen(job: Job): Promise<boolean> {
  return job.isOpen && (await fetchJobIsOpen(job.slug));
}
