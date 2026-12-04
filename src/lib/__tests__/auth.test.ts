import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import {
  SESSION_COOKIE_NAME,
  isAuthEnabled,
  verifyPassword,
  createSessionToken,
  verifySessionToken,
  sanitizeRedirectTarget,
  getSessionCookieOptions,
  isRequestAuthorized,
  requireApiAuth,
} from "@/lib/auth";
import { proxy } from "@/proxy";
import { POST as loginPost } from "@/app/api/auth/login/route";
import { POST as logoutPost } from "@/app/api/auth/logout/route";

describe("auth configuration & password verification", () => {
  it("reports auth disabled when SITE_PASSWORD is unset or whitespace", () => {
    expect(isAuthEnabled({})).toBe(false);
    expect(isAuthEnabled({ SITE_PASSWORD: "" })).toBe(false);
    expect(isAuthEnabled({ SITE_PASSWORD: "   " })).toBe(false);
    expect(isAuthEnabled({ SITE_PASSWORD: "secret" })).toBe(true);
  });

  it("verifies password in constant time and rejects mismatch or disabled auth", () => {
    const env = { SITE_PASSWORD: "my-strong-password" };
    expect(verifyPassword("my-strong-password", env)).toBe(true);
    expect(verifyPassword("wrong-password", env)).toBe(false);
    expect(verifyPassword("", env)).toBe(false);
    expect(verifyPassword("anything", {})).toBe(false);
  });
});

describe("HMAC session tokens", () => {
  const env = { SITE_PASSWORD: "test-password", AUTH_SECRET: "test-hmac-secret" };

  it("creates and verifies a valid session token", () => {
    const token = createSessionToken(env, 1_000_000);
    expect(verifySessionToken(token, env, 1_000_100)).toBe(true);
  });

  it("rejects tampered, malformed, expired, or password-rotated tokens", () => {
    const token = createSessionToken(env, 1_000_000);
    expect(verifySessionToken(undefined, env, 1_000_100)).toBe(false);
    expect(verifySessionToken("invalid-token", env, 1_000_100)).toBe(false);

    const [issued, sig] = token.split(".");
    const tampered = `${issued}.${sig.slice(0, -1)}${sig.endsWith("a") ? "b" : "a"}`;
    expect(verifySessionToken(tampered, env, 1_000_100)).toBe(false);

    // Expired after 8 days
    expect(verifySessionToken(token, env, 1_000_000 + 60 * 60 * 24 * 8)).toBe(false);

    // Password changed invalidates existing sessions
    expect(
      verifySessionToken(token, { ...env, SITE_PASSWORD: "new-password" }, 1_000_100),
    ).toBe(false);
  });
});

describe("sanitizeRedirectTarget", () => {
  it("allows safe internal paths and blocks open redirects", () => {
    expect(sanitizeRedirectTarget("/vault")).toBe("/vault");
    expect(sanitizeRedirectTarget("/topics/aqa-as-differentiation?tab=notes")).toBe(
      "/topics/aqa-as-differentiation?tab=notes",
    );
    expect(sanitizeRedirectTarget("//evil.com")).toBe("/");
    expect(sanitizeRedirectTarget("https://evil.com")).toBe("/");
    expect(sanitizeRedirectTarget("/\\evil.com")).toBe("/");
    expect(sanitizeRedirectTarget(null)).toBe("/");
    expect(sanitizeRedirectTarget("")).toBe("/");
  });
});

describe("cookie security options", () => {
  it("sets secure=false for local HTTP and secure=true for HTTPS or x-forwarded-proto", () => {
    const httpReq = new NextRequest("http://localhost:3000/api/auth/login");
    expect(getSessionCookieOptions(httpReq, {}).secure).toBe(false);

    const proxiedHttpsReq = new NextRequest("http://localhost:3000/api/auth/login", {
      headers: { "x-forwarded-proto": "https" },
    });
    expect(getSessionCookieOptions(proxiedHttpsReq, {}).secure).toBe(true);
    expect(getSessionCookieOptions(httpReq, { COOKIE_SECURE: "true" }).secure).toBe(true);
    expect(getSessionCookieOptions(proxiedHttpsReq, { COOKIE_SECURE: "false" }).secure).toBe(
      false,
    );
  });
});

