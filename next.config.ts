import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/velvet-bean",
  assetPrefix: "/velvet-bean/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
