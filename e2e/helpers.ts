import type { Page, Route } from "@playwright/test";

/** Third-party trackers: never load them in a test, so a run cannot inflate real analytics. */
const TRACKER_PATTERNS = [
  "**/connect.facebook.net/**",
  "**/www.facebook.com/tr**",
  "**/www.googletagmanager.com/**",
  "**/www.google-analytics.com/**",
  "**/*.clarity.ms/**",
  "**/www.clarity.ms/**",
  "**/*.analytics.google.com/**",
];

export async function blockTrackers(page: Page) {
  for (const pattern of TRACKER_PATTERNS) {
    await page.route(pattern, (route) => route.abort());
  }
}

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "GET,POST,PATCH,DELETE,OPTIONS",
};

/**
 * Answers a backend endpoint locally. The browser's CORS preflight is answered
 * too, otherwise a cross-origin POST never reaches the handler. Returns the
 * list of request bodies the page sent, so a test can assert on the payload.
 */
export async function mockApi(
  page: Page,
  urlGlob: string,
  respond: { status: number; body: unknown },
): Promise<unknown[]> {
  const received: unknown[] = [];
  await page.route(urlGlob, async (route: Route) => {
    const request = route.request();
    if (request.method() === "OPTIONS") {
      return route.fulfill({ status: 204, headers: CORS });
    }
    const raw = request.postData();
    try {
      received.push(raw ? JSON.parse(raw) : null);
    } catch {
      received.push(raw);
    }
    return route.fulfill({
      status: respond.status,
      headers: { ...CORS, "content-type": "application/json" },
      body: JSON.stringify(respond.body),
    });
  });
  return received;
}

/**
 * Opens a page and waits until React has hydrated it. Typing into a form before
 * hydration can be wiped when React takes over, which makes form tests flaky.
 */
export async function gotoHydrated(page: Page, path: string) {
  await page.goto(path, { waitUntil: "load" });
  await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
}

/** Collects uncaught page errors and console errors that are not network noise. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    // Blocked trackers and aborted third-party loads are expected in tests.
    if (/ERR_FAILED|ERR_BLOCKED|net::|Failed to load resource/i.test(text)) return;
    errors.push(`console: ${text}`);
  });
  return errors;
}

/** First course slug listed in the public course sitemap — avoids hard-coding a slug that may be renamed. */
export async function firstCourseSlug(baseURL: string): Promise<string> {
  const res = await fetch(new URL("/sitemap-courses.xml", baseURL));
  const xml = await res.text();
  const match = xml.match(/<loc>[^<]*\/courses\/([a-z0-9-]+)<\/loc>/i);
  if (!match) throw new Error("No /courses/<slug> entry found in sitemap-courses.xml");
  return match[1];
}
