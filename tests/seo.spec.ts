import { expect, test } from "@playwright/test";

const canonicalSite = "https://www.vishnumangoes.in";
const ownerPath = "/our-story/nanhe-lal-chaurasiya";

test("public search metadata uses the canonical domain and keeps private screens out of the sitemap", async ({ page, request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${canonicalSite}/sitemap.xml`);
  expect(await robots.text()).not.toMatch(/^Disallow:\s*\/\s*$/m);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((entry) => entry[1]);
  expect(urls).toEqual(expect.arrayContaining([`${canonicalSite}/`, `${canonicalSite}/shop`, `${canonicalSite}/shop/alphonso`, `${canonicalSite}${ownerPath}`]));
  expect(urls).not.toContain(`${canonicalSite}/cart`);
  expect(urls).not.toContain(`${canonicalSite}/admin`);
  expect(new Set(urls).size).toBe(urls.length);
  expect(urls.every((url) => new URL(url).origin === canonicalSite)).toBe(true);

  await page.goto("/");
  await expect(page).toHaveTitle(/Vishnu Mangoes.*Mumbai/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\/www\.vishnumangoes\.in\/?$/);
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "Vishnu Mangoes");
  await page.goto("/shop/alphonso?channel=wholesale");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${canonicalSite}/shop/alphonso`);
  for (const route of ["/cart", "/admin"]) {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test("the About section links to the owner's crawlable and responsive profile", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/our-story");
  await expect(page.getByRole("heading", { name: "Nanhe Lal Chaurasiya" })).toBeVisible();
  await page.getByRole("link", { name: "View the owner profile" }).click();
  await expect(page).toHaveURL(new RegExp(`${ownerPath}$`));
  await expect(page.getByRole("heading", { level: 1, name: "Nanhe Lal Chaurasiya" })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${canonicalSite}${ownerPath}`);
  await expect(page.getByRole("link", { name: /Facebook/ })).toHaveAttribute("href", "https://www.facebook.com/nanhelal.chaurasiya.56");
  const portrait = page.getByRole("img", { name: /Nanhe Lal Chaurasiya/ });
  await portrait.evaluate((image: HTMLImageElement) => image.decode());
  const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(schema[0].mainEntity).toMatchObject({ "@type": "Person", name: "Nanhe Lal Chaurasiya", jobTitle: "Owner" });
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (width !== 320) await page.screenshot({ path: testInfo.outputPath(`owner-${width}.png`), fullPage: true });
  }
});
