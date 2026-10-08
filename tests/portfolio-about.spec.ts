import { expect, test, type Page } from "@playwright/test";

const aboutLink = (page: Page) => page.getByRole("link", { name: "About", exact: true }).filter({ visible: true });
const portfolioLink = (page: Page) => page.getByRole("link", { name: /^(← )?Portfolio$/i }).filter({ visible: true }).last();

for (const width of [1280, 390, 320]) {
  test(`About loads directly, reloads, and matches the portfolio at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    const homeDivider = width >= 768
      ? await page.locator("aside").evaluate((element) => element.getBoundingClientRect().right)
      : undefined;
    await expect(aboutLink(page)).toBeVisible();
    await aboutLink(page).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { name: "I design useful, considered digital products.", level: 1 })).toBeVisible();
    await expect(page.getByText("Temporary portrait", { exact: false })).toBeVisible();
    await expect(page.locator('a a')).toHaveCount(0);

    if (homeDivider !== undefined) {
      const divider = await page.locator("aside").evaluate((element) => element.getBoundingClientRect().right);
      expect(divider).toBeCloseTo(homeDivider, 0);
    }
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      background: getComputedStyle(document.body).backgroundColor,
      foreground: getComputedStyle(document.body).color,
    }));
    expect(layout.overflow).toBe(false);
    expect(layout.background).toBe("rgb(34, 34, 34)");
    expect(layout.foreground).toBe("rgb(206, 206, 206)");
    await expect(page.getByRole("link", { name: /Contact/i }).filter({ visible: true }).first())
      .toHaveAttribute("href", "mailto:hello@studio.com");
    await page.reload();
    await expect(page.locator("#about-top")).toBeVisible();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await page.goto("/about");
    await expect(page.getByRole("main")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

for (const width of [1280, 390]) {
  test(`home and case studies link to About without losing browsing positions at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const card = page.locator('a.portfolio-project-card[href="/project/3"]');
    await card.scrollIntoViewIfNeeded();
    const homeY = await page.evaluate(() => scrollY);
    await aboutLink(page).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await portfolioLink(page).click();
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(homeY, 0);
    if (width < 768) {
      await expect(page.getByRole("button", { name: "WORK", exact: true })).toHaveClass(/underline/);
      await page.getByRole("button", { name: "INFO", exact: true }).click();
      await expect(page.locator("aside")).toBeVisible();
      await page.getByRole("button", { name: "CV", exact: true }).click();
      await expect(page.getByText("Education", { exact: true })).toBeVisible();
      await page.getByRole("button", { name: "WORK", exact: true }).click();
    }
    await card.click();
    await expect(page).toHaveURL(/\/project\/3$/);
    await expect(aboutLink(page)).toBeVisible();
    await aboutLink(page).click();
    await expect(page).toHaveURL(/\/about$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/project\/3$/);
    await expect(page.getByRole("heading", { name: "New Project", exact: true })).toBeVisible();
  });
}

test("About history restores reading positions, while fresh link visits start at the top", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/about");
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  const aboutY = await page.evaluate(() => scrollY);
  expect(aboutY).toBeGreaterThan(100);
  await portfolioLink(page).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(aboutY, 0);
  await page.goForward();
  await expect(page).toHaveURL(/\/$/);
  await aboutLink(page).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("About history restores the independently scrolling desktop profile rail", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto("/about");
  const rail = page.locator("[data-about-scroll]");
  await rail.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  const railY = await rail.evaluate((element) => element.scrollTop);
  expect(railY).toBeGreaterThan(50);
  await portfolioLink(page).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);
  await expect.poll(() => rail.evaluate((element) => element.scrollTop)).toBeCloseTo(railY, 0);
});

test("About portrait reserves space and handles a failed image without blocking controls", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/portrait.png", async (route) => {
    await gate;
    await route.abort();
  });
  await page.goto("/about", { waitUntil: "domcontentloaded" });
  const portrait = page.locator("#about-top [data-image-state]").first();
  await expect(portrait).toHaveAttribute("data-image-state", "loading");
  const box = (await portrait.boundingBox())!;
  expect(box.height).toBeGreaterThan(100);
  await expect(portrait.locator("img")).toHaveAttribute("loading", "eager");
  await expect(portrait.locator("img")).toHaveAttribute("fetchpriority", "high");
  await expect(portrait.locator("img")).toHaveAttribute("decoding", "async");
  await expect(portrait).toHaveAttribute("data-scroll-reveal", "false");
  await expect(portfolioLink(page)).toBeVisible();
  release();
  await expect(portrait).toHaveAttribute("data-image-state", "error");
  await expect(page.getByRole("status")).toContainText("Image unavailable");
  expect((await portrait.boundingBox())!.height).toBeCloseTo(box.height, 1);
  await portfolioLink(page).click();
  await expect(page).toHaveURL(/\/$/);
});

test("keyboard navigation focuses About and reduced motion leaves all reading content available", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await aboutLink(page).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("#about-top")).toBeFocused();
  await expect(page.locator("[data-reveal-pending]")).toHaveCount(0);
  await expect(page.locator("#about-top img")).toHaveAttribute("alt", /temporary/i);
  await page.keyboard.press("Tab");
  await expect(page.locator("[data-route-playing], [data-intro-playing]")).toHaveCount(0);
  await portfolioLink(page).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("#portfolio-top")).toBeFocused();
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
});

test("rapid About route changes do not leave stale animations or browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await aboutLink(page).click();
  await expect(page).toHaveURL(/\/about$/);
  await portfolioLink(page).click();
  await expect(page).toHaveURL(/\/$/);
  await page.locator('a.portfolio-project-card[href="/project/1"]').click();
  await expect(page).toHaveURL(/\/project\/1$/);
  await aboutLink(page).click();
  await expect(page).toHaveURL(/\/about$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/project\/1$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/about$/);
  await page.keyboard.press("Tab");
  await expect(page.locator('[style*="view-transition-name"]')).toHaveCount(0);
  await expect(page.locator("[data-route-playing], [data-intro-playing]")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("About copy stays within supported facts and mobile sections clear fixed navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto("/about");
  const text = await page.locator("#about-top").innerText();
  expect(text).toMatch(/Roque Montez/);
  expect(text).toMatch(/Sony/);
  expect(text).not.toMatch(/over a decade|Lead UX Designer|Eric Sin|Netflix|LinkedIn|Twitter|Read\.cv/i);
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  const portrait = (await page.locator("figure").boundingBox())!;
  const biography = (await page.locator("#about-heading").boundingBox())!;
  const profile = (await page.locator("#profile-heading").boundingBox())!;
  const experience = (await page.locator("#experience-heading").boundingBox())!;
  expect(portrait.y + portrait.height).toBeLessThan(biography.y);
  expect(biography.y).toBeLessThan(profile.y);
  expect(profile.y).toBeLessThan(experience.y);
  await page.locator("#profile-heading").scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator("#profile-heading").evaluate(
    (element) => getComputedStyle(element.closest("[data-scroll-text]")!).opacity,
  )).toBe("1");
  await page.locator("#experience-heading").scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator("#experience-heading").evaluate(
    (element) => getComputedStyle(element.closest("[data-scroll-text]")!).opacity,
  )).toBe("1");
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  const topLink = page.getByRole("link", { name: "Back to top ↑", exact: true });
  const footerLink = (await topLink.boundingBox())!;
  const fixedBar = (await page.locator("#about-top .fixed.bottom-0").boundingBox())!;
  expect(footerLink.y + footerLink.height).toBeLessThanOrEqual(fixedBar.y);
  await expect(topLink).toBeInViewport();
});
