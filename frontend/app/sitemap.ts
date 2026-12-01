import type { MetadataRoute } from "next";
import { getCatalogCategories } from "@/lib/woocommerce/categories";
import { getProductSitemapPaths } from "@/lib/woocommerce/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";
  const now = new Date();

  const categories = await getCatalogCategories();
  const categoryEntries: MetadataRoute.Sitemap = categories.map((category) => ({
      url: `${siteUrl}/collections/${category.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  const productPaths = await getProductSitemapPaths();
  const productEntries: MetadataRoute.Sitemap = productPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/collections`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/custom-cakes`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...categoryEntries,
    ...productEntries,
  ];
}
