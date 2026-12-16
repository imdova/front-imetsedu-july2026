import { setRequestLocale } from "next-intl/server";

import { dal } from "@/lib/dal";
import { PageHeader } from "@/components/shared/page-header";
import { ContactMessagesPanel } from "@/features/marketing-admin/components/contact-messages-panel";
import { DataLoadError, failedSources } from "@/components/shared/data-load-error";

export const metadata = { robots: { index: false } };

export default async function ContactMessagesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const res = await dal.landing.fetchContactMessages();

  return (
    <>
      <DataLoadError
        sources={failedSources([
          ["Contact messages", res],
        ])}
      />
      <div className="mx-auto max-w-[1400px] space-y-6">
        <PageHeader
          title="Contact Messages"
          description="Messages sent from the public contact page."
        />
        {/* A failed load must not look like an empty inbox. */}
        {res.ok ? (
          <ContactMessagesPanel initial={res.data} />
        ) : (
          <p className="text-sm text-destructive">Could not load the messages: {res.error}</p>
        )}
      </div>
    </>
  );
}
