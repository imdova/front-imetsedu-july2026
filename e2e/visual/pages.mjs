/**
 * Pages captured for visual regression. The landing pages carry paid traffic and
 * must not change during the refactor, so all of them are listed; the rest are
 * the key public templates.
 */
export const LANDING_PAGES = [
  "/lp/cphq",
  "/lp/free-courses",
  "/lp/healthcare-licensing",
  "/lp/partnership",
  "/lp/mix/cphq",
  "/lp/mix/cphq2",
  "/lp/mix/quality-diploma",
  "/arab/mix/cphq",
  "/lp/free-lecture-cphq",
  "/lp/free-lecture-cphq/thank-you",
  "/lp/free-lecture-cphq-arab",
  "/lp/free-lecture-cphq-arab/thank-you",
  "/lp/free-lecture-arab/thank-you",
  "/lp/free-lecture-cic-arab",
  "/lp/free-lecture-financial-management-arab",
  "/lp/free-lecture-healthcare-marketing-arab",
  "/lp/free-lecture-hospital-management-arab",
  "/lp/free-lecture-hr-management-arab",
  "/lp/free-lecture-infection-control-arab",
  "/lp/free-lecture-quality-diploma-arab",
  "/lp/free-lecture-strategic-management-arab",
  "/lp/free-lecture-supply-chain-arab",
];

export const KEY_PAGES = [
  "/",
  "/ar",
  "/courses",
  "/about",
  "/contact",
  "/blog",
  "/instructors",
  "/graduates",
  "/free-courses",
  "/recorded-courses",
  "/policy/privacy",
  "/login",
];

export const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 800 },
];

/** Course detail and recorded-course pages are discovered from the sitemap at run time. */
export const DISCOVERED = [
  { name: "course-detail", sitemap: "/sitemap-courses.xml", pattern: /<loc>[^<]*\/courses\/([a-z0-9-]+)<\/loc>/i, path: (s) => `/courses/${s}` },
];
