import { expect, test } from "@playwright/test";

for (const native of [true, false]) {
  for (const width of [1280, 390]) {
    for (const reducedMotion of ["no-preference", "reduce"] as const) {
      test(`first destination frames remain readable (native=${native}, width=${width}, motion=${reducedMotion})`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        await page.emulateMedia({ reducedMotion });
        await page.addInitScript((useNative) => {
          sessionStorage.setItem("portfolio-intro-seen", "true");
          if (!useNative) (document as any).startViewTransition = undefined;
        }, native);
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.goto("/");

        // The destination hero is deliberately late: text and wayfinding must
        // never depend on its network response or decode.
        let releaseImage!: () => void;
        const imageGate = new Promise<void>((resolve) => { releaseImage = resolve; });
        await page.route("**/project-2.png", async (route) => {
          await imageGate;
          await route.continue();
        });
        await page.evaluate(() => {
          const frames: { titleOpacity: string; titleFilter: string; contentOpacity: number; imageState: string | null; roots: number }[] = [];
          (window as any).transitionFrames = frames;
          (window as any).nativeCalls = 0;
          const start = document.startViewTransition?.bind(document);
          if (start) document.startViewTransition = (update) => {
            (window as any).nativeCalls++;
            return start(update);
          };
          window.addEventListener("pushState", () => {
            const until = performance.now() + 650;
            const sample = () => {
              const title = document.querySelector("#project-top h1");
              const content = document.querySelector("#project-top aside p");
              if (title && content) frames.push({
                titleOpacity: getComputedStyle(title).opacity,
                titleFilter: getComputedStyle(title).filter,
                contentOpacity: Number(getComputedStyle(content).opacity),
                imageState: document.querySelector("#project-top [data-image-state]")?.getAttribute("data-image-state") ?? null,
                roots: document.querySelectorAll("#project-top, #portfolio-top").length,
              });
              if (performance.now() < until) requestAnimationFrame(sample);
            };
            requestAnimationFrame(sample);
          });
        });

        try {
          await page.locator(".portfolio-project-card").nth(1).click();
          await expect(page.locator("h1")).toHaveText("Second Project");
          await page.waitForTimeout(700);
          const { frames, nativeCalls } = await page.evaluate(() => ({
            frames: (window as any).transitionFrames as { titleOpacity: string; titleFilter: string; contentOpacity: number; imageState: string; roots: number }[],
            nativeCalls: (window as any).nativeCalls,
          }));
          expect(frames.length).toBeGreaterThan(2);
          expect(frames[0].imageState).toBe("loading");
          expect(nativeCalls).toBe(0);
          for (const frame of frames) {
            expect(frame.titleOpacity).toBe("1");
            expect(frame.titleFilter).toBe("none");
            expect(frame.contentOpacity).toBeGreaterThanOrEqual(0.85);
            expect(frame.roots).toBe(1);
          }
          await expect(page.locator("[data-route-playing]")).toHaveCount(0);
          await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
          expect(await page.evaluate(() => document.getAnimations().filter(
            (animation) => (animation.effect as KeyframeEffect)?.pseudoElement,
          ).length)).toBe(0);
          expect(errors).toEqual([]);
        } finally {
          releaseImage();
        }
      });
    }

    test(`rapid navigation and resizing keep the latest header clear (native=${native}, width=${width})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      if (!native) await page.addInitScript(() => { (document as any).startViewTransition = undefined; });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto("/");
      await page.locator(".portfolio-project-thumbnail").first().click();
      await page.evaluate(() => {
        history.pushState(null, "", "/project/2");
        history.pushState(null, "", "/project/3");
      });
      await page.setViewportSize({ width: width + 10, height: 800 });
      await expect(page.locator("h1")).toHaveText("New Project");
      expect(await page.locator("h1").evaluate((element) => ({
        opacity: getComputedStyle(element).opacity, filter: getComputedStyle(element).filter,
      }))).toEqual({ opacity: "1", filter: "none" });
      await expect(page.locator("[data-route-playing]")).toHaveCount(0);
      await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
      await expect.poll(() => page.evaluate(() => document.getAnimations().filter(
        (animation) => (animation.effect as KeyframeEffect)?.pseudoElement,
      ).length)).toBe(0);
      expect(errors).toEqual([]);
    });
  }
}
