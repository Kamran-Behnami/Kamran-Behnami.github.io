/**
 * Next.js config tuned for a static export deployed to GitHub Pages.
 *
 * Deploying as a USER site (https://<user>.github.io):
 *   - leave NEXT_PUBLIC_BASE_PATH unset / empty.
 *
 * Deploying as a PROJECT site (https://<user>.github.io/<repo>):
 *   - set NEXT_PUBLIC_BASE_PATH="/<repo>" (the GitHub Actions workflow does this for you).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // GitHub Pages serves static files, so the Next.js image optimizer can't run.
  images: { unoptimized: true },
  // Emit /about/index.html instead of /about.html so Pages serves clean URLs.
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  reactStrictMode: true,
};

export default nextConfig;
