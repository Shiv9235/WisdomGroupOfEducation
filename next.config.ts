import type { NextConfig } from "next";

const isStaticExport = process.env.HOSTINGER_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),
  images: {
    unoptimized: true,
    localPatterns: [{ pathname: "/**" }],
  },
  poweredByHeader: false,
};

export default nextConfig;
