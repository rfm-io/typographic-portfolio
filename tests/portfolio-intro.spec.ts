import { expect, test } from "@playwright/test";

for (const width of [1280, 390]) {
  test(`visible content loads directly and offscreen cards wait to reveal (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");

    await expect(page.locator("[data-intro-playing], [data-route-playing]")).toHaveCount(0);
    const visible = page.locator("#project-1-description");
    await expect(visible).not.toHaveAttribute("data-reveal-pending");
    expect(await visible.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        opacity: style.opacity,
        transform: style.transform,
        filter: style.filter,
        animation: style.animationName,
      };
    })).toEqual({ opacity: "1", transform: "none", filter: "none", animation: "none" });

    const offscreen = page.locator("#project-3-description");
    await expect(offscreen).toHaveAttribute("data-reveal-pending", "");
    await expect(page.locator('a[href="/project/3"] [data-scroll-reveal="true"]')).toHaveCount(1);
  });

  test(`case-study navigation keeps visible content still and offscreen story ready to reveal (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.locator('a.portfolio-project-card[href="/project/1"]').click();
    await expect(page).toHaveURL(/\/project\/1$/);
    await expect(page.locator("[data-intro-playing], [data-route-playing]")).toHaveCount(0);

    const title = page.locator("#project-top h1");
    await expect(title).toBeVisible();
    expect(await title.evaluate((element) => ({
      animation: getComputedStyle(element).animationName,
      opacity: getComputedStyle(element).opacity,
      transform: getComputedStyle(element).transform,
      filter: getComputedStyle(element).filter,
    }))).toEqual({ animation: "none", opacity: "1", transform: "none", filter: "none" });

    const story = page.locator(".case-study-story [data-scroll-text]").last();
    await expect(story).toHaveAttribute("data-reveal-pending", "");
    const storyImage = page.locator("main [data-scroll-reveal]").last();
    await expect(storyImage).toHaveAttribute("data-revealed", "false");
  });
}

test("mobile tab changes show the selected panel without an entrance animation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  for (const [name, selector] of [
    ["INFO", "#portfolio-top > aside"],
    ["CV", '[data-portfolio-scroll="cv"]'],
    ["WORK", ".portfolio-project-card"],
  ] as const) {
    await page.getByRole("button", { name, exact: true }).click();
    const panel = page.locator(selector).first();
    await expect(panel).toBeVisible();
    expect(await panel.evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
  }
});
