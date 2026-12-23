import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.mdx": { loaders: ["@mdx-js/loader"], as: "*.js" },
    },
  },
  output: "standalone",
};

export default nextConfig;
