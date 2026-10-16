import { expect, test, chromium, type Page } from "@playwright/test";
import path from "node:path";

const routes = ["/", "/project/1", "/project/2", "/project/3"];

async function expectReflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  for (const selector of ['[data-portfolio-scroll="info"]', '[data-portfolio-scroll="cv"]', "[data-project-scroll]"]) {
    const pane = page.locator(selector);
    if (await pane.isVisible()) {
      expect(await pane.evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    }
  }
  const controls = await page.locator(".fixed.bottom-0 :is(a, button)").evaluateAll((elements) =>
    elements.filter((e) => e.getClientRects().length).map((e) => {
      const rect = e.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    }),
  );
  for (const [index, a] of controls.entries()) {
    for (const b of controls.slice(index + 1)) {
      expect(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top).toBe(true);
    }
  }
}

for (const width of [1280, 768, 390, 320]) {
  test(`all portfolio states reflow and expose readable landmarks at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.getByRole("main")).toHaveCount(1);
      await expect(page).toHaveTitle(route === "/" ? "Roque Montez — Portfolio" : /.+ — Roque Montez/);
      await expectReflow(page);
      if (route === "/" && width < 768) {
        for (const tab of ["INFO", "CV", "WORK"]) {
          await page.getByRole("button", { name: tab, exact: true }).click();
          await expectReflow(page);
        }
      }
      await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
      await expectReflow(page);
      if (route === "/" && width < 768) {
        for (const tab of ["INFO", "CV", "WORK"]) {
          await page.getByRole("button", { name: tab, exact: true }).click();
          await expectReflow(page);
        }
      }
      await page.evaluate(() => { document.documentElement.style.fontSize = ""; });
    }
  });
}

test("native browser 200% zoom preserves every home state and project", async () => {
  const extension = path.resolve("tests/fixtures/zoom-extension");
  const context = await chromium.launchPersistentContext("", {
    executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH ?? "/repl/tools/bin/chromium",
    headless: true,
    viewport: { width: 1280, height: 844 },
    args: ["--no-sandbox", `--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
  });
  try {
    const worker = context.serviceWorkers()[0] ?? await context.waitForEvent("serviceworker");
    const page = await context.newPage();
    const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:5000";
    await page.goto(`${baseURL}/`);
    const initialWidth = await page.evaluate(() => innerWidth);
    await worker.evaluate(async () => {
      const chrome = (globalThis as any).chrome;
      const tabs = await chrome.tabs.query({});
      const tab = tabs.find((tab: { url: string }) => /^https?:/.test(tab.url));
      await chrome.tabs.setZoom(tab.id, 2);
      if (await chrome.tabs.getZoom(tab.id) !== 2) throw new Error("Browser did not apply 200% zoom");
    });
    await expect.poll(() => page.evaluate(() => innerWidth)).toBe(initialWidth / 2);
    for (const route of routes) {
      await page.goto(`${baseURL}${route}`);
      await expect.poll(() => page.evaluate(() => innerWidth)).toBe(initialWidth / 2);
      await expectReflow(page);
      if (route === "/") {
        for (const tab of ["INFO", "CV", "WORK"]) {
          await page.getByRole("button", { name: tab, exact: true }).click();
          await expectReflow(page);
        }
      }
      await page.locator("footer a").click();
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    }
  } finally {
    await context.close();
  }
});

for (const width of [1280, 320]) {
  test(`the CV is keyboard reachable and scrolls independently at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 600 });
    await page.goto("/");
    if (width < 768) {
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: "INFO", exact: true })).toBeFocused();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
    }
    const cv = page.getByRole("region", { name: "CV", exact: true });
    for (let step = 0; step < 12 && !(await cv.evaluate((e) => e === document.activeElement)); step++) {
      await page.keyboard.press("Tab");
    }
    await expect(cv).toBeFocused();
    expect(await cv.evaluate((e) => getComputedStyle(e).outlineStyle)).toBe("solid");
    const before = await cv.evaluate((e) => e.scrollTop);
    const pageY = await page.evaluate(() => scrollY);
    await page.keyboard.press("PageDown");
    await expect.poll(() => cv.evaluate((e) => e.scrollTop)).toBeGreaterThan(before);
    expect(await page.evaluate(() => scrollY)).toBe(pageY);
  });
}

test("clock updates can be paused and resumed using the keyboard", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-10-16T12:00:00Z") });
  await page.goto("/");
  const clock = page.locator(".tabular-nums");
  const initial = await clock.textContent();
  await page.clock.runFor(1500);
  expect(await clock.textContent()).not.toBe(initial);
  const pause = page.getByRole("button", { name: "Pause clock", exact: true });
  await pause.focus();
  await page.keyboard.press("Enter");
  const paused = await clock.textContent();
  await page.clock.runFor(6000);
  await expect(clock).toHaveText(paused!);
  await page.keyboard.press("Space");
  await expect(pause).toBeVisible();
  await expect.poll(() => clock.textContent()).not.toBe(paused);
});

test("failed media reports recovery beside the image with a stable status region", async ({ page }) => {
  await page.route("**/project-1.png", (route) => route.abort());
  await page.goto("/project/1");
  const status = page.locator("main .portfolio-image-error").first();
  await expect(status).toHaveText("Image unavailable. Reload to try again.");
  expect(await status.evaluate((e) => ({
    foreground: getComputedStyle(e).color,
    background: getComputedStyle(e).backgroundColor,
  }))).toEqual({ foreground: "rgb(166, 166, 166)", background: "rgb(34, 34, 34)" });
});

test("long-form prose has a bounded measure without narrowing media", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.goto("/project/1");
  const paragraph = page.locator("main p").first();
  const image = page.locator("main .portfolio-image-root").first();
  const measure = await paragraph.evaluate((e) => {
    const unit = document.createElement("span");
    unit.style.width = "75ch";
    unit.style.display = "block";
    e.append(unit);
    const width = unit.getBoundingClientRect().width;
    unit.remove();
    return width;
  });
  expect((await paragraph.boundingBox())!.width).toBeCloseTo(measure, 0);
  expect((await image.boundingBox())!.width).toBeGreaterThan(measure);
});

test("hovered and pressed text keeps AA contrast against the dark surface", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("aside a");
  await contact.hover();
  await expect.poll(() => contact.evaluate((e) => getComputedStyle(e).color)).toBe("rgb(166, 166, 166)");
  await page.mouse.down();
  try {
    await expect.poll(() => contact.evaluate((e) => getComputedStyle(e).opacity)).toBe("0.82");
    const ratio = await contact.evaluate((e) => {
      const style = getComputedStyle(e);
      const foreground = Number(style.color.match(/\d+/)![0]);
      const alpha = Number(style.opacity);
      const background = 34;
      const luminance = (value: number) => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      };
      return (luminance(foreground * alpha + background * (1 - alpha)) + 0.05) /
        (luminance(background) + 0.05);
    });
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  } finally {
    await page.mouse.up();
  }
});
