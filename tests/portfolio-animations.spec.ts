import { expect, test } from "@playwright/test";

test("mobile panels, case studies, and project arrows animate accessibly", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "INFO", exact: true }).click();
  const activePanel = page.locator(".mobile-tab-active");
  await expect(activePanel).toHaveCount(1);
  expect(await activePanel.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
    delay: getComputedStyle(element).animationDelay,
    easing: getComputedStyle(element).animationTimingFunction,
  }))).toEqual({
    name: "mobile-tab-panel-enter",
    duration: "0.22s",
    delay: "0s",
    easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  });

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
  )).toBeCloseTo(0, 1);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/project/2");
  const standardStory = page.locator(".case-study-story-enter");
  expect(await standardStory.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
    delay: getComputedStyle(element).animationDelay,
    easing: getComputedStyle(element).animationTimingFunction,
  }))).toEqual({
    name: "case-study-story-enter",
    duration: "0.26s",
    delay: "0s",
    easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  });

  const standardPrevious = page.locator('aside nav[aria-label="Project navigation"]')
    .getByRole("link", { name: "← Previous", exact: true });
  expect(await standardPrevious.locator(".motion-arrow").evaluate(
    (element) => getComputedStyle(element).transitionDuration,
  )).toBe("0.18s");
  await standardPrevious.hover();
  await expect.poll(() => standardPrevious.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41,
  )).toBeCloseTo(-2, 1);
});

for (const playbackRate of [1, 0.25]) {
  test(`rapid mobile switches stay immediate at ${playbackRate}x playback`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 600 });
    await page.goto("/");
    const lastImage = page.locator('a.portfolio-project-card[href="/project/3"] [data-image-state]');
    await lastImage.scrollIntoViewIfNeeded();
    await expect(lastImage).toHaveAttribute("data-image-state", "loaded");
    await expect(lastImage).toHaveAttribute("data-revealed", "true");
    const workY = await page.evaluate(() => window.scrollY);

    // Native clicks avoid Playwright waiting for an entrance to finish before
    // the next tap, so this exercises interruption rather than settled panes.
    const switches = await page.evaluate(async (rate) => {
      const results = [];
      for (const name of ["INFO", "CV", "WORK", "CV", "INFO", "WORK"]) {
        const button = [...document.querySelectorAll<HTMLButtonElement>("#portfolio-top button")]
          .find((element) => element.textContent?.trim() === name)!;
        button.click();
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const active = document.querySelector<HTMLElement>(".mobile-tab-active")!;
        const animation = active.getAnimations()[0];
        animation?.updatePlaybackRate(rate);
        const frames = (animation?.effect as KeyframeEffect | null)?.getKeyframes() ?? [];
        results.push({
          activeCount: document.querySelectorAll(".mobile-tab-active").length,
          activeMatches: name === "INFO" ? active.tagName === "ASIDE"
            : name === "CV" ? !!active.querySelector('[data-portfolio-scroll="cv"]')
            : !!active.querySelector(".portfolio-project-card"),
          visiblePanes: [...document.querySelector("#portfolio-top")!.children]
            .filter((element) => element.classList.contains("flex-col") || element.tagName === "ASIDE")
            .filter((element) => getComputedStyle(element).display !== "none").length,
          pointerEvents: getComputedStyle(active).pointerEvents,
          duration: animation?.effect?.getTiming().duration,
          delay: animation?.effect?.getTiming().delay,
          opacityOnly: frames.length > 0 && frames.every((frame) => !("transform" in frame)),
        });
      }
      return results;
    }, playbackRate);
    for (const result of switches) {
      expect(result).toEqual({
        activeCount: 1,
        activeMatches: true,
        visiblePanes: 1,
        pointerEvents: "auto",
        duration: 220,
        delay: 0,
        opacityOnly: true,
      });
    }
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(workY, 0);
    await expect(lastImage).toHaveAttribute("data-revealed", "true");
    await expect(lastImage).toHaveAttribute("data-image-state", "loaded");
    // The link works during the incoming fade, not just once it has finished.
    await lastImage.evaluate((element) => (element.closest("a") as HTMLAnchorElement).click());
    await expect(page).toHaveURL(/\/project\/3$/);
  });
}
