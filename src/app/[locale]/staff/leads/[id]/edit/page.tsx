import { setRequestLocale } from "next-intl/server";

import { LeadFormScreen } from "@/features/crm/components/lead-screens/lead-form-screen";

export default async function StaffEditLeadPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  return <LeadFormScreen editId={id} basePath="/staff" />;
}
