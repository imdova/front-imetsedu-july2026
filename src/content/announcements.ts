/**
 * Site-wide notices shown in the bar above the navbar, in both languages.
 *
 * To add, change or remove a notice, edit this list. A notice is only shown
 * while `active` is true and, if `until` is set, before that date (ISO, UTC).
 * Notices from Admin → Marketing → Banners are still shown after these.
 *
 * `path` is a path without the locale prefix; the bar adds `/ar` itself.
 */
export interface Announcement {
  /** Stable id: a visitor who closes the bar does not see this notice again. */
  id: string;
  active: boolean;
  until?: string;
  en: { message: string; linkLabel?: string };
  ar: { message: string; linkLabel?: string };
  path?: string;
  variant?: "info" | "success" | "warning" | "promo";
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "digital-certificates-2026-01",
    active: true,
    en: {
      message:
        "Notice: effective January 2026, certificates for all educational programs are issued electronically only. Download and verify yours on our website. No hard copies are issued.",
      linkLabel: "Verify a certificate",
    },
    ar: {
      message:
        "تنويه: اعتبارًا من يناير 2026، تُصدَر شهادات جميع البرامج التعليمية إلكترونيًا فقط، ويمكن تحميلها والاستعلام عنها عبر الموقع. ولا تُصدَر نسخ ورقية.",
      linkLabel: "الاستعلام عن شهادة",
    },
    path: "/verify-certificate",
    variant: "info",
  },
];

/** The notices to show right now (active, and not past their end date). */
export function activeAnnouncements(): Announcement[] {
  const now = Date.now();
  return ANNOUNCEMENTS.filter((a) => a.active && (!a.until || Date.parse(a.until) > now));
}
