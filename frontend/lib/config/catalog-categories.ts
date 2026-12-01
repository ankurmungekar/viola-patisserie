/** WooCommerce category slugs never shown in nav, carousel, or collection routes. */
export const excludedCatalogCategorySlugs = ["uncategorized"] as const;

export function isExcludedCatalogCategory(slug: string): boolean {
  return excludedCatalogCategorySlugs.includes(
    slug as (typeof excludedCatalogCategorySlugs)[number],
  );
}