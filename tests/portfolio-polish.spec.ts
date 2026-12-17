import { expect, test } from "@playwright/test";

test("images reserve space and appear without a second fade after decoding", async ({ page }) => {
  let release!: () => void;
  const responseGate = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/project-1.png", async (route) => {
    await responseGate;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const card = page.locator('a.portfolio-project-card[href="/project/1"]');
  const image = card.locator("[data-image-state]");
  await expect(image).toHaveAttribute("data-image-state", "loading");
  expect(await image.evaluate((element) => getComputedStyle(element.parentElement!).backgroundColor))
    .toBe("rgba(0, 0, 0, 0)");
  await expect(image).toHaveAttribute("data-revealed", "true");
  expect(await image.locator(".portfolio-image-frame").evaluate((element) => {
    const style = getComputedStyle(element);
    return { opacity: style.opacity, transition: style.transitionProperty, duration: style.transitionDuration };
  })).toEqual({ opacity: "1", transition: "none", duration: "0s" });
  const before = await card.boundingBox();
  expect(before!.height).toBeGreaterThan(200);
  await expect(card.locator("img")).toHaveAttribute("loading", "eager");
  await expect(card.locator("img")).toHaveAttribute("fetchpriority", "high");
  await expect(page.locator('a.portfolio-project-card[href="/project/3"] img'))
    .toHaveAttribute("loading", "lazy");
  release();
  await expect(image).toHaveAttribute("data-image-state", "loaded");
  expect((await card.boundingBox())!.height).toBeCloseTo(before!.height, 1);
  await expect.poll(() => card.locator("img").evaluate((element) => element.complete))
    .toBe(true);
});

