import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/impeachment-analysis", destination: "/impeachment-analysis/index.html" },
    ];
  },
};

export default nextConfig;
