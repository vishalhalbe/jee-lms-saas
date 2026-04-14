import type { Page } from "@playwright/test";

/** Navigate to the login page and wait for it to be ready */
export async function navigateToLogin(page: Page): Promise<void> {
  await page.goto("/login");
  await page.waitForLoadState("networkidle");
  await page.waitForSelector('input[type="email"]', { timeout: 10000 });
}

/** Fill login form and submit — app uses mock auth so any credentials work */
export async function loginAsStudent(page: Page): Promise<void> {
  await navigateToLogin(page);
  await page.fill('input[type="email"]', "arjun.sharma@gmail.com");
  await page.fill('input[type="password"]', "Test@123");
  // Find submit button
  const submitBtn = page.locator('button[type="submit"]').first();
  await submitBtn.click();
  await waitForPage(page, "/dashboard");
}

/** Navigate directly to the admin dashboard */
export async function navigateToAdmin(page: Page): Promise<void> {
  await page.goto("/admin");
  await page.waitForLoadState("networkidle");
}

/** Wait for URL to contain the given path segment */
export async function waitForPage(page: Page, path: string): Promise<void> {
  await page.waitForURL(`**${path}**`, { timeout: 15000 });
  await page.waitForLoadState("networkidle");
}

/** Wait for the dark class to be applied to the HTML element */
export async function waitForDarkMode(page: Page): Promise<void> {
  await page.waitForFunction(
    () => document.documentElement.classList.contains("dark"),
    { timeout: 5000 },
  );
}

/** Dismiss any visible toast notification */
export async function dismissToast(page: Page): Promise<void> {
  const toast = page.locator("[data-sonner-toast]").first();
  if (await toast.isVisible()) {
    const closeBtn = toast.locator("button[aria-label*='close'], button[data-close-button]").first();
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
    }
  }
}

/** Click the first element matching a data-ocid attribute */
export async function clickByOcid(page: Page, ocid: string): Promise<void> {
  await page.locator(`[data-ocid="${ocid}"]`).click();
}

/** Wait for element with data-ocid to be visible */
export async function waitForOcid(page: Page, ocid: string): Promise<void> {
  await page.locator(`[data-ocid="${ocid}"]`).waitFor({ state: "visible", timeout: 10000 });
}