for (const width of [1280, 390]) {
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    test(`decoded images never reblank or replay a fade during navigation (${width}px, ${reducedMotion})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.emulateMedia({ reducedMotion });
      await page.goto("/");
      const card = page.locator(".portfolio-project-card").first();
      await expect(card.locator("[data-image-state]")).toHaveAttribute("data-image-state", "loaded");
      await expect.poll(() => card.locator(".portfolio-image-frame").evaluate(
        (element) => getComputedStyle(element).opacity,
      )).toBe("1");
      const arrival = await card.evaluate((element) => {
        const decode = HTMLImageElement.prototype.decode;
        (window as any).repeatDecodes = 0;
        HTMLImageElement.prototype.decode = function () {
          if (this.src.includes("project-1.png")) {
            (window as any).repeatDecodes++;
            // An unnecessary decode must not hide already-visible pixels.
            return new Promise<void>(() => {});
          }
          return decode.call(this);
        };
        (element as HTMLAnchorElement).click();
        const root = document.querySelector("#project-top [data-image-state]")!;
        const frame = root.querySelector(".portfolio-image-frame")!;
        return {
          state: root.getAttribute("data-image-state"),
          entry: root.getAttribute("data-image-entry"),
          opacity: getComputedStyle(frame).opacity,
          transition: getComputedStyle(frame).transitionProperty,
          animations: frame.getAnimations().length,
        };
      });
      expect(arrival).toEqual({
        state: "loaded", entry: null, opacity: "1", transition: "none", animations: 0,
      });
      await page.goBack();
      await expect(page.locator("#portfolio-top")).toHaveCount(1);
      const frames = await card.evaluate(async (element) => {
        const samples = [];
        for (let frame = 0; frame < 6; frame++) {
          await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
          const root = element.querySelector("[data-image-state]")!;
          const image = root.querySelector(".portfolio-image-frame")!;
          samples.push({
            state: root.getAttribute("data-image-state"),
            opacity: getComputedStyle(image).opacity,
            animations: image.getAnimations().length,
          });
        }
        return samples;
      });
      expect(frames.every((frame) => frame.state === "loaded" && frame.opacity === "1"
        && frame.animations === 0)).toBe(true);
      expect(await page.evaluate(() => (window as any).repeatDecodes)).toBe(0);
    });
  }

  test(`story images uncover upward while zooming out once at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/project/1");
    const root = page.locator("main [data-image-state]").nth(1);
    await expect(root).toHaveAttribute("data-revealed", "false");
    const moveTo = async (fraction: number) => {
      await root.evaluate((element, amount) => {
        const rect = element.getBoundingClientRect();
        const available = innerHeight - (innerWidth < 768 ? 56 : 0) - 160;
        window.scrollTo(0, scrollY + rect.top - innerHeight + (innerWidth < 768 ? 56 : 0) + 80 + Math.min(rect.height, available) * amount);
      }, fraction);
    };
    await moveTo(0.03);
    await page.waitForTimeout(150);
    await expect(root).toHaveAttribute("data-revealed", "false");
    expect(await root.locator(".portfolio-image-crop").evaluate((element) => getComputedStyle(element).clipPath))
      .toBe("inset(100% 0px 0px)");
    expect(await root.locator(".portfolio-image-zoom").evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).a))
      .toBeCloseTo(1.06, 3);
    await moveTo(0.12);
    await expect(root).toHaveAttribute("data-revealed", "true");
    await expect(root).toHaveAttribute("data-image-state", "loaded");
    const frames = await root.evaluate((element) => {
      const crop = element.querySelector<HTMLElement>(".portfolio-image-crop")!;
      const zoom = element.querySelector<HTMLElement>(".portfolio-image-zoom")!;
      const maskAnimation = crop.getAnimations()[0];
      const zoomAnimation = zoom.getAnimations()[0];
      maskAnimation.pause();
      zoomAnimation.pause();
      const samples = [0, 450, 900].map((time) => {
        maskAnimation.currentTime = time;
        zoomAnimation.currentTime = time;
        const css = getComputedStyle(crop);
        return { clip: parseFloat(css.clipPath.match(/inset\(([\d.]+)/)![1]),
          scale: new DOMMatrixReadOnly(getComputedStyle(zoom).transform).a,
          opacity: css.opacity };
      });
      maskAnimation.finish();
      zoomAnimation.finish();
      return { samples, duration: maskAnimation.effect!.getTiming().duration,
        easing: getComputedStyle(crop).transitionTimingFunction,
        property: getComputedStyle(crop).transitionProperty };
    });
    expect(frames.duration).toBe(900);
    expect(frames.easing).toBe("cubic-bezier(0.76, 0, 0.24, 1)");
    expect(frames.property).toBe("clip-path");
    expect(frames.samples[0]).toEqual({ clip: 100, scale: 1.06, opacity: "1" });
    expect(frames.samples[1].clip).toBeCloseTo(50, 0);
    expect(frames.samples[1].scale).toBeCloseTo(1.03, 3);
    expect(frames.samples[2]).toEqual({ clip: 0, scale: 1, opacity: "1" });
    await page.evaluate(() => window.scrollTo(0, 0));
    await moveTo(0.12);
    await page.waitForTimeout(100);
    expect(await root.locator(".portfolio-image-crop").evaluate((element) => element.getAnimations().length)).toBe(0);
    await expect(root).toHaveAttribute("data-revealed", "true");
  });
}

