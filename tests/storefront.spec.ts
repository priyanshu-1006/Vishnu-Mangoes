import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage links, search, keyboard dismissal and deep links", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("A taste of summer.");
  const search = page.getByRole("button", { name: "Search", exact: true });
  await search.click();
  const dialog = page.getByRole("dialog", { name: "Search mangoes" });
  const field = dialog.getByRole("searchbox", { name: "Search the catalogue" });
  await expect(field).toBeFocused();
  await field.fill("DeVgAdH");
  await expect(dialog.getByRole("link", { name: "Alphonso Mangoes" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Kesar Mangoes" })).toHaveCount(0);
  await field.fill("absent-fruit");
  await expect(dialog.getByText("No mangoes match your search.", { exact: false })).toBeVisible();
  await dialog.getByRole("button", { name: "Clear search" }).click();
  await expect(field).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(search).toBeFocused();
  await page.getByRole("link", { name: "Shop mangoes", exact: true }).click();
  await expect(page).toHaveURL(/\/shop$/);
  await page.getByRole("searchbox", { name: "Search shop" }).pressSequentially("kesar");
  await expect(page).toHaveURL(/q=kesar/);
  await expect(page.getByRole("heading", { name: "Kesar Mangoes" })).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("searchbox", { name: "Search shop" }).fill("not-matching");
  await expect(page.getByRole("heading", { name: "No mangoes found" })).toBeVisible();
  await page.getByRole("link", { name: "Clear search and filter" }).click();
  await expect(page.locator(".product-card")).toHaveCount(3);
  await page.getByRole("combobox", { name: "Variety", exact: true }).selectOption("Kesar");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("combobox", { name: "Variety", exact: true }).selectOption("");
  await page.getByRole("combobox", { name: "Sort products", exact: true }).selectOption("price-asc");
  await expect(page.locator(".product-card").first()).toContainText("Banganapalli Mangoes");
  await page.goto("/shop/unknown-mango");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("retail and wholesale variants, quantity, totals, cart persistence and removal", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("link", { name: "View Alphonso Mangoes" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Alphonso Mangoes");
  await page.getByRole("button", { name: "Show packaging photo" }).click();
  await expect(page.getByRole("img", { name: "Illustrative kraft mango box with protective paper dividers" })).toBeVisible();
  const add = page.getByRole("button", { name: "Add to cart" });
  await expect(add).toBeDisabled();
  await page.getByRole("radio", { name: /6-mango box/ }).check();
  await page.getByRole("button", { name: "Increase quantity", exact: true }).click();
  await add.click();
  await expect(page.getByRole("status")).toContainText("Added 2 × 6-mango box");
  await page.getByRole("link", { name: "View cart", exact: true }).click();
  await expect(page.getByText("Demo subtotal")).toBeVisible();
  await expect(page.locator(".subtotal")).toContainText("₹1,300");
  await page.reload();
  await expect(page.getByRole("link", { name: "Cart, 2 items" })).toBeVisible();
  await page.getByRole("button", { name: /Decrease quantity for Alphonso Mangoes/i }).click();
  await expect(page.locator(".subtotal")).toContainText("₹650");
  await page.goto("/shop?channel=wholesale");
  await expect(page.getByRole("link", { name: "Wholesale", exact: true }).first()).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: "View Kesar Mangoes" }).click();
  await expect(page.getByRole("button", { name: "Wholesale", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("radio", { name: /24-mango carton/ }).check();
  await add.click();
  await page.getByRole("link", { name: "View cart", exact: true }).click();
  await expect(page.locator(".subtotal")).toContainText("₹2,330");
  await expect(page.getByText("24-mango carton · Wholesale")).toBeVisible();
  await page.getByRole("link", { name: "View enquiry options" }).click();
  await expect(page.getByRole("heading", { name: "Wholesale enquiry preview" })).toBeVisible();
  await page.getByRole("link", { name: "Cart, 2 items" }).click();
  await page.getByRole("button", { name: "Remove Kesar Mangoes, 24-mango carton" }).click();
  await page.getByRole("button", { name: "Remove Alphonso Mangoes, 6-mango box" }).click();
  await expect(page.getByRole("heading", { name: "Your cart is empty" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Your cart is empty" })).toBeVisible();
});

test("mobile menu focus and owner gallery playback", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog.getByRole("button", { name: "Close menu" })).toBeFocused();
  for (let tab = 0; tab < 10; tab++) {
    await page.keyboard.press("Tab");
    const focusIsInModalOrBrowser = await dialog.evaluate((element) => element.contains(document.activeElement) || document.activeElement === document.body);
    expect(focusIsInModalOrBrowser).toBeTruthy();
  }
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await dialog.getByRole("link", { name: "Gallery" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible();
  await page.getByRole("button", { name: "Open photo: Golden mangoes" }).click();
  await expect(page.getByRole("dialog")).toContainText("Golden mangoes");
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(page.getByRole("dialog")).toContainText("Protective sleeves");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open photo: Golden mangoes" })).toBeFocused();
  await page.getByRole("button", { name: "Play video: A closer look at the fruit" }).click();
  const video = page.locator("video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("preload", "none");
  expect(await video.evaluate((element) => (element as HTMLVideoElement).paused)).toBe(true);
  await video.evaluate((element) => (element as HTMLVideoElement).play());
  await expect.poll(() => video.evaluate((element) => (element as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(video).toHaveCount(0);
});

test("automated accessibility checks for primary routes and search overlay", async ({ page }) => {
  for (const route of ["/", "/shop", "/shop/alphonso", "/cart", "/gallery", "/packaging", "/our-story", "/contact", "/policies"]) {
    await page.goto(route);
    await expect(page.locator("h1"), route).toHaveCount(1);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations, route).toEqual([]);
  }
  await page.getByRole("button", { name: "Search", exact: true }).click();
  const searchResults = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(searchResults.violations).toEqual([]);
});
