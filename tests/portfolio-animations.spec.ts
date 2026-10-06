import { expect, test } from "@playwright/test";

test("mobile panels, case studies, and project arrows animate accessibly", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "INFO", exact: true }).click();
  const activePanel = page.locator(".mobile-tab-active");
  await expect(activePanel).toHaveCount(1);
  expect(await activePanel.evaluate((element) => getComputedStyle(element).animationName))
    .toBe("mobile-tab-panel-enter");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "CV", exact: true }).click();
  const reducedMotionPanel = page.locator(".mobile-tab-active");
  expect(await reducedMotionPanel.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
  }))).toEqual({ name: "mobile-tab-panel-enter", duration: "0.12s" });

  await page.setViewportSize({ width: 1280, height: 844 });
  await page.goto("/project/2");
  const story = page.locator(".case-study-story-enter");
  expect(await story.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
  }))).toEqual({ name: "case-study-story-reduced-enter", duration: "0.12s" });

  const previous = page.locator('aside nav[aria-label="Project navigation"]')
    .getByRole("link", { name: "← Previous", exact: true });
  await previous.hover();
  await expect.poll(() => previous.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41,
  )).toBeCloseTo(-1, 1);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/project/2");
  const standardStory = page.locator(".case-study-story-enter");
  expect(await standardStory.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
  }))).toEqual({ name: "case-study-story-enter", duration: "0.18s" });

  const standardPrevious = page.locator('aside nav[aria-label="Project navigation"]')
    .getByRole("link", { name: "← Previous", exact: true });
  await standardPrevious.hover();
  await expect.poll(() => standardPrevious.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41,
  )).toBeCloseTo(-2, 1);
});
