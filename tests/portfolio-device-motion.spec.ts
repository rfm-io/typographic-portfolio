import { expect, test } from "@playwright/test";

test("hover feedback follows the primary pointer, including after a tap", async ({ page, isMobile }) => {
  await page.goto("/");
  expect(await page.evaluate(() => ({
    fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
    coarse: matchMedia("(pointer: coarse)").matches,
  }))).toEqual({ fine: !isMobile, coarse: isMobile });
  const card = page.locator(".portfolio-project-card").first();
  const image = card.locator("img");
  await card.hover();
  await expect.poll(() => image.evaluate((element) => getComputedStyle(element).opacity))
    .toBe(isMobile ? "0.75" : "1");
  if (isMobile) {
    await expect(page.locator(".portfolio-pointer-label[data-visible]")).toHaveCount(0);
    await page.getByRole("button", { name: "INFO", exact: true }).tap();
    await page.getByRole("button", { name: "WORK", exact: true }).tap();
    await expect.poll(() => image.evaluate((element) => getComputedStyle(element).opacity)).toBe("0.75");
    await card.tap();
  } else {
    await expect(page.locator(".portfolio-pointer-label")).toHaveAttribute("data-visible", "");
    await card.click();
  }
  await expect(page.locator("h1")).toBeVisible();
  const next = page.locator('nav[aria-label="Project navigation"]:visible')
    .getByRole("link", { name: "Next →", exact: true }).first();
  await next.hover();
  await expect.poll(() => next.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41,
  )).toBeCloseTo(isMobile ? 0 : 2, 1);
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`press timing remains asymmetric on both pointer types (${reducedMotion})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    const button = page.getByRole("button", { name: "WORK", exact: true });
    const box = (await button.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const style = () => button.evaluate((element) => {
      const css = getComputedStyle(element);
      return { duration: css.transitionDuration, property: css.transitionProperty };
    });
    const property = reducedMotion === "reduce" ? "opacity" : "transform";
    expect(await style()).toEqual({ duration: "0.1s", property });
    // Mouse input deliberately holds :active for inspection; coarse-pointer
    // media queries remain in effect. This is not a physical finger measurement.
    await page.mouse.down();
    expect(await button.evaluate((element) => element.matches(":active"))).toBe(true);
    expect(await style()).toEqual({ duration: "0.12s", property });
    await page.mouse.up();
    expect(await style()).toEqual({ duration: "0.1s", property });
  });
}

test("unsupported routes use incoming-only decoration and clear it on a live preference change", async ({ page, isMobile }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, "startViewTransition", { value: undefined, configurable: true });
    new MutationObserver((records) => {
      for (const { target } of records) {
        const element = target as HTMLElement;
        if (!element.hasAttribute("data-route-playing")) continue;
        for (const animation of element.getAnimations()) {
          animation.pause();
          animation.currentTime = 160;
        }
      }
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-route-playing"] });
  });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const card = page.locator(".portfolio-project-card").first();
  if (isMobile) await card.tap();
  else await card.click();
  await expect(page.locator("h1[data-route-playing]")).toBeAttached();
  await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.getAnimations().some(
    (animation) => !!(animation.effect as KeyframeEffect)?.pseudoElement,
  ))).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
  await expect.poll(() => page.locator("h1").evaluate((element) => ({
    animations: element.getAnimations().length,
    filter: getComputedStyle(element).filter,
    transform: getComputedStyle(element).transform,
  }))).toEqual({ animations: 0, filter: "none", transform: "none" });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("a live preference change skips a real native outgoing snapshot and releases source names", async ({ page, isMobile }) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition?.bind(document);
    if (!start) return;
    (window as any).__snapshot = { supported: true, ready: false, finished: false, sources: [] };
    document.startViewTransition = ((update: () => void) => {
      const state = (window as any).__snapshot;
      state.sources = [...document.querySelectorAll<HTMLElement>('[style*="view-transition-name"]')];
      const transition = start(update);
      transition.ready.then(() => {
        for (const animation of document.getAnimations()) {
          if ((animation.effect as KeyframeEffect)?.pseudoElement?.startsWith("::view-transition-old")) {
            animation.pause();
            animation.currentTime = 100;
          }
        }
        state.ready = true;
      }).catch(() => {});
      transition.finished.then(() => { state.finished = true; }).catch(() => {});
      return transition;
    }) as typeof document.startViewTransition;
  });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  test.skip(!await page.evaluate(() => !!document.startViewTransition), "Engine has no native view transitions; fallback is covered separately.");
  const card = page.locator(".portfolio-project-card").first();
  if (isMobile) await card.tap();
  else await card.click();
  await expect.poll(() => page.evaluate(() => (window as any).__snapshot.ready)).toBe(true);
  expect(await page.evaluate(() => (window as any).__snapshot.sources.length)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.getAnimations().some(
    (animation) => (animation.effect as KeyframeEffect)?.pseudoElement?.startsWith("::view-transition-old"),
  ))).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => page.evaluate(() => (window as any).__snapshot.finished)).toBe(true);
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter(
    (animation) => !!(animation.effect as KeyframeEffect)?.pseudoElement,
  ).length)).toBe(0);
  expect(await page.evaluate(() => (window as any).__snapshot.sources.every(
    (element: HTMLElement) => !element.style.getPropertyValue("view-transition-name"),
  ))).toBe(true);
  await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
  expect(errors).toEqual([]);
});
