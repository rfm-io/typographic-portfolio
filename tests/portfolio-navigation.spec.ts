import { expect, test, type Page } from "@playwright/test";

const projectRoutes = {
  first: "/project/1",
  second: "/project/2",
} as const;

function trackBrowserErrors(page: Page) {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`console.error: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => {
    errors.push(`pageerror: ${error.message}`);
  });

  return errors;
}

async function expectHealthyNavigation(page: Page) {
  await expect(page.locator("a a")).toHaveCount(0);
}

test("portfolio links and project navigation keep working", async ({ page }) => {
  const browserErrors = trackBrowserErrors(page);

  await page.goto("/");
  await expectHealthyNavigation(page);

  await page.locator(`a[href="${projectRoutes.first}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.first}$`));
  await expectHealthyNavigation(page);

  await page.getByRole("link", { name: "Portfolio", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expectHealthyNavigation(page);

  await page.locator(`a[href="${projectRoutes.second}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.second}$`));
  await expectHealthyNavigation(page);

  await page.getByRole("link", { name: "Test Project →", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.first}$`));
  await expectHealthyNavigation(page);

  await page.getByRole("link", { name: "Next Project →", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.second}$`));
  await expectHealthyNavigation(page);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("link", { name: "← BACK", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expectHealthyNavigation(page);

  expect(browserErrors, browserErrors.join("\n")).toEqual([]);
});