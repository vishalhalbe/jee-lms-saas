# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin-journey.spec.ts >> Admin: Create New Question >> Save Draft button shows draft saved toast
- Location: e2e/admin-journey.spec.ts:220:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Draft saved, text=saved').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=Draft saved, text=saved').first()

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
        - generic [ref=e48]: Create Question
      - generic [ref=e49]:
        - button "Back to admin dashboard" [ref=e50] [cursor=pointer]:
          - img [ref=e51]
          - text: Back
        - generic [ref=e53]:
          - heading "Create New Question" [level=1] [ref=e54]
          - paragraph [ref=e55]: Fill in all fields to create a new question for review
        - generic [ref=e56]:
          - generic [ref=e57]: Physics
          - generic [ref=e58]: Medium
          - generic [ref=e59]: "2024"
      - generic [ref=e60]:
        - generic [ref=e61]:
          - generic [ref=e62]:
            - heading "Q Question Details" [level=2] [ref=e63]:
              - generic [ref=e64]: Q
              - text: Question Details
            - generic [ref=e65]:
              - generic [ref=e66]: Question Text
              - textbox "Question Text" [ref=e67]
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
                  - option "Select topic…" [selected]
                  - option "Mechanics"
                  - option "Electrostatics"
                  - option "Magnetism"
                  - option "Optics"
                  - option "Modern Physics"
                  - option "Thermodynamics"
                  - option "Capacitors"
                  - option "Rotational Motion"
                  - option "Wave Optics"
            - generic [ref=e75]:
              - generic [ref=e76]:
                - generic [ref=e77]: Year
                - spinbutton "Year" [ref=e78]: "2024"
              - generic [ref=e79]:
                - generic [ref=e80]: Difficulty
                - combobox "Difficulty" [ref=e81]:
                  - option "Easy"
                  - option "Medium" [selected]
                  - option "Hard"
            - generic [ref=e82]:
              - generic [ref=e83]: Source PDF
              - generic [ref=e84]:
                - textbox "Source PDF" [ref=e85]:
                  - /placeholder: e.g. JEE Mains 2023 Paper 1.pdf
                - button "Upload PDF" [ref=e86] [cursor=pointer]:
                  - img [ref=e87]
          - generic [ref=e88]:
            - heading "Tags" [level=3] [ref=e89]:
              - img [ref=e90]
              - text: Tags
            - generic [ref=e94]:
              - textbox "Type a tag and press Enter…" [ref=e95]
              - button "Add" [ref=e96] [cursor=pointer]:
                - img [ref=e97]
                - text: Add
        - generic [ref=e98]:
          - generic [ref=e99]:
            - heading "4 MCQ Options" [level=2] [ref=e100]:
              - generic [ref=e101]: "4"
              - text: MCQ Options
            - generic [ref=e102]:
              - generic [ref=e103] [cursor=pointer]:
                - radio "Option A is correct" [checked] [ref=e104]
                - generic [ref=e105]: A
              - textbox "Option A…" [ref=e106]
            - generic [ref=e107]:
              - generic [ref=e108] [cursor=pointer]:
                - radio "Option B is correct" [ref=e109]
                - generic [ref=e110]: B
              - textbox "Option B…" [ref=e111]
            - generic [ref=e112]:
              - generic [ref=e113] [cursor=pointer]:
                - radio "Option C is correct" [ref=e114]
                - generic [ref=e115]: C
              - textbox "Option C…" [ref=e116]
            - generic [ref=e117]:
              - generic [ref=e118] [cursor=pointer]:
                - radio "Option D is correct" [ref=e119]
                - generic [ref=e120]: D
              - textbox "Option D…" [ref=e121]
            - paragraph [ref=e122]: Select the radio button next to the correct answer
          - generic [ref=e124]:
            - generic [ref=e125]:
              - heading "AI Trick Solution" [level=3] [ref=e126]:
                - img [ref=e128]
                - text: AI Trick Solution
              - generic [ref=e130]:
                - button "Preview" [ref=e131] [cursor=pointer]:
                  - img [ref=e132]
                  - text: Preview
                - button "Edit Solution" [ref=e135] [cursor=pointer]:
                  - img [ref=e136]
                  - text: Edit Solution
                - button "Regenerate" [ref=e138] [cursor=pointer]:
                  - img [ref=e139]
                  - text: Regenerate
            - generic [ref=e144]:
              - generic [ref=e145]:
                - paragraph [ref=e146]: No heading yet
                - paragraph [ref=e147]: No concept summary yet
              - paragraph [ref=e148]: Click "Edit Solution" to modify fields
      - generic [ref=e150]:
        - paragraph [ref=e151]: Review all fields before approving. Approved questions are immediately visible to students.
        - generic [ref=e152]:
          - button "Save Draft" [active] [ref=e153] [cursor=pointer]:
            - img [ref=e154]
            - text: Save Draft
          - button "📤 Submit for Review" [ref=e158] [cursor=pointer]
          - button "Reject" [ref=e159] [cursor=pointer]:
            - img [ref=e160]
            - text: Reject
          - button "✓ Approve" [ref=e163] [cursor=pointer]:
            - generic [ref=e164]: ✓
            - text: Approve
  - contentinfo [ref=e165]:
    - paragraph [ref=e167]:
      - text: © 2026. Built with love using
      - link "caffeine.ai" [ref=e168] [cursor=pointer]:
        - /url: https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=localhost
