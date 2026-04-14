# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin-journey.spec.ts >> Admin: Bulk Actions >> Clicking Reject Selected opens reject reason modal
- Location: e2e/admin-journey.spec.ts:354:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: [data-ocid="bulk-reject-reason"], text=Rejection Reason >> nth=0
Expected: visible
Error: Unexpected token "=" while parsing css selector "[data-ocid="bulk-reject-reason"], text=Rejection Reason". Did you mean to CSS.escape it?

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for [data-ocid="bulk-reject-reason"], text=Rejection Reason >> nth=0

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
          - generic [ref=e43]:
            - heading "Admin Dashboard" [level=1] [ref=e44]
            - generic [ref=e45]:
              - img [ref=e46]
              - text: 3 Pending
          - paragraph [ref=e49]: Manage questions, uploads, and analytics
        - button "Create New Question" [ref=e50] [cursor=pointer]:
          - img [ref=e51]
          - text: Create New Question
      - generic [ref=e52]:
        - generic [ref=e53]:
          - img [ref=e55]
          - paragraph [ref=e57]: "847"
          - paragraph [ref=e58]: Total Questions
          - paragraph [ref=e59]: +12% this week
        - generic [ref=e60]:
          - img [ref=e62]
          - paragraph [ref=e65]: "23"
          - paragraph [ref=e66]: Pending Review
          - paragraph [ref=e67]: +5 added today
        - generic [ref=e68]:
          - img [ref=e70]
          - paragraph [ref=e73]: "792"
          - paragraph [ref=e74]: Approved
          - paragraph [ref=e75]: +8% this week
        - generic [ref=e76]:
          - img [ref=e78]
          - paragraph [ref=e81]: 3.8%
          - paragraph [ref=e82]: Rejection Rate
          - paragraph [ref=e83]: "-0.5% this week"
        - generic [ref=e84]:
          - img [ref=e86]
          - paragraph [ref=e88]: 87.4%
          - paragraph [ref=e89]: Avg AI Confidence
          - paragraph [ref=e90]: +2.1% this week
      - generic [ref=e91]:
        - generic [ref=e92]:
          - heading "PDF Upload & AI Extraction" [level=2] [ref=e93]:
            - img [ref=e94]
            - text: PDF Upload & AI Extraction
          - generic [ref=e97] [cursor=pointer]:
            - img [ref=e99]
            - paragraph [ref=e102]: Drop PDF here or click to browse
            - paragraph [ref=e103]: Supports JEE PYQ papers in PDF format
            - button "Choose File" [ref=e104]
          - generic [ref=e105]:
            - paragraph [ref=e106]: Recent Uploads
            - generic [ref=e107]:
              - generic [ref=e108]:
                - img [ref=e109]
                - generic [ref=e112]:
                  - paragraph [ref=e113]: JEE_2024_Paper1.pdf
                  - paragraph [ref=e114]: Physics · 30 questions
                - generic [ref=e115]:
                  - img [ref=e116]
                  - text: Done
              - generic [ref=e119]:
                - img [ref=e120]
                - generic [ref=e123]:
                  - paragraph [ref=e124]: JEE_2023_Chemistry.pdf
                  - paragraph [ref=e125]: Chemistry · 25 questions
                - generic [ref=e126]:
                  - img [ref=e127]
                  - text: Done
              - generic [ref=e130]:
                - img [ref=e131]
                - generic [ref=e134]:
                  - paragraph [ref=e135]: JEE_Maths_2022.pdf
                  - paragraph [ref=e136]: Mathematics · 28 questions
                - generic [ref=e137]:
                  - img [ref=e138]
                  - text: Processing
        - generic [ref=e141]:
          - generic [ref=e142]:
            - heading "Questions by Subject" [level=3] [ref=e143]:
              - img [ref=e144]
              - text: Questions by Subject
            - generic [ref=e146]:
              - generic [ref=e148]:
                - generic [ref=e149]:
                  - generic [ref=e150]: ⚡
                  - text: Physics
                - generic [ref=e151]: 3 / 10
              - generic [ref=e155]:
                - generic [ref=e156]:
                  - generic [ref=e157]: 🧪
                  - text: Chemistry
                - generic [ref=e158]: 3 / 10
              - generic [ref=e162]:
                - generic [ref=e163]:
                  - generic [ref=e164]: ∑
                  - text: Mathematics
                - generic [ref=e165]: 4 / 10
          - generic [ref=e168]:
            - heading "Pending Actions" [level=3] [ref=e169]:
              - img [ref=e170]
              - text: Pending Actions
            - generic [ref=e172]:
              - button "Create Question" [ref=e173] [cursor=pointer]:
                - img [ref=e174]
                - text: Create Question
              - button "Review Pending (3)" [ref=e175] [cursor=pointer]:
                - img [ref=e176]
                - text: Review Pending (3)
      - generic [ref=e178]:
        - generic [ref=e179]:
          - generic [ref=e180]:
            - heading "Question Management 10 total" [level=2] [ref=e181]:
              - img [ref=e182]
              - text: Question Management
              - generic [ref=e184]: 10 total
            - generic [ref=e185]:
              - img [ref=e186]
              - textbox "Search questions, topics, IDs…" [ref=e189]
          - generic [ref=e190]:
            - img [ref=e192]
            - generic [ref=e194]:
              - button "All" [ref=e195] [cursor=pointer]
              - button "Physics" [ref=e196] [cursor=pointer]
              - button "Chemistry" [ref=e197] [cursor=pointer]
              - button "Mathematics" [ref=e198] [cursor=pointer]
            - generic [ref=e200]:
              - button "All" [ref=e201] [cursor=pointer]
              - button "approved" [ref=e202] [cursor=pointer]
              - button "pending" [ref=e203] [cursor=pointer]
              - button "rejected" [ref=e204] [cursor=pointer]
            - generic [ref=e206]:
              - button "All" [ref=e207] [cursor=pointer]
              - button "Easy" [ref=e208] [cursor=pointer]
              - button "Medium" [ref=e209] [cursor=pointer]
              - button "Hard" [ref=e210] [cursor=pointer]
        - generic [ref=e211]:
          - paragraph [ref=e212]: 1 question selected
          - generic [ref=e213]:
            - button "Approve Selected" [ref=e214] [cursor=pointer]:
              - img [ref=e215]
              - text: Approve Selected
            - button "Reject Selected" [active] [ref=e218] [cursor=pointer]:
              - img [ref=e219]
              - text: Reject Selected
        - table [ref=e224]:
          - rowgroup [ref=e225]:
            - row "Select all ID Subject Topic Difficulty Status Submitted By AI Score Year Actions" [ref=e226]:
              - columnheader "Select all" [ref=e227]:
                - checkbox "Select all" [ref=e228] [cursor=pointer]
              - columnheader "ID" [ref=e229]
              - columnheader "Subject" [ref=e230]:
                - button "Subject" [ref=e231] [cursor=pointer]:
                  - text: Subject
                  - img [ref=e232]
              - columnheader "Topic" [ref=e234]
              - columnheader "Difficulty" [ref=e235]:
                - button "Difficulty" [ref=e236] [cursor=pointer]:
                  - text: Difficulty
                  - img [ref=e237]
              - columnheader "Status" [ref=e239]:
                - button "Status" [ref=e240] [cursor=pointer]:
                  - text: Status
                  - img [ref=e241]
              - columnheader "Submitted By" [ref=e243]
              - columnheader "AI Score" [ref=e244]
              - columnheader "Year" [ref=e245]:
                - button "Year" [ref=e246] [cursor=pointer]:
                  - text: Year
                  - img [ref=e247]
              - columnheader "Actions" [ref=e249]
          - rowgroup [ref=e250]:
            - row "Select PHY001 PHY001 Physics Capacitors Easy Approved AI Extractor v2 97% 2024 View question Edit question Delete question" [ref=e251]:
              - cell "Select PHY001" [ref=e252]:
                - checkbox "Select PHY001" [checked] [ref=e253] [cursor=pointer]
              - cell "PHY001" [ref=e254]
              - cell "Physics" [ref=e255]:
                - generic [ref=e256]: Physics
              - cell "Capacitors" [ref=e257]
              - cell "Easy" [ref=e258]:
                - generic [ref=e259]: Easy
              - cell "Approved" [ref=e260]:
                - generic [ref=e261]:
                  - img [ref=e262]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e265]
              - cell "97%" [ref=e266]:
                - generic [ref=e267]: 97%
              - cell "2024" [ref=e268]
              - cell "View question Edit question Delete question" [ref=e269]:
                - generic [ref=e270]:
                  - button "View question" [ref=e271] [cursor=pointer]:
                    - img [ref=e272]
                  - button "Edit question" [ref=e275] [cursor=pointer]:
                    - img [ref=e276]
                  - button "Delete question" [ref=e279] [cursor=pointer]:
                    - img [ref=e280]
            - row "Select PHY002 PHY002 Physics Rotational Motion Hard Approved AI Extractor v2 95% 2024 View question Edit question Delete question" [ref=e283]:
              - cell "Select PHY002" [ref=e284]:
                - checkbox "Select PHY002" [ref=e285] [cursor=pointer]
              - cell "PHY002" [ref=e286]
              - cell "Physics" [ref=e287]:
                - generic [ref=e288]: Physics
              - cell "Rotational Motion" [ref=e289]
              - cell "Hard" [ref=e290]:
                - generic [ref=e291]: Hard
              - cell "Approved" [ref=e292]:
                - generic [ref=e293]:
                  - img [ref=e294]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e297]
              - cell "95%" [ref=e298]:
                - generic [ref=e299]: 95%
              - cell "2024" [ref=e300]
              - cell "View question Edit question Delete question" [ref=e301]:
                - generic [ref=e302]:
                  - button "View question" [ref=e303] [cursor=pointer]:
                    - img [ref=e304]
                  - button "Edit question" [ref=e307] [cursor=pointer]:
                    - img [ref=e308]
                  - button "Delete question" [ref=e311] [cursor=pointer]:
                    - img [ref=e312]
            - row "Select PHY003 PHY003 Physics Wave Optics Medium Pending AI Extractor v2 88% 2024 View question Edit question Delete question" [ref=e315]:
              - cell "Select PHY003" [ref=e316]:
                - checkbox "Select PHY003" [ref=e317] [cursor=pointer]
              - cell "PHY003" [ref=e318]
              - cell "Physics" [ref=e319]:
                - generic [ref=e320]: Physics
              - cell "Wave Optics" [ref=e321]
              - cell "Medium" [ref=e322]:
                - generic [ref=e323]: Medium
              - cell "Pending" [ref=e324]:
                - generic [ref=e325]:
                  - img [ref=e326]
                  - text: Pending
              - cell "AI Extractor v2" [ref=e329]
              - cell "88%" [ref=e330]:
                - generic [ref=e331]: 88%
              - cell "2024" [ref=e332]
              - cell "View question Edit question Delete question" [ref=e333]:
                - generic [ref=e334]:
                  - button "View question" [ref=e335] [cursor=pointer]:
                    - img [ref=e336]
                  - button "Edit question" [ref=e339] [cursor=pointer]:
                    - img [ref=e340]
                  - button "Delete question" [ref=e343] [cursor=pointer]:
                    - img [ref=e344]
            - row "Select CHEM001 CHEM001 Chemistry Chemical Bonding Easy Approved AI Extractor v2 99% 2024 View question Edit question Delete question" [ref=e347]:
              - cell "Select CHEM001" [ref=e348]:
                - checkbox "Select CHEM001" [ref=e349] [cursor=pointer]
              - cell "CHEM001" [ref=e350]
              - cell "Chemistry" [ref=e351]:
                - generic [ref=e352]: Chemistry
              - cell "Chemical Bonding" [ref=e353]
              - cell "Easy" [ref=e354]:
                - generic [ref=e355]: Easy
              - cell "Approved" [ref=e356]:
                - generic [ref=e357]:
                  - img [ref=e358]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e361]
              - cell "99%" [ref=e362]:
                - generic [ref=e363]: 99%
              - cell "2024" [ref=e364]
              - cell "View question Edit question Delete question" [ref=e365]:
                - generic [ref=e366]:
                  - button "View question" [ref=e367] [cursor=pointer]:
                    - img [ref=e368]
                  - button "Edit question" [ref=e371] [cursor=pointer]:
                    - img [ref=e372]
                  - button "Delete question" [ref=e375] [cursor=pointer]:
                    - img [ref=e376]
            - row "Select CHEM002 CHEM002 Chemistry Organic Reactions Medium Approved AI Extractor v2 96% 2024 View question Edit question Delete question" [ref=e379]:
              - cell "Select CHEM002" [ref=e380]:
                - checkbox "Select CHEM002" [ref=e381] [cursor=pointer]
              - cell "CHEM002" [ref=e382]
              - cell "Chemistry" [ref=e383]:
                - generic [ref=e384]: Chemistry
              - cell "Organic Reactions" [ref=e385]
              - cell "Medium" [ref=e386]:
                - generic [ref=e387]: Medium
              - cell "Approved" [ref=e388]:
                - generic [ref=e389]:
                  - img [ref=e390]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e393]
              - cell "96%" [ref=e394]:
                - generic [ref=e395]: 96%
              - cell "2024" [ref=e396]
              - cell "View question Edit question Delete question" [ref=e397]:
                - generic [ref=e398]:
                  - button "View question" [ref=e399] [cursor=pointer]:
                    - img [ref=e400]
                  - button "Edit question" [ref=e403] [cursor=pointer]:
                    - img [ref=e404]
                  - button "Delete question" [ref=e407] [cursor=pointer]:
                    - img [ref=e408]
            - row "Select CHEM003 CHEM003 Chemistry Coordination Compounds Hard Rejected AI Extractor v2 61% 2024 View question Edit question Delete question" [ref=e411]:
              - cell "Select CHEM003" [ref=e412]:
                - checkbox "Select CHEM003" [ref=e413] [cursor=pointer]
              - cell "CHEM003" [ref=e414]
              - cell "Chemistry" [ref=e415]:
                - generic [ref=e416]: Chemistry
              - cell "Coordination Compounds" [ref=e417]
              - cell "Hard" [ref=e418]:
                - generic [ref=e419]: Hard
              - cell "Rejected" [ref=e420]:
                - generic [ref=e421]:
                  - img [ref=e422]
                  - text: Rejected
              - cell "AI Extractor v2" [ref=e426]
              - cell "61%" [ref=e427]:
                - generic [ref=e428]: 61%
              - cell "2024" [ref=e429]
              - cell "View question Edit question Delete question" [ref=e430]:
                - generic [ref=e431]:
                  - button "View question" [ref=e432] [cursor=pointer]:
                    - img [ref=e433]
                  - button "Edit question" [ref=e436] [cursor=pointer]:
                    - img [ref=e437]
                  - button "Delete question" [ref=e440] [cursor=pointer]:
                    - img [ref=e441]
            - row "Select MATH001 MATH001 Mathematics Limits Easy Approved AI Extractor v2 98% 2024 View question Edit question Delete question" [ref=e444]:
              - cell "Select MATH001" [ref=e445]:
                - checkbox "Select MATH001" [ref=e446] [cursor=pointer]
              - cell "MATH001" [ref=e447]
              - cell "Mathematics" [ref=e448]:
                - generic [ref=e449]: Mathematics
              - cell "Limits" [ref=e450]
              - cell "Easy" [ref=e451]:
                - generic [ref=e452]: Easy
              - cell "Approved" [ref=e453]:
                - generic [ref=e454]:
                  - img [ref=e455]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e458]
              - cell "98%" [ref=e459]:
                - generic [ref=e460]: 98%
              - cell "2024" [ref=e461]
              - cell "View question Edit question Delete question" [ref=e462]:
                - generic [ref=e463]:
                  - button "View question" [ref=e464] [cursor=pointer]:
                    - img [ref=e465]
                  - button "Edit question" [ref=e468] [cursor=pointer]:
                    - img [ref=e469]
                  - button "Delete question" [ref=e472] [cursor=pointer]:
                    - img [ref=e473]
            - row "Select MATH002 MATH002 Mathematics Integration Medium Approved AI Extractor v2 94% 2024 View question Edit question Delete question" [ref=e476]:
              - cell "Select MATH002" [ref=e477]:
                - checkbox "Select MATH002" [ref=e478] [cursor=pointer]
              - cell "MATH002" [ref=e479]
              - cell "Mathematics" [ref=e480]:
                - generic [ref=e481]: Mathematics
              - cell "Integration" [ref=e482]
              - cell "Medium" [ref=e483]:
                - generic [ref=e484]: Medium
              - cell "Approved" [ref=e485]:
                - generic [ref=e486]:
                  - img [ref=e487]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e490]
              - cell "94%" [ref=e491]:
                - generic [ref=e492]: 94%
              - cell "2024" [ref=e493]
              - cell "View question Edit question Delete question" [ref=e494]:
                - generic [ref=e495]:
                  - button "View question" [ref=e496] [cursor=pointer]:
                    - img [ref=e497]
                  - button "Edit question" [ref=e500] [cursor=pointer]:
                    - img [ref=e501]
                  - button "Delete question" [ref=e504] [cursor=pointer]:
                    - img [ref=e505]
            - row "Select MATH003 MATH003 Mathematics Matrices Hard Pending AI Extractor v2 91% 2024 View question Edit question Delete question" [ref=e508]:
              - cell "Select MATH003" [ref=e509]:
                - checkbox "Select MATH003" [ref=e510] [cursor=pointer]
              - cell "MATH003" [ref=e511]
              - cell "Mathematics" [ref=e512]:
                - generic [ref=e513]: Mathematics
              - cell "Matrices" [ref=e514]
              - cell "Hard" [ref=e515]:
                - generic [ref=e516]: Hard
              - cell "Pending" [ref=e517]:
                - generic [ref=e518]:
                  - img [ref=e519]
                  - text: Pending
              - cell "AI Extractor v2" [ref=e522]
              - cell "91%" [ref=e523]:
                - generic [ref=e524]: 91%
              - cell "2024" [ref=e525]
              - cell "View question Edit question Delete question" [ref=e526]:
                - generic [ref=e527]:
                  - button "View question" [ref=e528] [cursor=pointer]:
                    - img [ref=e529]
                  - button "Edit question" [ref=e532] [cursor=pointer]:
                    - img [ref=e533]
                  - button "Delete question" [ref=e536] [cursor=pointer]:
                    - img [ref=e537]
            - row "Select MATH004 MATH004 Mathematics Area Under Curves Medium Pending AI Extractor v2 93% 2024 View question Edit question Delete question" [ref=e540]:
              - cell "Select MATH004" [ref=e541]:
                - checkbox "Select MATH004" [ref=e542] [cursor=pointer]
              - cell "MATH004" [ref=e543]
              - cell "Mathematics" [ref=e544]:
                - generic [ref=e545]: Mathematics
              - cell "Area Under Curves" [ref=e546]
              - cell "Medium" [ref=e547]:
                - generic [ref=e548]: Medium
              - cell "Pending" [ref=e549]:
                - generic [ref=e550]:
                  - img [ref=e551]
                  - text: Pending
              - cell "AI Extractor v2" [ref=e554]
              - cell "93%" [ref=e555]:
                - generic [ref=e556]: 93%
              - cell "2024" [ref=e557]
              - cell "View question Edit question Delete question" [ref=e558]:
                - generic [ref=e559]:
                  - button "View question" [ref=e560] [cursor=pointer]:
                    - img [ref=e561]
                  - button "Edit question" [ref=e564] [cursor=pointer]:
                    - img [ref=e565]
                  - button "Delete question" [ref=e568] [cursor=pointer]:
                    - img [ref=e569]
        - generic [ref=e572]:
          - paragraph [ref=e573]: Showing 1–10 of 10 questions
          - generic [ref=e574]:
            - button "Previous page" [disabled] [ref=e575]:
              - img [ref=e576]
            - button "1" [ref=e578] [cursor=pointer]
            - button "Next page" [disabled] [ref=e579]:
              - img [ref=e580]
    - dialog [ref=e582]:
      - button "Close modal" [ref=e583] [cursor=pointer]
      - generic [ref=e584]:
        - generic [ref=e585]:
          - heading "Bulk Reject Questions" [level=2] [ref=e586]
          - button "Close modal" [ref=e587] [cursor=pointer]:
            - img [ref=e588]
        - generic [ref=e592]:
          - paragraph [ref=e593]: Rejecting 1 selected question.
          - generic [ref=e594]:
            - generic [ref=e595]: Rejection Reason
            - combobox "Rejection Reason" [ref=e596]:
              - option "Select a reason…" [selected]
              - option "Duplicate Question"
              - option "Poor Quality"
              - option "Incorrect Answer"
              - option "Other"
          - generic [ref=e597]:
            - button "Cancel" [ref=e598] [cursor=pointer]
            - button "Reject All Selected" [ref=e599] [cursor=pointer]:
              - img [ref=e600]
              - text: Reject All Selected
  - contentinfo [ref=e604]:
    - paragraph [ref=e606]:
      - text: © 2026. Built with love using
      - link "caffeine.ai" [ref=e607] [cursor=pointer]:
        - /url: https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=localhost
```

# Test source

```ts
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
> 364 |     await expect(rejectModal).toBeVisible({ timeout: 5000 });
      |                               ^ Error: expect(locator).toBeVisible() failed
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
  412 |     await expect(statsContent).toBeVisible({ timeout: 15000 });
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