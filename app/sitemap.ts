import type { MetadataRoute } from "next";
import { houseTypes } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`;
  const paths = [
    "",
    "/homes",
    "/micro-farms",
    "/process",
    "/about",
    "/contact",
    ...houseTypes.map((t) => `/homes/${t.slug}`),
  ];
  return paths.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
