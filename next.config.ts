import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Uncomment output: "export" if deploying purely as static HTML to Hostinger shared hosting.
  // output: "export",
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
