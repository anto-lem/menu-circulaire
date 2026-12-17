import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/semaine", destination: "/semaine/2026-12-17", permanent: false }];
  },
};

export default nextConfig;
