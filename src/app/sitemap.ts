import type { MetadataRoute } from "next";
import { featured } from "../data/content";
import { slugify } from "../utils/slugify";

const SITE = "https://jovananggata.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE, changeFrequency: "monthly", priority: 1 }, ...featured.map((p) => ({ url: `${SITE}/project/${slugify(p.title)}`, changeFrequency: "monthly" as const, priority: 0.7 }))];
}
