import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export for GitHub Pages (project site nadanese93.github.io/nadpad). */
  output: "export",
  basePath: "/nadpad",
  trailingSlash: true,
  /* cacheComponents + partialPrefetching are not supported with output: 'export'
     (Next 16 build error) — disabled for the static export. */
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
