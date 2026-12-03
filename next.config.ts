import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // KingsChat profile pictures on the pass.
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }], qualities: [75, 90] },
};

export default nextConfig;
