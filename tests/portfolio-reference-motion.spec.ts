import { expect, test, type Locator } from "@playwright/test";

async function expectPointerWithinViewport(label: Locator) {
  await expect(label).toHaveAttribute("data-visible", "");
  await expect(label).toHaveCSS("opacity", "1");
  // Sample the actual rendered bounds during trailing, not just its final target.
  const samples = await label.evaluate(async (element) => {
    const bounds = [];
    for (let frame = 0; frame < 20; frame++) {
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      const rect = element.getBoundingClientRect();
      bounds.push({ left: rect.left, top: rect.top,
        rightMargin: innerWidth - rect.right, bottomMargin: innerHeight - rect.bottom });
    }
    return bounds;
  });
  for (const bounds of samples) {
    for (const margin of Object.values(bounds)) expect(margin).toBeGreaterThanOrEqual(8);
  }
}

for (const width of [720, 1600]) {
  test(`mouse label stays readable at thumbnail and viewport edges at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 600 });
    await page.goto("/");
    const card = page.locator(".portfolio-project-card").last();
    const thumbnail = card.locator(".portfolio-project-thumbnail");
    const label = page.locator(".portfolio-pointer-label");
    const header = await page.locator(".inset-divider:visible").first().boundingBox();
    const bottomEdge = width < 768
      ? (await page.getByRole("button", { name: "WORK", exact: true }).locator("..").locator("..").boundingBox())!.y - 2
      : 598;
    // Keep actual input outside the sticky header and narrow-screen navigation.
    // Scroll the final thumbnail to the top and bottom of the usable viewport.
    for (const top of [header!.y + header!.height + 2, 440]) {
      await page.mouse.move(0, 0);
      await thumbnail.evaluate(async (element, top) => {
        window.scrollTo(0, scrollY + element.getBoundingClientRect().top - top);
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      }, top);
      const box = (await thumbnail.boundingBox())!;
      const bottom = Math.min(box.y + box.height - 2, bottomEdge);
      for (const point of [
        { x: box.x + 2, y: box.y + 2 },
        { x: box.x + box.width - 2, y: box.y + 2 },
        { x: box.x + 2, y: bottom },
        { x: box.x + box.width - 2, y: bottom },
      ]) {
        await page.mouse.move(point.x, point.y);
        await expectPointerWithinViewport(label);
      }
    }
    if (width === 720) {
      await expect.poll(() => label.evaluate((element) =>
        innerWidth - element.getBoundingClientRect().right)).toBeCloseTo(8, 3);
    } else {
      await expect.poll(() => label.evaluate((element) =>
        innerHeight - element.getBoundingClientRect().bottom)).toBeCloseTo(8, 3);
    }
    expect(await label.evaluate((element) => {
      const css = getComputedStyle(element);
      const tokens = getComputedStyle(document.documentElement);
      const probe = document.createElement("span");
      probe.style.backgroundColor = tokens.getPropertyValue("--foreground");
      probe.style.color = tokens.getPropertyValue("--background");
      return { background: css.backgroundColor, text: css.color,
        foregroundToken: probe.style.backgroundColor, backgroundToken: probe.style.color,
        pointerEvents: css.pointerEvents };
    })).toEqual({
      background: "rgb(206, 206, 206)", text: "rgb(34, 34, 34)",
      foregroundToken: "rgb(206, 206, 206)", backgroundToken: "rgb(34, 34, 34)",
      pointerEvents: "none",
    });
    // Hit-test and click through the visible label where it overlaps the
    // thumbnail, rather than clicking somewhere beside it.
    const box = (await card.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, width === 720 ? bottomEdge - 50 : bottomEdge);
    await expectPointerWithinViewport(label);
    const click = await label.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
      return { x, y, href: document.elementFromPoint(x, y)?.closest("a")?.getAttribute("href") };
    });
    expect(click.href).toBe(await card.getAttribute("href"));
    await page.mouse.click(click.x, click.y);
    await expect(page).toHaveURL(/\/project\/3$/);
    await expect(label).toHaveCount(0);
  });

  test(`mouse label hides on resize and scroll and resumes on re-entry at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 600 });
    await page.goto("/");
    const card = page.locator(".portfolio-project-card").first();
    const label = page.locator(".portfolio-pointer-label");
    const enterCard = async () => {
      const box = (await card.boundingBox())!;
      // Locator.hover() can auto-scroll a tall thumbnail and deliver a scroll
      // event after pointermove, correctly hiding the label under test.
      await page.mouse.move(box.x + 40, Math.max(110, box.y + 40));
    };
    await enterCard();
    await expectPointerWithinViewport(label);
    for (const nextWidth of [width === 720 ? 1600 : 720, width]) {
      await page.setViewportSize({ width: nextWidth, height: nextWidth === 720 ? 480 : 700 });
      await expect(label).not.toHaveAttribute("data-visible");
      await expect(label).toHaveCSS("opacity", "0");
      const stopped = await label.getAttribute("style");
      await page.evaluate(() => new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      expect(await label.getAttribute("style")).toBe(stopped);
      // Force a new move even if resizing leaves the pointer over this card.
      await page.mouse.move(0, 0);
      await enterCard();
      await expectPointerWithinViewport(label);
    }
    const scrollBefore = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 120);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(scrollBefore);
    await expect(label).not.toHaveAttribute("data-visible");
    await expect(label).toHaveCSS("opacity", "0");
    // With no new mouse movement, scrolling back must not resurrect the label.
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(label).not.toHaveAttribute("data-visible");
    await page.mouse.move(0, 0);
    await enterCard();
    await expectPointerWithinViewport(label);
    await page.mouse.move(0, 0);
    await expect(label).toHaveCSS("opacity", "0");
    await enterCard();
    await expectPointerWithinViewport(label);
    const box = (await card.boundingBox())!;
    await page.mouse.click(box.x + 40, box.y + 40);
    await expect(page).toHaveURL(/\/project\/1$/);
    await expect(label).toHaveCount(0);
  });
}

