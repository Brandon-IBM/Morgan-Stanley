import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

async function next(page: Page, count = 1) {
  for (let i = 0; i < count; i++) await page.getByRole("button", { name: "Next", exact: true }).click();
}

for (const viewport of [{ width: 1366, height: 768 }, { width: 1440, height: 900 }]) {
  test(`desktop layout and all stages fit at ${viewport.width} x ${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("./");
    await expect(page).toHaveTitle("Morgan Stanley Demo");
    for (const label of ["Transfer exceptions", "AI-release evidence", "Research handoff"]) {
      await page.getByRole("tab", { name: new RegExp(label) }).click();
      for (let step = 0; step < 6; step++) {
        await expect(page.getByRole("status")).toContainText(`${step + 1} of 6`);
        const geometry = await page.evaluate(() => {
          const frame = document.querySelector(".demo-frame")!.getBoundingClientRect();
          const boundary = document.querySelector(".review-boundary")!.getBoundingClientRect();
          const controls = document.querySelector(".transport-bar")!.getBoundingClientRect();
          return {
            documentHeight: document.documentElement.scrollHeight,
            viewportHeight: innerHeight,
            documentWidth: document.documentElement.scrollWidth,
            viewportWidth: innerWidth,
            frameTop: frame.top,
            controlsBottom: controls.bottom,
            boundaryBottom: boundary.bottom,
          };
        });
        expect(geometry.documentHeight).toBeLessThanOrEqual(geometry.viewportHeight);
        expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
        expect(geometry.controlsBottom).toBeLessThan(geometry.frameTop);
        expect(geometry.boundaryBottom).toBeLessThan(geometry.viewportHeight);
        if (step < 5) await next(page);
      }
      await expect(page.getByText("Ready for discussion")).toBeInViewport();
      await expect(page.getByRole("button", { name: "Replay" })).toBeVisible();
    }
    expect(errors).toEqual([]);
    await page.reload();
    await expect(page.getByRole("heading", { name: "Registration differs" })).toBeVisible();
    if (process.env.DEMO_SCREENSHOT_DIR && viewport.width === 1440) {
      await page.screenshot({ path: `${process.env.DEMO_SCREENSHOT_DIR}/desktop.png`, fullPage: true });
      await next(page, 3);
      await page.screenshot({ path: `${process.env.DEMO_SCREENSHOT_DIR}/transfer-evidence.png`, fullPage: true });
      await page.getByRole("tab", { name: /AI-release evidence/ }).click();
      await next(page, 3);
      await page.screenshot({ path: `${process.env.DEMO_SCREENSHOT_DIR}/ai-evidence.png`, fullPage: true });
    }
  });
}

test("native dialogs trap focus, dismiss on Escape, restore state and never resume", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("tab", { name: /Transfer exceptions/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /AI-release evidence/ })).toBeFocused();
  await expect(page.getByRole("heading", { name: "Privacy evidence absent" })).toBeVisible();
  await next(page, 3);
  await page.getByRole("region", { name: "Checks & findings" }).getByRole("button", { name: "AI-202-E01", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Model card", exact: true })).toBeFocused();
  for (const trigger of ["Let’s discuss", "Sources & assumptions"]) {
    await page.getByRole("button", { name: trigger, exact: true }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Return to demo" }).focus();
    await page.keyboard.press("Tab");
    await expect(dialog.getByRole("button", { name: /Close/ })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(dialog.getByRole("button", { name: "Return to demo" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(page.getByRole("button", { name: trigger, exact: true })).toBeFocused();
    await expect(page.getByRole("heading", { name: "Model card", exact: true })).toBeVisible();
    await expect(page.getByRole("status")).toContainText("4 of 6");
    await expect(page.getByRole("button", { name: "Play", exact: true })).toBeVisible();
  }
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await page.getByRole("button", { name: "Let’s discuss" }).click();
  await page.getByRole("button", { name: "Return to demo" }).click();
  await page.waitForTimeout(2000);
  await expect(page.getByRole("status")).toContainText("4 of 6");
});

test("evidence links are local; missing privacy has no invented link", async ({ page }) => {
  await page.goto("./");
  await next(page, 3);
  await page.getByRole("region", { name: "Checks & findings" }).getByRole("button", { name: "TR-102-E02", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Receiving registration", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Receiving registration TR-102-E02" })).toHaveAttribute("aria-current", "true");
  await page.getByRole("button", { name: "Case summary" }).click();
  await expect(page.getByRole("heading", { name: "Registration differs" })).toBeVisible();
  await page.getByRole("tab", { name: /AI-release evidence/ }).click();
  await next(page, 3);
  await expect(page.getByText("Missing requirement · no artifact")).toBeVisible();
  await expect(page.getByRole("button", { name: /AI-202-E03/ })).toHaveCount(0);
});

for (const viewport of [{ width: 360, height: 780 }, { width: 390, height: 844 }, { width: 844, height: 390 }, { width: 768, height: 1024 }]) {
  test(`responsive layout and reduced motion at ${viewport.width} x ${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("./");
    await page.getByRole("tab", { name: /Research handoff/ }).click();
    await next(page, 5);
    await expect(page.getByText("Analyst review required", { exact: true })).toBeVisible();
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: innerWidth,
      transition: getComputedStyle(document.querySelector("button")!).transitionDuration,
    }));
    expect(metrics.width).toBeLessThanOrEqual(metrics.viewport);
    expect(metrics.transition).toBe("0s");
    await page.getByRole("button", { name: "Let’s discuss" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: "Return to demo" }).click();
    await expect(page.getByRole("status")).toContainText("6 of 6");
    if (process.env.DEMO_SCREENSHOT_DIR && viewport.width === 390) {
      await page.getByRole("tab", { name: /Transfer exceptions/ }).click();
      await page.screenshot({ path: `${process.env.DEMO_SCREENSHOT_DIR}/mobile.png`, fullPage: true });
    }
  });
}
