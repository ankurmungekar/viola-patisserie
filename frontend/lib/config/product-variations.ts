export const HIDDEN_PRODUCT_VARIATION_ATTRIBUTES = [
  "flavour",
  "dietary",
] as const;

/** Categories that use box-count variations instead of cake weight. */
export const boxQuantityCategorySlugs = [
  "macarons",
  "cupcakes",
  "brownies",
] as const;

/** Expected box options per category (configured in WooCommerce; reference for editors). */
export const boxQuantityOptionsByCategory: Record<
  (typeof boxQuantityCategorySlugs)[number],
  readonly string[]
> = {
  macarons: ["Box of 5", "Box of 10"],
  cupcakes: ["Box of 4", "Box of 6"],
  brownies: ["Box of 4", "Box of 6"],
};

const BOX_SIZE_ATTRIBUTE_NAMES = ["box size", "box", "size"] as const;

export function isHiddenProductVariationAttribute(name: string): boolean {
  return HIDDEN_PRODUCT_VARIATION_ATTRIBUTES.includes(
    name.toLowerCase() as (typeof HIDDEN_PRODUCT_VARIATION_ATTRIBUTES)[number],
  );
}

export function productUsesBoxQuantitySelector(product: {
  categories: { slug: string }[];
}): boolean {
  return product.categories.some((category) =>
    boxQuantityCategorySlugs.includes(
      category.slug as (typeof boxQuantityCategorySlugs)[number],
    ),
  );
}

export function getVariationSelectorLabel(product: {
  categories: { slug: string }[];
}): "Box size" | "Weight" {
  return productUsesBoxQuantitySelector(product) ? "Box size" : "Weight";
}

function matchesAttributeName(name: string, candidates: readonly string[]): boolean {
  const normalized = name.trim().toLowerCase();
  return candidates.some((candidate) => candidate === normalized);
}

export function resolvePrimaryVariationAttributeName(
  product: { categories: { slug: string }[] },
  attributeNames: string[],
): string | null {
  if (attributeNames.length === 0) {
    return null;
  }

  const useBox = productUsesBoxQuantitySelector(product);

  if (useBox) {
    const boxNamed = attributeNames.find((name) =>
      matchesAttributeName(name, BOX_SIZE_ATTRIBUTE_NAMES),
    );
    if (boxNamed) {
      return boxNamed;
    }

    const weightNamed = attributeNames.find(
      (name) => name.toLowerCase() === "weight",
    );
    if (weightNamed) {
      return weightNamed;
    }

    return attributeNames[0] ?? null;
  }

  const weightNamed = attributeNames.find(
    (name) => name.toLowerCase() === "weight",
  );

  return weightNamed ?? attributeNames[0] ?? null;
}
