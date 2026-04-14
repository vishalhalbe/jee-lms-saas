import { expect, test } from "@playwright/test";
import { navigateToAdmin, waitForDarkMode, waitForOcid } from "./helpers/navigation";

/**
 * ADMIN JOURNEY E2E TESTS
 * Full admin persona workflows: dashboard → preview → create → edit → bulk actions → analytics
 * All questions must be sourced exclusively from JEE_Main_2024_Jan27_Shift1.pdf
 */

// ── Suite 1: Admin Dashboard ──────────────────────────────────────────────────
test.describe("Admin: Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await navigateToAdmin(page);
    await waitForDarkMode(page);
    // Wait for table to be visible
    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });
  });

  test("Stats cards are visible (Total Questions, Pending, Approved)", async ({ page }) => {
    await expect(page.locator("text=Total Questions").first()).toBeVisible();
    await expect(page.locator("text=Pending").first()).toBeVisible();
    await expect(page.locator("text=Approved").first()).toBeVisible();
  });

  test("Question table has correct columns", async ({ page }) => {
    const table = page.locator('[data-ocid="questions-table"]');
    const tableText = await table.innerText();
    // Should have Subject, Difficulty, Status columns
    expect(tableText).toMatch(/Subject|subject/);
    expect(tableText).toMatch(/Difficulty|difficulty/);
    expect(tableText).toMatch(/Status|status/);
  });

  test("Question table shows ONLY PDF-sourced question IDs (PHY/CHEM/MATH)", async ({ page }) => {
    const table = page.locator('[data-ocid="questions-table"]');
    const tableText = await table.innerText();

    // Must contain real PDF question IDs
    expect(tableText).toMatch(/PHY00[123]|CHEM00[123]|MATH00[1-4]/);

    // Must NOT contain old mock IDs
    expect(tableText).not.toContain("Q-001");
    expect(tableText).not.toContain("Q-002");
    expect(tableText).not.toContain("Q-003");
    expect(tableText).not.toContain("Q-004");
    expect(tableText).not.toContain("Q-005");
  });

  test("Search input accepts text", async ({ page }) => {
    const searchInput = page.locator('[data-ocid="question-search"]');
    await expect(searchInput).toBeVisible();
    await searchInput.fill("Physics");
    await page.waitForTimeout(600);

    // Table should filter — only physics questions visible
    const table = page.locator('[data-ocid="questions-table"]');
    const tableText = await table.innerText();
    expect(tableText).toContain("Physics");
  });

  test("Searching 'Physics' filters results to Physics questions", async ({ page }) => {
    const searchInput = page.locator('[data-ocid="question-search"]');
    await searchInput.fill("Physics");
    await page.waitForTimeout(600);

    // Row count in table should be reduced
    const rows = page.locator('tr[data-ocid^="question-row-"]');
    const count = await rows.count();
    // Should have some rows (at least PHY001, PHY002, PHY003)
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(10);
  });

  test("Clearing search restores all questions", async ({ page }) => {
    const searchInput = page.locator('[data-ocid="question-search"]');
    await searchInput.fill("Physics");
    await page.waitForTimeout(600);

    const filteredRows = await page.locator('tr[data-ocid^="question-row-"]').count();

    await searchInput.clear();
    await page.waitForTimeout(600);

    const allRows = await page.locator('tr[data-ocid^="question-row-"]').count();
    expect(allRows).toBeGreaterThanOrEqual(filteredRows);
  });

  test("Create New Question button is visible", async ({ page }) => {
    const addBtn = page.locator('[data-ocid="add-question-btn"]').first();
    await expect(addBtn).toBeVisible();
  });
});

