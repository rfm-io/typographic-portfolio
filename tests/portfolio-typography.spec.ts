import { expect, test, type Locator } from "@playwright/test";

async function expectProse(elements: Locator, size: number) {
  expect(await elements.count()).toBeGreaterThan(0);
  for (const element of await elements.all()) {
    await expect(element).toHaveCSS("font-family", /DM Sans/);
    await expect(element).toHaveCSS("font-size", `${size}px`);
    await expect(element).toHaveCSS("text-align", "start");
    await expect(element).toHaveCSS("text-wrap-style", "pretty");
    const metrics = await element.evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        width: node.getBoundingClientRect().width,
        cap: parseFloat(style.maxWidth),
        leading: parseFloat(style.lineHeight) / parseFloat(style.fontSize),
      };
    });
    expect(metrics.width).toBeLessThanOrEqual(metrics.cap + 1);
    expect(metrics.leading).toBeCloseTo(1.65, 2);
  }
}

for (const width of [1280, 768, 390, 320]) {
  test(`prose and interface typography stay distinct and reflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const size = width < 768 ? 11 : 12;
    await page.goto("/");
    await expectProse(page.locator(".portfolio-project-card p"), size);
    await expect(page.locator(".portfolio-project-card span[id]").first()).toHaveCSS("font-family", /DM Mono/);
    await expect(page.getByRole("heading", { name: "Work", exact: true })).toHaveCSS("font-size", `${size * 1.125}px`);
    if (width < 768) await page.getByRole("button", { name: "INFO", exact: true }).click();
    await expectProse(page.locator('[data-portfolio-scroll="info"] p'), size);
    await expect(page.locator("aside h1")).toHaveCSS("font-family", /DM Sans/);
    await expect(page.locator("aside time")).toHaveCSS("font-family", /DM Mono/);
    if (width < 768) await page.getByRole("button", { name: "CV", exact: true }).click();
    await expect(page.getByRole("region", { name: "CV", exact: true })).toHaveCSS("font-family", /DM Mono/);

    for (const route of ["/project/1", "/project/2", "/project/3"]) {
      await page.goto(route);
      await expectProse(page.locator(".case-study-story p, .case-study-story ul"), size);
      await expect(page.locator("aside dd").first()).toHaveCSS("font-family", /DM Mono/);
      await expect(page.locator(".case-study-story h3").first()).toHaveCSS("font-family", /DM Mono/);
      await expect(page.locator(".case-study-story h3").first()).toHaveCSS("font-size", `${size * 1.125}px`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  });
}

test("the requested DM Sans italic faces are included for prose emphasis", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[href*="fonts.googleapis.com/css2"]')).toHaveAttribute(
    "href", /DM\+Sans:ital,wght@0,400;0,500;0,700;1,400;1,500;1,700/,
  );
  await expect(page.locator(".portfolio-project-card em").first()).toHaveCSS("font-style", "italic");
});