describe("proxy() and API auth guards", () => {
  it("allows all requests when SITE_PASSWORD is not configured", () => {
    const prev = process.env.SITE_PASSWORD;
    delete process.env.SITE_PASSWORD;
    try {
      const pageReq = new NextRequest("http://localhost:3000/vault");
      expect(proxy(pageReq).status).toBe(200);
      const apiReq = new NextRequest("http://localhost:3000/api/topics");
      expect(requireApiAuth(apiReq)).toBeNull();
    } finally {
      if (prev !== undefined) process.env.SITE_PASSWORD = prev;
    }
  });

  it("blocks unauthenticated page & API requests when SITE_PASSWORD is set", () => {
    const prev = process.env.SITE_PASSWORD;
    const prevSecret = process.env.AUTH_SECRET;
    process.env.SITE_PASSWORD = "gate-password";
    process.env.AUTH_SECRET = "gate-secret";
    try {
      // Unauthenticated page -> 307 redirect to /login?next=...
      const pageReq = new NextRequest("http://localhost:3000/vault?page=42");
      const pageRes = proxy(pageReq);
      expect(pageRes.status).toBe(307);
      expect(pageRes.headers.get("location")).toBe(
        "http://localhost:3000/login?next=%2Fvault%3Fpage%3D42",
      );

      // Unauthenticated API -> 401 JSON
      const apiReq = new NextRequest("http://localhost:3000/api/files/textbooks/a.pdf");
      const apiRes = proxy(apiReq);
      expect(apiRes.status).toBe(401);
      expect(requireApiAuth(apiReq)?.status).toBe(401);

      // Public auth routes stay reachable
      expect(proxy(new NextRequest("http://localhost:3000/login")).status).toBe(200);
      expect(proxy(new NextRequest("http://localhost:3000/api/auth/login")).status).toBe(200);

      // Valid cookie unlocks both proxy and requireApiAuth
      const token = createSessionToken(process.env);
      const authedReq = new NextRequest("http://localhost:3000/vault", {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${token}` },
      });
      expect(isRequestAuthorized(authedReq)).toBe(true);
      expect(proxy(authedReq).status).toBe(200);
      expect(requireApiAuth(authedReq)).toBeNull();
    } finally {
      if (prev === undefined) delete process.env.SITE_PASSWORD;
      else process.env.SITE_PASSWORD = prev;
      if (prevSecret === undefined) delete process.env.AUTH_SECRET;
      else process.env.AUTH_SECRET = prevSecret;
    }
  });
});

describe("/api/auth/login and /api/auth/logout handlers", () => {
  it("sets session cookie on valid password, rejects invalid password, and clears on logout", async () => {
    const prev = process.env.SITE_PASSWORD;
    const prevSecret = process.env.AUTH_SECRET;
    process.env.SITE_PASSWORD = "login-secret";
    process.env.AUTH_SECRET = "hmac-secret";
    try {
      const badJsonReq = new NextRequest("http://localhost:3000/api/auth/login", {
        method: "POST",
        body: "not-json",
      });
      expect((await loginPost(badJsonReq)).status).toBe(400);

      const wrongReq = new NextRequest("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password: "wrong" }),
      });
      expect((await loginPost(wrongReq)).status).toBe(401);

      const okReq = new NextRequest("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password: "login-secret" }),
      });
      const okRes = await loginPost(okReq);
      expect(okRes.status).toBe(200);
      const setCookie = okRes.headers.get("set-cookie") ?? "";
      expect(setCookie).toContain(`${SESSION_COOKIE_NAME}=`);
      expect(setCookie.toLowerCase()).toContain("httponly");

      const logoutReq = new NextRequest("http://localhost:3000/api/auth/logout", {
        method: "POST",
      });
      const logoutRes = await logoutPost(logoutReq);
      expect(logoutRes.status).toBe(200);
      const clearedCookie = logoutRes.headers.get("set-cookie") ?? "";
      expect(clearedCookie).toContain(`${SESSION_COOKIE_NAME}=;`);
    } finally {
      if (prev === undefined) delete process.env.SITE_PASSWORD;
      else process.env.SITE_PASSWORD = prev;
      if (prevSecret === undefined) delete process.env.AUTH_SECRET;
      else process.env.AUTH_SECRET = prevSecret;
    }
  });
});
