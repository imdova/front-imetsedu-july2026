import { setRequestLocale } from "next-intl/server";

import * as recorded from "@/lib/dal/recorded";
import { can, requirePermission } from "@/lib/permission-guard";
import { PageHeader } from "@/components/shared/page-header";
import { CertificatesPanel } from "@/features/recorded-courses/admin/certificates-panel";

export const metadata = { robots: { index: false } };

export default async function AdminRecordedCertificatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requirePermission("recorded.access.manage");
  const [certificates, template] = await Promise.all([
    recorded.adminCertificates(),
    (await can("recorded.courses.manage")) ? recorded.adminTemplate() : null,
  ]);

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6">
      <PageHeader title="Recorded course certificates" description="Revoke or reissue certificates and set the design." />
      {!certificates.ok && <p className="text-sm text-destructive">{certificates.error}</p>}
      <CertificatesPanel
        certificates={certificates.ok ? certificates.data : []}
        template={template?.ok ? template.data : null}
      />
    </div>
  );
}
