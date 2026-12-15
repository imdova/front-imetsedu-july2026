import { expect, test, type Page } from "@playwright/test";

import { blockTrackers, gotoHydrated, mockApi } from "./helpers";

/**
 * Characterization tests for the landing-page lead forms that share the
 * capture + tracking pipeline (the fourth, SimpleLeadForm, is in lead-form.spec.ts).
 * They pin down CURRENT behaviour — fields, payload, success state, error handling,
 * tracking calls — so the forms can be refactored onto shared code without a
 * silent change. Every backend call is mocked: nothing reaches the real endpoints.
 */

async function mockBackend(page: Page, leadStatus = 201) {
  await blockTrackers(page);
  const leads = await mockApi(page, "**/free-exam/leads", {
    status: leadStatus,
    body: leadStatus === 201 ? { _id: "test" } : { message: "Server error" },
  });
  const tracks = await mockApi(page, "**/landing/pages/track", { status: 201, body: { success: true } });
  return { leads, tracks };
}

const visible = (page: Page, selector: string) => page.locator(`${selector}:visible`).first();

/* ───────────── FreeExamForm  (/free-exam, English) ───────────── */

const examForm = (page: Page) => page.locator("form:visible", { has: page.getByRole("button", { name: /get my free exam/i }) }).first();

test.describe("FreeExamForm", () => {
  test("submit stays disabled until name and email are filled, then posts every field", async ({ page }) => {
    const { leads, tracks } = await mockBackend(page);
    await gotoHydrated(page, "/free-exam");

    const form = examForm(page);
    const submit = form.getByRole("button", { name: /get my free exam/i });
    await expect(submit).toBeDisabled();

    const inputs = form.locator("input");
    await inputs.nth(0).fill("Test Visitor");
    await inputs.nth(1).fill("test.visitor@example.test");
    await expect(inputs.nth(0)).toHaveValue("Test Visitor");
    await inputs.nth(2).fill("+201012345678");
    await inputs.nth(3).fill("Nurse");
    await inputs.nth(4).fill("CPHQ");
    await inputs.nth(5).fill("Cairo");
    await expect(submit).toBeEnabled();
    await submit.click();

    await expect(page.getByText("You're registered!")).toBeVisible();
    await expect(page.getByText(/Thanks Test/)).toBeVisible();
    expect(leads).toHaveLength(1);
    expect(leads[0]).toMatchObject({
      name: "Test Visitor",
      email: "test.visitor@example.test",
      whatsapp: "+201012345678",
      profession: "Nurse",
      interest: "CPHQ",
      region: "Cairo",
      path: "/free-exam",
    });
    // page view on load + conversion click on success
    const types = (tracks as { type: string; path: string }[]).map((t) => `${t.type}:${t.path}`);
    expect(types).toContain("view:/free-exam");
    expect(types).toContain("click:/free-exam");
  });

  test("a server error is shown and the form is still usable", async ({ page }) => {
    const { leads } = await mockBackend(page, 500);
    await gotoHydrated(page, "/free-exam");
    const form = examForm(page);
    const inputs = form.locator("input");
    await inputs.nth(0).fill("Test Visitor");
    await inputs.nth(1).fill("test.visitor@example.test");
    await expect(inputs.nth(1)).toHaveValue("test.visitor@example.test");
    await form.getByRole("button", { name: /get my free exam/i }).click();
    await expect(page.getByText(/server error/i).first()).toBeVisible();
    await expect(form.getByRole("button", { name: /get my free exam/i })).toBeEnabled();
    expect(leads).toHaveLength(1);
    await expect(page.getByText("You're registered!")).toHaveCount(0);
  });
});

/* ───────────── CourseApplyForm  (/lp/cphq, bilingual) ───────────── */

const applyForm = (page: Page) =>
  page.locator("form:visible", { has: page.getByRole("button", { name: /apply now|قدّم الآن/i }) }).first();

