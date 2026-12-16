import { setRequestLocale } from "next-intl/server";

import { requirePermission } from "@/lib/permission-guard";
import { LeadDetailScreen } from "@/features/crm/components/lead-screens/lead-detail-screen";

export default async function AdminLeadDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  await requirePermission("crm.leads.view");

  return <LeadDetailScreen id={id} basePath="/admin/crm" />;
}
