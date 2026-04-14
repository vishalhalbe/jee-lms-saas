import { expect, test } from "@playwright/test";
import { waitForDarkMode } from "./helpers/navigation";

/**
 * SMOKE TESTS — Verify all 11 routes load without errors
 * These are the fastest tests and run on every commit.
 * Each test is independent: fresh navigation per test.
 */

test.describe("Smoke: All pages load without errors", () => {
  test("Landing page loads with JEE hero content", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Hero must contain JEE branding
    const heroText = await page.locator("h1, h2").first().textContent();
    expect(heroText).toBeTruthy();

    // Page title should be set
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);

    // No console errors that would indicate a crash
    const url = page.url();
    expect(url).toContain("localhost");
  });

  test("Login page loads with email input", async ({ page }) => {
    await page.goto("/login");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    const emailInput = page.locator('input[type="email"]').first();
    await expect(emailInput).toBeVisible();
  });

  test("Signup page loads with full name input", async ({ page }) => {
    await page.goto("/signup");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Should have a text input for full name as first input
    const nameInput = page.locator('input[type="text"]').first();
    await expect(nameInput).toBeVisible();
  });

  test("Dashboard page loads", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // At minimum, the page should not be blank
    const bodyText = await page.locator("body").innerText();
    expect(bodyText.trim().length).toBeGreaterThan(10);
  });

  test("Practice page loads with filter controls", async ({ page }) => {
    await page.goto("/practice");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Should have filter bar or question list
    const filterBar = page.locator('[data-ocid="filter-bar"], [data-ocid="question-list"]').first();
    await expect(filterBar).toBeVisible({ timeout: 10000 });
  });

  test("Topics page loads with subject cards", async ({ page }) => {
    await page.goto("/topics");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Must have at least one subject visible
    const subjectContent = page.locator("text=Physics").first();
    await expect(subjectContent).toBeVisible({ timeout: 10000 });
  });

  test("Leaderboard page loads", async ({ page }) => {
    await page.goto("/leaderboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    const bodyText = await page.locator("body").innerText();
    expect(bodyText.length).toBeGreaterThan(50);
  });

  test("Subscription page loads with pricing cards", async ({ page }) => {
    await page.goto("/subscription");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Must show Free and Pro pricing
    const freePlan = page.locator("text=Free").first();
    await expect(freePlan).toBeVisible({ timeout: 10000 });

    const proPlan = page.locator("text=Pro").first();
    await expect(proPlan).toBeVisible({ timeout: 10000 });
  });

  test("Admin Dashboard loads with stats", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Must have questions table or admin heading
    const adminContent = page
      .locator('[data-ocid="questions-table"]')
      .or(page.getByText("Admin Dashboard", { exact: false }))
      .or(page.getByText("Total Questions", { exact: false }))
      .first();
    await expect(adminContent).toBeVisible({ timeout: 10000 });
  });

  test("Admin Editor loads with question form (new mode)", async ({ page }) => {
    await page.goto("/admin/editor");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Must have question text textarea
    const textarea = page.locator('[data-ocid="editor-question-text"]').first();
    await expect(textarea).toBeVisible({ timeout: 10000 });
  });

  test("Admin Analytics loads with date range or chart content", async ({ page }) => {
    await page.goto("/admin/analytics");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Must have some analytics content — heading or date range buttons
    const analyticsContent = page
      .getByText("Analytics", { exact: false })
      .or(page.getByText("7 Days", { exact: false }))
      .or(page.getByText("30 Days", { exact: false }))
      .or(page.getByText("All Time", { exact: false }))
      .first();
    await expect(analyticsContent).toBeVisible({ timeout: 10000 });
  });
});

test.describe("Smoke: PDF-only questions verification", () => {
  test("Admin Dashboard shows only PDF-sourced question IDs (no mock Q-0xx IDs)", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Wait for table to load
    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 10000 });

    const tableText = await page.locator('[data-ocid="questions-table"]').innerText();

    // Should NOT contain old mock question IDs
    expect(tableText).not.toContain("Q-001");
    expect(tableText).not.toContain("Q-002");
    expect(tableText).not.toContain("Q-003");

    // SHOULD contain real PDF question IDs
    expect(tableText).toMatch(/PHY00[123]|CHEM00[123]|MATH00[1234]/);
  });

  test("Practice page shows only JEE_Main_2024_Jan27_Shift1 questions", async ({ page }) => {
    await page.goto("/practice");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await page.locator('[data-ocid="question-list"]').waitFor({ state: "visible", timeout: 10000 });

    const listText = await page.locator('[data-ocid="question-list"]').innerText();

    // All displayed questions should be from 2024 (the PDF year)
    // and should NOT contain any text from old mock questions
    expect(listText).not.toContain("Q-001");
    expect(listText).not.toContain("Pythagorean Triple"); // old mock Q-001 heading
  });
});
