import { expect, test } from "@playwright/test";

test("portfolio micro-interactions are subtle and respect reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.goto("/");

  const projectCard = page.locator('a[href="/project/1"]').first();
  const image = projectCard.locator("img");
  expect(await image.evaluate((element) => getComputedStyle(element).transitionDuration))
    .toBe("0.22s, 0.22s, 0.22s");
  expect(await projectCard.evaluate((element) => getComputedStyle(element).transitionDuration))
    .toBe("0.12s");
  await projectCard.hover();
  await expect.poll(() => image.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe("none");

  await page.goto("/project/2");
  const story = page.locator(".case-study-story-enter");
  await expect(story).toHaveCount(1);
  expect(await story.evaluate((element) => getComputedStyle(element).animationName))
    .toBe("case-study-story-enter");

  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await story.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
  }))).toEqual({ name: "case-study-story-reduced-enter", duration: "0.12s" });

  const nextLink = page.locator("aside").getByRole("link", { name: "Next →", exact: true });
  await nextLink.hover();
  await expect.poll(() => nextLink.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41,
  )).toBeCloseTo(0, 1);

  await page.goto("/");
  const reducedMotionImage = page.locator('a[href="/project/1"]').first().locator("img");
  await page.locator('a[href="/project/1"]').first().hover();
  const reducedMotionStyles = await reducedMotionImage.evaluate((element) => {
    const style = getComputedStyle(element);
    return { transitionDuration: style.transitionDuration, transform: style.transform };
  });
  expect(reducedMotionStyles.transitionDuration.split(",").every((duration) => duration.trim() === "0.12s")).toBe(true);
  expect(reducedMotionStyles.transform).toBe("none");
});