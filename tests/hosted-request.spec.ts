import { expect, test } from "@playwright/test";
import { isSecureRequest, requestBucket, sameOrigin } from "../lib/request";

test("Render's HTTPS edge preserves same-origin checkout and admin security", () => {
  const previousRender = process.env.RENDER;
  const previousVercel = process.env.VERCEL;
  process.env.RENDER = "true";
  delete process.env.VERCEL;

  function request(origin: string, headers: Record<string, string> = {}) {
    return new Request("http://localhost:10000/api/orders", {
      method: "POST",
      headers: { host: "vishnu-mangoes.onrender.com", origin, ...headers },
    });
  }

  try {
    const origin = "https://vishnu-mangoes.onrender.com";
    const fromCustomer = request(origin, { "cf-connecting-ip": "192.0.2.12" });
    expect(isSecureRequest(fromCustomer)).toBe(true);
    expect(sameOrigin(fromCustomer)).toBe(true);
    expect(sameOrigin(request("https://another-site.example"))).toBe(false);
    expect(sameOrigin(request("http://vishnu-mangoes.onrender.com"))).toBe(false);
    expect(requestBucket(fromCustomer, "checkout")).not.toBe(requestBucket(request(origin, { "cf-connecting-ip": "192.0.2.13" }), "checkout"));
    expect(requestBucket(fromCustomer, "checkout")).toBe(requestBucket(request(origin, {
      "cf-connecting-ip": "192.0.2.12", "x-forwarded-for": "192.0.2.99",
    }), "checkout"));
  } finally {
    if (previousRender === undefined) delete process.env.RENDER;
    else process.env.RENDER = previousRender;
    if (previousVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = previousVercel;
  }
});
