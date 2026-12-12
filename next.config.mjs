/**
 * Static export, served from a subfolder of the WordPress site at
 * dubairapidproperties.com/palm-jebelali-villa/
 *
 * `basePath` covers the framework's own assets (/_next/…), but NOT the
 * plain <img src="/images/…"> tags this site uses. Those go through the
 * `asset()` helper in content/asset.ts, which reads the same value back
 * out of NEXT_PUBLIC_BASE_PATH.
 *
 * To host under a different folder, set NEXT_PUBLIC_BASE_PATH and rebuild:
 *   NEXT_PUBLIC_BASE_PATH=/some-other-folder npm run build
 * The folder on the server must match exactly — it is case-sensitive.
 */
const isDev = process.env.NODE_ENV === "development";
// Vercel sets VERCEL=1 during its builds; that deployment (palm.nakheel.villas) serves from the root.
const isVercel = Boolean(process.env.VERCEL);
// `npm run dev` and Vercel serve from the root; other builds (the WordPress upload) use the subfolder.
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? (isDev || isVercel ? "" : "/palm-jebelali-villa");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  // Emits index.html inside each route folder, which is what Apache serves
  // for a directory URL.
  trailingSlash: true,
  reactStrictMode: true,
  // Images are pre-optimised into /public/images by scripts/process-images.mjs
  // and served as static <picture> srcsets, so the runtime optimiser is unused.
  // (It is also unavailable in an export.)
  images: { unoptimized: true },
  // Inlined at build time so client components can prefix their own asset URLs.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
