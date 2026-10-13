import { expect, test, type Page } from "@playwright/test";

test("portfolio micro-interactions are subtle and respect reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.goto("/");

  const projectCard = page.locator('a[href="/project/1"]').first();
  const image = projectCard.locator("img");
  expect(await image.evaluate((element) => getComputedStyle(element).transitionDuration))
    .toBe("0s");
  expect(await projectCard.evaluate((element) => getComputedStyle(element).transitionDuration))
    .toBe("0.1s, 0.2s");
  await projectCard.hover();
  await expect.poll(() => image.evaluate((element) => getComputedStyle(element).transform))
    .toBe("none");
  await expect(page.locator(".portfolio-pointer-label")).toHaveAttribute("data-visible", "");

  await page.goto("/project/2");
  const story = page.locator(".case-study-story");
  await expect(story).toHaveCount(1);
  expect(await story.evaluate((element) => getComputedStyle(element).animationName))
    .toBe("none");

  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await story.evaluate((element) => ({
    name: getComputedStyle(element).animationName,
    duration: getComputedStyle(element).animationDuration,
  }))).toEqual({ name: "none", duration: "0s" });

  const nextLink = page.getByRole("link", { name: "Back to top ↑", exact: true });
  await nextLink.hover();
  await expect.poll(() => nextLink.locator(".motion-arrow").evaluate(
    (element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m42,
  )).toBeCloseTo(0, 1);

  await page.goto("/");
  const reducedMotionImage = page.locator('a[href="/project/1"]').first().locator("img");
  await page.locator('a[href="/project/1"]').first().hover();
  const reducedMotionStyles = await reducedMotionImage.evaluate((element) => {
    const style = getComputedStyle(element);
    return { transitionDuration: style.transitionDuration, transform: style.transform };
  });
  expect(reducedMotionStyles.transitionDuration).toBe("0s");
  expect(reducedMotionStyles.transform).toBe("none");
});

const ease = "cubic-bezier(0.23, 1, 0.32, 1)";

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`mobile press and release have independent timings (${reducedMotion})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    const work = page.getByRole("button", { name: "WORK", exact: true });
    const box = (await work.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const style = () => work.evaluate((element) => {
      const css = getComputedStyle(element);
      return { property: css.transitionProperty, duration: css.transitionDuration, ease: css.transitionTimingFunction };
    });
    expect(await style()).toEqual({ property: reducedMotion === "reduce" ? "opacity, color" : "transform, color", duration: "0.1s, 0.2s", ease: `${ease}, ease` });
    await page.mouse.down();
    expect(await style()).toEqual({ property: reducedMotion === "reduce" ? "opacity, color" : "transform, color", duration: "0.12s, 0.2s", ease: `${ease}, ease` });
    if (reducedMotion === "reduce") {
      await expect.poll(() => work.evaluate((element) => getComputedStyle(element).opacity)).toBe("0.78");
      expect(await work.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
    } else {
      await expect.poll(() => work.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).a)).toBeCloseTo(0.98, 3);
    }
    await page.mouse.up();
    expect(await style()).toEqual({ property: reducedMotion === "reduce" ? "opacity, color" : "transform, color", duration: "0.1s, 0.2s", ease: `${ease}, ease` });
    const contact = page.locator(".fixed").getByRole("link", { name: "Contact Roque Montez by email" });
    const contactBox = (await contact.boundingBox())!;
    await page.mouse.move(contactBox.x + 3, contactBox.y + 3);
    await page.mouse.down();
    expect(await contact.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0.12s, 0.2s");
    await expect.poll(() => contact.evaluate((element) => getComputedStyle(element).opacity)).toBe("0.68");
    await page.mouse.move(0, 0);
    await page.mouse.up();
    expect(await contact.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0.1s, 0.2s");
  });
}

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`all settled thumbnails stay visually unchanged on hover and keyboard focus (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
    for (const card of await page.locator(".portfolio-project-card").all()) {
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator("[data-image-state]")).toHaveAttribute("data-image-state", "loaded");
      await expect.poll(() => card.locator(".portfolio-image-frame").evaluate(
        (element) => getComputedStyle(element).opacity,
      )).toBe("1");
      await page.mouse.move(0, 0);
      const image = card.locator("img");
      const appearance = () => image.evaluate((element) => {
        const css = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return {
          opacity: css.opacity, filter: css.filter, transform: css.transform,
          transitionDuration: css.transitionDuration, animations: element.getAnimations().length,
          x: rect.x, y: rect.y, width: rect.width, height: rect.height,
        };
      });
      const resting = await appearance();
      expect(resting.opacity).toBe("0.75");
      expect(resting.filter).toContain("grayscale(1)");
      expect(resting.filter).toContain("brightness(0.7)");
      expect(resting.transform).toBe("none");
      expect(resting.transitionDuration).toBe("0s");
      expect(resting.animations).toBe(0);
      await card.hover();
      await page.waitForTimeout(250);
      expect(await appearance()).toEqual(resting);
      expect(await card.evaluate((element) => getComputedStyle(element).cursor)).toBe("pointer");
      const label = page.locator(".portfolio-pointer-label");
      if (reducedMotion === "reduce") {
        await expect(label).not.toHaveAttribute("data-visible");
      } else {
        await expect(label).toHaveAttribute("data-visible", "");
      }
      await page.mouse.move(0, 0);
      await page.waitForTimeout(250);
      expect(await appearance()).toEqual(resting);
      await page.keyboard.press("Tab");
      await card.focus();
      expect(await appearance()).toMatchObject({
        opacity: resting.opacity, filter: resting.filter, transform: "none",
        width: resting.width, height: resting.height,
      });
      expect(await card.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
      await expect(label).not.toHaveAttribute("data-visible");
    }
  });
}

