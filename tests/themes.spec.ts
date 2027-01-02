import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("light mode has its own homepage and persists through shopping and reload", async ({ page }) => {
  await mkdir("docs/screenshots", { recursive: true });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Alphonso from the Konkan." })).toBeVisible();
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("heading", { name: "The Alphonso season." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Alphonso from the Konkan." })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /wholesale fruit/i })).toBeVisible();

  for (const width of [280, 320, 390, 667, 768, 1440]) {
    await page.setViewportSize({ width, height: width === 667 ? 375 : 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
    const art = page.locator(".sunlit-hero-art");
    await expect(art).toBeVisible();
    const variant = width < 480 ? "-540" : width < 1024 ? "-780" : "";
    await expect(art).toHaveCSS("background-image", new RegExp(`/sunlit-sliced-mangoes${variant}\\.webp`));
    const bounds = await art.boundingBox();
    expect(bounds!.width / bounds!.height).toBeCloseTo(4 / 3, 2);
    if (![320, 390, 667, 1440].includes(width)) continue;
    for (const media of await page.locator(".deferred-picture:visible").all()) {
      await media.scrollIntoViewIfNeeded();
      await expect(media.locator("picture img")).toBeVisible();
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      const asset = getComputedStyle(document.querySelector(".sunlit-hero-art")!).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
      if (!asset) throw new Error("Missing light hero image");
      const hero = new Image();
      hero.src = asset;
      await Promise.all([hero.decode(), ...Array.from(document.images, (image) => image.decode())]);
      window.scrollTo(0, 0);
    });
    const name = width === 667 ? "home-light-landscape-667" : `home-light-${width}`;
    await page.screenshot({ path: `docs/screenshots/${name}.jpg`, type: "jpeg", quality: 82, fullPage: width !== 667 });
  }

  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole("link", { name: /wholesale fruit/i }).click();
  await expect(page).toHaveURL(/\/shop\?channel=wholesale/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the mango tree loader animates for page links, search and history", async ({ page }) => {
  await mkdir("docs/screenshots", { recursive: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const loader = page.locator("[data-route-loader]");
  await page.getByRole("link", { name: "Shop mangoes", exact: true }).click();
  await expect(loader).toBeVisible();
  await expect(loader.getByText("Satisfaction level")).toBeVisible();
  await expect(loader.locator(".route-fruit")).toHaveCount(3);
  const scene = await loader.evaluate((element) => {
    return element.getAnimations({ subtree: true }).filter((animation) => animation instanceof CSSAnimation).map((animation) => {
      animation.pause();
      animation.currentTime = 390;
      return animation.animationName;
    });
  });
  expect(scene).toEqual(expect.arrayContaining(["mango-drop", "satisfaction-rise"]));
  await page.screenshot({ path: "docs/screenshots/mango-page-loader-390.jpg", type: "jpeg", quality: 84 });
  await expect(page).toHaveURL(/\/shop$/);
  await expect(loader).toHaveCount(0);

  await Promise.all([
    expect(loader).toBeVisible(),
    page.goBack({ waitUntil: "domcontentloaded" }),
  ]);
  await expect(page).toHaveURL(/\/$/);
  await expect(loader).toHaveCount(0);
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.getByRole("searchbox", { name: "Search the catalogue" }).fill("langra");
  await page.getByRole("searchbox", { name: "Search the catalogue" }).press("Enter");
  await expect(loader).toBeVisible();
  await expect(page).toHaveURL(/\/shop\?q=langra/);
  await expect(loader).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("link", { name: "View Langra Mangoes" }).click();
  await expect(loader).toBeVisible();
  expect(await loader.locator(".route-fruit").first().evaluate((fruit) => getComputedStyle(fruit).animationName)).toBe("none");
  await expect(page.getByRole("heading", { name: "Langra Mangoes", level: 1 })).toBeVisible();
  await expect(loader).toHaveCount(0);
});
