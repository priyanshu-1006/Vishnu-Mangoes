import { Pool } from "pg";
import { expect, test } from "@playwright/test";

const testDb = process.env.TEST_DATABASE_URL;
const password = process.env.TEST_ADMIN_PASSWORD;
const isLocalTestDb = Boolean(testDb && /^postgres(?:ql)?:\/\/[^/]+@127\.0\.0\.1:\d+\/[^/?]+_test$/.test(testDb));

test("WhatsApp handoff records a mixed cart once and admin edits affect the public catalogue", async ({ browser, baseURL }, testInfo) => {
  test.skip(!isLocalTestDb || !password || !baseURL || new URL(baseURL).hostname !== "127.0.0.1", "Requires an isolated local PostgreSQL test database and admin password.");
  const database = new Pool({ connectionString: testDb, allowExitOnIdle: true });
  const owner = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 } });
  const shopper = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 } });
  const page = await shopper.newPage();
  const admin = await owner.newPage();
  const origin = new URL(baseURL!).origin;
  let draft: { id: string } | undefined;

  try {
    await admin.goto("/admin");
    await expect(admin.getByLabel("Admin password")).toBeVisible();
    const denied = await page.request.patch("/api/admin/products/f-apple", {
      headers: { Origin: origin }, data: { revision: 0, deleted: true },
    });
    expect(denied.status()).toBe(403);

    await page.goto("/shop/alphonso");
    await page.getByRole("radio", { name: /6-mango box/ }).check();
    await page.getByRole("button", { name: "Increase quantity", exact: true }).click();
    await page.getByRole("button", { name: "Add to cart" }).click();
    await page.goto("/shop/apple?channel=wholesale");
    await expect(page.getByRole("button", { name: "Wholesale", exact: true })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Add to cart" }).click();
    await page.getByRole("link", { name: "View cart" }).click();
    await expect(page.locator(".cart-item")).toHaveCount(2);
    await page.getByLabel("What should we call you?").fill("QA Shopper");
    await page.route("https://wa.me/**", (route) => route.fulfill({ status: 200, contentType: "text/plain", body: "Intercepted WhatsApp handoff." }));
    const request = page.waitForRequest((item) => item.url().endsWith("/api/orders") && item.method() === "POST");
    const response = page.waitForResponse((item) => item.url().endsWith("/api/orders") && item.request().method() === "POST");
    await page.getByRole("button", { name: "Continue to WhatsApp" }).click();
    draft = (await request).postDataJSON();
    const saved = await response;
    expect(saved.status()).toBe(201);
    await expect(page).toHaveURL(/^https:\/\/wa\.me\/919892142473\?text=/);
    const message = new URL(page.url()).searchParams.get("text");
    const reference = message?.match(/VM-[A-F0-9]{12}/)?.[0];
    expect(reference).toBeDefined();
    expect(message).toContain("QA Shopper");
    expect(message).toContain("2 × Alphonso Mangoes — 6-mango box (Retail)");
    expect(message).toContain("1 × Apple — 5 kg (Wholesale)");

    const retry = await page.request.post(`${origin}/api/orders`, { headers: { Origin: origin }, data: draft });
    expect(retry.status()).toBe(200);
    expect((await retry.json()).reference).toBe(reference);

    await admin.getByLabel("Admin password").fill(password!);
    await admin.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(admin.getByRole("heading", { name: "Order enquiries" })).toBeVisible();
    const order = admin.locator(".admin-order").filter({ hasText: reference! });
    await expect(order).toHaveCount(1);
    await order.locator("summary").click();
    await expect(order).toContainText("QA Shopper");
    await expect(order).toContainText("2 × Alphonso Mangoes");
    await expect(order).toContainText("1 × Apple");
    for (const width of [320, 390, 1440]) {
      await admin.setViewportSize({ width, height: 844 });
      expect(await admin.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    await admin.screenshot({ path: testInfo.outputPath("owner-desktop.png") });
    await admin.setViewportSize({ width: 390, height: 844 });
    await admin.screenshot({ path: testInfo.outputPath("owner-mobile.png") });

    const apple = admin.locator(".admin-product").filter({ has: admin.locator("summary strong", { hasText: /^Apple$/ }) });
    await apple.locator("summary").click();
    const retail = apple.getByRole("group", { name: "Retail · 1 kg" });
    await retail.getByLabel("Price from ₹").fill("120");
    await retail.getByLabel("Price to ₹").fill("150");
    await apple.getByLabel("Featured on homepage").check();
    await apple.getByRole("button", { name: "Save product" }).click();
    await expect(apple.locator("summary")).toContainText("Featured");
    await page.goto("/");
    await expect(page.locator(".featured .product-card").getByRole("heading", { name: "Apple", exact: true })).toBeVisible();
    await page.goto("/shop/apple");
    await expect(page.getByRole("radio", { name: /1 kg ₹120–₹150/ })).toBeVisible();
    await apple.getByLabel("Available in shop").uncheck();
    await apple.getByRole("button", { name: "Save product" }).click();
    await expect(apple.locator("summary")).toContainText("Off");
    await page.goto("/cart");
    await expect(page.getByText("Remove unavailable items to continue.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Continue to WhatsApp" })).toBeDisabled();
    const stale = await page.request.post(`${origin}/api/orders`, {
      headers: { Origin: origin }, data: { id: crypto.randomUUID(), name: "QA Shopper", lines: [{ variantId: "apple-wholesale", quantity: 1 }] },
    });
    expect(stale.status()).toBe(409);

    const fig = admin.locator(".admin-product").filter({ has: admin.locator("summary strong", { hasText: /^Fig$/ }) });
    await fig.locator("summary").click();
    admin.once("dialog", (dialog) => dialog.accept());
    await fig.getByRole("button", { name: "Delete product" }).click();
    await expect(fig).toHaveCount(0);
    await page.goto("/shop/fig");
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await admin.reload();
    await expect(admin.locator(".admin-order").filter({ hasText: reference! })).toHaveCount(1);

    await apple.locator("summary").click();
    await apple.getByLabel("Available in shop").check();
    await apple.getByLabel("Featured on homepage").uncheck();
    await retail.getByLabel("Price from ₹").fill("");
    await retail.getByLabel("Price to ₹").fill("");
    await apple.getByRole("button", { name: "Save product" }).click();
    await expect(apple.locator("summary")).toContainText("Available");
    await page.goto("/");
    await expect(page.locator(".featured .product-card")).toHaveCount(3);

    await admin.getByRole("button", { name: "Sign out" }).click();
    await expect(admin.getByLabel("Admin password")).toBeVisible();
  } finally {
    try {
      if (draft?.id) await database.query("DELETE FROM whatsapp_orders WHERE id = $1", [draft.id]);
      await database.query("DELETE FROM catalogue_overrides WHERE product_id IN ('f-apple', 'f-fig')");
    } finally {
      await database.end();
      await owner.close();
      await shopper.close();
    }
  }
});
