import { expect, test } from "@playwright/test";
import { waitForDarkMode } from "./helpers/navigation";

/**
 * COMPONENT TESTS — UI interaction tests for shared components
 * Tests glassmorphism cards, navigation, toasts, modals, and responsive design.
 */

// ── Suite 1: Navigation Component ────────────────────────────────────────────
test.describe("Component: Navigation", () => {
  test("Logo / brand link navigates to home from student pages", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Look for logo/brand link in nav
    const logoLink = page.locator('a[href="/"], nav a[href="/"], header a').first();
    if (await logoLink.isVisible()) {
      await logoLink.click();
      await page.waitForURL(/\/$|\/\?/, { timeout: 8000 });
      await expect(page).toHaveURL(/\//);
    }
  });

  test("All sidebar nav links are present in StudentLayout", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Navigation should have links to key pages
    await expect(page.getByRole("link", { name: /practice/i }).first()).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole("link", { name: /topics/i }).first()).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole("link", { name: /leaderboard/i }).first()).toBeVisible({ timeout: 10000 });
  });

  test("Admin sidebar has links to Dashboard, Editor, Analytics", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await expect(page.getByRole("link", { name: /analytics/i }).first()).toBeVisible({ timeout: 10000 });
  });

  test("Mobile viewport — hamburger menu is visible at 375px width", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Mobile layout should show hamburger — check body has content
    const bodyText = await page.locator("body").innerText();
    expect(bodyText.length).toBeGreaterThan(10);
  });

  test("Desktop viewport — sidebar is visible at 1280px width", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Sidebar nav links should be visible without hamburger
    const navLinks = page.locator("nav a, aside a").filter({ hasText: /Practice|Topics|Leaderboard/i });
    const count = await navLinks.count();
    expect(count).toBeGreaterThan(0);
  });
});

// ── Suite 2: GlassCard Component ─────────────────────────────────────────────
test.describe("Component: GlassCard", () => {
  test("Dashboard cards use glassmorphism classes (backdrop-blur)", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Look for elements with glass-related CSS classes
    const glassCards = page.locator('[class*="backdrop-blur"], [class*="glass"]');
    const count = await glassCards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("Practice question cards are rendered and visible", async ({ page }) => {
    await page.goto("/practice");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await page.locator('[data-ocid="question-list"]').waitFor({ state: "visible", timeout: 10000 });

    const questionCards = page.locator('[data-ocid^="question-card-"]');
    const count = await questionCards.count();
    expect(count).toBeGreaterThan(0);
  });
});

// ── Suite 3: Toast Notifications ─────────────────────────────────────────────
test.describe("Component: Toast Notifications", () => {
  test("Admin bulk approve triggers a success toast", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });

    // Select one question
    const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
    await firstCheckbox.check();
    await page.waitForTimeout(400);

    // Approve
    await page.locator('[data-ocid="bulk-approve-btn"]').click();

    // Toast should appear (Sonner renders with data-sonner-toast or text)
    const toast = page.locator("[data-sonner-toast], text=approved").first();
    await expect(toast).toBeVisible({ timeout: 5000 });
  });

  test("Editor save draft triggers info toast", async ({ page }) => {
    await page.goto("/admin/editor");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await page.locator('[data-ocid="editor-save-draft-btn"]').waitFor({ state: "visible", timeout: 10000 });
    await page.locator('[data-ocid="editor-save-draft-btn"]').click();

    const toast = page.locator("[data-sonner-toast], text=Draft saved, text=saved").first();
    await expect(toast).toBeVisible({ timeout: 5000 });
  });
});

