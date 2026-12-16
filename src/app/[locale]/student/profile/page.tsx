import { getTranslations, setRequestLocale } from "next-intl/server";

import { dal } from "@/lib/dal";
import { PageHeader } from "@/components/shared/page-header";
import { StudentProfileForm } from "@/features/student/components/student-profile-form";
import { PublicProfileSettings } from "@/features/student/components/public-profile-settings";
import type { StudentProfile } from "@/lib/student/map-profile";
import { DataLoadError, failedSources } from "@/components/shared/data-load-error";

const EMPTY_PROFILE: StudentProfile = {
  name: "", email: "", phone: "", phoneCountryCode: "+20", whatsApp: "", whatsAppCountryCode: "+20",
  country: "", city: "", specialty: "", educationLevel: "", jobTitle: "", aboutMe: "",
  dateOfBirth: "", gender: "", image: "", linkedInUrl: "", memberSince: "—", isActive: true, completion: 0,
};

export default async function StudentProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Student");

  const res = await dal.student.fetchProfile();

  return (
    <>
      <DataLoadError simple
        sources={failedSources([
          ["Profile", res],
        ])}
      />
      <div className="mx-auto max-w-[1200px] space-y-6">
        <PageHeader title={t("profileTitle")} description={t("profileSubtitle")} />
        <StudentProfileForm profile={res.ok ? res.data : EMPTY_PROFILE} />
        <PublicProfileSettings />
      </div>
    </>
  );
}
