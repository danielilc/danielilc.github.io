import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep Turbopack inside this project when another lockfile exists higher up.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
