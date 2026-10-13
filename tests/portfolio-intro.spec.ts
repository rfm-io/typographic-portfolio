import { expect, test, type Page } from "@playwright/test";

// Hold the actual CSS entrances so assertions don't depend on network speed or
// catching a particular frame. User interaction still cancels them normally.
async function holdIntro(page: Page) {
  await page.addInitScript(() => {
    new MutationObserver((records) => {
      for (const record of records) {
        const element = record.target as HTMLElement;
        if (!element.hasAttribute("data-intro-playing") && !element.hasAttribute("data-route-playing")) continue;
        for (const animation of element.getAnimations()) {
          if (animation instanceof CSSAnimation
            && /^portfolio-(intro|route)-/.test(animation.animationName)) {
            animation.pause();
            animation.currentTime = 0;
          }
        }
      }
    }).observe(document, {
      subtree: true, attributes: true, attributeFilter: ["data-intro-playing", "data-route-playing"],
    });
  });
}

async function finishIntro(page: Page) {
  await page.locator("[data-intro-playing]").evaluateAll((elements) => {
    for (const element of elements) {
      for (const animation of element.getAnimations()) animation.finish();
    }
  });
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
}

for (const width of [1280, 390]) {
  test(`first visit focuses visible content in overlapping groups at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await holdIntro(page);
    await page.goto("/");
    const heading = page.locator('[data-intro-step="0"][data-intro-playing]').filter({ hasText: "Work" });
    await expect(heading).toHaveCount(1);
    const before = await heading.boundingBox();
    const groups = await page.locator("[data-intro-playing]").evaluateAll((elements) => elements.map((element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return {
        step: element.getAttribute("data-intro-step"),
        duration: style.animationDuration,
        delay: style.animationDelay,
        easing: style.animationTimingFunction,
        visible: rect.width > 0 && rect.height > 0 && rect.top < innerHeight && rect.bottom > 0,
      };
    }));
    expect(groups.every((group) => group.visible && group.duration === "0.7s"
      && group.easing === "cubic-bezier(0.22, 1, 0.36, 1)")).toBe(true);
    for (const group of groups) {
      expect(group.delay).toBe(["0.05s", "0.1s", "0.25s", "0.31s"][Number(group.step)]);
    }
    if (width < 768) {
      await expect(page.locator('aside [data-intro-playing]')).toHaveCount(0);
      await expect(page.locator('[data-portfolio-scroll="cv"] [data-intro-playing]')).toHaveCount(0);
    }
    await expect(page.locator('a[href="/project/3"] [data-intro-playing]')).toHaveCount(0);

    // Sample actual CSS motion, not a synthetic animation.
    const samples = await heading.evaluate((element) => {
      const animation = element.getAnimations()[0];
      return [50, 400, 750].map((time) => {
        animation.currentTime = time;
        const style = getComputedStyle(element);
        return { opacity: Number(style.opacity), filter: style.filter, transform: style.transform };
      });
    });
    expect(samples[0]).toEqual({ opacity: 0, filter: "blur(8px)", transform: "none" });
    expect(samples[1].opacity).toBeGreaterThan(0);
    expect(samples[1].opacity).toBeLessThan(1);
    expect(samples[2]).toEqual({ opacity: 1, filter: "blur(0px)", transform: "none" });

    const image = page.locator('a.portfolio-project-card[href="/project/1"] .portfolio-image-reveal');
    expect(await image.evaluate((element) => {
      const frames = (element.getAnimations()[0].effect as KeyframeEffect).getKeyframes();
      return frames.every((frame) => !("opacity" in frame) && !("transform" in frame));
    })).toBe(true);
    expect(await image.locator(".portfolio-image-frame").evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    )).toBe("0.24s");

    const shell = await page.evaluate(() => {
      const root = document.querySelector("#portfolio-top")!;
      const divider = document.querySelector(".inset-divider")!;
      const nav = document.querySelector(".fixed.bottom-0")!;
      return {
        rootFilter: getComputedStyle(root).filter,
        dividerFilter: getComputedStyle(divider, "::after").filter,
        navFilter: getComputedStyle(nav).filter,
        navOpacity: getComputedStyle(nav).opacity,
        navPointerEvents: getComputedStyle(nav).pointerEvents,
      };
    });
    expect(shell).toEqual({
      rootFilter: "none", dividerFilter: "none", navFilter: "none",
      navOpacity: "1", navPointerEvents: "auto",
    });
    await finishIntro(page);
    expect(await heading.count()).toBe(0);
    const settledHeading = page.getByText("Work", { exact: true });
    const after = await settledHeading.boundingBox();
    expect(after).toEqual(before);
    expect(await settledHeading.evaluate((element) => getComputedStyle(element).filter)).toBe("none");
  });
}

test("route navigation, returning home, and reloading do not replay the introduction", async ({ page }) => {
  await holdIntro(page);
  await page.goto("/");
  await expect(page.locator("[data-intro-playing]").first()).toBeAttached();
  await page.locator('a.portfolio-project-card[href="/project/1"]').click();
  await expect(page).toHaveURL(/\/project\/1$/);
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  expect(await page.locator(".case-study-story").evaluate(
    (element) => element.getAnimations().length,
  )).toBe(0);
  await expect(page.locator("[data-route-playing]").first()).toBeAttached();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".portfolio-project-card").first()).toBeVisible();
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
});

test("a direct case-study visit uses one entrance rather than compounded story motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await holdIntro(page);
  await page.goto("/project/1");
  await expect(page.locator('h1[data-intro-playing]')).toBeAttached();
  expect(await page.locator(".case-study-story").evaluate(
    (element) => element.getAnimations().length,
  )).toBe(0);
  await finishIntro(page);
  await page.locator('nav[aria-label="Project navigation"]:visible')
    .getByRole("link", { name: "Next →", exact: true }).click();
  await expect(page).toHaveURL(/\/project\/2$/);
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  expect(await page.locator(".case-study-story").evaluate(
    (element) => element.getAnimations().length,
  )).toBe(0);
  await expect(page.locator("[data-route-playing]").first()).toBeAttached();
});

test("mobile switching and keyboard focus finish the introduction immediately", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await holdIntro(page);
  await page.goto("/");
  await expect(page.locator("[data-intro-playing]").first()).toBeAttached();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "INFO", exact: true })).toBeFocused();
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  await page.keyboard.press("Space");
  await expect(page.locator("aside")).toBeVisible();
  for (const name of ["CV", "WORK", "INFO", "WORK"]) {
    await page.getByRole("button", { name, exact: true }).evaluate((element) => {
      (element as HTMLButtonElement).click();
    });
    await expect(page.locator(".mobile-tab-active")).toHaveCount(1);
    await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  }
  await page.locator('a.portfolio-project-card[href="/project/1"]').click();
  await expect(page).toHaveURL(/\/project\/1$/);
});

test("reduced motion uses an unstaggered 120ms fade without blur or movement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await holdIntro(page);
  await page.goto("/");
  await expect(page.locator("[data-intro-playing]").first()).toBeAttached();
  const styles = await page.locator("[data-intro-playing]").evaluateAll((elements) => elements.map((element) => {
    const style = getComputedStyle(element);
    return {
      duration: style.animationDuration, delay: style.animationDelay,
      filter: style.filter, transform: style.transform,
      frames: (element.getAnimations()[0].effect as KeyframeEffect).getKeyframes(),
    };
  }));
  for (const style of styles) {
    expect(style.duration).toBe("0.12s");
    expect(style.delay).toBe("0s");
    expect(style.filter).toBe("none");
    expect(style.transform).toBe("none");
    expect(style.frames.every((frame) => !("filter" in frame) && !("transform" in frame))).toBe(true);
  }
  await expect(page.locator('[data-intro-kind="image"][data-intro-playing]')).toHaveCount(0);
  await finishIntro(page);
});

test("a late image decodes promptly without restarting the focus sequence", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/project-1.png", async (route) => {
    await gate;
    await route.continue();
  });
  await holdIntro(page);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const root = page.locator('a.portfolio-project-card[href="/project/1"] [data-image-state]');
  await expect(root).toHaveAttribute("data-image-state", "loading");
  await expect(root.locator("[data-intro-playing]")).toHaveCount(1);
  await finishIntro(page);
  expect(await root.locator(".portfolio-image-frame").evaluate(
    (element) => getComputedStyle(element).opacity,
  )).toBe("0");
  release();
  await expect(root).toHaveAttribute("data-image-state", "loaded");
  await expect(root.locator("[data-intro-playing]")).toHaveCount(0);
  expect(await root.locator(".portfolio-image-frame").evaluate((element) => {
    const style = getComputedStyle(element);
    return { duration: style.transitionDuration, delay: style.transitionDelay };
  })).toEqual({ duration: "0.24s", delay: "0s" });
  await page.locator('a.portfolio-project-card[href="/project/1"]').click();
  await expect(page.locator("main [data-image-state]").first()).toHaveAttribute("data-image-state", "loaded");
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
});

test("disabled session storage does not break browsing or replay the intro on route return", async ({ page }) => {
  await page.addInitScript(() => {
    const getItem = Storage.prototype.getItem;
    const setItem = Storage.prototype.setItem;
    // The portfolio's intro uses session storage; leave the preview banner's
    // unrelated local storage intact so this exercises the application itself.
    Storage.prototype.getItem = function (key) {
      if (this === sessionStorage) throw new Error("Storage disabled");
      return getItem.call(this, key);
    };
    Storage.prototype.setItem = function (key, value) {
      if (this === sessionStorage) throw new Error("Storage disabled");
      return setItem.call(this, key, value);
    };
  });
  await holdIntro(page);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("[data-intro-playing]").first()).toBeAttached();
  await page.locator('a.portfolio-project-card[href="/project/1"]').click();
  await expect(page).toHaveURL(/\/project\/1$/);
  await page.goBack();
  await expect(page.locator(".portfolio-project-card").first()).toBeVisible();
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  expect(errors).toEqual([]);
});
