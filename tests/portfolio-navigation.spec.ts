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
    breadcrumb: "Sony Ci Workflow",
    title: "Designing a Seamless VFX Workflow for Film Production",
  },
  {
    name: "the second case study",
    route: projectRoutes.second,
    breadcrumb: "Second Project",
    title: "Second Project",
  },
  {
    name: "the third case study",
    route: projectRoutes.third,
    breadcrumb: "New Project",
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
    const breadcrumbs = page.locator("#project-top > div:first-child span, main > div:first-child span");
    await expect(breadcrumbs).toHaveCount(2);
    for (const breadcrumbElement of await breadcrumbs.all()) {
      await expect(breadcrumbElement).not.toContainText("CASE STUDY:");
    }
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

test("project navigation is mobile-only, follows the story, and omits unavailable directions", async ({ page }) => {
  for (const [index, route] of Object.values(projectRoutes).entries()) {
    await page.setViewportSize({ width: 1280, height: 844 });
    await page.goto(route);
    await expect(page.getByText(/^Case study \/ 0\d+$/)).toHaveCount(0);
    await expect(page.locator('aside nav[aria-label="Project navigation"]')).toHaveCount(0);
    await expect(page.locator('main nav[aria-label="Project navigation"]')).toBeHidden();

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('aside nav[aria-label="Project navigation"]')).toBeHidden();
    const mobileNavigation = page.locator('main nav[aria-label="Project navigation"]');
    await expect(mobileNavigation).toBeVisible();
    await expect(mobileNavigation.getByRole("link", { name: "← Previous" })).toHaveCount(index === 0 ? 0 : 1);
    await expect(mobileNavigation.getByRole("link", { name: "Next →" })).toHaveCount(index === 2 ? 0 : 1);
    const rowHeights = await page.evaluate(() => ({
      nav: document.querySelector('main nav[aria-label="Project navigation"]')!.getBoundingClientRect().height,
      footer: document.querySelector("main footer > div")!.getBoundingClientRect().height,
    }));
    expect(rowHeights.nav).toBe(rowHeights.footer);
  }

  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(projectRoutes.second);
  const narrowRowHeights = await page.evaluate(() => ({
    nav: document.querySelector('main nav[aria-label="Project navigation"]')!.getBoundingClientRect().height,
    footer: document.querySelector("main footer > div")!.getBoundingClientRect().height,
  }));
  expect(narrowRowHeights.nav).toBe(narrowRowHeights.footer);
});

test("portfolio links and project navigation keep working", async ({ page }) => {
  const browserErrors = trackBrowserErrors(page);

  await page.goto("/");
  await expectHealthyNavigation(page);

  await page.getByText("Sony Pictures needed to transform", { exact: false }).click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.first}$`));
  await expectHealthyNavigation(page);

  await page.getByRole("main").getByRole("link", { name: "WORK", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expectHealthyNavigation(page);

  await page.locator(`a[href="${projectRoutes.second}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.second}$`));
  await expectHealthyNavigation(page);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("link", { name: "← Previous", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.first}$`));
  await expectHealthyNavigation(page);

  await page.getByRole("link", { name: "Next →", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.second}$`));
  await expectHealthyNavigation(page);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("link", { name: "← BACK", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expectHealthyNavigation(page);

  expect(browserErrors, browserErrors.join("\n")).toEqual([]);
});

test("case studies open at the top when entered from the portfolio or another project", async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");

    const lastProject = page.locator(`a[href="${projectRoutes.third}"]`).first();
    await lastProject.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await lastProject.click();
    await expect(page).toHaveURL(new RegExp(`${projectRoutes.third}$`));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator('aside nav[aria-label="Project navigation"]')).toHaveCount(0);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await page.getByRole("link", { name: "← Previous", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${projectRoutes.second}$`));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
});

test("mobile portfolio tabs keep the project links accessible", async ({ page }) => {
  const browserErrors = trackBrowserErrors(page);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("button", { name: "WORK", exact: true })).toHaveClass(
    /underline/,
  );
  await expect(
    page.getByRole("link", { name: "1. Sony Ci Workflow", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "2. Second Project", exact: true }),
  ).toBeVisible();
  await expectHealthyNavigation(page);

  await page.getByRole("button", { name: "INFO", exact: true }).click();
  await expect(page.getByText("Roque Montez", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "1. Sony Ci Workflow", exact: true }),
  ).toBeHidden();
  await expectHealthyNavigation(page);

  await page.getByRole("button", { name: "CV", exact: true }).click();
  await expect(page.getByText("Education", { exact: true })).toBeVisible();
  await expect(page.getByText("Employment", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "1. Sony Ci Workflow", exact: true }),
  ).toBeHidden();
  await expectHealthyNavigation(page);

  await page.getByRole("button", { name: "WORK", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "1. Sony Ci Workflow", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "2. Second Project", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Education", { exact: true })).toBeHidden();
  await expectHealthyNavigation(page);

  await page.getByText("Sony Pictures needed to transform", { exact: false }).click();
  await expect(page).toHaveURL(new RegExp(`${projectRoutes.first}$`));

  expect(browserErrors, browserErrors.join("\n")).toEqual([]);
});
