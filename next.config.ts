import type { NextConfig } from "next";

const TYPE_SLUG_REDIRECTS: Record<string, string> = {
  "a-frame": "micro-mansion",
  "barn-loft": "heritage-mansion",
  cottage: "studio-cottage",
  "studio-pod": "micro-studio",
  "signature-mansion": "farm-mansion",
};

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return Object.entries(TYPE_SLUG_REDIRECTS).map(([from, to]) => ({
      source: `/homes/${from}`,
      destination: `/homes/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
