import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@zenbytes/ui", "@zenbytes/shared"],
  images: { remotePatterns: [] },
};

export default nextConfig;
