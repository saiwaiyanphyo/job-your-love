/**
 * Only allow redirects to a path on this site.
 *
 * Login and the auth callbacks take a redirect target from the URL
 * (`?redirect=` / `?next=`). Without this check a crafted link such as
 * `/login?redirect=https://evil.com` would send a freshly signed-in user to
 * another site (an open redirect, a common phishing trick).
 */
export function safeRedirectPath(
  value: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!value) return fallback;
  // Must be a single-slash absolute path: "/dashboard" is fine, but not
  // "https://…", "//evil.com" (protocol-relative) or "/\evil.com".
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }
  // Control characters (tabs, newlines) can also be used to sneak past checks.
  if (/[\u0000-\u001f\u007f]/.test(value)) return fallback;
  return value;
}
