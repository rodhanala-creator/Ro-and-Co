/**
 * Temporary public-site pause.
 * Remove this file (or revert its commit) to restore the original site.
 * Deliberately applies to all routes and assets.
 */
export function proxy() {
  return new Response("Site temporarily unavailable.\n", {
    status: 503,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