test("late scroll images start the mask and zoom together after decoding, without delaying text or layout", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/project-1.png", async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto("/project/1", { waitUntil: "domcontentloaded" });
  const card = page.locator("main [data-image-state]").nth(1);
  const root = card;
  const before = (await card.boundingBox())!;
  await card.scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute("data-revealed", "true");
  await expect(root).toHaveAttribute("data-image-state", "loading");
  expect(await root.locator(".portfolio-image-crop").evaluate((element) => getComputedStyle(element).clipPath))
    .toBe("inset(100% 0px 0px)");
  await expect(page.getByRole("heading", { name: "My role & engagement", exact: true })).toBeVisible();
  release();
  await expect(root).toHaveAttribute("data-image-state", "loaded");
  expect((await card.boundingBox())!.height).toBeCloseTo(before.height, 1);
  expect(await root.locator(".portfolio-image-crop").evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0.9s");
  expect(await root.locator(".portfolio-image-zoom").evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0.9s");
  expect(await root.locator(".portfolio-image-frame").evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
});

test("images taller than the viewport still reveal; changing preference removes an active mask and zoom", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 360 });
  await page.goto("/project/1");
  const root = page.locator(".portfolio-image-root").nth(2);
  await expect(root).toHaveAttribute("data-revealed", "false");
  await root.scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute("data-revealed", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await root.locator(".portfolio-image-crop").evaluate((element) => getComputedStyle(element).clipPath)).toBe("none");
  expect(await root.locator(".portfolio-image-zoom").evaluate((element) => getComputedStyle(element).transform)).toBe("none");
  expect(await root.locator(".portfolio-image-crop").evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0.12s");
});

test("failed images have a quiet accessible fallback without collapsing", async ({ page }) => {
  await page.route("**/project-1.png", (route) => route.abort());
  await page.goto("/");
  const card = page.locator('a.portfolio-project-card[href="/project/1"]');
  await expect(card.locator("[data-image-state]")).toHaveAttribute("data-image-state", "error");
  await expect(card.getByRole("status")).toContainText("Image unavailable");
  expect((await card.boundingBox())!.height).toBeGreaterThan(200);
  await expect(card).toHaveAccessibleName(/Sony Ci Workflow/);
  await card.click();
  await expect(page).toHaveURL(/\/project\/1$/);
  await expect(page.locator("main [data-image-state]").first())
    .toHaveAttribute("data-image-state", "error");
  await expect(page.getByRole("main").getByRole("status").first())
    .toContainText("Image unavailable");
});

