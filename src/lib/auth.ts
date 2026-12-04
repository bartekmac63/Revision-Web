import { createHash, createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { sanitizeRedirectTarget } from "@/lib/redirect";

export { sanitizeRedirectTarget };

export const SESSION_COOKIE_NAME = "revision_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

type Env = Record<string, string | undefined>;

function sha256Buffer(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

/** Returns true when `SITE_PASSWORD` is configured to a non-empty value. */
export function isAuthEnabled(env: Env = process.env): boolean {
  return Boolean(env.SITE_PASSWORD?.trim());
}

/**
 * Constant-time password check using SHA-256 digests + `crypto.timingSafeEqual`.
 * Always returns false when auth is disabled or input is empty.
 */
export function verifyPassword(input: string, env: Env = process.env): boolean {
  if (!isAuthEnabled(env) || typeof input !== "string" || input.length === 0) {
    return false;
  }
  const expected = env.SITE_PASSWORD ?? "";
  const inputDigest = sha256Buffer(input);
  const expectedDigest = sha256Buffer(expected);
  return timingSafeEqual(inputDigest, expectedDigest);
}

function computeSessionHmac(issuedAtStr: string, env: Env): Buffer {
  const password = env.SITE_PASSWORD ?? "";
  const secret = env.AUTH_SECRET?.trim() || password;
  const passwordHash = sha256Hex(password);
  return createHmac("sha256", secret)
    .update(`${issuedAtStr}:${passwordHash}`, "utf8")
    .digest();
}

/**
 * Creates an HMAC-SHA256 signed session token (`${issuedAt}.${hmacHex}`).
 * Includes a SHA-256 hash of `SITE_PASSWORD` in the signed payload so rotating
 * `SITE_PASSWORD` immediately invalidates all existing session tokens.
 */
export function createSessionToken(
  env: Env = process.env,
  nowSeconds = Math.floor(Date.now() / 1000),
): string {
  if (!isAuthEnabled(env)) {
    throw new Error("Cannot create session token when SITE_PASSWORD is not configured");
  }
  const issuedAtStr = String(Math.floor(nowSeconds));
  const hmacHex = computeSessionHmac(issuedAtStr, env).toString("hex");
  return `${issuedAtStr}.${hmacHex}`;
}

/**
 * Verifies a session token signature in constant time and enforces expiration
 * (`SESSION_MAX_AGE_SECONDS`) plus a 60-second future clock-skew tolerance.
 */
export function verifySessionToken(
  token: string | undefined | null,
  env: Env = process.env,
  nowSeconds = Math.floor(Date.now() / 1000),
): boolean {
  if (!token || typeof token !== "string" || !isAuthEnabled(env)) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return false;
  }
  const [issuedAtStr, sigHex] = parts;

  if (!/^\d+$/.test(issuedAtStr) || !/^[0-9a-f]{64}$/i.test(sigHex)) {
    return false;
  }

  const issuedAt = Number(issuedAtStr);
  if (!Number.isSafeInteger(issuedAt)) {
    return false;
  }

  if (nowSeconds - issuedAt > SESSION_MAX_AGE_SECONDS || issuedAt > nowSeconds + 60) {
    return false;
  }

  const expectedMac = computeSessionHmac(issuedAtStr, env);
  const providedMac = Buffer.from(sigHex, "hex");
  if (providedMac.length !== expectedMac.length) {
    return false;
  }
  return timingSafeEqual(providedMac, expectedMac);
}

/**
 * Computes cookie attributes for the session cookie.
 * Honors `COOKIE_SECURE="true"|"false"`, otherwise enables `secure` for HTTPS
 * requests or `x-forwarded-proto: https`.
 */
export function getSessionCookieOptions(request?: NextRequest, env: Env = process.env) {
  const override = env.COOKIE_SECURE?.trim().toLowerCase();
  let secure: boolean;
  if (override === "true") {
    secure = true;
  } else if (override === "false") {
    secure = false;
  } else {
    const forwardedProto = request?.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      ?.trim()
      .toLowerCase();
    secure = request?.nextUrl.protocol === "https:" || forwardedProto === "https";
  }

  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
    secure,
  };
}

/** Returns true if auth is disabled or the request carries a valid session cookie. */
export function isRequestAuthorized(request: NextRequest, env: Env = process.env): boolean {
  if (!isAuthEnabled(env)) {
    return true;
  }
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token, env);
}

/**
 * API route guard: returns `null` when authorized, or a `401` JSON `NextResponse`
 * when unauthorized.
 */
export function requireApiAuth(
  request: NextRequest,
  env: Env = process.env,
): NextResponse | null {
  if (isRequestAuthorized(request, env)) {
    return null;
  }
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
