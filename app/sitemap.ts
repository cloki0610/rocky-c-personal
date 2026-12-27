import type { MetadataRoute } from "next";
import { games } from "@/app/games/utils/constants";
import { buildSitemap } from "@/app/utils/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap(games);
}