for (const width of [1280, 390]) {
  test(`portfolio return links and browser Back restore the browsing position at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const lastCard = page.locator('a.portfolio-project-card[href="/project/3"]');
    await lastCard.scrollIntoViewIfNeeded();
    const savedY = await page.evaluate(() => window.scrollY);
    expect(savedY).toBeGreaterThan(100);
    await lastCard.click();
    await expect(page).toHaveURL(/\/project\/3$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    if (width < 768) {
      await page.getByRole("link", { name: "← BACK", exact: true }).click();
      await expect(page.getByRole("button", { name: "WORK", exact: true })).toHaveClass(/underline/);
    } else {
      await page.getByRole("main").getByRole("link", { name: "WORK", exact: true }).click();
    }
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(savedY, 0);

    // Reopen without scrolling to ensure browser Back follows the same path.
    await lastCard.click();
    await expect(page).toHaveURL(/\/project\/3$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(savedY, 0);
  });
}

test("mobile panes remember Work and the independently scrolled CV", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/");
  await page.locator('a.portfolio-project-card[href="/project/3"]').scrollIntoViewIfNeeded();
  const workY = await page.evaluate(() => window.scrollY);
  await page.getByRole("button", { name: "CV", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  const cv = page.locator('[data-portfolio-scroll="cv"]');
  await cv.evaluate((element) => { element.scrollTop = 180; });
  await expect.poll(() => cv.evaluate((element) => element.scrollTop)).toBe(180);
  await page.getByRole("button", { name: "INFO", exact: true }).click();
  await page.getByRole("button", { name: "CV", exact: true }).click();
  await expect.poll(() => cv.evaluate((element) => element.scrollTop)).toBe(180);
  await page.getByRole("button", { name: "WORK", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(workY, 0);
});

test("below-the-fold images reveal once and reading text is never hidden", async ({ page }) => {
  await page.goto("/");
  const lastImage = page.locator('a.portfolio-project-card[href="/project/3"] [data-image-state]');
  await expect(lastImage).toHaveAttribute("data-revealed", "false");
  expect(await lastImage.locator(".portfolio-image-crop").evaluate((element) => getComputedStyle(element).clipPath))
    .toBe("inset(100% 0px 0px)");
  await page.locator('a.portfolio-project-card[href="/project/3"]').scrollIntoViewIfNeeded();
  await expect(lastImage).toHaveAttribute("data-revealed", "true");
  await expect(lastImage).toHaveAttribute("data-image-state", "loaded");
  expect(await lastImage.locator(".portfolio-image-crop").evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      duration: style.transitionDuration,
      delay: style.transitionDelay,
      easing: style.transitionTimingFunction,
    };
  })).toEqual({
    duration: "0.9s",
    delay: "0s",
    easing: "cubic-bezier(0.76, 0, 0.24, 1)",
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(lastImage).toHaveAttribute("data-revealed", "true");
  await page.goto("/project/1");
  const visual = page.locator('[data-image-state]').nth(1);
  await expect(visual).toHaveAttribute("data-revealed", "false");
  await visual.scrollIntoViewIfNeeded();
  await expect(visual).toHaveAttribute("data-revealed", "true");
  await expect(page.getByRole("heading", { name: "Overview", exact: true })).toBeVisible();
});

test("cached images and changing project image sources settle into a loaded state", async ({ page }) => {
  await page.goto("/");
  await page.locator('a.portfolio-project-card[href="/project/1"]').click();
  const hero = page.locator("main [data-image-state]").first();
  await expect(hero).toHaveAttribute("data-image-state", "loaded");
  await expect(hero.locator("img")).toHaveAttribute("alt", "Ci Workflow project illustration");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("main").getByRole("link", { name: "Next →", exact: true }).click();
  await expect(hero).toHaveAttribute("data-image-state", "loaded");
  await expect(hero.locator("img")).toHaveAttribute("alt", "Second project placeholder");
});

test("keyboard focus and keyboard presses remain immediate without scaling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const info = page.getByRole("button", { name: "INFO", exact: true });
  await expect(info).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(info).toBeFocused();
  await page.keyboard.down("Space");
  expect(await info.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
  await page.keyboard.up("Space");
  await expect(page.locator("aside")).toBeVisible();
  await expect(info).toBeFocused();
});

test("touch presses give feedback without sticky image zoom, and reduced motion removes movement", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:5173",
  });
  const page = await context.newPage();
  try {
    await page.goto("/");
    const info = page.getByRole("button", { name: "INFO", exact: true });
    const box = (await info.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await expect.poll(() => info.evaluate((element) => {
      return new DOMMatrixReadOnly(getComputedStyle(element).transform).a;
    })).toBeCloseTo(0.98, 2);
    await page.mouse.up();
    await page.getByRole("button", { name: "WORK", exact: true }).tap();
    const firstImage = page.locator('a.portfolio-project-card[href="/project/1"] img');
    expect(await firstImage.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
    expect(await firstImage.evaluate((element) => getComputedStyle(element).opacity)).toBe("0.75");
    expect(await firstImage.evaluate((element) => getComputedStyle(element).filter)).toContain("brightness(0.7)");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    expect(await info.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
    await page.mouse.up();
    await page.getByRole("button", { name: "WORK", exact: true }).tap();
    const lastImage = page.locator('a.portfolio-project-card[href="/project/3"] [data-image-state]');
    await lastImage.scrollIntoViewIfNeeded();
    await expect(lastImage).toHaveAttribute("data-revealed", "true");
    expect(await lastImage.locator(".portfolio-image-zoom").evaluate(
      (element) => getComputedStyle(element).transform,
    )).toBe("none");
    expect(await lastImage.locator(".portfolio-image-crop").evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    )).toBe("0.12s");
    expect(await lastImage.locator(".portfolio-image-frame").evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    )).toBe("0s");
  } finally {
    await context.close();
  }
});