async function holdPresentation(page: Page, attribute: string) {
  await page.addInitScript((name) => {
    new MutationObserver((records) => {
      for (const record of records) {
        const element = record.target as HTMLElement;
        if (!element.hasAttribute(name)) continue;
        for (const animation of element.getAnimations()) {
          if (animation instanceof CSSAnimation && animation.animationName.startsWith("portfolio-intro")) {
            animation.pause();
            const duration = animation.effect?.getTiming().duration;
            animation.currentTime = duration === 120 ? 60
              : duration === 250 ? 80 : Number(element.dataset.introStep ?? 0) * 100 + 160;
          }
        }
      }
    }).observe(document, { subtree: true, attributes: true, attributeFilter: [name] });
  }, attribute);
}

for (const interruption of ["pointerdown", "scroll"] as const) {
  test(`${interruption} settles every unfinished intro group from its painted frame only once`, async ({ page }) => {
    await holdPresentation(page, "data-intro-playing");
    await page.goto("/");
    await expect(page.locator("[data-intro-playing]").first()).toBeAttached();
    const result = await page.evaluate((type) => {
      const elements = [...document.querySelectorAll<HTMLElement>("[data-intro-playing]")];
      const before = elements.map((element) => {
        const css = getComputedStyle(element);
        return { opacity: css.opacity, filter: css.filter };
      });
      const root = document.querySelector("#portfolio-top")!;
      root.dispatchEvent(new Event(type, { bubbles: true }));
      const animations = elements.map((element) => element.getAnimations()[0]);
      const after = elements.map((element, index) => {
        const animation = animations[index];
        const frames = (animation?.effect as KeyframeEffect)?.getKeyframes();
        return {
          first: frames && { opacity: frames[0].opacity, filter: frames[0].filter },
          duration: animation?.effect?.getTiming().duration,
          ease: animation?.effect?.getTiming().easing,
        };
      });
      root.dispatchEvent(new Event(type, { bubbles: true }));
      const same = elements.every((element, index) => element.getAnimations()[0] === animations[index]);
      return { before, after, same };
    }, interruption);
    expect(result.same).toBe(true);
    result.after.forEach((value, index) => {
      expect(value.first).toEqual(result.before[index]);
      expect(value.duration).toBe(120);
      expect(value.ease).toBe(ease);
    });
    await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
    await expect.poll(() => page.locator("[data-intro-step]").evaluateAll(
      (elements) => elements.reduce((count, element) => count + element.getAnimations().length, 0),
    )).toBe(0);
  });
}

