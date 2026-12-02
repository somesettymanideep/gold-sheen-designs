import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { CATEGORIES } from "@/lib/site";
import { BLOG_POSTS } from "@/lib/blog-data";

const BASE_URL = "https://durgahardwareandplywood.com";

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about/", changefreq: "monthly", priority: "0.8" },
          { path: "/products/", changefreq: "weekly", priority: "0.9" },
          ...CATEGORIES.map((c) => ({
            path: `/products/${c.slug}/`,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
          { path: "/blog/", changefreq: "weekly", priority: "0.8" },
          ...BLOG_POSTS.map((p) => ({
            path: `/blog/${p.slug}/`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/contact/", changefreq: "monthly", priority: "0.7" },
        ];

        const urls = entries.map(
          (e) =>
            `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`,
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
