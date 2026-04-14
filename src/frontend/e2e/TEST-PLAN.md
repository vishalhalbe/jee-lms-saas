# JEE LMS SaaS — E2E Test Plan

**Prepared by:** Test Architect  
**Date:** 2026-04-14  
**Platform:** React + TypeScript + Vite + TanStack Router  
**Test Framework:** Playwright v1.44+  
**Data Source:** 10 real questions from JEE Main 2024 (27 Jan Shift 1) PDF only

---

## 1. Testing Pyramid

```
              ┌──────────┐
              │  Visual  │  Weekly — glassmorphism, dark theme
              ├──────────┤
              │  E2E     │  Nightly — full user workflows
              ├──────────┤
              │Component │  On PR — UI interactions
              ├──────────┤
              │  Smoke   │  Every commit — critical paths
              └──────────┘
```

| Tier       | Frequency    | Speed  | Files                        |
|------------|-------------|--------|------------------------------|
| Smoke      | Every commit | < 30s  | `smoke.spec.ts`              |
| Component  | On PR        | < 60s  | `components.spec.ts`         |
| E2E        | Nightly      | < 5min | `student-journey.spec.ts`, `admin-journey.spec.ts` |
| Visual     | Weekly       | N/A    | Manual screenshot comparison |

---

## 2. Coverage Matrix

| Screen            | Smoke | Component | E2E | Visual |
|-------------------|-------|-----------|-----|--------|
| Landing           | ✓     | ✓         | ✓   | ✓      |
| Login             | ✓     | ✓         | ✓   | -      |
| Signup            | ✓     | ✓         | ✓   | -      |
| Dashboard         | ✓     | ✓         | ✓   | ✓      |
| Practice          | ✓     | ✓         | ✓   | ✓      |
| Topics            | ✓     | ✓         | ✓   | -      |
| Leaderboard       | ✓     | ✓         | ✓   | -      |
| Subscription      | ✓     | ✓         | ✓   | ✓      |
| Admin Dashboard   | ✓     | ✓         | ✓   | -      |
| Admin Editor      | ✓     | ✓         | ✓   | -      |
| Admin Analytics   | ✓     | ✓         | ✓   | -      |

---

## 3. Application Context

- **Auth Model:** Mock auth — no real authentication. All protected routes are directly accessible.
- **Data Source:** All questions come exclusively from `JEE_Main_2024_Jan27_Shift1.pdf`.
  - PHY001, PHY002, PHY003 — Physics (Capacitors, Rotational Motion, Wave Optics)
  - CHEM001, CHEM002, CHEM003 — Chemistry (Chemical Bonding, Organic Reactions, Coordination Compounds)
  - MATH001, MATH002, MATH003, MATH004 — Mathematics (Limits, Integration, Matrices, Area Under Curves)
- **Dark Theme:** Applied via `useEffect` adding `class="dark"` to `<html>`. Tests may need to wait for this.
- **Router:** TanStack Router. Pages are lazy-loaded. Use `waitForLoadState('networkidle')`.
- **Admin Questions:** Derived entirely from PDF-extracted `pyqQuestions`. No mock questions from other sources.

---

## 4. Persona Workflows

### Student Persona
1. Landing → read features → click CTA → Signup
2. Login with credentials → Dashboard
3. Dashboard → Practice → select filter → open question → answer MCQ → see feedback → reveal AI trick solution
4. Dashboard → Topics → expand subject → view high-yield badges
5. Dashboard → Leaderboard → filter by time period
6. Dashboard → Subscription → toggle billing period → open payment modal

### Admin Persona
1. Admin Dashboard → view stats → search questions
2. Admin → preview question modal → close
3. Admin → create new question → fill form → approve
4. Admin → edit existing question → modify → approve
5. Admin → select checkboxes → bulk approve/reject
6. Admin → Analytics → filter by date range

---

## 5. Test Design Principles

- **Independence:** Each test navigates fresh. No shared state between tests.
- **Resilience:** Use `data-ocid` attributes as primary selectors where available; fall back to `getByRole` or `getByText`.
- **Wait Strategy:** `waitForLoadState('networkidle')` after navigation. Use `waitForSelector` for async UI.
- **Assertions:** Prefer `toBeVisible()` over `toExist()`. Always assert meaningful content, not just element presence.
- **Timeouts:** Default 30s per action. Increase for slow pages (navigation, uploads).

---

## 6. Key Selectors Reference

| Element              | Selector                                       |
|----------------------|------------------------------------------------|
| First question card  | `[data-ocid^="question-card-"]`                |
| Filter pill (subject)| `[data-ocid="filter-subject-physics"]`         |
| MCQ option A         | `[data-ocid="option-a"]`                       |
| AI trick toggle      | `[data-ocid="trick-solution-toggle"]`          |
| Copy solution button | `[data-ocid="copy-solution-btn"]`              |
| Admin search input   | `[data-ocid="question-search"]`                |
| Add question button  | `[data-ocid="add-question-btn"]`               |
| Bulk approve button  | `[data-ocid="bulk-approve-btn"]`               |
| Preview (eye) button | `[data-ocid^="view-btn-"]`                     |
| Edit button          | `[data-ocid^="edit-btn-"]`                     |
| Editor approve btn   | `[data-ocid="editor-approve-btn"]`             |

---

## 7. Risk Areas

| Risk                              | Mitigation                                          |
|-----------------------------------|-----------------------------------------------------|
| Dark mode class timing            | Wait for `html.dark` before asserting colors        |
| Lazy-loaded pages                 | `waitForLoadState('networkidle')` after navigation  |
| Glassmorphism hard to assert CSS  | Assert class names rather than computed styles      |
| TanStack Router SPA navigation    | Use `page.goto()` + URL assertion, not link clicks  |
| Toast auto-dismiss                | Assert immediately after trigger action             |
| Accordion expand state            | Click and assert `aria-expanded` OR child visibility|

---

## 8. Data Verification

All 10 questions verified as PDF-sourced:
- Source file: `JEE_Main_2024_Jan27_Shift1.pdf`
- Submitted by: `AI Extractor v2`
- IDs: PHY001, PHY002, PHY003, CHEM001, CHEM002, CHEM003, MATH001, MATH002, MATH003, MATH004
- No `adminQuestions` mock data with legacy IDs (Q-001 through Q-018) should appear in the UI
