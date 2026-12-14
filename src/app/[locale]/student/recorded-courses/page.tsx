import { setRequestLocale } from "next-intl/server";

import * as recorded from "@/lib/dal/recorded";
import { PageHeader } from "@/components/shared/page-header";
import { MyRecordedCourses } from "@/features/recorded-courses/components/my-recorded-courses";
import { tr } from "@/features/recorded-courses/lib/text";

export default async function StudentRecordedCoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [courses, certificates, orders] = await Promise.all([
    recorded.myCourses(), recorded.myCertificates(), recorded.myOrders(),
  ]);
  const error = [courses, certificates, orders].find((r) => !r.ok);

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <PageHeader
        title={tr(locale, "My recorded courses", "دوراتي المسجلة")}
        description={tr(locale, "Your progress, certificates and orders.", "تقدمك وشهاداتك وطلباتك.")}
      />
      {error && !error.ok && <p className="text-sm text-destructive">{error.error}</p>}
      <MyRecordedCourses
        courses={courses.ok ? courses.data : []}
        certificates={certificates.ok ? certificates.data : { certificates: [], ready: [], suggestedName: "" }}
        orders={orders.ok ? orders.data : []}
      />
    </div>
  );
}
