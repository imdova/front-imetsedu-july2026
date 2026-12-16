import { setRequestLocale } from "next-intl/server";

import { requirePermission, getSessionUser, can } from "@/lib/permission-guard";
import { LeadsListScreen } from "@/features/crm/components/lead-screens/leads-list-screen";

export default async function AdminLeadsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  await requirePermission("crm.leads.view");
  const user = await getSessionUser();
  const isStaff = user?.staffRole !== null && user?.staffRole !== undefined;
  const counselorId = isStaff ? (user?.staffId ?? user?.id) : undefined;
  const canCreate = await can("crm.leads.create");

  return (
    <LeadsListScreen basePath="/admin/crm" isStaff={isStaff} counselorId={counselorId} canCreate={canCreate} />
  );
}
