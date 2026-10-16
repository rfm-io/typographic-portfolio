import { expect, test } from "@playwright/test";

test("mobile panels and case-study arrivals are immediate; project arrows retain hover feedback", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "INFO", exact: true }).click();
  const activePanel = page.locator("#portfolio-top > aside");
  await expect(activePanel).toHaveCount(1);
  expect(await activePanel.evaluate((element) => getComputedStyle(element).animationName)).toBe("none");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "CV", exact: true }).click();
  const reducedMotionPanel = page.locator('[data-portfolio-scroll="cv"]');
  expect(await reducedMotionPanel.evaluate((element) => getComputedStyle(element.parentElement!).animationName))
    .toBe("none");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/project/2");
  const story = page.locator(".case-study-story");
  expect(await story.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
  }))).toEqual({ name: "none", duration: "0s" });

  const previous = page.locator('nav[aria-label="Project navigation"]:visible')
    .getByRole("link", { name: "← Previous", exact: true });
  await previous.hover();
  await expect.poll(() => previous.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41,
  )).toBeCloseTo(0, 1);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/project/2");
  const standardStory = page.locator(".case-study-story");
  expect(await standardStory.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
    delay: getComputedStyle(element).animationDelay,
    easing: getComputedStyle(element).animationTimingFunction,
  }))).toEqual({
    name: "none",
    duration: "0s",
    delay: "0s",
    easing: "ease",
  });

  const standardPrevious = page.locator('nav[aria-label="Project navigation"]:visible')
    .getByRole("link", { name: "← Previous", exact: true });
  expect(await standardPrevious.locator(".motion-arrow").evaluate(
    (element) => getComputedStyle(element).transitionDuration,
  )).toBe("0.18s");
  await standardPrevious.hover();
  await expect.poll(() => standardPrevious.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41,
  )).toBeCloseTo(-2, 1);
});

test("rapid mobile switches stay immediate", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 600 });
    await page.goto("/");
    const lastImage = page.locator('a.portfolio-project-card[href="/project/3"] [data-image-state]');
    await lastImage.scrollIntoViewIfNeeded();
    await expect(lastImage).toHaveAttribute("data-image-state", "loaded");
    await expect(lastImage).toHaveAttribute("data-revealed", "true");
    const workY = await page.evaluate(() => window.scrollY);

    // Native clicks avoid Playwright waiting for an entrance to finish before
    // the next tap, so this exercises interruption rather than settled panes.
    const switches = await page.evaluate(async () => {
      const results = [];
      for (const name of ["INFO", "CV", "WORK", "CV", "INFO", "WORK"]) {
        const button = [...document.querySelectorAll<HTMLButtonElement>("#portfolio-top button")]
          .find((element) => element.textContent?.trim() === name)!;
        button.click();
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const active = [...document.querySelector<HTMLElement>("#portfolio-top")!.children]
          .filter((element) => element.classList.contains("flex-col") || element.tagName === "ASIDE")
          .find((element) => getComputedStyle(element).display !== "none") as HTMLElement;
        const animations = active.getAnimations();
        results.push({
          activeCount: [...document.querySelector<HTMLElement>("#portfolio-top")!.children]
            .filter((element) => element.classList.contains("flex-col") || element.tagName === "ASIDE")
            .filter((element) => getComputedStyle(element).display !== "none").length,
          activeMatches: name === "INFO" ? active.tagName === "ASIDE"
            : name === "CV" ? !!active.querySelector('[data-portfolio-scroll="cv"]')
            : !!active.querySelector(".portfolio-project-card"),
          visiblePanes: [...document.querySelector("#portfolio-top")!.children]
            .filter((element) => element.classList.contains("flex-col") || element.tagName === "ASIDE")
            .filter((element) => getComputedStyle(element).display !== "none").length,
          pointerEvents: getComputedStyle(active).pointerEvents,
          animations: animations.length,
          animation: getComputedStyle(active).animationName,
        });
      }
      return results;
    });
    for (const result of switches) {
      expect(result).toEqual({
        activeCount: 1,
        activeMatches: true,
        visiblePanes: 1,
        pointerEvents: "auto",
        animations: 0,
        animation: "none",
      });
    }
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(workY, 0);
    await expect(lastImage).toHaveAttribute("data-revealed", "true");
    await expect(lastImage).toHaveAttribute("data-image-state", "loaded");
    // The link works immediately after its containing pane is selected.
    await lastImage.evaluate((element) => (element.closest("a") as HTMLAnchorElement).click());
    await expect(page).toHaveURL(/\/project\/3$/);
});
