import { expect, test } from "@playwright/test";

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

for (const native of [true, false]) {
  test(`routes stay immediate and latest navigation wins (native=${native})`, async ({ page }) => {
    if (!native) await page.addInitScript(() => { (document as any).startViewTransition = undefined; });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await page.locator(".portfolio-project-card").first().click();
    await expect(page.locator("#project-top")).toHaveCount(1);
    await expect(page.locator("[data-route-playing], [data-intro-playing]")).toHaveCount(0);
    expect(await page.locator("#project-top h1").evaluate((element) => ({
      name: getComputedStyle(element).animationName,
      filter: getComputedStyle(element).filter,
      transform: getComputedStyle(element).transform,
    }))).toEqual({ name: "none", filter: "none", transform: "none" });
    expect(await page.locator(".case-study-story").evaluate((element) => element.getAnimations().length)).toBe(0);
    // No actionability wait between navigations. The newest history event owns
    // the destination without leaving stale visual state, even when React reuses the root.
    await page.evaluate(() => {
      history.pushState(null, "", "/project/2");
      history.pushState(null, "", "/project/3");
    });
    await expect(page).toHaveURL(/\/project\/3$/);
    await expect(page.locator("h1")).toHaveText("New Project");
    await expect(page.locator("#project-top")).toHaveCount(1);
    await page.keyboard.press("Tab");
    await expect(page.locator("[data-page-focus]")).toHaveCount(0);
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
  // Measure the reading position after source reveals settle, not while scroll
  // anchoring can still adjust for an in-flight entrance.
  await expect(page.locator("[data-scroll-playing]")).toHaveCount(0);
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
  await expect(page.locator("[data-page-focus]")).toHaveCount(0);
  await expect(page.locator("[data-route-playing], [data-intro-playing]")).toHaveCount(0);
  expect(await page.locator(".case-study-story").evaluate((element) => element.getAnimations().length)).toBe(0);
  await page.evaluate(() => history.replaceState(null, "", location.pathname));
  await page.getByRole("link", { name: "Back to top ↑", exact: true }).evaluate((element) => (element as HTMLElement).click());
  await expect(page.locator("[data-route-playing], [data-intro-playing]")).toHaveCount(0);
  const previousPath = page.url();
  await page.locator("aside").getByRole("link", { name: "Roque Montez", exact: true }).dispatchEvent("click", { ctrlKey: true });
  expect(page.url()).toBe(previousPath);
  await expect(page.locator("[data-route-playing], [data-intro-playing]")).toHaveCount(0);
});

test("preference changes and keyboard input never introduce route decoration", async ({ page }) => {
  await page.goto("/");
  await page.locator(".portfolio-project-card").first().click();
  await expect(page.locator("#project-top")).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#project-top")).toHaveCount(1);
  await expect(page.locator("[data-page-focus]")).toHaveCount(0);
  await page.evaluate(() => history.pushState(null, "", "/project/2"));
  await expect(page.locator("h1")).toHaveText("Second Project");
  await expect(page.locator("[data-page-focus]")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => history.pushState(null, "", "/project/3"));
  await expect(page.locator("h1")).toHaveText("New Project");
  await page.evaluate(() => document.querySelector("#project-top")!.dispatchEvent(new Event("scroll")));
  await expect(page.locator("[data-page-focus]")).toHaveCount(0);
  await page.evaluate(() => history.pushState(null, "", "/project/2"));
  await page.keyboard.press("Tab");
  await expect(page.locator("h1")).toHaveText("Second Project");
  await expect(page.locator("[data-page-focus]")).toHaveCount(0);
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