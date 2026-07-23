import type { NextConfig } from "next";

const repoName = "portfolioWebSIte";
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? `/${repoName}` : undefined,
  assetPrefix: isGitHubPages ? `/${repoName}/` : undefined,
  images: {
    unoptimized: true,
  },
  // Keep Turbopack inside this project when another lockfile exists higher up.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
