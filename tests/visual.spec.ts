import { mkdir } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";

const screenshots = "docs/screenshots";
const widths = [320, 390, 768, 1024, 1440, 1920];

async function prepare(page: Page) {
  for (const frame of await page.locator(".deferred-picture:visible").all()) {
    await frame.scrollIntoViewIfNeeded();
    await expect(frame.locator("picture img")).toBeVisible();
  }
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const image of document.images) image.loading = "eager";
    await Promise.all(Array.from(document.images, (image) => image.decode().catch(() => {})));
    await Promise.all(Array.from(document.querySelectorAll(".hero-backdrop,.hero-fruit,.sunlit-hero-art"), async (item) => {
      const src = getComputedStyle(item).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
      if (!src) return;
      const image = new Image();
      image.src = src;
      await image.decode();
    }));
    window.scrollTo(0, 0);
  });
  const broken = await page.evaluate(() => Array.from(document.images).filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.currentSrc));
  expect(broken).toEqual([]);
  expect(await page.evaluate(() => Array.from(document.fonts).filter((font) => font.status === "loaded").map((font) => font.family))).toEqual(expect.arrayContaining(["Fraunces", "Manrope"]));
}

test("homepage composition, images and overflow at all required widths", async ({ page }) => {
  await mkdir(screenshots, { recursive: true });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
    await page.goto("/");
    await prepare(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const copy = await page.locator(".hero-copy").boundingBox();
    const scene = await page.locator(".hero-scene").boundingBox();
    const box = await page.locator(".hero-fruit").boundingBox();
    expect(copy && scene && box).toBeTruthy();
    if (width < 768) expect(copy!.y + copy!.height).toBeLessThanOrEqual(scene!.y + 1);
    else {
      const headlineRight = await page.locator(".hero h1").evaluate((headline) => {
        const text = document.createRange();
        text.selectNodeContents(headline);
        return text.getBoundingClientRect().right;
      });
      expect(headlineRight).toBeLessThanOrEqual(box!.x + 20);
    }
    await expect(page.getByRole("link", { name: "Shop mangoes", exact: true })).toBeInViewport();
    expect(await page.locator(".hero-actions .button").evaluate((button) => parseFloat(getComputedStyle(button).transitionDuration))).toBeLessThan(0.001);
    expect(await page.locator(".hero-letter").first().evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
    await expect(page.locator(".product-card")).toHaveCount(3);
    await page.screenshot({ path: `${screenshots}/home-${width}.jpg`, type: "jpeg", quality: 81, fullPage: true });
  }
});

test("shopping and owner media screens at desktop and mobile widths", async ({ page }) => {
  await mkdir(screenshots, { recursive: true });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
    for (const [label, route] of [["shop", "/shop?channel=wholesale&category=mangoes"], ["product", "/shop/alphonso"], ["gallery", "/gallery"]]) {
      await page.goto(route);
      if (label === "shop") await expect(page.locator(".catalogue .product-card")).toHaveCount(9);
      if (label === "product") await expect(page.locator(".detail-photo img:visible")).toBeVisible();
      await prepare(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.screenshot({ path: `${screenshots}/${label}-${width}.jpg`, type: "jpeg", quality: 80, fullPage: true });
    }
  }
});

test("responsive brand, progressive catalogue rendering and motion preferences", async ({ page }) => {
  await mkdir(screenshots, { recursive: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("banner")).toHaveCSS("position", "sticky");
  await expect(page.locator(".header-inner")).toHaveCSS("border-top-left-radius", "20px");
  const headerBrand = page.getByRole("banner").getByRole("link", { name: /^Vishnu Mangoes$/i });
  await expect(headerBrand.getByText("Vishnu", { exact: true })).toBeVisible();
  await expect(headerBrand.getByText("Mangoes", { exact: true })).toBeVisible();
  await expect(headerBrand.locator("img")).toHaveAttribute("src", "/images/vishnu-mangoes-logo.webp");
  await expect(headerBrand.locator("img")).toHaveAttribute("alt", "");
  await expect(page.getByRole("contentinfo").getByRole("img", { name: "Vishnu Mangoes" })).toHaveAttribute("src", "/images/vishnu-mangoes-logo.webp");
  await expect(page.locator('link[rel="icon"][href^="/favicon.ico"]')).toHaveCount(1);
  await expect(page.locator('link[rel="icon"][href^="/icon.png"]')).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Alphonso from the Konkan." })).toBeVisible();
  const typed = await page.locator(".hero-typed").evaluate((phrase) => {
    const letters = Array.from(phrase.querySelectorAll(".hero-letter"));
    const animations = letters.map((letter) => letter.getAnimations().find((animation) =>
      animation instanceof CSSAnimation && animation.animationName === "type-letter"));
    const visibleAt = (time: number) => {
      for (const animation of animations) {
        if (!animation) continue;
        animation.pause();
        animation.currentTime = time;
      }
      return letters.filter((letter) => getComputedStyle(letter).visibility === "visible").length;
    };
    return [visibleAt(0), visibleAt(330), visibleAt(1000)];
  });
  expect(typed).toEqual([0, 3, 7]);
  const firstPhoto = page.locator(".featured .card-image.deferred-picture").first();
  await expect(firstPhoto.locator("img")).toHaveCount(0);
  await firstPhoto.scrollIntoViewIfNeeded();
  await expect(firstPhoto.locator("img")).toBeVisible();
  await expect(firstPhoto.locator(".media-skeleton")).toHaveCount(0);

  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/shop");
  await expect(page.getByRole("heading", { name: "Shop mangoes and fruit" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View Ratnagiri Alphonso" })).toBeVisible();
  await page.goto("/cart");
  await expect(page.getByText("Loading your cart…")).toBeVisible();
  await expect(page.locator(".cart-layout .skeleton-thumb")).toBeVisible();
});

for (const theme of ["dark", "light"] as const) test(`mobile first-load performance snapshot in ${theme} mode`, async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  try {
    const page = await context.newPage();
    await page.addInitScript((mode) => localStorage.setItem("vishnu-mangoes.theme", mode), theme);
    const protocol = await context.newCDPSession(page);
    await protocol.send("Network.enable");
    await protocol.send("Network.setCacheDisabled", { cacheDisabled: true });
    await protocol.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 93_750 });
    await protocol.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.addInitScript(() => {
      const snapshot = { lcp: 0, cls: 0, lcpAsset: "" };
      Object.assign(window, { labSnapshot: snapshot });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          snapshot.lcp = entry.startTime;
          snapshot.lcpAsset = (entry as LargestContentfulPaint).url;
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & { value: number; hadRecentInput: boolean };
          if (!shift.hadRecentInput) snapshot.cls += shift.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto("/");
    const assets = theme === "light" ? ["/images/hero/sunlit-sliced-mangoes-540.webp"] : [
      "/images/hero/evening-mangoes-352.webp", "/images/hero/evening-backdrop-640.webp",
    ];
    await expect.poll(() => page.evaluate((paths) => paths.every((path) => performance.getEntriesByName(new URL(path, location.href).href).length > 0), assets)).toBe(true);
    await expect.poll(() => page.evaluate(() => (window as unknown as { labSnapshot: { lcp: number } }).labSnapshot.lcp)).toBeGreaterThan(0);
    const result = await page.evaluate(async (paths) => {
      await document.fonts.ready;
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      const snapshot = (window as unknown as { labSnapshot: { lcp: number; cls: number; lcpAsset: string } }).labSnapshot;
      const images = paths.map((file) => {
        const data = performance.getEntriesByName(new URL(file, location.href).href)[0] as PerformanceResourceTiming | undefined;
        return { file, bytes: data?.encodedBodySize };
      });
      const fcp = performance.getEntriesByName("first-contentful-paint")[0];
      const offscreenProducts = performance.getEntriesByType("resource").filter(({ name }) => name.includes("/images/catalogue/"));
      return {
        lcpMs: Math.round(snapshot.lcp),
        lcpAsset: snapshot.lcpAsset ? new URL(snapshot.lcpAsset).pathname : "text",
        fcpMs: fcp ? Math.round(fcp.startTime) : null,
        cls: snapshot.cls,
        images,
        offscreenProducts: offscreenProducts.length,
        otherHero: performance.getEntriesByType("resource").filter(({ name }) => name.includes(paths[0].includes("sunlit") ? "/hero/evening-" : "/hero/sunlit-")).length,
      };
    }, assets);
    expect(result.images.reduce((sum, image) => sum + (image.bytes ?? 0), 0)).toBeLessThan(125_000);
    expect(result.offscreenProducts).toBe(0);
    expect(result.otherHero).toBe(0);
    console.log(`Mobile ${theme} lab snapshot`, JSON.stringify(result));
  } finally {
    await context.close();
  }
});