for (const width of [1280, 390]) {
  test(`offscreen summary and story reveals are one-time and geometry stays stable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 600 });
    await page.goto("/");
    const summary = page.locator("#project-3-description");
    await expect(summary).toHaveAttribute("data-reveal-pending", "");
    await summary.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      window.scrollTo(0, scrollY + rect.top - innerHeight + 56 + rect.height * 0.2);
    });
    await expect(summary).not.toHaveAttribute("data-reveal-pending");
    await expect.poll(() => summary.evaluate((element) => getComputedStyle(element).opacity)).toBe("1");
    await page.evaluate(() => window.scrollTo(0, 0));
    await summary.scrollIntoViewIfNeeded();
    expect(await summary.evaluate((element) => element.getAnimations().length)).toBe(0);
    await page.goto("/project/1");
    const section = page.locator("[data-scroll-text]").filter({ has: page.getByRole("heading", { name: "Design challenges", exact: true }) });
    await expect(section).toHaveAttribute("data-reveal-pending", "");
    // Small incremental scrolling preserves the presentation budget, unlike a
    // fast reading jump which deliberately settles decorations.
    await section.evaluate(async (element) => {
      const destination = Math.ceil(scrollY + element.getBoundingClientRect().top - innerHeight + 240);
      for (let step = 0; step < 200 && scrollY < destination; step++) {
        window.scrollTo(0, Math.min(destination, scrollY + 120));
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      }
    });
    await expect(section).toHaveAttribute("data-scroll-playing", "");
    const geometry = await section.evaluate((element) => {
      const animation = element.getAnimations()[0];
      animation.pause();
      const duration = animation.effect!.getTiming().duration;
      const frames = (animation.effect as KeyframeEffect).getKeyframes();
      const parent = element.parentElement!.getBoundingClientRect();
      animation.currentTime = 0;
      const startHeight = element.getBoundingClientRect().height;
      animation.finish();
      return { duration, frames, startHeight, endHeight: element.getBoundingClientRect().height,
        parentHeight: parent.height, finalParentHeight: element.parentElement!.getBoundingClientRect().height };
    });
    expect(geometry.duration).toBe(650);
    expect(geometry.frames[0]).toMatchObject({ opacity: "0", transform: "translateY(10px)", filter: "blur(6px)" });
    expect(geometry.startHeight).toBe(geometry.endHeight);
    expect(geometry.parentHeight).toBe(geometry.finalParentHeight);
    await expect(section).not.toHaveAttribute("data-scroll-playing");
    await page.evaluate(() => window.scrollTo(0, 0));
    await section.scrollIntoViewIfNeeded();
    expect(await section.evaluate((element) => element.getAnimations().length)).toBe(0);
  });
}

test("follower trails only image links and stops on every lifecycle exit", async ({ page }) => {
  await page.goto("/");
  const card = page.locator(".portfolio-project-card").first();
  const label = page.locator(".portfolio-pointer-label");
  const box = (await card.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 40);
  await expect(label).toHaveAttribute("data-visible", "");
  expect(await label.getAttribute("aria-hidden")).toBe("true");
  expect(await label.evaluate((element) => getComputedStyle(element).pointerEvents)).toBe("none");
  expect(await label.evaluate((element) => {
    const css = getComputedStyle(element);
    return { background: css.backgroundColor, text: css.color, border: css.borderColor };
  })).toEqual({
    background: "rgb(206, 206, 206)", text: "rgb(34, 34, 34)", border: "rgb(80, 80, 80)",
  });
  await expect.poll(() => card.evaluate((element) => getComputedStyle(element).color))
    .toBe("rgb(166, 166, 166)");
  expect(await card.evaluate((element) => {
    const style = getComputedStyle(element);
    const image = getComputedStyle(element.querySelector(".portfolio-project-image")!);
    return {
      transitionProperty: style.transitionProperty.split(",").map((property) => property.trim()),
      hoverDuration: getComputedStyle(document.documentElement).getPropertyValue("--portfolio-hover-duration").trim(),
      hoverColor: style.color,
      imageOpacity: image.opacity,
      imageFilter: image.filter,
      imageTransform: image.transform,
    };
  })).toEqual({
    transitionProperty: ["opacity", "color"],
    hoverDuration: "200ms",
    hoverColor: "rgb(166, 166, 166)",
    imageOpacity: "0.75",
      imageFilter: "brightness(0.7) grayscale(1)",
    imageTransform: "none",
  });
  const first = await label.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41);
  await page.mouse.move(box.x + 140, box.y + 40);
  await page.waitForTimeout(40);
  const second = await label.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41);
  expect(second).toBeGreaterThan(first);
  expect(second).toBeLessThan(box.x + 156);
  await page.mouse.move(0, 0);
  await expect(label).not.toHaveAttribute("data-visible");
  const stopped = await label.getAttribute("style");
  await page.waitForTimeout(180);
  expect(await label.getAttribute("style")).toBe(stopped);
  await card.hover();
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(label).not.toHaveAttribute("data-visible");
  await card.hover();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(label).not.toHaveAttribute("data-visible");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.mouse.move(0, 0);
  await card.focus();
  await page.keyboard.press("Tab");
  await card.focus();
  await expect(label).not.toHaveAttribute("data-visible");
  await page.mouse.move(0, 0);
  await card.hover();
  await card.click();
  await expect(page.locator(".portfolio-pointer-label")).toHaveCount(0);
});

test("keyboard, focused fragments, and preference changes make pending reading content available", async ({ page }) => {
  await page.goto("/project/1");
  const section = page.locator("[data-scroll-text]").last();
  await expect(section).toHaveAttribute("data-reveal-pending", "");
  await section.evaluate((element) => {
    element.id = "reflection";
    location.hash = "reflection";
  });
  await expect(section).not.toHaveAttribute("data-reveal-pending");
  expect(await section.evaluate((element) => getComputedStyle(element).filter)).toBe("none");
  await page.goto("/project/1");
  await expect(page.locator("[data-reveal-pending]").first()).toBeAttached();
  await page.keyboard.press("Tab");
  await expect(page.locator("[data-reveal-pending], [data-scroll-playing]")).toHaveCount(0);
  await page.reload();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("[data-reveal-pending], [data-scroll-playing]")).toHaveCount(0);
  expect(await page.locator(".portfolio-image-crop, .portfolio-image-zoom").evaluateAll((elements) =>
    elements.every((element) => {
      const css = getComputedStyle(element);
      return css.clipPath === "none" && css.transform === "none";
    }),
  )).toBe(true);
});

test("missing intersection and native transition APIs never hide story content", async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).IntersectionObserver = undefined;
    (document as any).startViewTransition = undefined;
  });
  await page.goto("/");
  await page.locator(".portfolio-project-card").first().click();
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("[data-reveal-pending]")).toHaveCount(0);
  await expect(page.locator('[data-scroll-reveal="true"]')).toHaveCount(0);
  await page.locator("[data-scroll-text]").last().scrollIntoViewIfNeeded();
  expect(await page.locator("[data-scroll-text]").last().evaluate((element) => getComputedStyle(element).opacity)).toBe("1");
});

test("failed body media stays uncovered; visible thumbnails skip their offscreen reveal", async ({ page }) => {
  await page.route("**/project-1.png", (route) => route.abort());
  await page.goto("/project/1");
  const body = page.locator("main [data-image-state]").nth(1);
  await expect(body).toHaveAttribute("data-image-state", "error");
  await expect(body.getByRole("status")).toHaveText("Image unavailable. Reload to try again.");
  expect(await body.locator(".portfolio-image-crop").evaluate((element) => getComputedStyle(element).clipPath)).toBe("none");
  const hero = page.locator("main [data-image-state]").first();
  await expect(hero).toHaveAttribute("data-scroll-reveal", "false");
  await expect(hero.locator("img")).toHaveAttribute("decoding", "async");
  await expect(hero.locator("img")).toHaveAttribute("fetchpriority", "high");
  await page.goto("/");
  await expect(page.locator('a.portfolio-project-card[href="/project/1"] [data-scroll-reveal="true"]')).toHaveCount(0);
  await expect(page.locator('a.portfolio-project-card[href="/project/3"] [data-scroll-reveal="true"]')).toHaveCount(1);
  expect(await page.locator(".portfolio-project-card img").evaluateAll((images) => images.every((image) => (image as HTMLImageElement).decoding === "async"))).toBe(true);
});

for (const rate of [1, 0.25]) {
  for (const width of [1280, 390]) {
    test(`record coordinated story reveal at ${rate}x and ${width}px`, async ({ browser }, testInfo) => {
      const context = await browser.newContext({
        viewport: { width, height: 844 },
        baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:5173",
        recordVideo: { dir: testInfo.outputPath("recordings"), size: { width, height: 844 } },
      });
      const page = await context.newPage();
      try {
        await page.goto("/project/1");
        const media = page.locator("main [data-image-state]").nth(1);
        await media.scrollIntoViewIfNeeded();
        await expect(media).toHaveAttribute("data-image-state", "loaded");
        await media.evaluate((element, playback) => {
          for (const animation of element.getAnimations({ subtree: true })) {
            animation.currentTime = 0;
            animation.updatePlaybackRate(playback);
          }
        }, rate);
        const before = await media.boundingBox();
        await page.screenshot({ path: testInfo.outputPath("start.png") });
        await page.waitForTimeout(450 / rate);
        await page.screenshot({ path: testInfo.outputPath("middle.png") });
        await page.waitForTimeout(500 / rate);
        await page.screenshot({ path: testInfo.outputPath("end.png") });
        expect(await media.boundingBox()).toEqual(before);
        expect(await media.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
      } finally { await context.close(); }
    });
  }
}
