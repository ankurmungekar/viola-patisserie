import { DEFAULT_CATEGORY_IMAGE } from "@/lib/config/categories";
import { isExcludedCatalogCategory } from "@/lib/config/catalog-categories";
import { normalizeWordPressImageUrl } from "@/lib/wordpress/images";
import { safeStoreFetch } from "@/lib/woocommerce/client";
import { mockCategories } from "@/lib/woocommerce/mocks";
import type { Category } from "@/types/category";

interface StoreCategoryImage {
  src?: string;
  alt?: string;
  thumbnail?: string;
}

interface StoreCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  parent?: number;
  menu_order?: number;
  image?: StoreCategoryImage | null;
}

function mapCategory(category: StoreCategory): Category {
  const imageSrc = normalizeWordPressImageUrl(
    category.image?.src ??
      category.image?.thumbnail ??
      DEFAULT_CATEGORY_IMAGE,
  );

  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    count: category.count,
    image: {
      src: imageSrc,
      alt: category.image?.alt ?? category.name,
    },
  };
}

function sortCatalogCategories(
  categories: StoreCategory[],
): StoreCategory[] {
  return [...categories].sort((a, b) => {
    const orderA = a.menu_order ?? 0;
    const orderB = b.menu_order ?? 0;

    if (orderA !== orderB) {
      return orderA - orderB;
    }

    return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
  });
}

function filterCatalogCategories(categories: StoreCategory[]): StoreCategory[] {
  return categories.filter(
    (category) => !isExcludedCatalogCategory(category.slug),
  );
}

async function fetchStoreCategories(): Promise<StoreCategory[] | null> {
  // Store API supports per_page/hide_empty — not wp-admin menu_order or parent filters.
  return safeStoreFetch<StoreCategory[]>({
    path: "/products/categories",
    searchParams: {
      per_page: 100,
      hide_empty: false,
    },
  });
}

/** Product categories from WooCommerce (order matches WP admin). */
export async function getCatalogCategories(): Promise<Category[]> {
  const data = await fetchStoreCategories();

  if (data === null) {
    return mockCategories;
  }

  if (data.length === 0) {
    return [];
  }

  return sortCatalogCategories(filterCatalogCategories(data)).map(mapCategory);
}

/** @deprecated Use {@link getCatalogCategories}. */
export async function getSignatureCategories(): Promise<Category[]> {
  return getCatalogCategories();
}

export async function getNavCategories(): Promise<Category[]> {
  return getCatalogCategories();
}

async function fetchStoreCategoryBySlug(
  slug: string,
): Promise<StoreCategory | null> {
  const bySlug = await safeStoreFetch<StoreCategory[]>({
    path: "/products/categories",
    searchParams: {
      slug,
      per_page: 1,
      hide_empty: false,
    },
  });

  if (bySlug?.[0]) {
    return bySlug[0];
  }

  const all = await safeStoreFetch<StoreCategory[]>({
    path: "/products/categories",
    searchParams: {
      per_page: 100,
      hide_empty: false,
    },
  });

  return all?.find((category) => category.slug === slug) ?? null;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (isExcludedCatalogCategory(slug)) {
    return null;
  }

  const match = await fetchStoreCategoryBySlug(slug);

  if (match) {
    return mapCategory(match);
  }

  const mock = mockCategories.find((category) => category.slug === slug);
  return mock ?? null;
}
