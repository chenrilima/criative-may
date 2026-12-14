import type { NextConfig } from "next";

const config: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      { source: "/produtos/:slug*", destination: "/#portfolio", permanent: true },
      { source: "/orcamento", destination: "/#contato", permanent: true },
    ];
  },
  async headers() {
    return [{
      source: "/images/portfolio/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }];
  },
};

export default config;
