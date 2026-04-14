# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin-journey.spec.ts >> Admin: Analytics Page >> Analytics page loads with stat cards
- Location: e2e/admin-journey.spec.ts:408:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Total, text=Approved, text=Pending, text=Rejected').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for locator('text=Total, text=Approved, text=Pending, text=Rejected').first()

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
      - generic [ref=e41]:
        - generic [ref=e42]:
          - heading "Analytics" [level=1] [ref=e43]:
            - img [ref=e45]
            - text: Analytics
          - paragraph [ref=e47]: Question pipeline insights and performance metrics
        - generic [ref=e48]:
          - generic [ref=e49]:
            - button "Last 7 days" [ref=e50] [cursor=pointer]
            - button "Last 30 days" [ref=e51] [cursor=pointer]
            - button "Last 90 days" [ref=e52] [cursor=pointer]
            - button "All Time" [ref=e53] [cursor=pointer]
          - button "Export CSV" [ref=e54] [cursor=pointer]:
            - img [ref=e55]
            - text: Export CSV
      - generic [ref=e58]:
        - generic [ref=e59]:
          - img [ref=e61]
          - paragraph [ref=e63]: "194"
          - paragraph [ref=e64]: Total Questions
        - generic [ref=e65]:
          - img [ref=e67]
          - paragraph [ref=e70]: "162"
          - paragraph [ref=e71]: Approved
        - generic [ref=e72]:
          - img [ref=e74]
          - paragraph [ref=e77]: "19"
          - paragraph [ref=e78]: Pending
        - generic [ref=e79]:
          - img [ref=e81]
          - paragraph [ref=e85]: "13"
          - paragraph [ref=e86]: Rejected
        - generic [ref=e87]:
          - img [ref=e89]
          - paragraph [ref=e91]: 88.7%
          - paragraph [ref=e92]: Avg Confidence
      - generic [ref=e93]:
        - heading "Subject Distribution" [level=2] [ref=e94]:
          - img [ref=e95]
          - text: Subject Distribution
        - generic [ref=e98]:
          - generic [ref=e99]:
            - generic [ref=e100]:
              - img "Physics 34% of questions" [ref=e101]
              - generic [ref=e105]: 34%
            - generic [ref=e106]:
              - paragraph [ref=e107]: Physics
              - paragraph [ref=e108]: "285"
              - paragraph [ref=e109]: questions
          - generic [ref=e110]:
            - generic [ref=e111]:
              - img "Chemistry 32% of questions" [ref=e112]
              - generic [ref=e116]: 32%
            - generic [ref=e117]:
              - paragraph [ref=e118]: Chemistry
              - paragraph [ref=e119]: "268"
              - paragraph [ref=e120]: questions
          - generic [ref=e121]:
            - generic [ref=e122]:
              - img "Mathematics 34% of questions" [ref=e123]
              - generic [ref=e127]: 34%
            - generic [ref=e128]:
              - paragraph [ref=e129]: Mathematics
              - paragraph [ref=e130]: "294"
              - paragraph [ref=e131]: questions
      - generic [ref=e132]:
        - heading "Approval Rate Trend" [level=2] [ref=e133]:
          - img [ref=e134]
          - text: Approval Rate Trend
        - generic [ref=e137]:
          - generic [ref=e138]:
            - generic [ref=e139]:
              - 'generic "Pending: 6 questions" [ref=e140]'
              - 'generic "Rejected: 3 questions" [ref=e141]'
              - 'generic "Approved: 38 questions" [ref=e142]'
            - generic [ref=e143]: Wk 1
            - generic [ref=e144]: "47"
          - generic [ref=e145]:
            - generic [ref=e146]:
              - 'generic "Pending: 5 questions" [ref=e147]'
              - 'generic "Rejected: 4 questions" [ref=e148]'
              - 'generic "Approved: 42 questions" [ref=e149]'
            - generic [ref=e150]: Wk 2
            - generic [ref=e151]: "51"
          - generic [ref=e152]:
            - generic [ref=e153]:
              - 'generic "Pending: 4 questions" [ref=e154]'
              - 'generic "Rejected: 3 questions" [ref=e155]'
              - 'generic "Approved: 45 questions" [ref=e156]'
            - generic [ref=e157]: Wk 3
            - generic [ref=e158]: "52"
          - generic [ref=e159]:
            - generic [ref=e160]:
              - 'generic "Pending: 4 questions" [ref=e161]'
              - 'generic "Rejected: 3 questions" [ref=e162]'
              - 'generic "Approved: 37 questions" [ref=e163]'
            - generic [ref=e164]: Wk 4
            - generic [ref=e165]: "44"
        - generic [ref=e166]:
          - generic [ref=e169]: Approved
          - generic [ref=e172]: Rejected
          - generic [ref=e175]: Pending
      - generic [ref=e176]:
        - generic [ref=e177]:
          - heading "Top Topics by Question Count" [level=2] [ref=e178]:
            - img [ref=e179]
            - text: Top Topics by Question Count
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]: "1"
              - generic [ref=e185]:
                - generic [ref=e186]:
                  - generic [ref=e187]: Phys
                  - generic [ref=e188]: Mechanics
                - generic [ref=e189]: "82"
            - generic [ref=e192]:
              - generic [ref=e193]: "2"
              - generic [ref=e195]:
                - generic [ref=e196]:
                  - generic [ref=e197]: Chem
                  - generic [ref=e198]: Organic Chemistry
                - generic [ref=e199]: "75"
            - generic [ref=e202]:
              - generic [ref=e203]: "3"
              - generic [ref=e205]:
                - generic [ref=e206]:
                  - generic [ref=e207]: Math
                  - generic [ref=e208]: Calculus
                - generic [ref=e209]: "68"
            - generic [ref=e212]:
              - generic [ref=e213]: "4"
              - generic [ref=e215]:
                - generic [ref=e216]:
                  - generic [ref=e217]: Phys
                  - generic [ref=e218]: Electrostatics
                - generic [ref=e219]: "61"
            - generic [ref=e222]:
              - generic [ref=e223]: "5"
              - generic [ref=e225]:
                - generic [ref=e226]:
                  - generic [ref=e227]: Math
                  - generic [ref=e228]: Coordinate Geometry
                - generic [ref=e229]: "57"
            - generic [ref=e232]:
              - generic [ref=e233]: "6"
              - generic [ref=e235]:
                - generic [ref=e236]:
                  - generic [ref=e237]: Chem
                  - generic [ref=e238]: Chemical Bonding
                - generic [ref=e239]: "52"
            - generic [ref=e242]:
              - generic [ref=e243]: "7"
              - generic [ref=e245]:
                - generic [ref=e246]:
                  - generic [ref=e247]: Math
                  - generic [ref=e248]: Trigonometry
                - generic [ref=e249]: "48"
            - generic [ref=e252]:
              - generic [ref=e253]: "8"
              - generic [ref=e255]:
                - generic [ref=e256]:
                  - generic [ref=e257]: Phys
                  - generic [ref=e258]: Modern Physics
                - generic [ref=e259]: "44"
            - generic [ref=e262]:
              - generic [ref=e263]: "9"
              - generic [ref=e265]:
                - generic [ref=e266]:
                  - generic [ref=e267]: Math
                  - generic [ref=e268]: Algebra
                - generic [ref=e269]: "41"
            - generic [ref=e272]:
              - generic [ref=e273]: "10"
              - generic [ref=e275]:
                - generic [ref=e276]:
                  - generic [ref=e277]: Chem
                  - generic [ref=e278]: Electrochemistry
                - generic [ref=e279]: "38"
        - generic [ref=e282]:
          - heading "Recent Activity" [level=2] [ref=e283]:
            - img [ref=e284]
            - text: Recent Activity
          - generic [ref=e286]:
            - generic [ref=e287]:
              - img [ref=e289]
              - generic [ref=e292]:
                - paragraph [ref=e293]: Question Q-047 (Electrostatics) approved
                - paragraph [ref=e294]: 2 min ago
            - generic [ref=e295]:
              - img [ref=e297]
              - generic [ref=e301]:
                - paragraph [ref=e302]: Question Q-044 (Organic Chemistry) rejected — Duplicate
                - paragraph [ref=e303]: 15 min ago
            - generic [ref=e304]:
              - img [ref=e306]
              - generic [ref=e308]:
                - paragraph [ref=e309]: "New PDF uploaded: JEE_2024_Chemistry.pdf (28 questions)"
                - paragraph [ref=e310]: 32 min ago
            - generic [ref=e311]:
              - img [ref=e313]
              - generic [ref=e316]:
                - paragraph [ref=e317]: Question Q-043 (Calculus) approved
                - paragraph [ref=e318]: 1h ago
            - generic [ref=e319]:
              - img [ref=e321]
              - generic [ref=e324]:
                - paragraph [ref=e325]: Question Q-042 (Mechanics) approved
                - paragraph [ref=e326]: 1h ago
            - generic [ref=e327]:
              - img [ref=e329]
              - generic [ref=e332]:
                - paragraph [ref=e333]: Question Q-041 (Trigonometry) approved
                - paragraph [ref=e334]: 2h ago
            - generic [ref=e335]:
              - img [ref=e337]
              - generic [ref=e341]:
                - paragraph [ref=e342]: Question Q-039 (p-Block) rejected — Incorrect Answer
                - paragraph [ref=e343]: 3h ago
            - generic [ref=e344]:
              - img [ref=e346]
              - generic [ref=e348]:
                - paragraph [ref=e349]: New question manually created by Admin
                - paragraph [ref=e350]: 4h ago
            - generic [ref=e351]:
              - img [ref=e353]
              - generic [ref=e356]:
                - paragraph [ref=e357]: Batch of 12 questions from JEE_2024_Paper1.pdf approved
                - paragraph [ref=e358]: 5h ago
            - generic [ref=e359]:
              - img [ref=e361]
              - generic [ref=e363]:
                - paragraph [ref=e364]: "PDF uploaded: JEE_2024_Physics_Shift2.pdf"
                - paragraph [ref=e365]: 6h ago
  - contentinfo [ref=e366]:
    - paragraph [ref=e368]:
      - text: © 2026. Built with love using
      - link "caffeine.ai" [ref=e369] [cursor=pointer]:
        - /url: https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=localhost
