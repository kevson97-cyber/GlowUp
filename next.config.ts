import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.sephora.com" },
      { protocol: "https", hostname: "www.ulta.com" },
    ],
  },
};

export default nextConfig;
