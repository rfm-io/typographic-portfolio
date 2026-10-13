import { expect, test, type Page } from "@playwright/test";

declare global {
  interface Window {
    pointerFrames: {
      pending: () => number;
      requests: () => number;
      cancelled: () => number;
      step: (timestamp?: number) => void;
      settle: () => number;
    };
  }
}

async function prepare(page: Page) {
  await page.goto("/");
  await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
  await page.evaluate(() => {
    const request = window.requestAnimationFrame.bind(window);
    const cancel = window.cancelAnimationFrame.bind(window);
    const pending = new Map<number, FrameRequestCallback>();
    let id = -1, requests = 0, cancelled = 0;
    let timestamp = performance.now();
    // Control only the follower's named callback; other app animations keep
    // their real clock. This detects scheduled work, not just unchanged styles.
    window.requestAnimationFrame = (callback) => {
      if (callback.name !== "tick") return request(callback);
      requests++;
      pending.set(id, callback);
      return id--;
    };
    window.cancelAnimationFrame = (frame) => {
      if (pending.delete(frame)) cancelled++;
      else cancel(frame);
    };
    const step = (nextTimestamp?: number) => {
      timestamp = nextTimestamp ?? Math.max(timestamp + 1000 / 60, performance.now() + 1000 / 60);
      const callbacks = [...pending.values()];
      pending.clear();
      for (const callback of callbacks) callback(timestamp);
    };
    window.pointerFrames = {
      pending: () => pending.size,
      requests: () => requests,
      cancelled: () => cancelled,
      step,
      settle: () => {
        let frames = 0;
        while (pending.size && frames < 200) { step(); frames++; }
        return frames;
      },
    };
  });
}

async function move(page: Page, x: number, y: number) {
  // Dispatch on the image to exercise delegated events and same-link detection.
  await page.locator(".portfolio-project-card img").first().dispatchEvent("pointermove", {
    pointerType: "mouse", clientX: x, clientY: y,
  });
}

async function moveAt(page: Page, x: number, y: number, timestamp: number) {
  await page.locator(".portfolio-project-card img").first().evaluate((image, detail) => {
    const event = new PointerEvent("pointermove", {
      bubbles: true, pointerType: "mouse", clientX: detail.x, clientY: detail.y,
    });
    Object.defineProperty(event, "timeStamp", { value: detail.timestamp });
    image.dispatchEvent(event);
  }, { x, y, timestamp });
}

async function position(page: Page) {
  return page.locator(".portfolio-pointer-label").evaluate((element) => {
    const matrix = new DOMMatrixReadOnly((element as HTMLElement).style.transform);
    return { x: matrix.m41, y: matrix.m42 };
  });
}

test("tracking is consistent over equal elapsed time at 60Hz and 120Hz", async ({ page }) => {
  await prepare(page);
  const start = await page.evaluate(() => performance.now());
  await moveAt(page, 400, 200, start);
  await moveAt(page, 600, 200, start);
  for (let frame = 1; frame <= 6; frame++) {
    await page.evaluate((time) => window.pointerFrames.step(time), start + frame * (1000 / 60));
  }
  const at60Hz = await position(page);

  const fasterPage = await page.context().newPage();
  try {
    await prepare(fasterPage);
    const fasterStart = await fasterPage.evaluate(() => performance.now());
    await moveAt(fasterPage, 400, 200, fasterStart);
    await moveAt(fasterPage, 600, 200, fasterStart);
    for (let frame = 1; frame <= 12; frame++) {
      await fasterPage.evaluate((time) => window.pointerFrames.step(time), fasterStart + frame * (1000 / 120));
    }
    const at120Hz = await position(fasterPage);
    expect(at60Hz.x).toBeGreaterThan(416);
    expect(at60Hz.x).toBeLessThan(616);
    expect(Math.abs(at120Hz.x - at60Hz.x)).toBeLessThan(0.01);
    expect(Math.abs(at120Hz.y - at60Hz.y)).toBeLessThan(0.01);
  } finally {
    await fasterPage.close();
  }
});

test("follower stays hidden without a fine pointer", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:5000",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  try {
    await page.goto("/");
    await expect(page.locator("[data-intro-playing]")).toHaveCount(0);
    expect(await page.evaluate(() => ({
      hover: matchMedia("(hover: hover)").matches,
      finePointer: matchMedia("(pointer: fine)").matches,
    }))).toEqual({ hover: false, finePointer: false });
    await move(page, 400, 200);
    await expect(page.locator(".portfolio-pointer-label")).not.toHaveAttribute("data-visible");
  } finally {
    await context.close();
  }
});

