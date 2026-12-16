import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";

import { dal } from "@/lib/dal";
import { Link } from "@/i18n/navigation";
import { EmailBuilder } from "@/features/marketing-admin/components/email-builder";
import { DataLoadError, failedSources, type FailedSource } from "@/components/shared/data-load-error";

export const metadata = { robots: { index: false } };

export default async function EmailBuilderPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ campaignId?: string; templateId?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { campaignId, templateId } = await searchParams;

  const brandBlocksRes = await dal.emailMarketing.fetchBrandBlocks();
  const brandBlocks = brandBlocksRes.ok ? brandBlocksRes.data : [];

  // Admin-configured email header logo (Site Settings → Branding).
  const settingsRes = await dal.siteSettings.fetchPublicSettings();
  const emailLogo = settingsRes.ok ? settingsRes.data.branding?.emailLogoUrl ?? "" : "";

  let entityType: "campaign" | "template" | null = null;
  let entityId = "";
  let entityName = "";
  let design: string | null = null;

  let targetFailure: FailedSource[] = [];
  if (campaignId) {
    const res = await dal.emailMarketing.fetchCampaign(campaignId);
    targetFailure = failedSources([["Campaign", res]]);
    if (res.ok && res.data) { entityType = "campaign"; entityId = res.data.id; entityName = res.data.subject; design = res.data.design ?? null; }
  } else if (templateId) {
    const res = await dal.emailMarketing.fetchTemplate(templateId);
    targetFailure = failedSources([["Email template", res]]);
    if (res.ok && res.data) { entityType = "template"; entityId = res.data.id; entityName = res.data.name; design = res.data.design ?? null; }
  }

  if (!entityType) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <DataLoadError sources={targetFailure} />
        <p className="text-sm text-muted-foreground">No campaign or template selected.</p>
        <Link href="/admin/marketing/email" className="mt-2 inline-block text-sm text-primary hover:underline">Back to Email Marketing</Link>
      </div>
    );
  }

  return (
    <>
      <DataLoadError
        sources={failedSources([
          ["Brand blocks", brandBlocksRes],
          ["Site settings", settingsRes],
        ])}
      />
      <div className="px-2">
        <Suspense fallback={<div className="p-8 text-sm text-muted-foreground">Loading builder…</div>}>
          <EmailBuilder
            entityType={entityType}
            entityId={entityId}
            entityName={entityName}
            initialDesign={design}
            initialBrandBlocks={brandBlocks}
            emailLogo={emailLogo}
          />
        </Suspense>
      </div>
    </>
  );
}
