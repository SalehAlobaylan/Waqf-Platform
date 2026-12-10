import type { MetadataRoute } from "next";

// Static empty sitemap while project is parked so crawler hits never wake Neon DB.
export default function sitemap(): MetadataRoute.Sitemap {
    return [];
}
