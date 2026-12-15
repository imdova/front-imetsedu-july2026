import { expect, test } from "@playwright/test";

import { blockTrackers, firstCourseSlug, watchErrors } from "./helpers";

/**
 * Every public page must answer 200, carry one <h1>, a title, a canonical link,
 * and render without uncaught errors. Read-only: safe against production.
 */
const STATIC_PATHS = [
  "/",
  "/courses",
  "/about",
  "/contact",
  "/blog",
  "/instructors",
  "/graduates",
  "/free-courses",
  "/recorded-courses",
  "/reviews",
  "/success-stories",
  "/verify-certificate",
  "/help",
  "/policy/privacy",
  "/policy/terms",
  "/ar",
  "/ar/courses",
];

for (const path of STATIC_PATHS) {
  test(`public page ${path} renders`, async ({ page }) => {
    await blockTrackers(page);
    const errors = watchErrors(page);

    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `${path} status`).toBe(200);

    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator("h1")).toHaveCount(1);
    // A page that opts out of indexing (e.g. /verify-certificate) has no use for a canonical.
    const robots = await page.evaluate(
      () => document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
    );
    if (!/noindex/i.test(robots)) {
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    }
    expect(errors, errors.join("\n")).toEqual([]);
  });
}

test("a course detail page renders with its structured data", async ({ page, baseURL }) => {
  await blockTrackers(page);
  const errors = watchErrors(page);
  const slug = await firstCourseSlug(baseURL!);

  const response = await page.goto(`/courses/${slug}`, { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();
  expect(errors, errors.join("\n")).toEqual([]);
});

test("the catalog lists courses that link to detail pages", async ({ page }) => {
  await blockTrackers(page);
  await page.goto("/courses", { waitUntil: "domcontentloaded" });
  // Inside <main>: the header's mega menu also links to courses but is hidden on small screens.
  const links = page.locator('main a[href^="/courses/"]');
  await expect(links.first()).toBeVisible();
});

test("no horizontal overflow on the home page", async ({ page }) => {
  await blockTrackers(page);
  await page.goto("/", { waitUntil: "load" });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("language switch: English is LTR, Arabic is RTL", async ({ page }) => {
  await blockTrackers(page);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await page.goto("/ar", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
});
