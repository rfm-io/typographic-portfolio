import { expect, test } from "@playwright/test";

for (const width of [1280, 390]) {
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    test(`in-view content is immediate and late images do not fade (${width}px, ${reducedMotion})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.emulateMedia({ reducedMotion });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto("/");
      let release!: () => void;
      const imageGate = new Promise<void>((resolve) => { release = resolve; });
      await page.route("**/project-2.png", async (route) => {
        await imageGate;
        await route.continue();
      });
      try {
        const immediate = await page.locator(".portfolio-project-card").nth(1).evaluate((card) => {
          (card as HTMLAnchorElement).click();
          return {
            title: document.querySelector("h1")?.textContent,
            roots: document.querySelectorAll("#project-top, #portfolio-top").length,
            transitionMarkers: document.querySelectorAll("[data-intro-playing], [data-route-playing]").length,
          };
        });
        expect(immediate.title).toBe("Second Project");
        expect(immediate.roots).toBe(1);
        expect(immediate.transitionMarkers).toBe(0);
        const visibleText = await page.locator("#project-top [data-scroll-text]").evaluateAll((elements) =>
          elements.filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.top < innerHeight && rect.bottom > 0 && rect.left < innerWidth && rect.right > 0;
          }).map((element) => {
            const style = getComputedStyle(element);
            return {
              opacity: style.opacity,
              filter: style.filter,
              transform: style.transform,
              animation: style.animationName,
            };
          }));
        expect(visibleText.length).toBeGreaterThan(0);
        expect(visibleText.every((item) => item.opacity === "1" && item.filter === "none"
          && item.transform === "none" && item.animation === "none")).toBe(true);
        const hero = page.locator("#project-top [data-image-state]").first();
        await expect(hero).toHaveAttribute("data-image-state", "loading");
        const before = await hero.boundingBox();
        expect(before!.height).toBeGreaterThan(100);
        expect(await hero.evaluate((element) => getComputedStyle(element.parentElement!).backgroundColor))
          .toBe("rgba(0, 0, 0, 0)");
        const frame = hero.locator(".portfolio-image-frame");
        expect(await frame.evaluate((element) => ({
          opacity: getComputedStyle(element).opacity,
          duration: getComputedStyle(element).transitionDuration,
          animations: element.getAnimations().length,
        }))).toEqual({ opacity: "1", duration: "0s", animations: 0 });
        const identity = await page.locator("#project-top").evaluate((root) =>
          [root, ...root.querySelectorAll("h1, aside p, .fixed.bottom-0 a")]
            .map((element) => {
              const css = getComputedStyle(element);
              return { filter: css.filter, opacity: css.opacity, backdrop: css.backdropFilter };
            }));
        expect(identity.every((item) => item.filter === "none"
          && item.opacity === "1" && item.backdrop === "none")).toBe(true);
        if (width === 390) {
          const box = (await page.locator("#project-top > .fixed.bottom-0").boundingBox())!;
          expect(box.y + box.height).toBe(844);
        }
        release();
        await expect(hero).toHaveAttribute("data-image-state", "loaded");
        expect(await hero.boundingBox()).toEqual(before);
        await expect(page.locator("[data-page-focus], .portfolio-page-focus")).toHaveCount(0);
        expect(errors).toEqual([]);
      } finally {
        release();
      }
    });
  }

  test(`rapid route changes and Back/Forward keep one clear live page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await page.locator(".portfolio-project-card").first().click();
    const titles = await page.evaluate(() => ["/project/2", "/project/3"].map((path) => {
      history.pushState(null, "", path);
      return document.querySelector("h1")?.textContent;
    }));
    expect(titles).toEqual(["Second Project", "New Project"]);
    await page.goBack();
    await expect(page.locator("h1")).toHaveText("Second Project");
    await page.goForward();
    await expect(page.locator("h1")).toHaveText("New Project");
    await page.setViewportSize({ width: width + 10, height: 800 });
    await expect(page.locator("#project-top, #portfolio-top")).toHaveCount(1);
    await expect(page.locator("[data-page-focus], .portfolio-page-focus, [data-intro-playing]")).toHaveCount(0);
    await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
    expect(await page.evaluate(() => document.getAnimations().filter(
      (animation) => (animation.effect as KeyframeEffect)?.pseudoElement,
    ).length)).toBe(0);
    expect(errors).toEqual([]);
  });
}
