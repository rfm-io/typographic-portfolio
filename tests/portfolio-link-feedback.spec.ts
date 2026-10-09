import { expect, test } from "@playwright/test";

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`text links share a color-only hover and immediate keyboard focus (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    for (const route of ["/", "/about", "/project/1"]) {
      await page.goto(route);
      await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
      const links = page.locator(':is(#portfolio-top, #about-top, #project-top) a:not(.portfolio-project-card)')
        .filter({ visible: true });
      for (const link of await links.all()) {
        await page.mouse.move(0, 0);
        await link.scrollIntoViewIfNeeded();
        const style = () => link.evaluate((element) => {
          const css = getComputedStyle(element);
          return {
            color: css.color, opacity: css.opacity, decoration: css.textDecorationLine,
            properties: css.transitionProperty, durations: css.transitionDuration,
          };
        });
        await expect.poll(async () => (await style()).color).toBe("rgb(206, 206, 206)");
        await link.hover();
        await expect.poll(style).toEqual({
          color: "rgb(166, 166, 166)", opacity: "1", decoration: "none",
          properties: "opacity, color", durations: "0.1s, 0.2s",
        });
        await page.mouse.move(0, 0);
        await expect.poll(async () => (await style()).color).toBe("rgb(206, 206, 206)");
      }
      const link = links.first();
      await page.keyboard.press("Tab");
      await link.focus();
      await expect(link).toBeFocused();
      expect(await link.evaluate((element) => {
        const css = getComputedStyle(element);
        return { duration: css.transitionDuration, focusVisible: element.matches(":focus-visible") };
      })).toEqual({ duration: "0s", focusVisible: true });
    }
  });
}

test("touch devices do not retain text-link hover colors and the active tab remains distinct", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:5000",
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const about = page.getByRole("link", { name: "About", exact: true }).filter({ visible: true });
    await about.hover();
    expect(await about.evaluate((element) => {
      const css = getComputedStyle(element);
      return { color: css.color, opacity: css.opacity, decoration: css.textDecorationLine };
    })).toEqual({ color: "rgb(206, 206, 206)", opacity: "1", decoration: "none" });
    await expect(page.getByRole("button", { name: "WORK", exact: true })).toHaveCSS("text-decoration-line", "underline");
    await about.tap();
    await expect(page).toHaveURL(/\/about$/);
  } finally {
    await context.close();
  }
});
