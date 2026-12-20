import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page lists public/images/blocs when it regenerates on the server,
  // so the folder's web images must ship with that server code.
  outputFileTracingIncludes: {
    "/": ["./public/images/blocs/*.{webp,avif,jpg,jpeg,png,gif}"],
    "/*": ["./public/images/blocs/*.{webp,avif,jpg,jpeg,png,gif}"],
    "/fr/*": ["./public/images/blocs/*.{webp,avif,jpg,jpeg,png,gif}"],
  },

  async headers() {
    return [
      {
        source: "/:path*.txt",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
