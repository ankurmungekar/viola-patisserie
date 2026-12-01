import { isExcludedCatalogCategory } from "@/lib/config/catalog-categories";
import type { ProductCategoryRef } from "@/types/product";

export function resolvePrimaryCategory(
  categories: ProductCategoryRef[],
): ProductCategoryRef {
  const visible = categories.filter(
    (category) => !isExcludedCatalogCategory(category.slug),
  );

  return (
    visible[0] ??
    categories[0] ?? {
      slug: "cakes",
      name: "Cakes",
    }
  );
}

export function buildProductPermalink(
  slug: string,
  categories: ProductCategoryRef[],
): string {
  const primary = resolvePrimaryCategory(categories);
  return `/collections/${primary.slug}/${slug}`;
}