```

# Test source

```ts
  126 |     const viewBtn = page.locator('[data-ocid^="view-btn-"]').first();
  127 |     await viewBtn.click();
  128 |     await page.waitForTimeout(1000);
  129 | 
  130 |     // Find close button (X) in the modal
  131 |     const closeBtn = page.getByRole("button", { name: /close|✕|×/i }).first();
  132 |     await expect(closeBtn).toBeVisible({ timeout: 5000 });
  133 |     await closeBtn.click();
  134 |     await page.waitForTimeout(500);
  135 | 
  136 |     // Table should be visible again (modal closed)
  137 |     await expect(page.locator('[data-ocid="questions-table"]')).toBeVisible();
  138 |   });
  139 | });
  140 | 
  141 | // ── Suite 3: Create New Question ──────────────────────────────────────────────
  142 | test.describe("Admin: Create New Question", () => {
  143 |   test.beforeEach(async ({ page }) => {
  144 |     await navigateToAdmin(page);
  145 |     await waitForDarkMode(page);
  146 |     await waitForOcid(page, "add-question-btn");
  147 |   });
  148 | 
  149 |   test("Create New Question button navigates to /admin/editor", async ({ page }) => {
  150 |     await page.locator('[data-ocid="add-question-btn"]').click();
  151 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  152 |     await expect(page).toHaveURL(/\/admin\/editor/);
  153 |   });
  154 | 
  155 |   test("Editor opens in new question mode (empty form)", async ({ page }) => {
  156 |     await page.locator('[data-ocid="add-question-btn"]').click();
  157 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  158 |     await page.waitForLoadState("networkidle");
  159 | 
  160 |     const questionTextArea = page.locator('[data-ocid="editor-question-text"]');
  161 |     await expect(questionTextArea).toBeVisible({ timeout: 10000 });
  162 |     const value = await questionTextArea.inputValue();
  163 |     expect(value).toBe("");
  164 |   });
  165 | 
  166 |   test("Editor has all required form fields", async ({ page }) => {
  167 |     await page.locator('[data-ocid="add-question-btn"]').click();
  168 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  169 |     await page.waitForLoadState("networkidle");
  170 | 
  171 |     await expect(page.locator('[data-ocid="editor-question-text"]')).toBeVisible({ timeout: 10000 });
  172 |     await expect(page.locator('[data-ocid="editor-subject"]')).toBeVisible();
  173 |     await expect(page.locator('[data-ocid="editor-difficulty"]')).toBeVisible();
  174 |     await expect(page.locator('[data-ocid="editor-year"]')).toBeVisible();
  175 |   });
  176 | 
  177 |   test("MCQ option inputs are visible and radio buttons selectable", async ({ page }) => {
  178 |     await page.locator('[data-ocid="add-question-btn"]').click();
  179 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  180 |     await page.waitForLoadState("networkidle");
  181 | 
  182 |     for (const key of ["a", "b", "c", "d"] as const) {
  183 |       const optionInput = page.locator(`[data-ocid="editor-option-input-${key}"]`);
  184 |       await expect(optionInput).toBeVisible({ timeout: 10000 });
  185 |     }
  186 | 
  187 |     // Radio for correct answer
  188 |     const radioB = page.locator('[data-ocid="editor-correct-radio-b"]');
  189 |     await expect(radioB).toBeVisible();
  190 |     await radioB.click();
  191 |     await expect(radioB).toBeChecked();
  192 |   });
  193 | 
  194 |   test("Filling form and clicking Approve shows success toast", async ({ page }) => {
  195 |     await page.locator('[data-ocid="add-question-btn"]').click();
  196 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  197 |     await page.waitForLoadState("networkidle");
  198 | 
  199 |     // Fill question text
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
> 226 |     await expect(page.locator("text=Draft saved, text=saved").first()).toBeVisible({ timeout: 5000 });
      |                                                                        ^ Error: expect(locator).toBeVisible() failed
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
  300 |     await expect(unsavedModal).toBeVisible({ timeout: 5000 });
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
```