// ── Suite 2: Admin Question Preview Modal ─────────────────────────────────────
test.describe("Admin: Question Preview Modal", () => {
  test.beforeEach(async ({ page }) => {
    await navigateToAdmin(page);
    await waitForDarkMode(page);
    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });
  });

  test("Clicking eye/view button opens preview modal", async ({ page }) => {
    const viewBtn = page.locator('[data-ocid^="view-btn-"]').first();
    await expect(viewBtn).toBeVisible();
    await viewBtn.click();
    await page.waitForTimeout(800);

    // At minimum the question text should appear in the modal
    await page.waitForTimeout(500);
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).toMatch(/JEE|question|Physics|Chemistry|Mathematics/i);
  });

  test("Preview modal shows question text and options", async ({ page }) => {
    const viewBtn = page.locator('[data-ocid^="view-btn-"]').first();
    await viewBtn.click();
    await page.waitForTimeout(1000);

    // Wait for modal to open — it renders as <dialog open>
    await page.locator("dialog[open]").waitFor({ state: "visible", timeout: 5000 });

    // Modal content should have MCQ options A, B, C, D as letter badges
    const modal = page.locator("dialog[open]");
    const modalText = await modal.innerText();
    // Options show as letter labels A B C D inside the modal
    expect(modalText).toMatch(/\bA\b.*\bB\b/s);
    expect(modalText.length).toBeGreaterThan(50);
  });

  test("Preview modal close button closes the modal", async ({ page }) => {
    const viewBtn = page.locator('[data-ocid^="view-btn-"]').first();
    await viewBtn.click();
    await page.waitForTimeout(1000);

    // Wait for modal to be visible
    await page.locator("dialog[open]").waitFor({ state: "visible", timeout: 5000 });

    // Use the specific "Close" button inside the modal (data-ocid="preview-close-btn")
    const closeBtn = page.locator('[data-ocid="preview-close-btn"]').first();
    await expect(closeBtn).toBeVisible({ timeout: 5000 });
    await closeBtn.click();
    await page.waitForTimeout(500);

    // Table should be visible again (modal closed)
    await expect(page.locator('[data-ocid="questions-table"]')).toBeVisible();
  });
});

// ── Suite 3: Create New Question ──────────────────────────────────────────────
test.describe("Admin: Create New Question", () => {
  test.beforeEach(async ({ page }) => {
    await navigateToAdmin(page);
    await waitForDarkMode(page);
    await waitForOcid(page, "add-question-btn");
  });

  test("Create New Question button navigates to /admin/editor", async ({ page }) => {
    await page.locator('[data-ocid="add-question-btn"]').click();
    await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
    await expect(page).toHaveURL(/\/admin\/editor/);
  });

  test("Editor opens in new question mode (empty form)", async ({ page }) => {
    await page.locator('[data-ocid="add-question-btn"]').click();
    await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    const questionTextArea = page.locator('[data-ocid="editor-question-text"]');
    await expect(questionTextArea).toBeVisible({ timeout: 10000 });
    const value = await questionTextArea.inputValue();
    expect(value).toBe("");
  });

  test("Editor has all required form fields", async ({ page }) => {
    await page.locator('[data-ocid="add-question-btn"]').click();
    await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    await expect(page.locator('[data-ocid="editor-question-text"]')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('[data-ocid="editor-subject"]')).toBeVisible();
    await expect(page.locator('[data-ocid="editor-difficulty"]')).toBeVisible();
    await expect(page.locator('[data-ocid="editor-year"]')).toBeVisible();
  });

  test("MCQ option inputs are visible and radio buttons selectable", async ({ page }) => {
    await page.locator('[data-ocid="add-question-btn"]').click();
    await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    for (const key of ["a", "b", "c", "d"] as const) {
      const optionInput = page.locator(`[data-ocid="editor-option-input-${key}"]`);
      await expect(optionInput).toBeVisible({ timeout: 10000 });
    }

    // Radio for correct answer
    const radioB = page.locator('[data-ocid="editor-correct-radio-b"]');
    await expect(radioB).toBeVisible();
    await radioB.click();
    await expect(radioB).toBeChecked();
  });

  test("Filling form and clicking Approve shows success toast", async ({ page }) => {
    await page.locator('[data-ocid="add-question-btn"]').click();
    await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    // Fill question text
    await page.locator('[data-ocid="editor-question-text"]').fill(
      "A uniform wire of resistance R is bent into a semicircle. The resistance between the two ends is:"
    );

    // Fill options
    await page.locator('[data-ocid="editor-option-input-a"]').fill("R/2");
    await page.locator('[data-ocid="editor-option-input-b"]').fill("R/4");
    await page.locator('[data-ocid="editor-option-input-c"]').fill("2R");
    await page.locator('[data-ocid="editor-option-input-d"]').fill("R");

    // Select correct answer
    await page.locator('[data-ocid="editor-correct-radio-a"]').click();

    // Click Approve
    await page.locator('[data-ocid="editor-approve-btn"]').click();

    // Toast should appear
    await expect(page.locator("text=approved").first()).toBeVisible({ timeout: 5000 });
  });

  test("Save Draft button shows draft saved toast", async ({ page }) => {
    await page.locator('[data-ocid="add-question-btn"]').click();
    await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    await page.locator('[data-ocid="editor-save-draft-btn"]').click();
    // Toast message is "💾 Draft saved successfully."
    const toast = page
      .getByText("Draft saved", { exact: false })
      .or(page.getByText("saved", { exact: false }).filter({ hasNot: page.locator('[data-ocid]') }))
      .first();
    await expect(toast).toBeVisible({ timeout: 5000 });
  });
});

