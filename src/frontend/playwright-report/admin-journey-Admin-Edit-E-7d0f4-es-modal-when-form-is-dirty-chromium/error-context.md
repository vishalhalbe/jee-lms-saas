# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin-journey.spec.ts >> Admin: Edit Existing Question >> Back button shows unsaved changes modal when form is dirty
- Location: e2e/admin-journey.spec.ts:281:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Unsaved Changes, text=unsaved').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=Unsaved Changes, text=unsaved').first()

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link "JEE Prep" [ref=e7] [cursor=pointer]:
          - /url: /
          - img [ref=e9]
          - generic [ref=e11]: JEE Prep
        - img [ref=e12]
        - generic [ref=e14]:
          - img [ref=e15]
          - text: Admin Panel
      - navigation "Admin navigation" [ref=e17]:
        - link "Dashboard" [ref=e18] [cursor=pointer]:
          - /url: /admin
          - img [ref=e19]
          - text: Dashboard
        - link "Questions" [ref=e24] [cursor=pointer]:
          - /url: /admin/editor
          - img [ref=e25]
          - text: Questions
        - link "Analytics" [ref=e27] [cursor=pointer]:
          - /url: /admin/analytics
          - img [ref=e28]
          - text: Analytics
        - button "Settings" [ref=e30] [cursor=pointer]:
          - img [ref=e31]
          - text: Settings
      - generic [ref=e34]:
        - generic [ref=e35]:
          - generic [ref=e36]: AD
          - generic [ref=e37]: Admin
        - button "Student View" [ref=e38] [cursor=pointer]
  - main [ref=e39]:
    - generic [ref=e40]:
      - navigation [ref=e41]:
        - button "Admin" [ref=e42] [cursor=pointer]
        - img [ref=e43]
        - button "Dashboard" [ref=e45] [cursor=pointer]
        - img [ref=e46]
        - generic [ref=e48]: "Edit Question #PHY001"
      - generic [ref=e49]:
        - button "Back to admin dashboard" [active] [ref=e50] [cursor=pointer]:
          - img [ref=e51]
          - text: Back
        - generic [ref=e53]:
          - heading "Edit Question PHY001" [level=1] [ref=e54]
          - paragraph [ref=e55]: Submitted by Admin · 2024 · Editing existing question
        - generic [ref=e56]:
          - generic [ref=e57]: Physics
          - generic [ref=e58]: Easy
          - generic [ref=e59]: "2024"
      - generic [ref=e60]:
        - generic [ref=e61]:
          - generic [ref=e62]:
            - heading "Q Question Details" [level=2] [ref=e63]:
              - generic [ref=e64]: Q
              - text: Question Details
            - generic [ref=e65]:
              - generic [ref=e66]: Question Text
              - textbox "Question Text" [ref=e67]: A capacitor C is charged to voltage V and then connected to another identical uncharged capacitor. What is the final voltage across each capacitor? [modified]
            - generic [ref=e68]:
              - generic [ref=e69]:
                - generic [ref=e70]: Subject
                - combobox "Subject" [ref=e71]:
                  - option "Physics" [selected]
                  - option "Chemistry"
                  - option "Mathematics"
              - generic [ref=e72]:
                - generic [ref=e73]: Topic
                - combobox "Topic" [ref=e74]:
                  - option "Select topic…"
                  - option "Mechanics"
                  - option "Electrostatics"
                  - option "Magnetism"
                  - option "Optics"
                  - option "Modern Physics"
                  - option "Thermodynamics"
                  - option "Capacitors" [selected]
                  - option "Rotational Motion"
                  - option "Wave Optics"
            - generic [ref=e75]:
              - generic [ref=e76]:
                - generic [ref=e77]: Year
                - spinbutton "Year" [ref=e78]: "2024"
              - generic [ref=e79]:
                - generic [ref=e80]: Difficulty
                - combobox "Difficulty" [ref=e81]:
                  - option "Easy" [selected]
                  - option "Medium"
                  - option "Hard"
            - generic [ref=e82]:
              - generic [ref=e83]: Source PDF
              - generic [ref=e84]:
                - textbox "Source PDF" [ref=e85]:
                  - /placeholder: e.g. JEE Mains 2023 Paper 1.pdf
                  - text: JEE_Main_2024_Jan27_Shift1.pdf
                - button "Upload PDF" [ref=e86] [cursor=pointer]:
                  - img [ref=e87]
          - generic [ref=e88]:
            - heading "Tags" [level=3] [ref=e89]:
              - img [ref=e90]
              - text: Tags
            - generic [ref=e93]:
              - generic [ref=e94]:
                - text: capacitors
                - button "Remove tag capacitors" [ref=e95] [cursor=pointer]:
                  - img [ref=e96]
              - generic [ref=e99]:
                - text: physics
                - button "Remove tag physics" [ref=e100] [cursor=pointer]:
                  - img [ref=e101]
            - generic [ref=e104]:
              - textbox "Type a tag and press Enter…" [ref=e105]
              - button "Add" [ref=e106] [cursor=pointer]:
                - img [ref=e107]
                - text: Add
        - generic [ref=e108]:
          - generic [ref=e109]:
            - heading "4 MCQ Options" [level=2] [ref=e110]:
              - generic [ref=e111]: "4"
              - text: MCQ Options
            - generic [ref=e112]:
              - generic [ref=e113] [cursor=pointer]:
                - radio "Option A is correct" [ref=e114]
                - generic [ref=e115]: A
              - textbox "Option A…" [ref=e116]: V
            - generic [ref=e117]:
              - generic [ref=e118] [cursor=pointer]:
                - radio "Option B is correct" [checked] [ref=e119]
                - generic [ref=e120]: B
              - textbox "Option B…" [ref=e121]: V/2
            - generic [ref=e122]:
              - generic [ref=e123] [cursor=pointer]:
                - radio "Option C is correct" [ref=e124]
                - generic [ref=e125]: C
              - textbox "Option C…" [ref=e126]: 2V
            - generic [ref=e127]:
              - generic [ref=e128] [cursor=pointer]:
                - radio "Option D is correct" [ref=e129]
                - generic [ref=e130]: D
              - textbox "Option D…" [ref=e131]: V/4
            - paragraph [ref=e132]: Select the radio button next to the correct answer
          - generic [ref=e134]:
            - generic [ref=e135]:
              - heading "AI Trick Solution" [level=3] [ref=e136]:
                - img [ref=e138]
                - text: AI Trick Solution
              - generic [ref=e140]:
                - button "Preview" [ref=e141] [cursor=pointer]:
                  - img [ref=e142]
                  - text: Preview
                - button "Edit Solution" [ref=e145] [cursor=pointer]:
                  - img [ref=e146]
                  - text: Edit Solution
                - button "Regenerate" [ref=e148] [cursor=pointer]:
                  - img [ref=e149]
                  - text: Regenerate
            - generic [ref=e154]:
              - generic [ref=e155]:
                - paragraph [ref=e156]: Charge Conservation Shortcut
                - paragraph [ref=e157]: When two identical capacitors are connected, total charge is conserved. Initial charge Q = CV divides equally between two equal capacitors.
              - generic [ref=e158]:
                - generic [ref=e159]:
                  - generic [ref=e160]: "1"
                  - paragraph [ref=e161]: "Initial charge: Q = CV"
                - generic [ref=e162]:
                  - generic [ref=e163]: "2"
                  - paragraph [ref=e164]: After connection, both capacitors share the total charge equally (same capacitance)
                - generic [ref=e165]:
                  - generic [ref=e166]: "3"
                  - paragraph [ref=e167]: Each gets Q/2 = CV/2 on the plates
                - generic [ref=e168]:
                  - generic [ref=e169]: "4"
                  - paragraph [ref=e170]: Voltage = Q/2 / C = V/2
              - generic [ref=e171]:
                - img [ref=e172]
                - paragraph [ref=e182]: Charge conserves, not energy! Always use Q_total / C_total = V_final
              - generic [ref=e183]:
                - img [ref=e184]
                - paragraph [ref=e186]: Students often try to add voltages instead of charges — voltage HALVES when identical capacitors share charge
              - paragraph [ref=e187]: Click "Edit Solution" to modify fields
      - generic [ref=e189]:
        - paragraph [ref=e190]: Review all fields before approving. Approved questions are immediately visible to students.
        - generic [ref=e191]:
          - button "Save Draft" [ref=e192] [cursor=pointer]:
            - img [ref=e193]
            - text: Save Draft
          - button "Reject" [ref=e197] [cursor=pointer]:
            - img [ref=e198]
            - text: Reject
          - button "✓ Approve" [ref=e201] [cursor=pointer]:
            - generic [ref=e202]: ✓
            - text: Approve
    - dialog [ref=e203]:
      - button "Close modal" [ref=e204] [cursor=pointer]
      - generic [ref=e205]:
        - generic [ref=e206]:
          - heading "Unsaved Changes" [level=2] [ref=e207]
          - button "Close modal" [ref=e208] [cursor=pointer]:
            - img [ref=e209]
        - generic [ref=e213]:
          - paragraph [ref=e214]: You have unsaved changes. Are you sure you want to leave without saving?
          - generic [ref=e215]:
            - button "Stay" [ref=e216] [cursor=pointer]
            - button "Leave Without Saving" [ref=e217] [cursor=pointer]
  - contentinfo [ref=e218]:
    - paragraph [ref=e220]:
      - text: © 2026. Built with love using
      - link "caffeine.ai" [ref=e221] [cursor=pointer]:
        - /url: https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=localhost