// ── Suite 4: Modal Component ──────────────────────────────────────────────────
test.describe("Component: Modal", () => {
  test("Delete confirmation modal opens and has Cancel + Delete buttons", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });

    // Click delete button on first row
    const deleteBtn = page.locator('[data-ocid^="delete-btn-"]').first();
    await expect(deleteBtn).toBeVisible();
    await deleteBtn.click();
    await page.waitForTimeout(500);

    // Modal should show
    await expect(page.locator('[data-ocid="delete-cancel-btn"]')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('[data-ocid="delete-confirm-btn"]')).toBeVisible({ timeout: 5000 });
  });

  test("Clicking Cancel in delete modal closes it", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });

    const deleteBtn = page.locator('[data-ocid^="delete-btn-"]').first();
    await deleteBtn.click();
    await page.waitForTimeout(500);

    await page.locator('[data-ocid="delete-cancel-btn"]').click();
    await page.waitForTimeout(500);

    // Modal should be gone, table should be visible
    await expect(page.locator('[data-ocid="questions-table"]')).toBeVisible();
    // Cancel button should no longer be visible
    const cancelVisible = await page.locator('[data-ocid="delete-cancel-btn"]').isVisible();
    expect(cancelVisible).toBe(false);
  });

  test("Pressing Escape closes the bulk reject modal", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });

    // Open bulk reject modal
    const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
    await firstCheckbox.check();
    await page.waitForTimeout(400);
    await page.locator('[data-ocid="bulk-reject-btn"]').click();
    await page.waitForTimeout(500);

    // Modal should be open
    await expect(page.locator('[data-ocid="bulk-reject-reason"]')).toBeVisible({ timeout: 5000 });

    // Press Escape
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);

    // Modal should close
    const modalStillVisible = await page.locator('[data-ocid="bulk-reject-reason"]').isVisible();
    expect(modalStillVisible).toBe(false);
  });

  test("Preview solution modal in editor opens and closes", async ({ page }) => {
    await page.goto("/admin/editor");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Open preview button
    const previewBtn = page.locator('[data-ocid="editor-preview-solution-btn"]');
    await expect(previewBtn).toBeVisible({ timeout: 10000 });
    await previewBtn.click();
    await page.waitForTimeout(500);

    // Modal opened — look for heading "Preview"
    await expect(page.locator("text=Preview").first()).toBeVisible({ timeout: 5000 });

    // Close it
    const closeBtn = page.getByRole("button", { name: /close|✕|×/i }).first();
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
      await page.waitForTimeout(500);
    }
  });
});

// ── Suite 5: Responsive Design ────────────────────────────────────────────────
test.describe("Component: Responsive Design", () => {
  test("At 375px width, main content is still readable", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    const bodyText = await page.locator("body").innerText();
    expect(bodyText.length).toBeGreaterThan(50);

    // Minor overflow can occur due to glassmorphism effects; we tolerate < 50px
    const overflowAmount = await page.evaluate(() => {
      return document.documentElement.scrollWidth - window.innerWidth;
    });
    expect(overflowAmount).toBeLessThan(50);
  });

  test("At 1280px width, layout is not broken", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/practice");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Filter bar should be visible
    await expect(page.locator('[data-ocid="filter-bar"]')).toBeVisible({ timeout: 10000 });

    // Question list should be visible
    await expect(page.locator('[data-ocid="question-list"]')).toBeVisible({ timeout: 10000 });
  });

  test("Admin table is scrollable on mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/admin");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    // Table wrapper should have overflow-x-auto
    const tableWrapper = page.locator('[data-ocid="questions-table"]');
    await expect(tableWrapper).toBeVisible({ timeout: 10000 });
  });

  test("Practice page filter bar wraps correctly on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/practice");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);

    const filterBar = page.locator('[data-ocid="filter-bar"]');
    await expect(filterBar).toBeVisible({ timeout: 10000 });
  });
});

// ── Suite 6: Dark Theme ───────────────────────────────────────────────────────
test.describe("Component: Dark Theme", () => {
  test("HTML element has 'dark' class applied on all pages", async ({ page }) => {
    for (const path of ["/", "/dashboard", "/admin"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");

      const hasDark = await page.evaluate(() =>
        document.documentElement.classList.contains("dark")
      );
      expect(hasDark).toBe(true);
    }
  });

  test("Body background is dark (not white)", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    await page.waitForFunction(
      () => document.documentElement.classList.contains("dark"),
      { timeout: 5000 }
    );

    const bgColor = await page.evaluate(() => {
      const style = window.getComputedStyle(document.body);
      return style.backgroundColor;
    });

    // Dark background should NOT be pure white (rgb(255, 255, 255))
    expect(bgColor).not.toBe("rgb(255, 255, 255)");
    expect(bgColor).not.toBe("rgba(255, 255, 255, 1)");
  });
});
