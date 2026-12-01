import {
  getVariationSelectorLabel,
  productUsesBoxQuantitySelector,
  resolvePrimaryVariationAttributeName,
} from "@/lib/config/product-variations";
import { getVisibleVariationAttributes } from "@/lib/woocommerce/variation-attributes";
import type { ProductAttribute, ProductDetail } from "@/types/product";

export function getProductSizeAttribute(
  product: ProductDetail,
): ProductAttribute | undefined {
  const visibleAttributes = getVisibleVariationAttributes(product.attributes);
  const targetName = resolvePrimaryVariationAttributeName(
    product,
    visibleAttributes.map((attribute) => attribute.name),
  );

  if (!targetName) {
    return undefined;
  }

  return visibleAttributes.find((attribute) => attribute.name === targetName);
}

export function getProductSizeOptions(product: ProductDetail): string[] {
  const sizeAttribute = getProductSizeAttribute(product);

  if (sizeAttribute?.options.length) {
    return sizeAttribute.options.map((option) => option.name);
  }

  if (product.variations.length > 0) {
    const attributeName = sizeAttribute?.name;
    return product.variations
      .map((variation) => {
        if (attributeName) {
          return (
            variation.attributes.find(
              (item) =>
                item.name.toLowerCase() === attributeName.toLowerCase(),
            )?.value ?? ""
          );
        }

        return variation.attributes[0]?.value ?? "";
      })
      .filter(Boolean);
  }

  return [];
}

export function getProductSizeSelectorLabel(
  product: ProductDetail,
): "Box size" | "Weight" {
  return getVariationSelectorLabel(product);
}

export function getProductSizePriceHint(product: ProductDetail): string {
  return productUsesBoxQuantitySelector(product)
    ? "Select box size for price"
    : "Select weight for price";
}