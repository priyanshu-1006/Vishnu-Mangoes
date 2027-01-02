import { mkdir } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";

const screens = [
  [280, 720], [320, 640], [360, 740], [390, 844], [430, 932],
  [639, 720], [640, 376], [667, 375], [767, 420], [768, 520],
  [820, 1180], [901, 600], [1023, 768], [1024, 768],
] as const;

const shop = "/shop?channel=wholesale&sort=price-desc";
const product = "/shop/banganapalli?channel=wholesale";
const routes = ["/", shop, product, "/cart", "/gallery"];
const supportingRoutes = ["/packaging", "/our-story", "/contact?interest=wholesale"];
const sampleCart = [{ variantId: "al-w48", quantity: 99 }, { variantId: "ba-w48", quantity: 40 }];

async function checkRoute(page: Page, route: string, width: number, textScale = 100) {
  await page.goto(route, { waitUntil: "domcontentloaded" });
  if (textScale !== 100) await page.addStyleTag({ content: `html { font-size: ${textScale}%; }` });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  if (route === shop) await expect(page.getByRole("searchbox", { name: "Search shop" })).toBeVisible();
  if (route === "/cart") await expect(page.locator(".line-total")).toHaveCount(sampleCart.length);

  const layout = await page.evaluate(async () => {
    await document.fonts.ready;
    const viewport = document.documentElement.clientWidth;
    const components = ".header-inner,.hero-copy,.hero h1,.shortcut-links a,.section-heading,.catalogue-controls,.catalogue-selects,.product-card,.card-copy,.product-detail,.variant-option,.add-row,.cart-item,.cart-summary,.market-callout,.gallery-card,.editorial-grid,.footer-grid";
    return {
      viewport,
      pageWidth: document.documentElement.scrollWidth,
      overflow: Array.from(document.querySelectorAll<HTMLElement>(components))
        .filter((item) => item.scrollWidth > item.clientWidth + 1)
        .map((item) => `${item.className || item.tagName} (+${item.scrollWidth - item.clientWidth}px)`),
    };
  });
  const label = `${route} at ${width}px and ${textScale}% text`;
  expect(layout.viewport, label).toBe(width);
  expect(layout.pageWidth, label).toBeLessThanOrEqual(width);
  expect(layout.overflow, label).toEqual([]);
}

test("mobile and tablet layouts reflow between breakpoints", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: "reduce" });
  try {
    await context.addInitScript((items) => {
      if (location.pathname === "/cart") localStorage.setItem("vishnu-mangoes.demo-cart.v1", JSON.stringify(items));
    }, sampleCart);
    const page = await context.newPage();
    for (const [width, height] of screens) {
      await page.setViewportSize({ width, height });
      for (const route of routes) await checkRoute(page, route, width);
    }

    await mkdir("docs/screenshots", { recursive: true });
    await page.setViewportSize({ width: 667, height: 375 });
    await page.evaluate(() => localStorage.removeItem("vishnu-mangoes.demo-cart.v1"));
    await checkRoute(page, "/", 667);
    await expect(page.getByRole("link", { name: "Shop mangoes", exact: true })).toBeInViewport();
    await page.locator(".hero-fruit").evaluate(async (fruit) => {
      const src = getComputedStyle(fruit).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
      if (!src) throw new Error("Missing hero fruit image");
      const image = new Image();
      image.src = src;
      await image.decode();
    });
    await expect(page.locator(".hero-fruit")).toBeInViewport();
    await page.screenshot({ path: "docs/screenshots/home-landscape-667.jpg", type: "jpeg", quality: 82 });
    await page.getByRole("button", { name: "Search", exact: true }).click();
    const search = page.getByRole("dialog", { name: "Search mangoes and fruit" });
    await expect(search.getByRole("searchbox")).toBeFocused();
    expect(await search.evaluate((dialog) => dialog.getBoundingClientRect().bottom)).toBeLessThanOrEqual(375);
    await page.keyboard.press("Escape");
    await expect(search).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test("shopping controls and editorial pages reflow with enlarged text", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: "reduce" });
  try {
    await context.addInitScript((items) => localStorage.setItem("vishnu-mangoes.demo-cart.v1", JSON.stringify(items)), sampleCart);
    const page = await context.newPage();
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of [...routes, ...supportingRoutes]) await checkRoute(page, route, width, 200);
    }

    await mkdir("docs/screenshots", { recursive: true });
    await page.setViewportSize({ width: 320, height: 740 });
    await checkRoute(page, "/cart", 320);
    await page.screenshot({ path: "docs/screenshots/cart-320.jpg", type: "jpeg", quality: 82, fullPage: true });
    await checkRoute(page, product, 320);
    await page.getByRole("radio", { name: /24-mango carton/ }).check();
    await expect(page.getByRole("button", { name: "Add to cart" })).toBeEnabled();
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.images, (image) => image.decode()));
      window.scrollTo(0, 0);
    });
    await expect(page.locator(".detail-photo .media-skeleton")).toHaveCount(0);
    await page.screenshot({ path: "docs/screenshots/product-320.jpg", type: "jpeg", quality: 82, fullPage: true });
  } finally {
    await context.close();
  }
});
