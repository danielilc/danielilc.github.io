import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Keep Turbopack inside this project when another lockfile exists higher up.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
