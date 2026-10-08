/* ------------------------------------------------------------------
 * ASSET PATHS
 *
 * The site is exported as static files and served from a subfolder of
 * the WordPress site, so every URL into /public needs that folder in
 * front of it.
 *
 * Next's `basePath` rewrites its own assets and next/link hrefs, but it
 * does NOT touch plain <img src>, <source srcSet> or <link href> written
 * by hand — which is how all the imagery here is served. Everything that
 * points at /public therefore goes through `asset()`.
 *
 * The value comes from next.config.mjs and is inlined at build time.
 * ------------------------------------------------------------------ */

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a root-relative public path with the deployment's base path.
 * Pass paths exactly as they sit in /public, e.g. asset("/images/x.webp").
 */
export const asset = (path: string) => `${basePath}${path}`;

/** Absolute URL for metadata (OG tags, canonical, JSON-LD). */
export const absoluteUrl = (path: string, origin: string) =>
  `${origin.replace(/\/+$/, "")}${path}`;
