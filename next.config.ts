import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    serverActions: {
      allowedOrigins: ["*", "8qtkpjkm-3000.uks1.devtunnels.ms", "0.0.0.0:3000", "localhost:3000"]
    },
  },
};

export default nextConfig;