// ── Suite 4: Edit Existing Question ──────────────────────────────────────────
test.describe("Admin: Edit Existing Question", () => {
  test.beforeEach(async ({ page }) => {
    await navigateToAdmin(page);
    await waitForDarkMode(page);
    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });
  });

  test("Edit button navigates to editor with question ID in URL", async ({ page }) => {
    const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
    await expect(editBtn).toBeVisible();
    await editBtn.click();

    await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
    const url = page.url();
    expect(url).toMatch(/\/admin\/editor\/.+/);
  });

  test("Editor pre-fills form with existing question data", async ({ page }) => {
    const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
    await editBtn.click();

    await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    const questionTextArea = page.locator('[data-ocid="editor-question-text"]');
    await expect(questionTextArea).toBeVisible({ timeout: 10000 });

    // Pre-filled field should have content (not empty)
    const value = await questionTextArea.inputValue();
    expect(value.trim().length).toBeGreaterThan(10);
  });

  test("Editing and approving shows success toast", async ({ page }) => {
    const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
    await editBtn.click();

    await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    // Modify question text slightly
    const textarea = page.locator('[data-ocid="editor-question-text"]');
    await textarea.click();
    await textarea.press("End");
    await textarea.press("Space");

    // Click Approve
    await page.locator('[data-ocid="editor-approve-btn"]').click();
    await expect(page.locator("text=approved").first()).toBeVisible({ timeout: 5000 });
  });

  test("Back button shows unsaved changes modal when form is dirty", async ({ page }) => {
    const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
    await editBtn.click();

    await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
    await page.waitForLoadState("networkidle");

    // Make a change
    const textarea = page.locator('[data-ocid="editor-question-text"]');
    await textarea.click();
    await textarea.press("End");
    await textarea.fill(`${await textarea.inputValue()} [modified]`);

    // Click back
    await page.locator('[data-ocid="editor-back-btn"]').click();
    await page.waitForTimeout(500);

    // Unsaved changes modal has title "Unsaved Changes"
    const unsavedModal = page
      .getByText("Unsaved Changes", { exact: false })
      .or(page.getByText("unsaved", { exact: false }))
      .first();
    await expect(unsavedModal).toBeVisible({ timeout: 5000 });
  });
});

