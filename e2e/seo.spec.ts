import { expect, test } from "@playwright/test";

/** Crawler-facing contracts: sitemap, robots, redirects, indexability. Read-only. */

test("robots.txt points at the sitemap and hides private areas", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toMatch(/Sitemap:\s*https?:\/\/[^\s]+\/sitemap\.xml/i);
  for (const path of ["/admin", "/student", "/login", "/api/"]) {
    expect(body, `robots should disallow ${path}`).toContain(`Disallow: ${path}`);
  }
});

test("sitemap index and child sitemaps respond with XML", async ({ request }) => {
  for (const path of ["/sitemap.xml", "/sitemap-pages.xml", "/sitemap-courses.xml", "/sitemap-blog.xml"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toMatch(/xml/);
    expect(await res.text(), path).toContain("<loc>");
  }
});

test("legacy legal URLs 301 to /policy/*", async ({ request }) => {
  for (const [from, to] of [
    ["/privacy", "/policy/privacy"],
    ["/terms", "/policy/terms"],
    ["/ar/privacy", "/ar/policy/privacy"],
    ["/ar/terms", "/ar/policy/terms"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(res.headers()["location"], from).toContain(to);
  }
});

test("security headers are present on public pages", async ({ request }) => {
  const res = await request.get("/");
  const headers = res.headers();
  expect(headers["strict-transport-security"]).toBeTruthy();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBeTruthy();
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("private areas are not indexable pages: they redirect to login", async ({ request }) => {
  for (const path of ["/admin/dashboard", "/student/dashboard"]) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect([301, 302, 303, 307, 308], path).toContain(res.status());
    expect(res.headers()["location"], path).toContain("/login");
  }
});

test("an unknown URL returns a real 404", async ({ request }) => {
  const res = await request.get("/this-page-does-not-exist-e2e");
  expect(res.status()).toBe(404);
});
