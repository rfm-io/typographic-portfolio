import { expect, test } from "@playwright/test";

test("hover feedback follows the primary pointer, including after a tap", async ({ page, isMobile }) => {
  await page.goto("/");
  expect(await page.evaluate(() => ({
    fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
    coarse: matchMedia("(pointer: coarse)").matches,
  }))).toEqual({ fine: !isMobile, coarse: isMobile });
  const card = page.locator(".portfolio-project-card").first();
  const image = card.locator("img");
  const initialOpacity = await image.evaluate((element) => getComputedStyle(element).opacity);
  await card.hover();
  await expect.poll(() => image.evaluate((element) => getComputedStyle(element).opacity))
    .toBe(initialOpacity);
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
  await page.setViewportSize({ width: 390, height: 844 });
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
    const button = page.getByRole("button", { name: "INFO", exact: true });
    const box = (await button.boundingBox())!;
    const initialColor = await button.evaluate((element) => getComputedStyle(element).color);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const style = () => button.evaluate((element) => {
      const css = getComputedStyle(element);
      return {
        duration: css.transitionDuration,
        property: css.transitionProperty,
        transform: css.transform,
        transformScale: new DOMMatrixReadOnly(css.transform).a,
        opacity: css.opacity,
      };
    });
    const properties = reducedMotion === "reduce" ? "opacity, color" : "transform, color";
    expect(await style()).toMatchObject({
      duration: "0.1s, 0.2s",
      property: properties,
    });
    if (!await page.evaluate(() => matchMedia("(pointer: coarse)").matches)) {
      await expect.poll(() => button.evaluate((element) => getComputedStyle(element).color))
        .toBe("rgb(166, 166, 166)");
    } else {
      expect(initialColor).toBe("rgb(206, 206, 206)");
    }
    // Mouse input deliberately holds :active for inspection; coarse-pointer
    // media queries remain in effect. This is not a physical finger measurement.
    await page.mouse.down();
    expect(await button.evaluate((element) => element.matches(":active"))).toBe(true);
    const pressedStyle = await style();
    expect(pressedStyle).toMatchObject({
      duration: "0.12s, 0.2s",
      property: properties,
    });
    if (reducedMotion === "reduce") {
      await expect.poll(async () => Number((await style()).opacity)).toBeCloseTo(0.78, 2);
      expect(pressedStyle.transform).toBe("none");
    } else {
      await expect.poll(async () => (await style()).transformScale).toBeCloseTo(0.98, 2);
      expect(pressedStyle.opacity).toBe("1");
    }
    await page.mouse.up();
    expect(await style()).toMatchObject({
      duration: "0.1s, 0.2s",
      property: properties,
    });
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
  await expect(page.locator("aside p[data-route-playing]").first()).toBeAttached();
  expect(await page.locator("h1").evaluate((element) => ({
    opacity: getComputedStyle(element).opacity, filter: getComputedStyle(element).filter,
  }))).toEqual({ opacity: "1", filter: "none" });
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

test("available native transitions never overlay the destination during preference changes", async ({ page, isMobile }) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition?.bind(document);
    (window as any).__snapshotCalls = 0;
    if (start) document.startViewTransition = ((update: () => void) => {
      (window as any).__snapshotCalls++;
      return start(update);
    }) as typeof document.startViewTransition;
  });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const card = page.locator(".portfolio-project-card").first();
  if (isMobile) await card.tap();
  else await card.click();
  await expect(page.locator("h1")).toBeVisible();
  expect(await page.evaluate(() => (window as any).__snapshotCalls)).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter(
    (animation) => !!(animation.effect as KeyframeEffect)?.pseudoElement,
  ).length)).toBe(0);
  await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
  expect(errors).toEqual([]);
});