test("stationary follower settles, stops scheduling, and restarts on the same thumbnail", async ({ page }) => {
  await prepare(page);
  const label = page.locator(".portfolio-pointer-label");
  const start = await page.evaluate(() => performance.now());
  await moveAt(page, 400, 200, start);
  await expect(label).toHaveAttribute("data-visible", "");
  expect(await position(page)).toEqual({ x: 416, y: 216 });
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(0);

  await moveAt(page, 500, 280, start);
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(1);
  expect(await position(page)).toEqual({ x: 416, y: 216 });
  await page.evaluate((time) => window.pointerFrames.step(time), start + 1000 / 60);
  expect(await position(page)).toEqual({ x: 426, y: 224 });
  const frames = await page.evaluate(() => window.pointerFrames.settle());
  expect(frames).toBeGreaterThan(0);
  expect(frames).toBeLessThan(100);
  expect(await position(page)).toEqual({ x: 516, y: 296 });
  await expect(label).toHaveAttribute("data-visible", "");
  const requests = await page.evaluate(() => window.pointerFrames.requests());
  await page.evaluate(() => { for (let i = 0; i < 10; i++) window.pointerFrames.step(); });
  expect(await page.evaluate(() => window.pointerFrames.requests())).toBe(requests);
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(0);

  const restartedAt = await page.evaluate(() => performance.now());
  await moveAt(page, 450, 230, restartedAt);
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(1);
  await page.evaluate(() => window.pointerFrames.settle());
  expect(await position(page)).toEqual({ x: 466, y: 246 });
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(0);
});

test("follower stays on the image instead of covering clickable project copy", async ({ page }) => {
  await prepare(page);
  const label = page.locator(".portfolio-pointer-label");
  await move(page, 400, 200);
  await expect(label).toHaveAttribute("data-visible", "");

  await page.getByText("Sony Pictures needed to transform", { exact: false }).hover();
  await expect(label).not.toHaveAttribute("data-visible", "");
});

test("rapid movement shares one frame and follows the latest target without changing clipping", async ({ page }) => {
  await prepare(page);
  const start = await page.evaluate(() => performance.now());
  await moveAt(page, 400, 200, start);
  await page.locator(".portfolio-project-thumbnail").first().evaluate((card, timestamp) => {
    for (const [x, y] of [[500, 220], [600, 250], [450, 300]]) {
      const event = new PointerEvent("pointermove", {
        bubbles: true, pointerType: "mouse", clientX: x, clientY: y,
      });
      Object.defineProperty(event, "timeStamp", { value: timestamp });
      card.dispatchEvent(event);
    }
  }, start);
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(1);
  expect(await page.evaluate(() => window.pointerFrames.requests())).toBe(1);
  await page.evaluate((time) => window.pointerFrames.step(time), start + 1000 / 60);
  expect(await position(page)).toEqual({ x: 421, y: 226 });
  await moveAt(page, 350, 180, start + 20);
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(1);
  await page.evaluate((time) => window.pointerFrames.step(time), start + 2 * (1000 / 60));
  expect(await position(page)).toEqual({ x: 415.5, y: 223 });
  await page.evaluate(() => window.pointerFrames.settle());
  expect(await position(page)).toEqual({ x: 366, y: 196 });

  const viewport = page.viewportSize()!;
  await move(page, viewport.width - 1, viewport.height - 1);
  await page.evaluate(() => window.pointerFrames.settle());
  const bounds = await page.locator(".portfolio-pointer-label").boundingBox();
  expect(bounds!.x + bounds!.width).toBeCloseTo(viewport.width - 8, 3);
  expect(bounds!.y + bounds!.height).toBeCloseTo(viewport.height - 8, 3);
  expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(0);
});

for (const exit of [
  "pointerout", "pointerdown", "focusin", "blur", "keydown",
  "portfolio-save-position", "resize", "scroll", "reduced-motion", "unmount",
] as const) {
  test(`pending follower frame is cancelled on ${exit}`, async ({ page }) => {
    await prepare(page);
    await move(page, 400, 200);
    await move(page, 500, 300);
    expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(1);
    const label = page.locator(".portfolio-pointer-label");
    const before = await label.getAttribute("style");
    if (exit === "reduced-motion") {
      await page.emulateMedia({ reducedMotion: "reduce" });
      // Media-query change events arrive asynchronously after emulation.
      await expect(label).not.toHaveAttribute("data-visible");
    } else if (exit === "unmount") {
      // Click without pointerdown so effect cleanup, not press cancellation,
      // must dispose of the pending callback.
      await page.locator(".portfolio-project-card").first().dispatchEvent("click");
      await expect(page).toHaveURL(/\/project\/1$/);
    } else {
      await page.evaluate((type) => {
        const root = document.querySelector("#portfolio-top")!;
        if (type === "pointerout") {
          root.dispatchEvent(new PointerEvent(type, { bubbles: true, relatedTarget: null }));
        } else if (type === "pointerdown" || type === "focusin") {
          root.dispatchEvent(new Event(type, { bubbles: true }));
        } else {
          window.dispatchEvent(new Event(type));
        }
      }, exit);
    }
    expect(await page.evaluate(() => window.pointerFrames.pending())).toBe(0);
    expect(await page.evaluate(() => window.pointerFrames.cancelled())).toBe(1);
    await page.evaluate(() => window.pointerFrames.step());
    if (exit === "unmount") {
      await expect(label).toHaveCount(0);
    } else {
      await expect(label).not.toHaveAttribute("data-visible");
      expect(await label.getAttribute("style")).toBe(before);
    }
  });
}
