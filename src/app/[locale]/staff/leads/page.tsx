import { setRequestLocale } from "next-intl/server";

import { requirePermission, getSessionUser } from "@/lib/permission-guard";
import { LeadsListScreen } from "@/features/crm/components/lead-screens/leads-list-screen";

export default async function StaffLeadsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  await requirePermission("crm.leads.view");
  const user = await getSessionUser();

  // The staff area always lists the signed-in person's own leads.
  return (
    <LeadsListScreen basePath="/staff" isStaff counselorId={user?.staffId || user?.id} canCreate />
  );
}