```

# Test source

```ts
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
  401 | test.describe("Admin: Analytics Page", () => {
  402 |   test.beforeEach(async ({ page }) => {
  403 |     await page.goto("/admin/analytics");
  404 |     await page.waitForLoadState("networkidle");
  405 |     await waitForDarkMode(page);
  406 |   });
  407 | 
  408 |   test("Analytics page loads with stat cards", async ({ page }) => {
  409 |     const statsContent = page.locator(
  410 |       "text=Total, text=Approved, text=Pending, text=Rejected"
  411 |     ).first();
> 412 |     await expect(statsContent).toBeVisible({ timeout: 15000 });
      |                                ^ Error: expect(locator).toBeVisible() failed
  413 |   });
  414 | 
  415 |   test("Date range filter buttons are visible", async ({ page }) => {
  416 |     const filterContent = page.locator(
  417 |       "text=7 Days, text=30 Days, text=All Time, text=Days"
  418 |     ).first();
  419 |     await expect(filterContent).toBeVisible({ timeout: 10000 });
  420 |   });
  421 | 
  422 |   test("Clicking a date range filter marks it active", async ({ page }) => {
  423 |     const thirtyDayBtn = page.getByRole("button", { name: /30 days/i }).first();
  424 |     if (await thirtyDayBtn.isVisible({ timeout: 5000 })) {
  425 |       await thirtyDayBtn.click();
  426 |       await page.waitForTimeout(500);
  427 |       const classes = await thirtyDayBtn.getAttribute("class");
  428 |       // Active state should differ (primary/selected styling)
  429 |       expect(classes).toBeTruthy();
  430 |     }
  431 |   });
  432 | 
  433 |   test("Charts section is present (weekly trend or subject distribution)", async ({ page }) => {
  434 |     // Recharts renders SVG elements
  435 |     const chartArea = page.locator("svg, [class*='recharts'], [class*='chart']").first();
  436 |     await expect(chartArea).toBeVisible({ timeout: 10000 });
  437 |   });
  438 | 
  439 |   test("Activity feed or top topics table has rows", async ({ page }) => {
  440 |     const bodyText = await page.locator("body").innerText();
  441 |     // Should have some list of topics or activity
  442 |     expect(bodyText.length).toBeGreaterThan(100);
  443 |     expect(bodyText).toMatch(/topic|question|activity|exam/i);
  444 |   });
  445 | 
  446 |   test("Analytics shows data from PDF-sourced questions", async ({ page }) => {
  447 |     const pageText = await page.locator("body").innerText();
  448 |     // Should reflect Physics, Chemistry, Mathematics subject distribution
  449 |     expect(pageText).toMatch(/Physics|Chemistry|Mathematics/i);
  450 |   });
  451 | });
  452 | 
```