for (const native of [true, false]) {
  test(`route decoration has one owner and latest navigation wins (native=${native})`, async ({ page }) => {
    if (!native) await page.addInitScript(() => { (document as any).startViewTransition = undefined; });
    await holdPresentation(page, "data-route-playing");
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await page.locator(".portfolio-project-card").first().click();
    await expect(page.locator("aside p[data-route-playing]").first()).toBeAttached();
    await expect(page.locator("h1")).not.toHaveAttribute("data-route-playing");
    expect(await page.locator("h1").evaluate((element) => ({
      opacity: getComputedStyle(element).opacity, filter: getComputedStyle(element).filter,
    }))).toEqual({ opacity: "1", filter: "none" });
    const styles = await page.locator("[data-route-playing]").evaluateAll((elements) => elements.map((element) => {
      const css = getComputedStyle(element);
      return {
        duration: css.animationDuration, delay: css.animationDelay,
        curve: css.animationTimingFunction, transform: css.transform,
        rect: element.getBoundingClientRect().top,
      };
    }));
    expect(styles.length).toBeGreaterThan(1);
    for (const style of styles) {
      expect(style.duration).toBe("0.25s");
      expect(style.delay).toBe("0s");
      expect(style.curve).toBe("cubic-bezier(0.22, 1, 0.36, 1)");
      expect(style.transform).toBe("none");
      expect(style.rect).toBeLessThan(844);
    }
    expect(await page.locator(".case-study-story").evaluate((element) => element.getAnimations().length)).toBe(0);
    expect(await page.locator(".portfolio-image-reveal").first().evaluate((element) =>
      (element.getAnimations()[0].effect as KeyframeEffect).getKeyframes().every((frame) => !("opacity" in frame)),
    )).toBe(true);
    // No actionability wait between navigations. The newest history event owns
    // the destination and its decoration, even when React reuses the root.
    await page.evaluate(() => {
      history.pushState(null, "", "/project/2");
      history.pushState(null, "", "/project/3");
    });
    await expect(page).toHaveURL(/\/project\/3$/);
    await expect(page.locator("h1")).toHaveText("New Project");
    await expect(page.locator("#project-top")).toHaveCount(1);
    await expect(page.locator("aside p[data-route-playing]").first()).toBeAttached();
    await page.keyboard.press("Tab");
    await expect(page.locator("[data-route-playing]")).toHaveCount(0);
    await expect.poll(() => page.evaluate(() =>
      document.getAnimations().filter((animation) => (animation.effect as KeyframeEffect)?.pseudoElement).length,
    )).toBe(0);
    await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("Back and Forward restore project reading positions and independent rails", async ({ page }) => {
  await page.goto("/project/1");
  await page.evaluate(() => {
    window.scrollTo(0, 900);
    document.querySelector<HTMLElement>("[data-project-scroll]")!.scrollTop = 100;
  });
  const source = await page.evaluate(() => ({
    y: scrollY, rail: document.querySelector<HTMLElement>("[data-project-scroll]")!.scrollTop,
  }));
  await page.evaluate(() => history.pushState(null, "", "/project/2"));
  await expect(page.locator("h1")).toHaveText("Second Project");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page.locator("h1")).toContainText("Designing a Seamless");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(source.y);
  expect(await page.locator("[data-project-scroll]").evaluate((element) => element.scrollTop)).toBe(source.rail);
  await page.goForward();
  await expect(page.locator("h1")).toHaveText("Second Project");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("keyboard routes skip decoration and same-path/hash/modified clicks do not start it", async ({ page }) => {
  await page.goto("/");
  const card = page.locator(".portfolio-project-card").first();
  await page.keyboard.press("Tab");
  await card.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
  expect(await page.locator(".case-study-story").evaluate((element) => element.getAnimations().length)).toBe(0);
  await page.evaluate(() => history.replaceState(null, "", location.pathname));
  await page.getByRole("link", { name: "Back to top ↑", exact: true }).evaluate((element) => (element as HTMLElement).click());
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
  const previousPath = page.url();
  await page.locator("aside").getByRole("link", { name: "Roque Montez", exact: true }).dispatchEvent("click", { ctrlKey: true });
  expect(page.url()).toBe(previousPath);
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
});

test("route interruption and preference changes release all decorative layers", async ({ page }) => {
  await holdPresentation(page, "data-route-playing");
  await page.goto("/");
  await page.locator(".portfolio-project-card").first().click();
  const subtitle = page.locator("aside p").first();
  await expect(subtitle).toHaveAttribute("data-route-playing", "");
  const frames = await subtitle.evaluate((element) => {
    document.querySelector("#project-top")!.dispatchEvent(new Event("scroll"));
    return (element.getAnimations()[0].effect as KeyframeEffect).getKeyframes();
  });
  expect(frames[0].filter).not.toBe("none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => subtitle.evaluate((element) => element.getAnimations().length)).toBe(0);
  expect(await subtitle.evaluate((element) => getComputedStyle(element).filter)).toBe("none");
  await page.evaluate(() => history.pushState(null, "", "/project/2"));
  await expect(subtitle).toHaveAttribute("data-route-playing", "");
  const reduced = await page.locator("[data-route-playing]").evaluateAll((elements) => elements.map((element) => {
    const css = getComputedStyle(element);
    return { filter: css.filter, transform: css.transform, duration: css.animationDuration, delay: css.animationDelay };
  }));
  for (const style of reduced) expect(style).toEqual({ filter: "none", transform: "none", duration: "0.12s", delay: "0s" });
  await expect(page.locator('[data-route-kind="image"][data-route-playing]')).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(page.locator("[data-route-playing]")).toHaveCount(0);
});

test("natural completion adds no settlement; a mid-intro preference change clears blur immediately", async ({ page }) => {
  await holdPresentation(page, "data-intro-playing");
  await page.goto("/");
  const heading = page.locator('[data-intro-step="0"]').filter({ hasText: "Work" });
  await expect(heading).toHaveAttribute("data-intro-playing", "");
  await heading.evaluate((element) => element.getAnimations()[0].finish());
  await expect(heading).not.toHaveAttribute("data-intro-playing");
  expect(await heading.evaluate((element) => element.getAnimations().length)).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  expect(await page.locator('[data-intro-step]').evaluateAll(
    (elements) => elements.every((element) => getComputedStyle(element).filter === "none"),
  )).toBe(true);
});

test("reduced-motion intro interruption settles opacity only and keyboard cancels settlement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await holdPresentation(page, "data-intro-playing");
  await page.goto("/");
  await expect(page.locator("[data-intro-playing]").first()).toBeAttached();
  const heading = page.locator('[data-intro-step="0"]').filter({ hasText: "Work" });
  const frames = await heading.evaluate((element) => {
    document.querySelector("#portfolio-top")!.dispatchEvent(new Event("pointerdown"));
    return (element.getAnimations()[0].effect as KeyframeEffect).getKeyframes();
  });
  expect(frames.every((frame) => !("filter" in frame) && !("transform" in frame))).toBe(true);
  await page.keyboard.press("Tab");
  expect(await heading.evaluate((element) => element.getAnimations().length)).toBe(0);
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
});

test("changing motion preference stops active hover and viewport translation immediately", async ({ page }) => {
  await page.goto("/");
  const card = page.locator(".portfolio-project-card").first();
  const image = card.locator("img");
  await card.hover();
  await expect(page.locator(".portfolio-pointer-label")).toHaveAttribute("data-visible", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await image.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
  expect(await image.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
  const zoom = page.locator(".portfolio-image-zoom").last();
  expect(await zoom.evaluate((element) => getComputedStyle(element).transform)).toBe("none");
  const crop = page.locator(".portfolio-image-crop").last();
  expect(await crop.evaluate((element) => getComputedStyle(element).clipPath)).toBe("none");
  expect(await crop.evaluate((element) => getComputedStyle(element).transitionProperty)).toBe("opacity");
});