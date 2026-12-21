import * as marketingSvc from "@integration/services/marketing";
import { activeAnnouncements } from "@/content/announcements";
import { BannerBarView, type PublicBanner } from "./banner-bar-view";

/**
 * Server component — the bar above the navbar. Shows the notices from
 * `@/content/announcements` (both languages), then the active banners from the
 * public API (Admin → Marketing → Banners). The visitor sees the first one they
 * have not closed. The API part is best-effort: if it is down, the notices
 * still show.
 */
export async function PublicBannerBar({
  placement = "global",
  locale = "en",
}: {
  placement?: string;
  locale?: string;
}) {
  const lang = locale === "ar" ? "ar" : "en";
  const prefix = lang === "ar" ? "/ar" : "";

  const notices: PublicBanner[] = activeAnnouncements().map((a) => ({
    id: a.id,
    message: a[lang].message,
    linkUrl: a.path ? `${prefix}${a.path}` : "",
    linkLabel: a.path ? (a[lang].linkLabel ?? "") : "",
    variant: a.variant ?? "info",
  }));

  const res = await marketingSvc.listActiveBanners(placement);
  const fromApi: PublicBanner[] = res.ok
    ? res.data.map((b) => ({
        id: b._id,
        message: b.message,
        linkUrl: b.linkUrl,
        linkLabel: b.linkLabel,
        variant: b.variant,
      }))
    : [];

  const banners = [...notices, ...fromApi];
  if (!banners.length) return null;

  return <BannerBarView banners={banners} />;
}
