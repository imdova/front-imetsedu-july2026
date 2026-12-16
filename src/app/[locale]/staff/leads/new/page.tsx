import { setRequestLocale } from "next-intl/server";

import { LeadFormScreen } from "@/features/crm/components/lead-screens/lead-form-screen";

export default async function StaffNewLeadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LeadFormScreen basePath="/staff" />;
}
