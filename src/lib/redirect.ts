/**
 * Validates that a post-login redirect target stays within this origin.
 * Only relative paths starting with a single `/` (no `//`, `/\`, backslashes,
 * or ASCII control characters) are allowed.
 */
export function sanitizeRedirectTarget(
  target: string | null | undefined,
  fallback = "/",
): string {
  if (typeof target !== "string" || target.length === 0) {
    return fallback;
  }
  if (!target.startsWith("/")) {
    return fallback;
  }
  if (target.startsWith("//") || target.startsWith("/\\")) {
    return fallback;
  }
  if (/[\\\x00-\x1f\x7f]/.test(target)) {
    return fallback;
  }
  try {
    const parsed = new URL(target, "http://localhost");
    if (parsed.origin !== "http://localhost") {
      return fallback;
    }
  } catch {
    return fallback;
  }
  return target;
}

export function redirectToLoginOnUnauthorized(response: Response): boolean {
  if (response.status !== 401) return false;

  const { pathname, search } = window.location;
  window.location.replace(`/login?next=${encodeURIComponent(pathname + search)}`);
  return true;
}