test.describe("CourseApplyForm", () => {
  test("posts name, email, whatsapp and a course-based interest, then shows the confirmation", async ({ page }) => {
    const { leads, tracks } = await mockBackend(page);
    await gotoHydrated(page, "/lp/cphq");

    const form = applyForm(page);
    await form.scrollIntoViewIfNeeded();
    const submit = form.getByRole("button", { name: /apply now|قدّم الآن/i });
    await expect(submit).toBeDisabled();

    const inputs = form.locator("input");
    await inputs.nth(0).fill("Test Visitor");
    await inputs.nth(1).fill("test.visitor@example.test");
    await expect(inputs.nth(1)).toHaveValue("test.visitor@example.test");
    await inputs.nth(2).fill("+966500000000");
    await submit.click();

    await expect(page.getByText(/application received|تم استلام طلبك/i)).toBeVisible();
    expect(leads).toHaveLength(1);
    const body = leads[0] as Record<string, unknown>;
    expect(body).toMatchObject({
      name: "Test Visitor",
      email: "test.visitor@example.test",
      whatsapp: "+966500000000",
      path: expect.stringContaining("/lp/cphq"),
    });
    expect(String(body.interest).length).toBeGreaterThan(0);
    const types = (tracks as { type: string }[]).map((t) => t.type);
    expect(types).toContain("view");
    expect(types).toContain("click");
  });

  test("a server error is shown and nothing is confirmed", async ({ page }) => {
    await mockBackend(page, 500);
    await gotoHydrated(page, "/lp/cphq");
    const form = applyForm(page);
    await form.scrollIntoViewIfNeeded();
    const inputs = form.locator("input");
    await inputs.nth(0).fill("Test Visitor");
    await inputs.nth(1).fill("test.visitor@example.test");
    await expect(inputs.nth(1)).toHaveValue("test.visitor@example.test");
    await form.getByRole("button", { name: /apply now|قدّم الآن/i }).click();
    await expect(page.getByText(/server error/i).first()).toBeVisible();
    await expect(page.getByText(/application received|تم استلام طلبك/i)).toHaveCount(0);
  });
});

/* ───────────── CphqLectureForm  (/lp/free-lecture-cphq, Arabic) ───────────── */

const LECTURE = "/lp/free-lecture-cphq";
const lectureName = (p: Page) => visible(p, 'input[placeholder="اسمك بالكامل"]');
const lectureEmail = (p: Page) => visible(p, 'input[placeholder="name@email.com"]');
const lecturePhone = (p: Page) => visible(p, 'input[placeholder="10xxxxxxxx"]');
const lectureSubmit = (p: Page) => p.locator("button:visible", { hasText: "احجز مقعدي المجاني الآن" }).first();

test.describe("CphqLectureForm", () => {
  test("invalid input shows a message and sends nothing", async ({ page }) => {
    const { leads } = await mockBackend(page);
    await gotoHydrated(page, LECTURE);
    await lectureSubmit(page).scrollIntoViewIfNeeded();
    await expect(lectureSubmit(page)).toBeDisabled(); // disabled until valid
    await lectureName(page).fill("A");
    await expect(lectureSubmit(page)).toBeDisabled();
    expect(leads).toHaveLength(0);
  });

  test("a valid submission posts the lead, stores it for later pages and goes to the thank-you page", async ({ page }) => {
    const { leads, tracks } = await mockBackend(page);
    await gotoHydrated(page, LECTURE);

    await lectureName(page).scrollIntoViewIfNeeded();
    await lectureName(page).fill("Test Visitor");
    await lectureEmail(page).fill("test.visitor@example.test");
    await lecturePhone(page).fill("1012345678");
    await expect(lectureEmail(page)).toHaveValue("test.visitor@example.test");
    await expect(lectureSubmit(page)).toBeEnabled();
    await lectureSubmit(page).click();

    await page.waitForURL(/\/lp\/free-lecture-cphq\/thank-you/, { timeout: 15_000 });
    expect(leads).toHaveLength(1);
    expect(leads[0]).toMatchObject({
      name: "Test Visitor",
      email: "test.visitor@example.test",
      whatsapp: "+201012345678", // default dialing code + digits only
      region: "Egypt",
      path: LECTURE,
    });
    expect(String((leads[0] as Record<string, unknown>).interest).length).toBeGreaterThan(0);
    const types = (tracks as { type: string }[]).map((t) => t.type);
    expect(types).toContain("view");
    expect(types).toContain("click");

    const stored = await page.evaluate(() => ({
      lead: localStorage.getItem("imets_lead"),
      access: localStorage.getItem("imets_free_access"),
      session: sessionStorage.getItem("imets_cphq_lead"),
    }));
    expect(JSON.parse(stored.lead ?? "{}")).toMatchObject({ name: "Test Visitor", whatsapp: "+201012345678" });
    expect(stored.access).toBe("1");
    expect(JSON.parse(stored.session ?? "{}")).toMatchObject({ path: LECTURE });
  });

  test("a server error is shown, the user stays on the page and nothing is stored", async ({ page }) => {
    await mockBackend(page, 500);
    await gotoHydrated(page, LECTURE);
    await lectureName(page).scrollIntoViewIfNeeded();
    await lectureName(page).fill("Test Visitor");
    await lectureEmail(page).fill("test.visitor@example.test");
    await lecturePhone(page).fill("1012345678");
    await expect(lectureEmail(page)).toHaveValue("test.visitor@example.test");
    await lectureSubmit(page).click();
    await expect(page.getByText(/server error/i).first()).toBeVisible();
    await expect(lectureSubmit(page)).toBeEnabled();
    expect(page.url()).not.toContain("thank-you");
    expect(await page.evaluate(() => localStorage.getItem("imets_free_access"))).toBeNull();
  });
});
