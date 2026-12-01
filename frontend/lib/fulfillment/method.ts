export type FulfillmentMethod = "delivery" | "pickup";

export const FULFILLMENT_METHOD_STORAGE_KEY = "viola_fulfillment_method";

export const STORE_PICKUP_COLLECTION_MESSAGE =
  "Wonderful — you can collect your order from our Viola Patisserie store in Malad East. Pickup is available daily, 10 AM to 7 PM. We’ll have it ready for you. Thank you!";

export function isFulfillmentMethod(value: string): value is FulfillmentMethod {
  return value === "delivery" || value === "pickup";
}

export function readFulfillmentMethod(): FulfillmentMethod {
  if (typeof window === "undefined") {
    return "delivery";
  }

  try {
    const stored = window.localStorage.getItem(FULFILLMENT_METHOD_STORAGE_KEY);
    return stored && isFulfillmentMethod(stored) ? stored : "delivery";
  } catch {
    return "delivery";
  }
}

export function writeFulfillmentMethod(method: FulfillmentMethod): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(FULFILLMENT_METHOD_STORAGE_KEY, method);
    window.dispatchEvent(
      new CustomEvent("viola:fulfillment-method-changed", { detail: method }),
    );
  } catch {
    // Ignore quota / privacy mode errors.
  }
}