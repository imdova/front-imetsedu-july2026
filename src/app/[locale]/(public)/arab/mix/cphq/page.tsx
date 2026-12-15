import { setRequestLocale } from "next-intl/server";

import { CphqCourseOffer, cphqOfferMetadata } from "@/features/marketing/components/cphq-course-offer";

const PATH = "/arab/mix/cphq";

export function generateMetadata() {
  return cphqOfferMetadata(PATH);
}

export default async function ArabCphqMixPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CphqCourseOffer path={PATH} locale={locale} fallbackWhatsapp="201142293143" />;
}
