import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows the original Stitch image URLs if you decide to use them temporarily.
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
  },
};

export default nextConfig;
