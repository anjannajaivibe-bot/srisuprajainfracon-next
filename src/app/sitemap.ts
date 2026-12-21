import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";

const BLOG_DIR = path.join(process.cwd(), "content/blog");
const baseUrl = "https://www.srisuprajainfracon.com";

const consolidatedBlogSlugs = new Set([
  "open-plots-in-hyderabad",
  "best-open-plots-in-hyderabad-for-sale",
  "top-open-plots-resorts-hyderabad",
  "best-open-plots-resorts-in-hyderabad",
  "dtcp-approved-plots-in-hyderabad",
  "kamkole-real-estate-investment-guide",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  // Reflect only pages substantively revised in the November 2026 SEO release.
  const seoRevisedPaths = new Set([
    "/about", "/contact-us", "/open-plots-and-resorts-in-hyderabad",
    "/project-verification", "/editorial-policy",
    "/projects/supraja-iris-resort-plots", "/projects/bridge-county", "/projects/sindhu-sarovar"
  ]);
  const siteRevisionDate = new Date("2026-11-09T15:30:00+05:30");
  // Record actual substantive page revisions; retain earlier dates for untouched pages.
  const commercialRevisionPaths = new Set([
    "/open-plots-and-resorts-in-hyderabad", "/projects/supraja-iris-resort-plots", "/projects/bridge-county"
  ]);
  const commercialRevisionDate = new Date("2026-12-21");
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/contact-us`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/careers`, lastModified: new Date("2026-09-30"), changeFrequency: "monthly", priority: 0.78 },
    {
      url: `${baseUrl}/open-plots-and-resorts-in-hyderabad`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/project-verification`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/telangana-plot-verification`,
      lastModified: new Date("2026-09-30"),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/projects/supraja-iris-resort-plots`,
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/projects/bridge-county`,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/projects/sindhu-sarovar`,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/projects/subhash-meadows`,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: new Date("2026-09-30"),
      changeFrequency: "monthly",
      priority: 0.55,
    },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/cookie-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];

  let blogPages: MetadataRoute.Sitemap = [];

  if (fs.existsSync(BLOG_DIR)) {
    blogPages = fs
      .readdirSync(BLOG_DIR)
      .filter((file) => file.endsWith(".json"))
      .map((file) =>
        JSON.parse(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"))
      )
      .filter((post) => !consolidatedBlogSlugs.has(post.slug))
      .map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.modified || post.date),
        changeFrequency: "monthly" as const,
        priority: 0.75,
      }));
  }

  return [
    ...staticPages.map((page) =>
      commercialRevisionPaths.has(page.url.replace(baseUrl, ""))
        ? { ...page, lastModified: commercialRevisionDate }
        : seoRevisedPaths.has(page.url.replace(baseUrl, ""))
          ? { ...page, lastModified: siteRevisionDate }
          : page
    ),
    ...blogPages,
  ];
}
