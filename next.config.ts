import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 is used for photos (sharper hero); 75 is Next's default
    qualities: [75, 90],
  },
};

export default nextConfig;
