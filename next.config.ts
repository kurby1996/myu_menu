import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProduction ? "/myu_menu" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
