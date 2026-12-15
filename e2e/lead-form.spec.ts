import { expect, test, type Page } from "@playwright/test";

import { blockTrackers, gotoHydrated, mockApi } from "./helpers";

/**
 * The lead form on the paid-traffic landing pages. The backend is mocked at the
 * network layer: nothing here ever reaches the real leads endpoint or the
 * landing-page tracker, so this is safe to run against production.
 */
const LANDING = "/lp/mix/cphq";

// The page repeats the form (hero + closing section) and one copy may be hidden
// at a given width, so always work with the first VISIBLE instance.
const nameInput = (page: Page) => page.locator('input[placeholder="Dr. Sara Hassan"]:visible').first();
const emailInput = (page: Page) => page.locator('input[placeholder="you@email.com"]:visible').first();
const phoneInput = (page: Page) => page.locator('input[placeholder="10 1234 5678"]:visible').first();
const submitButton = (page: Page) => page.locator("button:visible", { hasText: /book my seat/i }).first();

async function fillValidLead(page: Page) {
  await nameInput(page).fill("Test Visitor");
  await emailInput(page).fill("test.visitor@example.test");
  await phoneInput(page).fill("1012345678");
  await expect(nameInput(page)).toHaveValue("Test Visitor");
  await expect(emailInput(page)).toHaveValue("test.visitor@example.test");
}

test("validation messages appear and nothing is sent when the form is empty", async ({ page }) => {
  await blockTrackers(page);
  const leads = await mockApi(page, "**/free-exam/leads", { status: 201, body: { _id: "test" } });
  await mockApi(page, "**/landing/pages/track", { status: 201, body: { success: true } });

  await gotoHydrated(page, LANDING);
  await submitButton(page).scrollIntoViewIfNeeded();
  await submitButton(page).click();

  await expect(page.getByText("Please enter your full name.").first()).toBeVisible();
  await expect(page.getByText("Enter a valid email address.").first()).toBeVisible();
  expect(leads).toHaveLength(0);
});

test("a valid submission posts the expected fields and shows the thank-you state", async ({ page }) => {
  await blockTrackers(page);
  const leads = await mockApi(page, "**/free-exam/leads", { status: 201, body: { _id: "test" } });
  await mockApi(page, "**/landing/pages/track", { status: 201, body: { success: true } });

  await gotoHydrated(page, LANDING);
  await fillValidLead(page);
  await submitButton(page).click();

  await expect(page.getByText(/Thanks, Test!/).first()).toBeVisible();
  expect(leads).toHaveLength(1);
  const body = leads[0] as Record<string, unknown>;
  expect(body).toMatchObject({
    name: "Test Visitor",
    email: "test.visitor@example.test",
    path: expect.stringContaining("/lp/mix/cphq"),
  });
  expect(String(body.whatsapp)).toContain("1012345678");
});

test("a server error is surfaced and the form stays usable", async ({ page }) => {
  await blockTrackers(page);
  await mockApi(page, "**/free-exam/leads", { status: 500, body: { message: "Server error" } });
  await mockApi(page, "**/landing/pages/track", { status: 201, body: { success: true } });

  await gotoHydrated(page, LANDING);
  await fillValidLead(page);
  await submitButton(page).click();

  await expect(page.getByText(/server error/i).first()).toBeVisible();
  await expect(submitButton(page)).toBeEnabled();
});
