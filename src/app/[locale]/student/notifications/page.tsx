import { getTranslations, setRequestLocale } from "next-intl/server";

import { dal } from "@/lib/dal";
import { PageHeader } from "@/components/shared/page-header";
import { NotificationsList } from "@/features/student/components/notifications-list";
import { DataLoadError, failedSources } from "@/components/shared/data-load-error";

export default async function StudentNotificationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Student");
  const res = await dal.student.fetchNotifications();

  return (
    <>
      <DataLoadError simple
        sources={failedSources([
          ["Notifications", res],
        ])}
      />
      <div className="mx-auto max-w-[900px] space-y-6">
        <PageHeader title={t("notificationsTitle")} description={t("notificationsSubtitle")} />
        <NotificationsList items={res.ok ? res.data : []} />
      </div>
    </>
  );
}