```

# Test source

```ts
  200 |     await page.locator('[data-ocid="editor-question-text"]').fill(
  201 |       "A uniform wire of resistance R is bent into a semicircle. The resistance between the two ends is:"
  202 |     );
  203 | 
  204 |     // Fill options
  205 |     await page.locator('[data-ocid="editor-option-input-a"]').fill("R/2");
  206 |     await page.locator('[data-ocid="editor-option-input-b"]').fill("R/4");
  207 |     await page.locator('[data-ocid="editor-option-input-c"]').fill("2R");
  208 |     await page.locator('[data-ocid="editor-option-input-d"]').fill("R");
  209 | 
  210 |     // Select correct answer
  211 |     await page.locator('[data-ocid="editor-correct-radio-a"]').click();
  212 | 
  213 |     // Click Approve
  214 |     await page.locator('[data-ocid="editor-approve-btn"]').click();
  215 | 
  216 |     // Toast should appear
  217 |     await expect(page.locator("text=approved").first()).toBeVisible({ timeout: 5000 });
  218 |   });
  219 | 
  220 |   test("Save Draft button shows draft saved toast", async ({ page }) => {
  221 |     await page.locator('[data-ocid="add-question-btn"]').click();
  222 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  223 |     await page.waitForLoadState("networkidle");
  224 | 
  225 |     await page.locator('[data-ocid="editor-save-draft-btn"]').click();
  226 |     await expect(page.locator("text=Draft saved, text=saved").first()).toBeVisible({ timeout: 5000 });
  227 |   });
  228 | });
  229 | 
  230 | // ── Suite 4: Edit Existing Question ──────────────────────────────────────────
  231 | test.describe("Admin: Edit Existing Question", () => {
  232 |   test.beforeEach(async ({ page }) => {
  233 |     await navigateToAdmin(page);
  234 |     await waitForDarkMode(page);
  235 |     await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });
  236 |   });
  237 | 
  238 |   test("Edit button navigates to editor with question ID in URL", async ({ page }) => {
  239 |     const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
  240 |     await expect(editBtn).toBeVisible();
  241 |     await editBtn.click();
  242 | 
  243 |     await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
  244 |     const url = page.url();
  245 |     expect(url).toMatch(/\/admin\/editor\/.+/);
  246 |   });
  247 | 
  248 |   test("Editor pre-fills form with existing question data", async ({ page }) => {
  249 |     const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
  250 |     await editBtn.click();
  251 | 
  252 |     await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
  253 |     await page.waitForLoadState("networkidle");
  254 | 
  255 |     const questionTextArea = page.locator('[data-ocid="editor-question-text"]');
  256 |     await expect(questionTextArea).toBeVisible({ timeout: 10000 });
  257 | 
  258 |     // Pre-filled field should have content (not empty)
  259 |     const value = await questionTextArea.inputValue();
  260 |     expect(value.trim().length).toBeGreaterThan(10);
  261 |   });
  262 | 
  263 |   test("Editing and approving shows success toast", async ({ page }) => {
  264 |     const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
  265 |     await editBtn.click();
  266 | 
  267 |     await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
  268 |     await page.waitForLoadState("networkidle");
  269 | 
  270 |     // Modify question text slightly
  271 |     const textarea = page.locator('[data-ocid="editor-question-text"]');
  272 |     await textarea.click();
  273 |     await textarea.press("End");
  274 |     await textarea.press("Space");
  275 | 
  276 |     // Click Approve
  277 |     await page.locator('[data-ocid="editor-approve-btn"]').click();
  278 |     await expect(page.locator("text=approved").first()).toBeVisible({ timeout: 5000 });
  279 |   });
  280 | 
  281 |   test("Back button shows unsaved changes modal when form is dirty", async ({ page }) => {
  282 |     const editBtn = page.locator('[data-ocid^="edit-btn-"]').first();
  283 |     await editBtn.click();
  284 | 
  285 |     await page.waitForURL(/\/admin\/editor\/.+/, { timeout: 10000 });
  286 |     await page.waitForLoadState("networkidle");
  287 | 
  288 |     // Make a change
  289 |     const textarea = page.locator('[data-ocid="editor-question-text"]');
  290 |     await textarea.click();
  291 |     await textarea.press("End");
  292 |     await textarea.fill(`${await textarea.inputValue()} [modified]`);
  293 | 
  294 |     // Click back
  295 |     await page.locator('[data-ocid="editor-back-btn"]').click();
  296 |     await page.waitForTimeout(500);
  297 | 
  298 |     // Unsaved changes modal should appear
  299 |     const unsavedModal = page.locator("text=Unsaved Changes, text=unsaved").first();
> 300 |     await expect(unsavedModal).toBeVisible({ timeout: 5000 });
      |                                ^ Error: expect(locator).toBeVisible() failed
  301 |   });
  302 | });
  303 | 
  304 | // ── Suite 5: Bulk Actions ─────────────────────────────────────────────────────
  305 | test.describe("Admin: Bulk Actions", () => {
  306 |   test.beforeEach(async ({ page }) => {
  307 |     await navigateToAdmin(page);
  308 |     await waitForDarkMode(page);
  309 |     await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });
  310 |   });
  311 | 
  312 |   test("Selecting checkboxes shows bulk action bar", async ({ page }) => {
  313 |     // Get first row checkbox by ocid pattern
  314 |     const rows = page.locator('tr[data-ocid^="question-row-"]');
  315 |     const rowCount = await rows.count();
  316 |     expect(rowCount).toBeGreaterThan(0);
  317 | 
  318 |     // Click checkbox on first row
  319 |     const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
  320 |     await expect(firstCheckbox).toBeVisible();
  321 |     await firstCheckbox.check();
  322 |     await page.waitForTimeout(500);
  323 | 
  324 |     // Bulk action bar should appear
  325 |     const bulkBar = page.locator('[data-ocid="bulk-approve-btn"], text=selected').first();
  326 |     await expect(bulkBar).toBeVisible({ timeout: 5000 });
  327 |   });
  328 | 
  329 |   test("Selecting 2 questions enables bulk approve and reject buttons", async ({ page }) => {
  330 |     const checkboxes = page.locator('[data-ocid^="checkbox-"]');
  331 |     const checkboxCount = await checkboxes.count();
  332 |     expect(checkboxCount).toBeGreaterThanOrEqual(2);
  333 | 
  334 |     await checkboxes.nth(0).check();
  335 |     await checkboxes.nth(1).check();
  336 |     await page.waitForTimeout(500);
  337 | 
  338 |     await expect(page.locator('[data-ocid="bulk-approve-btn"]')).toBeVisible({ timeout: 5000 });
  339 |     await expect(page.locator('[data-ocid="bulk-reject-btn"]')).toBeVisible({ timeout: 5000 });
  340 |   });
  341 | 
  342 |   test("Clicking Approve Selected shows success toast", async ({ page }) => {
  343 |     const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
  344 |     await firstCheckbox.check();
  345 |     await page.waitForTimeout(500);
  346 | 
  347 |     await page.locator('[data-ocid="bulk-approve-btn"]').click();
  348 |     await page.waitForTimeout(500);
  349 | 
  350 |     // Toast for approval
  351 |     await expect(page.locator("text=approved").first()).toBeVisible({ timeout: 5000 });
  352 |   });
  353 | 
  354 |   test("Clicking Reject Selected opens reject reason modal", async ({ page }) => {
  355 |     const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
  356 |     await firstCheckbox.check();
  357 |     await page.waitForTimeout(500);
  358 | 
  359 |     await page.locator('[data-ocid="bulk-reject-btn"]').click();
  360 |     await page.waitForTimeout(500);
  361 | 
  362 |     // Bulk reject modal should open
  363 |     const rejectModal = page.locator('[data-ocid="bulk-reject-reason"], text=Rejection Reason').first();
  364 |     await expect(rejectModal).toBeVisible({ timeout: 5000 });
  365 |   });
  366 | 
  367 |   test("Bulk reject with reason selected shows rejection toast", async ({ page }) => {
  368 |     const firstCheckbox = page.locator('[data-ocid^="checkbox-"]').first();
  369 |     await firstCheckbox.check();
  370 |     await page.waitForTimeout(500);
  371 | 
  372 |     await page.locator('[data-ocid="bulk-reject-btn"]').click();
  373 |     await page.waitForTimeout(500);
  374 | 
  375 |     // Select a reason
  376 |     const reasonSelect = page.locator('[data-ocid="bulk-reject-reason"]');
  377 |     await reasonSelect.selectOption("duplicate");
  378 |     await page.waitForTimeout(300);
  379 | 
  380 |     // Confirm rejection
  381 |     await page.locator('[data-ocid="bulk-reject-confirm-btn"]').click();
  382 |     await page.waitForTimeout(500);
  383 | 
  384 |     // Toast for rejection
  385 |     await expect(page.locator("text=rejected").first()).toBeVisible({ timeout: 5000 });
  386 |   });
  387 | 
  388 |   test("Select all checkbox selects all rows on current page", async ({ page }) => {
  389 |     const selectAllCheckbox = page.locator('[data-ocid="select-all-checkbox"]');
  390 |     await expect(selectAllCheckbox).toBeVisible();
  391 |     await selectAllCheckbox.check();
  392 |     await page.waitForTimeout(500);
  393 | 
  394 |     // Bulk action bar should indicate multiple selected
  395 |     const bulkText = page.locator("text=selected").first();
  396 |     await expect(bulkText).toBeVisible({ timeout: 5000 });
  397 |   });
  398 | });
  399 | 
  400 | // ── Suite 6: Admin Analytics ──────────────────────────────────────────────────
```