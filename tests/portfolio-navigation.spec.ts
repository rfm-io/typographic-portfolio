import { expect, test, type Page } from "@playwright/test";

const projectRoutes = {
  first: "/project/1",
  second: "/project/2",
  third: "/project/3",
} as const;

const directProjectVisits = [
  {
    name: "the first case study",
    route: projectRoutes.first,
    breadcrumb: "CASE STUDY: SONY CI WORKFLOW",
    title: "Designing a Seamless VFX Workflow for Film Production",
  },
  {
    name: "the second case study",
    route: projectRoutes.second,
    breadcrumb: "CASE STUDY: SECOND PROJECT",
    title: "Second Project",
  },
  {
    name: "the third case study",
    route: projectRoutes.third,
    breadcrumb: "CASE STUDY: NEW PROJECT",
    title: "New Project",
  },
] as const;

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

for (const { name, route, breadcrumb, title } of directProjectVisits) {
  test(`directly loads ${name}`, async ({ page }) => {
    const browserErrors = trackBrowserErrors(page);

    await page.goto(route);
    await expect(page).toHaveURL(new RegExp(`${route}$`));
    await expect(page.getByRole("main").getByText(breadcrumb, { exact: false })).toBeVisible();
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    const colors = await page.locator("aside").evaluate((aside) => ({
      aside: getComputedStyle(aside).backgroundColor,
      body: getComputedStyle(document.body).backgroundColor,
    }));
    expect(colors.aside).toBe(colors.body);
    const headerColor = await page.locator("main > div").first().evaluate(
      (header) => getComputedStyle(header).backgroundColor,
    );
    expect(headerColor).toBe(colors.body);
    await expectHealthyNavigation(page);

    expect(browserErrors, browserErrors.join("\n")).toEqual([]);
  });
}

test("case-study rails match the portfolio and stay readable on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.goto("/");
  const homeRailWidth = await page.locator("aside").evaluate((aside) => aside.getBoundingClientRect().width);

  await page.goto(projectRoutes.first);
  const projectRailWidth = await page.locator("aside").evaluate((aside) => aside.getBoundingClientRect().width);
  expect(projectRailWidth).toBe(homeRailWidth);

  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of Object.values(projectRoutes)) {
    await page.goto(route);
    const layout = await page.evaluate(() => ({
      body: getComputedStyle(document.body).backgroundColor,
      header: getComputedStyle(document.querySelector(".md\\:hidden")!).backgroundColor,
      navigation: getComputedStyle(document.querySelector(".fixed.bottom-0")!).backgroundColor,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    }));
    expect(layout.header).toBe(layout.body);
    expect(layout.navigation).toBe(layout.body);
    expect(layout.overflow).toBe(false);
    await expect(page.getByRole("link", { name: "← BACK", exact: true })).toBeVisible();
  }
});

test("project navigation sits in the details rail and omits unavailable directions", async ({ page }) => {
  for (const [index, route] of Object.values(projectRoutes).entries()) {
    await page.goto(route);
    const desktopNavigation = page.locator('aside nav[aria-label="Project navigation"]');
    await expect(desktopNavigation).toBeVisible();
    await expect(page.locator('main nav[aria-label="Project navigation"]')).toBeHidden();
    await expect(desktopNavigation.getByRole("link", { name: "← Previous Project" })).toHaveCount(index === 0 ? 0 : 1);
    await expect(desktopNavigation.getByRole("link", { name: "Next Project →" })).toHaveCount(index === 2 ? 0 : 1);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  for (const [index, route] of Object.values(projectRoutes).entries()) {
    await page.goto(route);
    await expect(page.locator('aside nav[aria-label="Project navigation"]')).toBeHidden();
    const mobileNavigation = page.locator('main nav[aria-label="Project navigation"]');
    await expect(mobileNavigation).toBeVisible();
    await expect(mobileNavigation.getByRole("link", { name: "← Previous Project" })).toHaveCount(index === 0 ? 0 : 1);
    await expect(mobileNavigation.getByRole("link", { name: "Next Project →" })).toHaveCount(index === 2 ? 0 : 1);
  }
});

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

  await page.getByRole("link", { name: "← Previous Project", exact: true }).click();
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