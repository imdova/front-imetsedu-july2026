/**
 * Full-page screenshots of the key pages at three widths.
 *
 *   node e2e/visual/capture.mjs <label> [baseUrl] [--landing-only] [--no-landing] [--only=/blog,/]
 *
 * Output: e2e/.out/<label>/<viewport>/<page>.png  (git-ignored).
 *
 * Read-only: GET requests only. Trackers are blocked and the landing-page view
 * tracker is answered locally, so a capture never inflates real analytics.
 * Animations are disabled, the clock is frozen and the page is scrolled once so
 * lazy images load; remaining differences between two captures are real.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

import { DISCOVERED, KEY_PAGES, LANDING_PAGES, VIEWPORTS } from "./pages.mjs";

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flags = new Set(process.argv.slice(2).filter((a) => a.startsWith("--")));
const label = args[0];
const base = (args[1] ?? process.env.E2E_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
if (!label) {
  console.error("usage: node e2e/visual/capture.mjs <label> [baseUrl] [--landing-only] [--no-landing]");
  process.exit(1);
}

const FROZEN_TIME = new Date("2026-12-15T12:00:00Z");
const BLOCK = [
  "**/connect.facebook.net/**",
  "**/www.facebook.com/tr**",
  "**/www.googletagmanager.com/**",
  "**/www.google-analytics.com/**",
  "**/*.clarity.ms/**",
  "**/www.clarity.ms/**",
  "**/www.youtube.com/**",
  "**/i.ytimg.com/**",
  "**/player.vimeo.com/**",
  "**/*.vdocipher.com/**",
];

const slug = (p) => (p === "/" ? "home" : p.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "_"));

async function discover() {
  const out = [];
  for (const d of DISCOVERED) {
    try {
      const xml = await (await fetch(base + d.sitemap)).text();
      const m = xml.match(d.pattern);
      if (m) out.push(d.path(m[1]));
    } catch {
      console.warn("could not discover", d.name);
    }
  }
  return out;
}

// --only=/blog,/ re-captures just those paths (e.g. to re-check one page after a cold image cache).
const onlyFlag = [...flags].find((f) => f.startsWith("--only="));
const only = onlyFlag ? onlyFlag.slice("--only=".length).split(",") : null;

const allPages = [
  ...(flags.has("--landing-only") ? [] : KEY_PAGES),
  ...(flags.has("--no-landing") ? [] : LANDING_PAGES),
  ...(flags.has("--landing-only") ? [] : await discover()),
];
// --pages=/a,/b captures exactly those paths, including ones pages.mjs does not list.
const pagesFlag = [...flags].find((f) => f.startsWith("--pages="));
const listed = only ? allPages.filter((p) => only.includes(p)) : allPages;
const pages = pagesFlag ? pagesFlag.slice("--pages=".length).split(",") : listed;

const browser = await chromium.launch({ channel: "chrome" });
let done = 0;
const failures = [];

for (const vp of VIEWPORTS) {
  const dir = path.join("e2e", ".out", label, vp.name);
  fs.mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: "reduce",
    locale: "en-US",
    timezoneId: "UTC",
  });
  await context.clock.install({ time: FROZEN_TIME });
  // Screenshots only read. Fail closed: abort any non-GET request (registered first = lowest priority).
  await context.route("**/*", (r) =>
    ["GET", "HEAD", "OPTIONS"].includes(r.request().method()) ? r.fallback() : r.abort("blockedbyclient"),
  );
  for (const pattern of BLOCK) await context.route(pattern, (r) => r.abort());
  await context.route("**/landing/pages/track", (r) =>
    r.fulfill({ status: 201, headers: { "access-control-allow-origin": "*", "content-type": "application/json" }, body: '{"success":true}' }),
  );

  for (const p of pages) {
    const page = await context.newPage();
    try {
      const res = await page.goto(base + p, { waitUntil: "load", timeout: 60_000 });
      if (!res || res.status() >= 400) throw new Error(`HTTP ${res?.status()}`);
      // `scroll-behavior:auto` matters: with smooth scrolling the return to the top is still
      // animating when the screenshot fires, which leaves sticky/fixed bars at a random height.
      await page.addStyleTag({
        content:
          "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}" +
          "html,body{scroll-behavior:auto!important}",
      });
      // Scroll through the page so lazy-loaded images are fetched, then wait until every RENDERED image
      // has real pixels. Up to three passes: "complete" alone is not enough, because an image the
      // optimizer failed on is complete with width 0 and the site then swaps in the original file (a NEW,
      // lazy element) several seconds later — which only loads if it is scrolled into view again.
      for (let pass = 0; pass < 3; pass++) {
        await page.evaluate(async () => {
          const step = Math.max(400, window.innerHeight / 2);
          for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
        });
        await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
        const settled = await page
          .waitForFunction(
            () =>
              Array.from(document.images)
                .filter((img) => img.getClientRects().length > 0 && (img.currentSrc || img.src))
                .every((img) => img.complete && img.naturalWidth > 0),
            undefined,
            { timeout: 20_000, polling: 500 },
          )
          .then(() => true)
          .catch(() => false);
        if (settled) break;
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForFunction(() => window.scrollY === 0, undefined, { timeout: 5_000 });
      await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(dir, `${slug(p)}.png`), fullPage: true });
      done++;
    } catch (e) {
      failures.push(`${vp.name} ${p}: ${e.message}`);
    } finally {
      await page.close();
    }
  }
  await context.close();
}
await browser.close();

console.log(`captured ${done} screenshots into e2e/.out/${label}`);
if (failures.length) {
  console.log(`${failures.length} failures:`);
  for (const f of failures) console.log("  ", f);
  process.exitCode = 1;
}
