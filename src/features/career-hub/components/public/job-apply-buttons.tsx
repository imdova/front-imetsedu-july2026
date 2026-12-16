import { ExternalLink, Mail } from "lucide-react";

import { inlineText } from "@/i18n/inline-text";
import { Button } from "@/components/ui/button";
import type { CareerJobDto } from "@/lib/dal/career-hub";

/** Applications go to the employer: their site, their inbox, or both. */
export function JobApplyButtons({ job, locale }: { job: CareerJobDto; locale: string }) {
  const tr = inlineText(locale);

  return (
    <div className="flex flex-col gap-2">
      {job.applyUrl && (
        <Button size="lg" className="w-full gap-2 shadow-lg shadow-primary/20" asChild>
          <a href={job.applyUrl} target="_blank" rel="nofollow noopener noreferrer">
            {tr("Apply on employer site", "قدّم عبر موقع جهة العمل")}
            <ExternalLink className="size-4" />
          </a>
        </Button>
      )}
      {job.applyEmail && (
        <Button size="lg" variant={job.applyUrl ? "outline" : "default"} className="w-full gap-2" asChild>
          <a href={`mailto:${job.applyEmail}?subject=${encodeURIComponent(job.title)}`}>
            <Mail className="size-4" />
            {tr("Apply by email", "قدّم عبر البريد")}
          </a>
        </Button>
      )}
    </div>
  );
}
