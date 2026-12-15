import { expect, test } from "@playwright/test";

import { blockTrackers, gotoHydrated, mockApi } from "./helpers";

/**
 * Route gating lives in src/proxy.ts. These tests only look at the redirect the
 * proxy returns, so no page is rendered and no backend call is made. The session
 * cookies carry a made-up, unsigned token — the proxy reads only its `exp`.
 */

function fakeToken(expiresInSeconds: number): string {
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds;
  return `${b64({ alg: "none", typ: "JWT" })}.${b64({ exp })}.test`;
}

const session = (role: string, ttl = 3600) =>
  `imets_role=${role}; imets_token=${fakeToken(ttl)}`;

async function redirectOf(
  request: import("@playwright/test").APIRequestContext,
  path: string,
  cookie?: string,
) {
  const res = await request.get(path, { maxRedirects: 0, headers: cookie ? { cookie } : {} });
  return { status: res.status(), location: res.headers()["location"] ?? "" };
}

test("signed-out visitors are sent to login with a ?next= return path", async ({ request }) => {
  for (const area of ["/admin/dashboard", "/staff/leads", "/instructor/dashboard", "/student/courses"]) {
    const { status, location } = await redirectOf(request, area);
    expect(status, area).toBeGreaterThanOrEqual(300);
    expect(location, area).toContain("/login");
    expect(location, area).toContain(`next=${encodeURIComponent(area)}`);
  }
});

test("an expired token is treated as signed out", async ({ request }) => {
  const { location } = await redirectOf(request, "/admin/dashboard", session("admin", -60));
  expect(location).toContain("/login");
});

test("a student cannot enter /admin and lands on their own home", async ({ request }) => {
  const { status, location } = await redirectOf(request, "/admin/dashboard", session("student"));
  expect(status).toBeGreaterThanOrEqual(300);
  expect(location).toContain("/student/courses");
});

test("an admin cannot enter /student and lands on the admin home", async ({ request }) => {
  const { location } = await redirectOf(request, "/student/courses", session("admin"));
  expect(location).toContain("/admin/dashboard");
});

test("an instructor cannot enter /admin", async ({ request }) => {
  const { location } = await redirectOf(request, "/admin/dashboard", session("instructor"));
  expect(location).toContain("/instructor/dashboard");
});

test("the Arabic prefix is preserved in the login redirect", async ({ request }) => {
  const { location } = await redirectOf(request, "/ar/admin/dashboard");
  expect(location).toContain("/ar/login");
});

test("emailed auth links are rewritten to the real routes, keeping the token", async ({ request }) => {
  const { location } = await redirectOf(request, "/auth/reset-password?token=abc123");
  expect(location).toContain("/reset-password");
  expect(location).toContain("token=abc123");
});

test("the login form shows the server's error and does not navigate on a failed sign-in", async ({ page }) => {
  await blockTrackers(page);
  await mockApi(page, "**/auth/login", { status: 401, body: { message: "Invalid credentials" } });

  await gotoHydrated(page, "/login");
  await page.locator("#email").fill("nobody@example.test");
  await expect(page.locator("#email")).toHaveValue("nobody@example.test");
  await page.locator("#password").fill("not-a-real-password");
  await page.locator('button[type="submit"]').click();

  await expect(page.getByText(/invalid credentials/i)).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
});