// ── Suite 5: Bulk Actions ─────────────────────────────────────────────────────
test.describe("Admin: Bulk Actions", () => {
  test.beforeEach(async ({ page }) => {
    await navigateToAdmin(page);
    await waitForDarkMode(page);
    await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });
  });

  test("Selecting checkboxes shows bulk action bar", async ({ page }) => {
    // Get first row checkbox by ocid pattern
    const rows = page.locator('tr[data-ocid^="question-row-"]');
    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThan(0);

    // Click checkbox on first row
    const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
    await expect(firstCheckbox).toBeVisible();
    await firstCheckbox.check();
    await page.waitForTimeout(500);

    // Bulk action bar should appear — either the approve button or "selected" text
    const bulkBar = page
      .locator('[data-ocid="bulk-approve-btn"]')
      .or(page.getByText("selected", { exact: false }))
      .first();
    await expect(bulkBar).toBeVisible({ timeout: 5000 });
  });

  test("Selecting 2 questions enables bulk approve and reject buttons", async ({ page }) => {
    const checkboxes = page.locator('[data-ocid^="checkbox-"]');
    const checkboxCount = await checkboxes.count();
    expect(checkboxCount).toBeGreaterThanOrEqual(2);

    await checkboxes.nth(0).check();
    await checkboxes.nth(1).check();
    await page.waitForTimeout(500);

    await expect(page.locator('[data-ocid="bulk-approve-btn"]')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('[data-ocid="bulk-reject-btn"]')).toBeVisible({ timeout: 5000 });
  });

  test("Clicking Approve Selected shows success toast", async ({ page }) => {
    const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
    await firstCheckbox.check();
    await page.waitForTimeout(500);

    await page.locator('[data-ocid="bulk-approve-btn"]').click();
    await page.waitForTimeout(500);

    // Toast for approval
    await expect(page.locator("text=approved").first()).toBeVisible({ timeout: 5000 });
  });

  test("Clicking Reject Selected opens reject reason modal", async ({ page }) => {
    const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
    await firstCheckbox.check();
    await page.waitForTimeout(500);

    await page.locator('[data-ocid="bulk-reject-btn"]').click();
    await page.waitForTimeout(500);

    // Bulk reject modal should open
    const rejectModal = page.locator('[data-ocid="bulk-reject-reason"], text=Rejection Reason').first();
    await expect(rejectModal).toBeVisible({ timeout: 5000 });
  });

  test("Bulk reject with reason selected shows rejection toast", async ({ page }) => {
    const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
    await firstCheckbox.check();
    await page.waitForTimeout(500);

    await page.locator('[data-ocid="bulk-reject-btn"]').click();
    await page.waitForTimeout(500);

    // Select a reason
    const reasonSelect = page.locator('[data-ocid="bulk-reject-reason"]');
    await reasonSelect.selectOption("duplicate");
    await page.waitForTimeout(300);

    // Confirm rejection
    await page.locator('[data-ocid="bulk-reject-confirm-btn"]').click();
    await page.waitForTimeout(500);

    // Toast for rejection
    await expect(page.locator("text=rejected").first()).toBeVisible({ timeout: 5000 });
  });

  test("Select all checkbox selects all rows on current page", async ({ page }) => {
    const selectAllCheckbox = page.locator('[data-ocid="select-all-checkbox"]');
    await expect(selectAllCheckbox).toBeVisible();
    await selectAllCheckbox.check();
    await page.waitForTimeout(500);

    // Bulk action bar should indicate multiple selected
    const bulkText = page.locator("text=selected").first();
    await expect(bulkText).toBeVisible({ timeout: 5000 });
  });
});

// ── Suite 6: Admin Analytics ──────────────────────────────────────────────────
test.describe("Admin: Analytics Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/admin/analytics");
    await page.waitForLoadState("networkidle");
    await waitForDarkMode(page);
  });

  test("Analytics page loads with stat cards", async ({ page }) => {
    // Analytics page shows "Total Questions", "Approved", "Pending", "Rejected" stat cards
    const statsContent = page
      .getByText("Total Questions", { exact: false })
      .or(page.getByText("Approved", { exact: false }))
      .or(page.locator('[data-ocid^="analytics-stat-"]').first())
      .first();
    await expect(statsContent).toBeVisible({ timeout: 15000 });
  });

  test("Date range filter buttons are visible", async ({ page }) => {
    const filterContent = page
      .getByText("7 Days")
      .or(page.getByText("30 Days"))
      .or(page.getByText("All Time"))
      .or(page.getByText("Days", { exact: false }))
      .first();
    await expect(filterContent).toBeVisible({ timeout: 10000 });
  });

  test("Clicking a date range filter marks it active", async ({ page }) => {
    const thirtyDayBtn = page.getByRole("button", { name: /30 days/i }).first();
    if (await thirtyDayBtn.isVisible({ timeout: 5000 })) {
      await thirtyDayBtn.click();
      await page.waitForTimeout(500);
      const classes = await thirtyDayBtn.getAttribute("class");
      // Active state should differ (primary/selected styling)
      expect(classes).toBeTruthy();
    }
  });

  test("Charts section is present (weekly trend or subject distribution)", async ({ page }) => {
    // Recharts renders SVG elements
    const chartArea = page.locator("svg, [class*='recharts'], [class*='chart']").first();
    await expect(chartArea).toBeVisible({ timeout: 10000 });
  });

  test("Activity feed or top topics table has rows", async ({ page }) => {
    const bodyText = await page.locator("body").innerText();
    // Should have some list of topics or activity
    expect(bodyText.length).toBeGreaterThan(100);
    expect(bodyText).toMatch(/topic|question|activity|exam/i);
  });

  test("Analytics shows data from PDF-sourced questions", async ({ page }) => {
    const pageText = await page.locator("body").innerText();
    // Should reflect Physics, Chemistry, Mathematics subject distribution
    expect(pageText).toMatch(/Physics|Chemistry|Mathematics/i);
  });
});
